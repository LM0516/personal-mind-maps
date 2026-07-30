/* ==============================================================
   MindMap Viewer — graph dashboard
   ------------------------------------------------------------
   A third view (next to #dashboard and #viewer): every mind map
   as a node, linked to its topic hub and to the tags it shares
   with other maps. Force-directed, pan/zoom/draggable, canvas.

   app.js owns the registry, the topic colours, the search predicate
   and the routing; this file only asks for them through
   MindMapGraph.init(), and app.js owns #graph's visibility — show()
   and hide() here only start and stop the simulation.
   ============================================================== */
(function () {
  "use strict";

  const STORE = "mindmap-graph-options";
  const ALPHA_MIN = 0.02;         // below this the layout counts as settled

  // The canvas can't read CSS variables, so the palette is mirrored here
  // from :root once at startup; the literals are only fallbacks.
  const theme = {
    tag: "#8b7cf6",               // --accent-2
    cross: "#5fd0c8",             // --d1
    bg: "#0f1117",                // --bg
    text: "#e6e8ee",              // --text
    muted: "#9aa1b1",             // --muted
    tagFill: "#2c2a4a",           // darkened tag body, canvas-only
    tagText: "#b7aef5",           // tag label, canvas-only
    font: "-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
  };
  function readTheme() {
    const cs = getComputedStyle(document.documentElement);
    const v = (name, fallback) => cs.getPropertyValue(name).trim() || fallback;
    theme.tag = v("--accent-2", theme.tag);
    theme.cross = v("--d1", theme.cross);
    theme.bg = v("--bg", theme.bg);
    theme.text = v("--text", theme.text);
    theme.muted = v("--muted", theme.muted);
    theme.font = getComputedStyle(document.body).fontFamily || theme.font;
  }

  // ---- state ----
  let api = null;                 // { maps, sortTopics, matches, topicColor, openMap }
  let root = null, canvas = null, ctx = null;
  let W = 0, H = 0, dpr = 1;
  let nodes = [], links = [], adj = [], byKey = new Map();
  let cam = { x: 0, y: 0, s: 1 };
  let alpha = 1, autoFit = false, frame = 0, raf = null, visible = false;
  let hover = null, drag = null, pan = null, selected = null;
  let query = "", matchCount = 0;
  const els = {};

  // The loop parks itself once the layout settles; anything that changes
  // what's on screen calls kick() to draw again (and optionally re-heat).
  function kick(heat) {
    if (heat) alpha = Math.max(alpha, heat);
    if (visible && !raf) raf = requestAnimationFrame(loop);
  }

  const opts = {
    showTopics: true, showTags: true, crossLinks: false, tagMin: 5,
    repel: 1, linkDist: 1, nodeSize: 1, allLabels: false,
  };
  try {
    const saved = JSON.parse(localStorage.getItem(STORE) || "null");
    if (saved) Object.keys(opts).forEach((k) => { if (saved[k] != null) opts[k] = saved[k]; });
  } catch (e) { /* ignore unreadable prefs */ }
  function saveOpts() {
    try { localStorage.setItem(STORE, JSON.stringify(opts)); } catch (e) { /* quota / private mode */ }
  }

  // ============================================================
  // Chrome (built once, styled by the .graph-* rules in style.css)
  // ============================================================
  function el(tag, cls, parent) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (parent) parent.appendChild(n);
    return n;
  }

  function checkbox(parent, label, key, accent, rebuilds) {
    const row = el("label", "graph-row", parent);
    el("span", null, row).textContent = label;
    const cb = el("input", null, row);
    cb.type = "checkbox";
    cb.checked = opts[key];
    cb.style.accentColor = accent;
    cb.addEventListener("change", () => {
      opts[key] = cb.checked;
      saveOpts();
      if (rebuilds) rebuild();
      else kick();
    });
    return cb;
  }

  function slider(parent, label, key, min, max, step, fmt, rebuilds) {
    const box = el("div", "graph-slider", parent);
    const head = el("div", "graph-slider-head", box);
    el("span", null, head).textContent = label;
    const val = el("span", "graph-slider-val", head);
    const input = el("input", null, box);
    input.type = "range";
    input.min = min; input.max = max; input.step = step;
    input.value = opts[key];
    val.textContent = fmt(opts[key]);
    input.addEventListener("input", () => {
      opts[key] = parseFloat(input.value);
      val.textContent = fmt(opts[key]);
      saveOpts();
      if (rebuilds) rebuild();
      else kick(0.5);
    });
    return input;
  }

  function buildChrome() {
    root.innerHTML = "";

    canvas = el("canvas", "graph-canvas", root);
    ctx = canvas.getContext("2d");

    const tl = el("div", "graph-overlay-tl", root);
    els.legend = el("div", "graph-legend", tl);
    els.meta = el("div", "graph-meta", tl);

    // ---- filters / forces panel ----
    const panel = el("div", "graph-panel", root);
    el("div", "graph-panel-head", panel).textContent = "Filters";
    const f = el("div", "graph-panel-body", panel);
    checkbox(f, "Topic nodes", "showTopics", "var(--accent)", true);
    checkbox(f, "Tag nodes", "showTags", "var(--accent-2)", true);
    checkbox(f, "Note \u2194 note links", "crossLinks", "var(--d1)", true);
    slider(f, "Min. tag uses", "tagMin", 1, 6, 1, (v) => String(v), true);

    el("div", "graph-panel-head", panel).textContent = "Forces & display";
    const d = el("div", "graph-panel-body", panel);
    const grid = el("div", "graph-slider-grid", d);
    slider(grid, "Repel", "repel", 0.3, 3, 0.1, (v) => v.toFixed(1) + "\u00d7", false);
    slider(grid, "Links", "linkDist", 0.4, 2.4, 0.1, (v) => v.toFixed(1) + "\u00d7", false);
    slider(grid, "Node size", "nodeSize", 0.6, 2, 0.1, (v) => v.toFixed(1) + "\u00d7", false);
    // labels are a draw-time concern, so a repaint is enough
    checkbox(d, "Always show labels", "allLabels", "var(--accent)", false);

    // ---- detail card ----
    els.detail = el("div", "graph-detail", root);
    els.detail.hidden = true;

    // ---- zoom controls (same component as the viewer) ----
    const zc = el("div", "zoom-controls", root);
    const mk = (txt, title, fn) => {
      const b = el("button", null, zc);
      b.type = "button";
      b.textContent = txt;
      b.title = title;
      b.addEventListener("click", (e) => { e.stopPropagation(); fn(); });
      return b;
    };
    mk("\u2212", "Zoom out", () => { autoFit = false; zoomBy(1 / 1.2); kick(); });
    els.zoomLabel = el("span", "zoom-label", zc);
    mk("+", "Zoom in", () => { autoFit = false; zoomBy(1.2); kick(); });
    mk("\u2922", "Fit graph", () => { autoFit = true; fit(); kick(0.35); });
    updateZoomLabel();

    bindEvents();
  }

  // ============================================================
  // Graph construction
  // ============================================================
  // Tags are matched case/space-insensitively; cached per map since the
  // registry never changes and buildGraph() re-runs on every keystroke.
  function tagsOf(m) {
    if (!m._graphTags) {
      m._graphTags = (m.tags || [])
        .map((t) => t.toLowerCase().trim())
        .filter(Boolean);
    }
    return m._graphTags;
  }

  function buildGraph() {
    const prev = new Map(nodes.map((n) => [n.key, n]));
    const maps = api.maps.filter((m) => api.matches(m, query.trim()));
    matchCount = maps.length;
    nodes = []; links = []; byKey = new Map();

    const add = (n) => {
      const p = prev.get(n.key);
      n.x = p ? p.x : (Math.random() - 0.5) * 600;
      n.y = p ? p.y : (Math.random() - 0.5) * 600;
      n.vx = 0; n.vy = 0; n.deg = 0;
      byKey.set(n.key, nodes.length);
      nodes.push(n);
      return nodes.length - 1;
    };

    // tag -> the maps carrying it; drives both the tag nodes and the
    // shared-tag cross links below, so it's built once.
    const byTag = new Map();
    maps.forEach((m) => tagsOf(m).forEach((k) => {
      if (!byTag.has(k)) byTag.set(k, []);
      byTag.get(k).push(m);
    }));

    const topicIdx = new Map();
    if (opts.showTopics) {
      const topics = Array.from(new Set(maps.map((m) => m._topic)));
      topics.forEach((t, i) => {
        const a = (i / topics.length) * Math.PI * 2;
        const j = add({ key: "T:" + t, type: "topic", label: t, color: api.topicColor(t) });
        if (!prev.has("T:" + t)) { nodes[j].x = Math.cos(a) * 240; nodes[j].y = Math.sin(a) * 240; }
        topicIdx.set(t, j);
      });
    }

    maps.forEach((m) => {
      const color = api.topicColor(m._topic);
      const j = add({ key: "N:" + m.id, type: "note", label: m.title || "(untitled)", color: color, map: m });
      if (!prev.has("N:" + m.id) && topicIdx.has(m._topic)) {
        const p = nodes[topicIdx.get(m._topic)];
        nodes[j].x = p.x + (Math.random() - 0.5) * 220;
        nodes[j].y = p.y + (Math.random() - 0.5) * 220;
      }
      if (topicIdx.has(m._topic)) links.push({ a: topicIdx.get(m._topic), b: j, kind: "topic", color: color });
    });

    if (opts.showTags) {
      byTag.forEach((tagged, tag) => {
        if (tagged.length < opts.tagMin) return;
        const j = add({ key: "G:" + tag, type: "tag", label: tag, color: theme.tag });
        tagged.forEach((m) => {
          const ni = byKey.get("N:" + m.id);
          if (ni != null) links.push({ a: j, b: ni, kind: "tag", color: theme.tag });
        });
      });
    }

    if (opts.crossLinks) {
      const shared = new Map();
      byTag.forEach((tagged) => {
        for (let i = 0; i < tagged.length; i++) for (let j = i + 1; j < tagged.length; j++) {
          const a = tagged[i].id, b = tagged[j].id;
          const k = a < b ? a + "|" + b : b + "|" + a;
          shared.set(k, (shared.get(k) || 0) + 1);
        }
      });
      shared.forEach((n, k) => {
        if (n < 2) return;                       // one tag in common isn't much of a link
        const parts = k.split("|");
        const a = byKey.get("N:" + parts[0]), b = byKey.get("N:" + parts[1]);
        if (a != null && b != null) links.push({ a: a, b: b, kind: "cross", color: theme.cross });
      });
    }

    links.forEach((l) => { nodes[l.a].deg++; nodes[l.b].deg++; });
    nodes.forEach((n) => {
      n.r = n.type === "topic" ? 15 + Math.sqrt(n.deg) * 1.1
        : n.type === "tag" ? 5 + Math.sqrt(n.deg) * 1.9
          : 5 + Math.sqrt(n.deg) * 2;
    });
    adj = nodes.map(() => []);
    links.forEach((l) => { adj[l.a].push(l.b); adj[l.b].push(l.a); });

    alpha = 1;
    autoFit = true;
    renderLegend();
    renderMeta();
    if (selected && byKey.get(selected.key) == null) closeDetail();
  }

  function rebuild() {
    buildGraph();
    kick();
  }

  // ============================================================
  // Overlays
  // ============================================================
  function renderLegend() {
    const counts = new Map();
    nodes.forEach((n) => {
      if (n.type !== "note") return;
      counts.set(n.map._topic, (counts.get(n.map._topic) || 0) + 1);
    });
    els.legend.innerHTML = "";
    api.sortTopics(Array.from(counts.keys())).forEach((t) => {
      const pill = el("button", "topic-pill", els.legend);
      pill.type = "button";
      const dot = el("span", "dot", pill);
      dot.style.background = api.topicColor(t);
      el("span", null, pill).textContent = t;
      el("span", "n", pill).textContent = counts.get(t);
      pill.addEventListener("click", () => {
        const i = byKey.get("T:" + t);
        if (i != null) { select(nodes[i]); focusNode(nodes[i]); }
      });
    });
  }

  function renderMeta() {
    els.meta.textContent = nodes.length + " nodes \u00b7 " + links.length +
      " links \u00b7 drag to rearrange, scroll to zoom";
  }

  function closeDetail() {
    selected = null;
    els.detail.hidden = true;
    kick();                                      // the highlight ring goes away
  }

  function renderDetail(n) {
    const d = els.detail;
    d.hidden = false;
    d.innerHTML = "";
    d.style.borderLeftColor = n.color;

    const head = el("div", "graph-detail-head", d);
    const txt = el("div", "graph-detail-text", head);
    const title = el("div", "graph-detail-title", txt);
    const meta = el("div", "graph-detail-meta", txt);
    const close = el("button", "graph-close", head);
    close.type = "button";
    close.textContent = "\u2715";
    close.title = "Close";
    close.addEventListener("click", closeDetail);

    const body = el("div", "graph-detail-body", d);
    const neighbours = (adj[byKey.get(n.key)] || []).map((i) => nodes[i]);

    const list = (items, label) => {
      const wrap = el("div", "graph-list", body);
      el("div", "graph-list-label", wrap).textContent = label;
      items.slice(0, 80).forEach((x) => {
        const b = el("button", "graph-list-item", wrap);
        b.type = "button";
        const dot = el("span", "dot", b);
        dot.style.background = x.color;
        el("span", null, b).textContent = x.type === "tag" ? "#" + x.label : x.label;
        b.addEventListener("click", () => { select(x); focusNode(x); });
      });
    };

    if (n.type === "note") {
      const m = n.map;
      title.textContent = m.title || "(untitled)";
      meta.textContent = m._topic + " \u00b7 " + (m.tags || []).length + " tags \u00b7 " +
        neighbours.length + " links";
      if (m.description) el("div", "graph-desc", body).textContent = m.description;
      if ((m.tags || []).length) {
        const tags = el("div", "tags", body);
        m.tags.forEach((t) => {
          const b = el("button", "tag graph-tag", tags);
          b.type = "button";
          b.textContent = t;
          b.addEventListener("click", () => {
            const i = byKey.get("G:" + t.toLowerCase().trim());
            if (i != null) { select(nodes[i]); focusNode(nodes[i]); }
          });
        });
      }
      list(neighbours, "Linked through");
      const open = el("button", "graph-open", body);
      open.type = "button";
      open.textContent = "Open mind map \u2192";
      open.addEventListener("click", () => api.openMap(m.id));
    } else if (n.type === "tag") {
      const notes = neighbours.filter((x) => x.type === "note");
      title.textContent = "#" + n.label;
      meta.textContent = notes.length + (notes.length === 1 ? " note" : " notes") + " share this tag";
      list(notes, "Notes with this tag");
    } else {
      const notes = neighbours.filter((x) => x.type === "note");
      title.textContent = n.label;
      meta.textContent = notes.length + (notes.length === 1 ? " mind map" : " mind maps") + " in this topic";
      list(notes, "Mind maps");
    }
  }

  function select(n) {
    selected = n;
    renderDetail(n);
    kick();                                      // repaint the isolated neighbourhood
  }

  // ============================================================
  // Camera
  // ============================================================
  function updateZoomLabel() {
    if (els.zoomLabel) els.zoomLabel.textContent = Math.round(cam.s * 100) + "%";
  }
  function zoomBy(f) {
    cam.s = Math.min(4, Math.max(0.15, cam.s * f));
    updateZoomLabel();
  }
  function rNode(n) {
    return n.r * opts.nodeSize * Math.min(2.4, Math.max(1, 0.55 / cam.s));
  }
  function toWorld(clientX, clientY) {
    const r = canvas.getBoundingClientRect();
    return {
      x: (clientX - r.left - W / 2) / cam.s + cam.x,
      y: (clientY - r.top - H / 2) / cam.s + cam.y,
    };
  }
  function pickNode(clientX, clientY) {
    const p = toWorld(clientX, clientY);
    let best = null, bd = Infinity;
    for (const n of nodes) {
      const d = Math.hypot(n.x - p.x, n.y - p.y);
      if (d < rNode(n) + 6 / cam.s && d < bd) { bd = d; best = n; }
    }
    return best;
  }
  function focusNode(n) {
    autoFit = false;
    cam.x = n.x; cam.y = n.y;
    cam.s = Math.max(cam.s, 1.1);
    updateZoomLabel();
    kick();
  }
  function fit() {
    if (!nodes.length || !W) return;
    let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
    nodes.forEach((n) => {
      minX = Math.min(minX, n.x); maxX = Math.max(maxX, n.x);
      minY = Math.min(minY, n.y); maxY = Math.max(maxY, n.y);
    });
    const w = Math.max(1, maxX - minX), h = Math.max(1, maxY - minY);
    cam.x = (minX + maxX) / 2; cam.y = (minY + maxY) / 2;
    cam.s = Math.min(4, Math.max(0.15, Math.min((W - 400) / w, (H - 160) / h) * 0.95));
    cam.x += 150 / cam.s;                        // leave room for the controls panel
    updateZoomLabel();
  }
  function resize() {
    if (!canvas) return;
    const r = canvas.getBoundingClientRect();
    dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(1, Math.round(r.width * dpr));
    canvas.height = Math.max(1, Math.round(r.height * dpr));
    W = r.width; H = r.height;
  }

  // ============================================================
  // Interaction
  // ============================================================
  function bindEvents() {
    canvas.addEventListener("mousedown", (e) => {
      if (e.button !== 0) return;
      autoFit = false;
      const n = pickNode(e.clientX, e.clientY);
      if (n) { drag = { n: n, moved: false }; n.fixed = true; }
      else pan = { x: e.clientX, y: e.clientY, cx: cam.x, cy: cam.y, moved: false };
      canvas.style.cursor = "grabbing";
      kick(n ? 0.6 : 0);
    });

    window.addEventListener("mousemove", (e) => {
      if (!visible) return;
      if (drag) {
        const p = toWorld(e.clientX, e.clientY);
        drag.n.x = p.x; drag.n.y = p.y; drag.n.vx = 0; drag.n.vy = 0;
        drag.moved = true;
        return;
      }
      if (pan) {
        cam.x = pan.cx - (e.clientX - pan.x) / cam.s;
        cam.y = pan.cy - (e.clientY - pan.y) / cam.s;
        pan.moved = true;
        return;
      }
      const r = canvas.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) {
        if (hover) { hover = null; canvas.style.cursor = "grab"; kick(); }
        return;
      }
      const n = pickNode(e.clientX, e.clientY);
      if (n !== hover) { hover = n; canvas.style.cursor = n ? "pointer" : "grab"; kick(); }
    });

    window.addEventListener("mouseup", () => {
      if (drag) {
        drag.n.fixed = false;
        if (!drag.moved) select(drag.n);         // a click, not a drag
        drag = null;
      } else if (pan) {
        if (!pan.moved) closeDetail();
        pan = null;
      }
      if (canvas) canvas.style.cursor = hover ? "pointer" : "grab";
    });

    canvas.addEventListener("wheel", (e) => {
      e.preventDefault();
      autoFit = false;
      const p = toWorld(e.clientX, e.clientY);
      const r = canvas.getBoundingClientRect();
      const ax = e.clientX - r.left - W / 2, ay = e.clientY - r.top - H / 2;
      cam.s = Math.min(4, Math.max(0.15, cam.s * (e.deltaY < 0 ? 1.12 : 1 / 1.12)));
      cam.x = p.x - ax / cam.s;
      cam.y = p.y - ay / cam.s;
      updateZoomLabel();
      kick();
    }, { passive: false });

    window.addEventListener("resize", () => { if (visible) { resize(); kick(); } });
  }

  // ============================================================
  // Simulation + drawing
  // ============================================================
  function physics() {
    if (!nodes.length) return;
    const rep = 1500 * opts.repel, ld = 56 * opts.linkDist, a = alpha;
    for (let i = 0; i < nodes.length; i++) {
      const p = nodes[i];
      for (let j = i + 1; j < nodes.length; j++) {
        const q = nodes[j];
        let dx = p.x - q.x, dy = p.y - q.y;
        let d2 = dx * dx + dy * dy;
        if (d2 > 640000) continue;               // ignore far-apart pairs
        if (d2 < 1) { dx = Math.random() - 0.5; dy = Math.random() - 0.5; d2 = 1; }
        const d = Math.sqrt(d2), f = (rep / d2) * a;
        const fx = (dx / d) * f, fy = (dy / d) * f;
        p.vx += fx; p.vy += fy; q.vx -= fx; q.vy -= fy;
      }
    }
    for (const l of links) {
      const p = nodes[l.a], q = nodes[l.b];
      const target = l.kind === "topic" ? ld * 1.5 : l.kind === "tag" ? ld : ld * 1.8;
      const dx = q.x - p.x, dy = q.y - p.y;
      const d = Math.max(1, Math.hypot(dx, dy));
      const f = (d - target) * 0.012 * a;
      const fx = (dx / d) * f, fy = (dy / d) * f;
      p.vx += fx; p.vy += fy; q.vx -= fx; q.vy -= fy;
    }
    for (const p of nodes) {
      p.vx -= p.x * 0.0032 * a; p.vy -= p.y * 0.0032 * a;
      if (p.fixed) { p.vx = 0; p.vy = 0; continue; }
      p.vx *= 0.86; p.vy *= 0.86;
      p.x += Math.max(-30, Math.min(30, p.vx));
      p.y += Math.max(-30, Math.min(30, p.vy));
    }
    alpha *= 0.994;                              // decays to 0 so loop() can park
  }

  function draw() {
    if (!ctx || !W) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = theme.bg;
    ctx.fillRect(0, 0, W, H);
    ctx.translate(W / 2, H / 2);
    ctx.scale(cam.s, cam.s);
    ctx.translate(-cam.x, -cam.y);

    const focus = hover || (selected && byKey.get(selected.key) != null ? nodes[byKey.get(selected.key)] : null);
    let near = null;
    if (focus) {
      const fi = byKey.get(focus.key);
      near = new Set([fi]);
      (adj[fi] || []).forEach((i) => near.add(i));
    }

    for (const l of links) {
      const p = nodes[l.a], q = nodes[l.b];
      const on = !near || (near.has(l.a) && near.has(l.b));
      ctx.strokeStyle = l.color;
      ctx.globalAlpha = on ? (l.kind === "cross" ? 0.24 : 0.34) : 0.07;
      ctx.lineWidth = (on && near ? 1.4 : 0.9) / cam.s;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
    }

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i], on = !near || near.has(i), r = rNode(n);
      ctx.globalAlpha = on ? 1 : 0.28;
      ctx.beginPath();
      ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
      ctx.fillStyle = n.type === "tag" ? theme.tagFill : n.color;
      ctx.fill();
      ctx.lineWidth = 1.4 / cam.s;
      ctx.strokeStyle = n.type === "tag" ? theme.tag : theme.bg;
      ctx.stroke();
      if (n === focus) {
        ctx.beginPath();
        ctx.arc(n.x, n.y, r + 4 / cam.s, 0, Math.PI * 2);
        ctx.strokeStyle = theme.text;
        ctx.lineWidth = 1.2 / cam.s;
        ctx.stroke();
      }
    }

    // Labels: everything when the graph is small (a search result) or zoomed in,
    // otherwise only the hubs and whatever is hovered/selected.
    const small = nodes.length <= 60;
    const showAll = opts.allLabels || small || cam.s > 1.35;
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      const isHub = n.type === "topic" || (n.type === "tag" && (small || (n.deg >= 7 && cam.s > 0.45)));
      const focused = near && near.has(i);
      if (!(showAll || isHub || focused)) continue;
      ctx.globalAlpha = !near || focused ? 1 : 0.14;
      const size = n.type === "topic" ? 13 : n.type === "tag" ? 10.5 : 10;
      ctx.font = (n.type === "topic" ? "650 " : "") + (size / cam.s) + "px " + theme.font;
      ctx.fillStyle = n.type === "topic" || n === focus ? theme.text
        : n.type === "tag" ? theme.tagText : theme.muted;
      let t = n.type === "tag" ? "#" + n.label : n.label;
      if (t.length > 38) t = t.slice(0, 37) + "\u2026";
      ctx.fillText(t, n.x, n.y + rNode(n) + 4 / cam.s);
    }
    ctx.globalAlpha = 1;
  }

  // Runs only while there is something to animate: once the layout settles
  // (and nothing is being dragged or panned) it parks itself, and kick()
  // schedules the single frame any later change needs.
  function loop() {
    raf = null;
    if (!visible) return;
    frame++;
    if (autoFit) {
      if (frame % 6 === 0) fit();
      if (alpha <= 0.12) autoFit = false;
    }
    const moving = alpha > ALPHA_MIN;
    if (moving) physics();
    draw();
    if (moving || drag || pan) raf = requestAnimationFrame(loop);
  }

  // ============================================================
  // Public API (used by app.js)
  // ============================================================
  window.MindMapGraph = {
    init: function (a) {
      api = a;
      root = document.getElementById("graph");
      readTheme();
      buildChrome();
      buildGraph();
    },
    // app.js reveals/hides #graph itself; these only run the simulation.
    resume: function () {
      visible = true;
      resize();
      autoFit = true;
      kick(0.6);
    },
    pause: function () {
      visible = false;
    },
    // Returns how many maps the query matched, for the header count.
    setQuery: function (q) {
      if (q !== query) {
        query = q;
        closeDetail();
        buildGraph();
        kick(1);
      }
      return matchCount;
    },
    // Esc first clears the selection, then app.js takes over.
    clearSelection: function () {
      if (!selected) return false;
      closeDetail();
      return true;
    },
  };
})();
