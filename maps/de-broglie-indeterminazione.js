/* Generated from: De Broglie, interferenza e diffrazione con elettroni, il principio di indeterminazione.md */
registerMindMap({
  id: "de-broglie-indeterminazione",
  title: "De Broglie, interferenza con elettroni, indeterminazione",
  subject: "Meccanica quantistica",
  description: "Onde di materia, doppia fenditura con elettroni e principio di indeterminazione",
  tags: ["de Broglie", "dualismo onda-particella", "Heisenberg", "diffrazione"],
  root: {
    label: "Onde di materia e indeterminazione",
    children: [
      { label: "De Broglie (1923)", children: [
        { label: "Materia descritta come onde?", children: [
          { label: "Dopo Maxwell: EM = onde" },
          { label: "Einstein, Compton: comportamento corpuscolare" },
          { label: "Osservazione di una particella alla volta" },
        ] },
        { label: "Onda $\\exp(i\\vec{k}\\cdot\\vec{x} - i\\omega t)$", children: [
          { label: "Invariante di Lorentz" },
          { label: "$(\\omega, \\vec{k})$ tetra-vettore ↔ $(E, \\vec{p})$" },
        ] },
        { label: "Fotone: $|\\vec{p}| = \\frac{E}{c} = \\frac{h\\nu}{c} = \\frac{h}{\\lambda} = \\hbar|\\vec{k}|$" },
        { label: "Estensione a ogni particella", children: [
          { label: "$\\vec{k} = \\vec{p}/\\hbar$" },
          { label: "$\\lambda = h/|\\vec{p}|$" },
        ] },
      ] },
      { label: "Esempi numerici", children: [
        { label: "Elettrone non relativistico", children: [
          { label: "$m_e = 511\\ \\text{keV}$, $E = p^2/2m_e$" },
          { label: "$\\lambda = h/\\sqrt{2m_eE} = 12.3/\\sqrt{V}\\ \\text{Å}$" },
          { label: "Confrontabile con raggi X e passo reticolare ($\\sim 1\\ \\text{Å}$)" },
        ] },
        { label: "Neutroni termici", children: [
          { label: "$\\lambda = h/\\sqrt{2m_n\\cdot\\tfrac{3}{2}k_BT} = 30/\\sqrt{T}\\ \\text{Å}$" },
        ] },
        { label: "Granello di polvere", children: [
          { label: "$10^{-10}\\ \\text{kg}$, $1\\ \\mu\\text{m}$, $1\\ \\text{mm/s}$" },
          { label: "$\\lambda = 6.6\\times10^{-11}\\ \\text{Å}$: non osservabile" },
        ] },
      ] },
      { label: "Davisson-Germer (1927)", children: [
        { label: "Fascio di elettroni su cristallo di nickel" },
        { label: "Atomi = sorgenti di onde → figura di interferenza" },
        { label: "Evidenza sperimentale di $\\lambda_{dB}$" },
      ] },
      { label: "Doppia fenditura con elettroni", children: [
        { label: "Anni '50; singolo elettrone: Merli, Missiroli, Pozzi (Bologna 1974)" },
        { label: "Osservazioni", children: [
          { label: "Elettrone arriva intero, carica non si diffonde" },
          { label: "Molti elettroni → figura di interferenza" },
          { label: "Arrivo casuale del singolo; figura = distribuzione di probabilità" },
          { label: "Chiudendo una fenditura: niente interferenza" },
          { label: "Cade il concetto di traiettoria → fine del determinismo" },
        ] },
        { label: "Stima del momento trasferito", children: [
          { label: "$p_y = p_x\\sin\\theta \\approx p_x\\frac{\\lambda}{d} \\approx \\frac{h}{d}$" },
          { label: "Primo zero di diffrazione a $\\theta \\approx \\lambda/d$" },
          { label: "Trasferimento dovuto all'interazione con lo schermo" },
        ] },
        { label: "Zeilinger (2003): fullerene $C_{60}$ diffratto" },
        { label: "Spin", children: [
          { label: "Analogo alle 2 polarizzazioni del fotone (momento angolare)" },
          { label: "Momento magnetico intrinseco, $\\pm\\hbar/2$ lungo una direzione" },
        ] },
      ] },
      { label: "Principio di indeterminazione", children: [
        { label: "Origine: misura di posizione e velocità simultanee" },
        { label: "Singola fenditura", children: [
          { label: "Primo minimo a $\\theta = \\lambda/\\Delta y$" },
          { label: "$\\Delta p_y \\approx p\\theta = p\\frac{\\lambda}{\\Delta y} = \\frac{h}{\\Delta y}$" },
          { label: "$\\Delta y\\,\\Delta p_y \\approx h$" },
        ] },
        { label: "Heisenberg", children: [
          { label: "Perturbazione dello strumento inclusa" },
          { label: "Stesso ordine di grandezza del fenomeno misurato" },
        ] },
        { label: "Attenzione alla distinzione", children: [
          { label: "Qui: prima momento, poi posizione (Δt trascurabile)" },
          { label: "Testi: precisione simultanea di $y$ e $p_y$" },
          { label: "Versione da operatori MQ ≠ questa derivazione" },
        ] },
        { label: "Stesso $p$ iniziale → posizioni finali diverse: traiettoria impredicibile" },
      ] },
    ],
  },
});
