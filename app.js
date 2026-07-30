/* ==============================================================
   MindMap Viewer — application logic
   ------------------------------------------------------------
   Three views share one page:
     - #graph      the force-directed map of every mind map (default)
     - #dashboard  a topic-grouped overview of every mind map
     - #viewer     the zoomable canvas for a single mind map
   Navigation is driven by location.hash — "list" for the dashboard,
   "map/<id>" for the viewer, anything else (including no hash) for the
   graph — so every view is deep-linkable and back/forward work.
   ============================================================== */
(function () {
  "use strict";

  // ---------------------------------------------------------------
  // Registry: each file in maps/ calls registerMindMap({...}) when
  // it loads. We load every file named in maps/manifest.js first,
  // then start the app once they've all settled.
  // ---------------------------------------------------------------
  window.MINDMAPS = [];
  window.registerMindMap = (m) => window.MINDMAPS.push(m);

  const files = window.MINDMAP_FILES || [];
  let remaining = files.length;
  if (remaining === 0) {
    start();
  } else {
    files.forEach((f) => {
      const s = document.createElement("script");
      s.src = "maps/" + f;
      s.onload = s.onerror = () => { if (--remaining === 0) start(); };
      document.head.appendChild(s);
    });
  }

  // ---------------------------------------------------------------
  // Topic normalisation — the source files use a few inconsistent
  // spellings for the same course (casing, "II" vs "2"). Group them
  // under one canonical label without touching the data files.
  // ---------------------------------------------------------------
  const TOPIC_ALIASES = {
    "fisica ii": "Fisica II",
    "fisica 2": "Fisica II",
    "fisica iii": "Fisica III",
    "fisica 3": "Fisica III",
    "struttura della materia": "Struttura della Materia",
    "meccanica quantistica": "Meccanica Quantistica",
  };
  const UNCATEGORIZED = "Senza categoria";
  const TOPIC_ORDER = ["Fisica II", "Fisica III", "Struttura della Materia", "Meccanica Quantistica"];
  // Validated categorical palette (dark-surface steps), assigned in
  // fixed order — never cycled or re-picked per topic.
  const TOPIC_COLORS = ["#3987e5", "#d95926", "#199e70", "#c98500", "#d55181", "#9085e9", "#e66767", "#008300"];
  const UNCATEGORIZED_COLOR = "#6b7180";

  function normalizeTopic(subject) {
    const s = (subject || "").trim();
    if (!s) return UNCATEGORIZED;
    return TOPIC_ALIASES[s.toLowerCase()] || s;
  }

  function sortTopics(names) {
    return names.slice().sort((a, b) => {
      if (a === UNCATEGORIZED) return 1;
      if (b === UNCATEGORIZED) return -1;
      const ia = TOPIC_ORDER.indexOf(a), ib = TOPIC_ORDER.indexOf(b);
      if (ia !== -1 && ib !== -1) return ia - ib;
      if (ia !== -1) return -1;
      if (ib !== -1) return 1;
      return a.localeCompare(b);
    });
  }

  // ---------------------------------------------------------------
  // App
  // ---------------------------------------------------------------
  function start() {
    const maps = window.MINDMAPS
      .map((m) => Object.assign(m, { _topic: normalizeTopic(m.subject) }))
      .sort((a, b) => (a.title || "").localeCompare(b.title || ""));
    const byId = new Map(maps.map((m) => [m.id, m]));

    const allTopics = sortTopics(Array.from(new Set(maps.map((m) => m._topic))));
    const topicColor = new Map();
    allTopics.forEach((t, i) => {
      topicColor.set(t, t === UNCATEGORIZED ? UNCATEGORIZED_COLOR : TOPIC_COLORS[i % TOPIC_COLORS.length]);
    });

    // ---- DOM ----
    const dashboardEl = document.getElementById("dashboard");
    const statsEl = document.getElementById("stats");
    const topicNavEl = document.getElementById("topicNav");
    const topicsEl = document.getElementById("topics");
    const viewerEl = document.getElementById("viewer");
    const viewerCanvasEl = document.getElementById("viewerCanvas");
    const backBtn = document.getElementById("backBtn");
    const crumbEl = document.getElementById("crumb");
    const searchEl = document.getElementById("search");
    const countEl = document.getElementById("count");
    const homeBtn = document.getElementById("homeBtn");
    const paletteOverlay = document.getElementById("paletteOverlay");
    const paletteInput = document.getElementById("paletteInput");
    const paletteResultsEl = document.getElementById("paletteResults");
    const graphEl = document.getElementById("graph");
    const viewGraphBtn = document.getElementById("viewGraphBtn");
    const viewListBtn = document.getElementById("viewListBtn");

    let activeId = null;
    let view = null;                            // "graph" | "list" | "map"

    window.MindMapGraph.init({
      maps: maps,
      sortTopics: sortTopics,
      matches: matches,
      topicColor: (t) => topicColor.get(t) || UNCATEGORIZED_COLOR,
      openMap: (id) => navigateToMap(id),
    });

    // ============================================================
    // Search
    // ============================================================
    function matches(m, q) {
      if (!q) return true;
      const hay = [m.title, m.subject, m._topic, m.description, (m.tags || []).join(" ")]
        .join(" ")
        .toLowerCase();
      return hay.includes(q.toLowerCase());
    }

    // The header count, shared by every view. `n` is the number of matches
    // when the caller already knows it, saving a second pass over `maps`.
    function renderCount(q, n) {
      if (!q) { countEl.textContent = maps.length + " mind maps"; return; }
      if (n == null) n = maps.filter((m) => matches(m, q)).length;
      countEl.textContent = n + " / " + maps.length;
    }

    // ============================================================
    // Dashboard
    // ============================================================
    function createCard(m, color) {
      const card = document.createElement("button");
      card.className = "card";
      card.style.setProperty("--card-accent", color);
      card.innerHTML = `
        <div class="title"></div>
        ${m.description ? '<div class="desc"></div>' : ""}
        ${(m.tags && m.tags.length) ? '<div class="tags"></div>' : ""}
      `;
      card.querySelector(".title").textContent = m.title || "(untitled)";
      if (m.description) card.querySelector(".desc").textContent = m.description;
      if (m.tags && m.tags.length) {
        const tagsEl = card.querySelector(".tags");
        m.tags.forEach((t) => {
          const tag = document.createElement("span");
          tag.className = "tag";
          tag.textContent = t;
          tagsEl.appendChild(tag);
        });
      }
      card.onclick = () => navigateToMap(m.id);
      return card;
    }

    function renderDashboard() {
      const q = searchEl.value.trim();
      const visible = maps.filter((m) => matches(m, q));

      renderCount(q, visible.length);

      // ---- stat tiles ----
      const visibleTopics = new Set(visible.map((m) => m._topic));
      const tagSet = new Set();
      visible.forEach((m) => (m.tags || []).forEach((t) => tagSet.add(t.toLowerCase())));
      statsEl.innerHTML = "";
      [
        [String(visible.length), q ? "Mind maps found" : "Mind maps"],
        [String(visibleTopics.size), "Topics"],
        [String(tagSet.size), "Tags"],
      ].forEach(([value, label]) => {
        const tile = document.createElement("div");
        tile.className = "stat-tile";
        tile.innerHTML = `<div class="value"></div><div class="label"></div>`;
        tile.querySelector(".value").textContent = value;
        tile.querySelector(".label").textContent = label;
        statsEl.appendChild(tile);
      });

      // ---- group by topic ----
      const groups = new Map();
      visible.forEach((m) => {
        if (!groups.has(m._topic)) groups.set(m._topic, []);
        groups.get(m._topic).push(m);
      });
      const topicsHere = sortTopics(Array.from(groups.keys()));

      // ---- topic quick-nav pills ----
      topicNavEl.innerHTML = "";
      if (topicsHere.length > 1) {
        topicsHere.forEach((topic) => {
          const pill = document.createElement("a");
          pill.className = "topic-pill";
          pill.href = "#topic-" + slug(topic);
          pill.innerHTML = `<span class="dot"></span><span class="name"></span><span class="n"></span>`;
          pill.querySelector(".dot").style.background = topicColor.get(topic);
          pill.querySelector(".name").textContent = topic;
          pill.querySelector(".n").textContent = groups.get(topic).length;
          topicNavEl.appendChild(pill);
        });
      }

      // ---- sections ----
      topicsEl.innerHTML = "";
      if (visible.length === 0) {
        const empty = document.createElement("div");
        empty.className = "empty";
        empty.textContent = "No mind maps match “" + q + "”.";
        topicsEl.appendChild(empty);
        return;
      }

      topicsHere.forEach((topic) => {
        const items = groups.get(topic);
        const color = topicColor.get(topic);
        const section = document.createElement("section");
        section.className = "topic-section";
        section.id = "topic-" + slug(topic);

        const header = document.createElement("div");
        header.className = "topic-header";
        header.innerHTML = `<span class="dot"></span><h2></h2><span class="n"></span>`;
        header.querySelector(".dot").style.background = color;
        header.querySelector("h2").textContent = topic;
        header.querySelector(".n").textContent = items.length + (items.length === 1 ? " map" : " maps");
        section.appendChild(header);

        const grid = document.createElement("div");
        grid.className = "map-grid";
        items.forEach((m) => grid.appendChild(createCard(m, color)));
        section.appendChild(grid);

        topicsEl.appendChild(section);
      });
    }

    function slug(s) {
      return s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
    }

    // ============================================================
    // Mind-map canvas rendering (pan/zoom/tree layout)
    // ============================================================
    let zoom = 1;
    let stage = null, canvasEl = null, mapW = 0, mapH = 0, rootCx = 0, rootCy = 0, zoomLabel = null;
    let pendingMathMap = null; // a map shown before KaTeX finished loading

    function applyZoomStyles() {
      if (!canvasEl || !stage) return;
      canvasEl.style.transform = "scale(" + zoom + ")";
      stage.style.width = mapW * zoom + "px";
      stage.style.height = mapH * zoom + "px";
    }
    function updateZoomLabel() {
      if (zoomLabel) zoomLabel.textContent = Math.round(zoom * 100) + "%";
    }
    function centerRoot() {
      if (!stage) return;
      viewerCanvasEl.scrollLeft = rootCx * zoom + stage.offsetLeft - viewerCanvasEl.clientWidth / 2;
      viewerCanvasEl.scrollTop = rootCy * zoom + stage.offsetTop - viewerCanvasEl.clientHeight / 2;
    }
    // Zoom to z, keeping the point under (clientX, clientY) — or the viewport centre — fixed.
    function zoomTo(z, clientX, clientY) {
      if (!stage) return;
      const rect = viewerCanvasEl.getBoundingClientRect();
      const ax = clientX == null ? viewerCanvasEl.clientWidth / 2 : clientX - rect.left;
      const ay = clientY == null ? viewerCanvasEl.clientHeight / 2 : clientY - rect.top;
      const sx = stage.offsetLeft, sy = stage.offsetTop;
      const cx = (viewerCanvasEl.scrollLeft + ax - sx) / zoom;
      const cy = (viewerCanvasEl.scrollTop + ay - sy) / zoom;
      zoom = Math.min(2.5, Math.max(0.3, z));
      applyZoomStyles();
      viewerCanvasEl.scrollLeft = cx * zoom + sx - ax;
      viewerCanvasEl.scrollTop = cy * zoom + sy - ay;
      updateZoomLabel();
    }
    function buildZoomControls() {
      const box = document.createElement("div");
      box.className = "zoom-controls";
      const mk = (txt, title, fn) => {
        const b = document.createElement("button");
        b.type = "button";
        b.textContent = txt;
        b.title = title;
        b.addEventListener("click", (e) => { e.stopPropagation(); fn(); });
        return b;
      };
      zoomLabel = document.createElement("span");
      zoomLabel.className = "zoom-label";
      box.appendChild(mk("−", "Zoom out", () => zoomTo(zoom / 1.2)));
      box.appendChild(zoomLabel);
      box.appendChild(mk("+", "Zoom in", () => zoomTo(zoom * 1.2)));
      box.appendChild(mk("⤢", "Reset zoom", () => {
        zoom = 1; applyZoomStyles(); centerRoot(); updateZoomLabel();
      }));
      updateZoomLabel();
      return box;
    }

    // Ctrl/⌘ + wheel (and trackpad pinch) zooms toward the cursor.
    viewerCanvasEl.addEventListener("wheel", (e) => {
      if (!(e.ctrlKey || e.metaKey) || !stage) return;
      e.preventDefault();
      zoomTo(zoom * (e.deltaY < 0 ? 1.1 : 1 / 1.1), e.clientX, e.clientY);
    }, { passive: false });

    // ---- click-and-drag panning ----
    // A plain left-click-drag on empty canvas space scrolls the viewer.
    // Dragging must not trigger a node's expand/collapse click, so once
    // the pointer has actually moved we swallow the click that follows.
    let panState = null;
    let suppressNextClick = false;
    viewerCanvasEl.addEventListener("mousedown", (e) => {
      if (e.button !== 0 || !stage || e.target.closest(".zoom-controls")) return;
      e.preventDefault(); // avoid text selection / ghost drag image
      panState = {
        startX: e.clientX,
        startY: e.clientY,
        startScrollLeft: viewerCanvasEl.scrollLeft,
        startScrollTop: viewerCanvasEl.scrollTop,
        moved: false,
      };
    });
    window.addEventListener("mousemove", (e) => {
      if (!panState) return;
      const dx = e.clientX - panState.startX;
      const dy = e.clientY - panState.startY;
      if (!panState.moved && Math.hypot(dx, dy) > 4) {
        panState.moved = true;
        viewerCanvasEl.classList.add("panning");
      }
      if (panState.moved) {
        viewerCanvasEl.scrollLeft = panState.startScrollLeft - dx;
        viewerCanvasEl.scrollTop = panState.startScrollTop - dy;
      }
    });
    window.addEventListener("mouseup", () => {
      if (panState && panState.moved) {
        viewerCanvasEl.classList.remove("panning");
        suppressNextClick = true;
      }
      panState = null;
    });
    // Capture phase: stop a drag-release from reaching a node's own click
    // handler (which would otherwise toggle it open/closed).
    viewerCanvasEl.addEventListener("click", (e) => {
      if (suppressNextClick) {
        suppressNextClick = false;
        e.stopPropagation();
        e.preventDefault();
      }
    }, true);

    // If KaTeX loads after a map was shown without math, re-render that map once.
    window.addEventListener("load", () => {
      if (pendingMathMap && window.renderMathInElement) renderMap(pendingMathMap, true);
    });

    const SVGNS = "http://www.w3.org/2000/svg";
    const H_GAP = 60;   // horizontal gap between a node and its children
    const V_GAP = 16;   // vertical gap between sibling rows
    const BRANCH = ["#6ea8fe", "#5fd0c8", "#8b7cf6", "#f6a96e", "#e07b9a", "#7ee0a1", "#e9c46a"];

    function renderMap(m, preserveView) {
      const prevL = viewerCanvasEl.scrollLeft, prevT = viewerCanvasEl.scrollTop;
      viewerCanvasEl.innerHTML = "";

      if (!m.root) {
        const msg = document.createElement("div");
        msg.className = "placeholder";
        msg.textContent = 'This map has no "root" node — check its data file.';
        viewerCanvasEl.appendChild(msg);
        return;
      }

      // ---- canvas + svg link layer ----
      const canvas = document.createElement("div");
      canvas.className = "map-canvas";
      const svg = document.createElementNS(SVGNS, "svg");
      svg.setAttribute("class", "links");
      canvas.appendChild(svg);
      const stageEl = document.createElement("div");
      stageEl.className = "map-stage";
      stageEl.appendChild(canvas);
      viewerCanvasEl.appendChild(stageEl);
      stage = stageEl;
      canvasEl = canvas;

      const root = m.root;
      const kids = root.children || [];
      const half = Math.ceil(kids.length / 2);
      const rightKids = kids.slice(0, half);   // first half fans out right
      const leftKids = kids.slice(half);        // rest fan out left

      const all = [];

      function makeEl(node, depth, color, isRoot) {
        const el = document.createElement("div");
        el.className = "mnode" + (isRoot ? " root" : "");
        const hasKids = node.children && node.children.length > 0;
        if (hasKids) el.classList.add("has-children");
        if (!isRoot && color) el.style.borderColor = color;

        if (hasKids) {
          const tg = document.createElement("span");
          tg.className = "toggle";
          tg.textContent = node._collapsed ? "▸" : "▾";
          el.appendChild(tg);
        }
        const lbl = document.createElement("span");
        lbl.textContent = node.label || "";
        el.appendChild(lbl);

        if (hasKids) {
          el.addEventListener("click", () => {
            node._collapsed = !node._collapsed;
            renderMap(m, true);
          });
        }
        node._el = el;
        node._color = color;
        node._depth = depth;
        canvas.appendChild(el);
        all.push(node);
        return el;
      }

      function build(node, depth, side, color) {
        makeEl(node, depth, color, false);
        node._side = side;
        if (node.children && !node._collapsed) {
          node.children.forEach((c) => build(c, depth + 1, side, color));
        }
      }

      makeEl(root, 0, null, true);
      root._side = "root";
      rightKids.forEach((c, i) => build(c, 1, "right", BRANCH[i % BRANCH.length]));
      leftKids.forEach((c, i) => build(c, 1, "left", BRANCH[(half + i) % BRANCH.length]));

      // Render math BEFORE measuring — KaTeX changes node widths.
      pendingMathMap = typeset(canvas) ? null : m;

      // ---- vertical packing: each leaf gets a row, parents centre on kids ----
      function pack(list) {
        let cursor = 0;
        (function assign(arr) {
          arr.forEach((node) => {
            const h = node._el.offsetHeight;
            if (!node.children || node._collapsed || node.children.length === 0) {
              node._y = cursor + h / 2;
              cursor += h + V_GAP;
            } else {
              assign(node.children);
              const cs = node.children;
              node._y = (cs[0]._y + cs[cs.length - 1]._y) / 2;
            }
          });
        })(list);
        return cursor > 0 ? cursor - V_GAP : 0; // drop the trailing gap after the last row
      }
      function shiftY(list, dy) {
        (function walk(arr) {
          arr.forEach((n) => {
            n._y += dy;
            if (n.children && !n._collapsed) walk(n.children);
          });
        })(list);
      }

      const rH = pack(rightKids);
      const lH = pack(leftKids);
      const rootH = root._el.offsetHeight;
      const C = Math.max(rH, lH, rootH) / 2;
      shiftY(rightKids, C - rH / 2);
      shiftY(leftKids, C - lH / 2);
      root._y = C;

      // ---- horizontal placement (x = left edge of the pill) ----
      function placeX(node, side) {
        if (!node.children || node._collapsed) return;
        node.children.forEach((c) => {
          const cw = c._el.offsetWidth;
          c._x = side === "right"
            ? node._x + node._el.offsetWidth + H_GAP
            : node._x - H_GAP - cw;
          placeX(c, side);
        });
      }
      root._x = 0;
      const rootW = root._el.offsetWidth;
      rightKids.forEach((c) => { c._x = rootW + H_GAP; placeX(c, "right"); });
      leftKids.forEach((c) => { c._x = -H_GAP - c._el.offsetWidth; placeX(c, "left"); });

      // ---- normalise to positive coordinates ----
      const PAD = 48;
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      all.forEach((n) => {
        const w = n._el.offsetWidth, h = n._el.offsetHeight;
        n._h = h; // cache so the write pass below doesn't force a reflow per node
        minX = Math.min(minX, n._x);
        maxX = Math.max(maxX, n._x + w);
        minY = Math.min(minY, n._y - h / 2);
        maxY = Math.max(maxY, n._y + h / 2);
      });
      const offX = PAD - minX, offY = PAD - minY;
      all.forEach((n) => {
        n._el.style.left = (n._x + offX) + "px";
        n._el.style.top = (n._y - n._h / 2 + offY) + "px";
      });
      const W = maxX - minX + PAD * 2;
      const Hh = maxY - minY + PAD * 2;
      canvas.style.width = W + "px";
      canvas.style.height = Hh + "px";
      svg.setAttribute("width", W);
      svg.setAttribute("height", Hh);
      svg.setAttribute("viewBox", "0 0 " + W + " " + Hh);

      // ---- draw curved branch links ----
      all.forEach((p) => {
        if (!p.children || p._collapsed) return;
        const pw = p._el.offsetWidth;
        const sy = p._y + offY;
        p.children.forEach((c) => {
          const cw = c._el.offsetWidth;
          const ey = c._y + offY;
          const sx = c._side === "right" ? p._x + pw + offX : p._x + offX;
          const ex = c._side === "right" ? c._x + offX : c._x + cw + offX;
          const dx = ex - sx;
          const d = "M " + sx + " " + sy +
            " C " + (sx + dx * 0.5) + " " + sy + " " +
            (ex - dx * 0.5) + " " + ey + " " + ex + " " + ey;
          const path = document.createElementNS(SVGNS, "path");
          path.setAttribute("d", d);
          path.setAttribute("fill", "none");
          path.setAttribute("stroke", c._color || "#888");
          path.setAttribute("stroke-width", c._depth === 1 ? 3 : 2);
          path.setAttribute("stroke-linecap", "round");
          path.setAttribute("opacity", "0.9");
          svg.appendChild(path);
        });
      });

      // ---- expose to zoom, reveal, and centre the root ----
      mapW = W;
      mapH = Hh;
      rootCx = root._x + offX + rootW / 2;
      rootCy = root._y + offY;
      viewerCanvasEl.appendChild(buildZoomControls());
      canvas.classList.add("ready");
      applyZoomStyles();
      if (preserveView) {
        viewerCanvasEl.scrollLeft = prevL;
        viewerCanvasEl.scrollTop = prevT;
      } else {
        centerRoot();
      }
    }

    // Render any $…$ / $$…$$ LaTeX inside el using KaTeX.
    function typeset(el) {
      if (!window.renderMathInElement) return false; // CDN not loaded yet (or offline)
      window.renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false },
          { left: "\\(", right: "\\)", display: false },
          { left: "\\[", right: "\\]", display: true },
        ],
        throwOnError: false,
      });
      return true;
    }

    // ============================================================
    // View switching + hash-based routing (deep-linkable, back/forward)
    // ============================================================
    // Reveals one section, hides the others and syncs the header switch.
    // The single place that knows which view is on screen; "map" keeps the
    // switch as-is, since a map is opened *from* either of the other views.
    const SECTIONS = { graph: graphEl, list: dashboardEl, map: viewerEl };
    function showView(name) {
      view = name;
      Object.keys(SECTIONS).forEach((k) => { SECTIONS[k].hidden = k !== name; });
      if (name === "graph") window.MindMapGraph.resume();
      else window.MindMapGraph.pause();
      if (name !== "map") {
        viewGraphBtn.classList.toggle("active", name === "graph");
        viewListBtn.classList.toggle("active", name === "list");
      }
    }

    function showDashboardView() {
      activeId = null;
      showView("list");
      document.title = "MindMap Viewer";
      renderDashboard();
    }

    function showGraphView() {
      activeId = null;
      showView("graph");
      document.title = "Graph — MindMap Viewer";
      const q = searchEl.value.trim();
      window.MindMapGraph.setQuery(q);
      renderCount(q);
    }

    function showMapView(m) {
      activeId = m.id;
      showView("map");
      crumbEl.innerHTML = "";
      const topicSpan = document.createElement("span");
      topicSpan.textContent = m._topic;
      const sep = document.createTextNode(" / ");
      const titleB = document.createElement("b");
      titleB.textContent = m.title || "(untitled)";
      crumbEl.append(topicSpan, sep, titleB);
      document.title = (m.title || "Mind map") + " — MindMap Viewer";
      renderMap(m, false);
    }

    // Setting an unchanged hash fires no "hashchange", so re-route by hand.
    // Compared raw (still percent-encoded) so ids needing escapes still match.
    function goTo(hash) {
      if (location.hash.replace(/^#\/?/, "") === hash) onHashChange();
      else location.hash = hash;
    }
    function navigateToMap(id) {
      goTo("map/" + encodeURIComponent(id));
    }

    // Graph is the default landing view: any hash other than "list" or
    // "map/<id>" (including no hash at all) shows it.
    function onHashChange() {
      const h = decodeURIComponent(location.hash.replace(/^#\/?/, ""));
      if (h === "list") { showDashboardView(); return; }
      const m = h.startsWith("map/") ? byId.get(h.slice(4)) : null;
      if (m) showMapView(m);
      else showGraphView();
    }
    window.addEventListener("hashchange", onHashChange);

    homeBtn.addEventListener("click", () => goTo(""));
    backBtn.addEventListener("click", () => goTo("list"));
    viewGraphBtn.addEventListener("click", () => goTo("graph"));
    viewListBtn.addEventListener("click", () => goTo("list"));

    // ============================================================
    // Search + keyboard shortcuts
    // ============================================================
    searchEl.addEventListener("input", () => {
      const q = searchEl.value.trim();
      // The graph filters in place, so typing keeps it open.
      if (view === "graph") {
        renderCount(q, window.MindMapGraph.setQuery(q));
        return;
      }
      // Otherwise typing always searches the dashboard, even if a map is open.
      if (activeId !== null) {
        activeId = null;
        showView("list");
        history.replaceState(null, "", "#list");
      }
      renderDashboard();
    });

    document.addEventListener("keydown", (e) => {
      if (!paletteOverlay.hidden) return; // palette owns the keyboard while open
      if (e.key === "Escape") {
        if (view === "graph" && window.MindMapGraph.clearSelection()) return;
        if (activeId !== null) { backBtn.click(); return; }
        if (searchEl.value) { searchEl.value = ""; renderDashboard(); }
        searchEl.blur();
        return;
      }
      if (e.key === "/" && document.activeElement !== searchEl) {
        e.preventDefault();
        searchEl.focus();
      }
    });

    // ============================================================
    // Command palette (Ctrl+K) — jump to any mind map
    // ============================================================
    let paletteResults = [];
    let paletteIndex = 0;
    let paletteReturnFocus = null;

    function renderPaletteResults() {
      const q = paletteInput.value.trim();
      paletteResults = (q ? maps.filter((m) => matches(m, q)) : maps).slice(0, 50);
      paletteIndex = 0;
      paletteResultsEl.innerHTML = "";

      if (paletteResults.length === 0) {
        const empty = document.createElement("div");
        empty.className = "palette-empty";
        empty.textContent = "No mind maps found";
        paletteResultsEl.appendChild(empty);
        return;
      }

      paletteResults.forEach((m, i) => {
        const item = document.createElement("button");
        item.className = "palette-item" + (i === 0 ? " active" : "");
        item.innerHTML = `
          <div class="title"><span class="dot"></span><span class="t"></span></div>
          ${m.description ? '<div class="desc"></div>' : ""}
        `;
        item.querySelector(".dot").style.background = topicColor.get(m._topic) || UNCATEGORIZED_COLOR;
        item.querySelector(".t").textContent = m.title || "(untitled)";
        if (m.description) item.querySelector(".desc").textContent = m.description;
        item.addEventListener("mouseenter", () => setPaletteIndex(i));
        item.addEventListener("click", () => confirmPaletteSelection());
        paletteResultsEl.appendChild(item);
      });
    }

    function setPaletteIndex(i) {
      const items = paletteResultsEl.querySelectorAll(".palette-item");
      if (items.length === 0) return;
      paletteIndex = (i + items.length) % items.length;
      items.forEach((el, idx) => el.classList.toggle("active", idx === paletteIndex));
      items[paletteIndex].scrollIntoView({ block: "nearest" });
    }

    function confirmPaletteSelection() {
      const m = paletteResults[paletteIndex];
      if (!m) return;
      closePalette();
      navigateToMap(m.id);
    }

    function openPalette() {
      paletteReturnFocus = document.activeElement;
      paletteInput.value = "";
      paletteOverlay.hidden = false;
      renderPaletteResults();
      paletteInput.focus();
    }

    function closePalette() {
      paletteOverlay.hidden = true;
      if (paletteReturnFocus && paletteReturnFocus.focus) paletteReturnFocus.focus();
      paletteReturnFocus = null;
    }

    paletteInput.addEventListener("input", renderPaletteResults);
    paletteOverlay.addEventListener("mousedown", (e) => {
      if (e.target === paletteOverlay) closePalette();
    });

    document.addEventListener("keydown", (e) => {
      if (e.ctrlKey && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (paletteOverlay.hidden) openPalette();
        else closePalette();
        return;
      }
      if (paletteOverlay.hidden) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closePalette();
      } else if (e.key === "ArrowDown" || (e.ctrlKey && e.key.toLowerCase() === "n")) {
        e.preventDefault();
        setPaletteIndex(paletteIndex + 1);
      } else if (e.key === "ArrowUp" || (e.ctrlKey && e.key.toLowerCase() === "p")) {
        e.preventDefault();
        setPaletteIndex(paletteIndex - 1);
      } else if (e.key === "Enter") {
        e.preventDefault();
        confirmPaletteSelection();
      }
    });

    // ---- go ----
    onHashChange();
  }
})();
