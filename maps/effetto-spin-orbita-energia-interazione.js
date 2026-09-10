/* Generated from: Effetto spin-orbita - energia di interazione */
registerMindMap({
  id: "effetto-spin-orbita-energia-interazione",
  title: "Effetto spin-orbita — energia di interazione",
  subject: "Fisica III",
  description: "Interazione tra spin dell'elettrone e campo magnetico generato dal moto orbitale: origine della struttura fine.",
  tags: ["spin-orbita", "struttura fine", "momento magnetico", "atomo"],
  root: {
    label: "Effetto spin-orbita",
    children: [
      { label: "Natura del fenomeno", children: [
        { label: "Interazione magnetica interna all'atomo" },
        { label: "Accoppia spin $\\vec{S}$ e moto orbitale $\\vec{L}$" },
        { label: "Responsabile di parte della struttura fine" },
        { label: "Rompe le degenerazioni dei livelli di Bohr" },
      ] },
      { label: "Sistema di riferimento dell'elettrone", children: [
        { label: "Elettrone fermo, ruota su sé stesso → $\\vec{\\mu_s}$" },
        { label: "Nucleo $+Ze$ sembra orbitare attorno all'elettrone" },
        { label: "Corrente equivalente", children: [
          { label: "$i = Ze/T$, con $T = 2\\pi r / v$" },
          { label: "$i = \\dfrac{Zev}{2\\pi r}$" },
        ] },
      ] },
      { label: "Campo magnetico visto dall'elettrone", children: [
        { label: "Legge di Biot-Savart (centro di una spira)" },
        { label: "$B = \\dfrac{\\mu_0 i}{2r} = \\dfrac{\\mu_0 Zev}{4\\pi r^2}$" },
        { label: "Sostituzione $v = L/(mr)$ da $L = mvr$" },
        { label: "$\\vec{B} = \\dfrac{\\mu_0}{4\\pi}\\dfrac{Ze\\vec{L}}{m r^{3}}$" },
        { label: "$\\vec{B} \\propto \\vec{L}$" },
      ] },
      { label: "Energia di interazione", children: [
        { label: "Energia di orientazione: $E_{so} = -\\vec{\\mu_s}\\cdot\\vec{B}$" },
        { label: "$\\vec{\\mu_s} = -g_s \\dfrac{\\mu_B}{\\hbar}\\vec{S}$", children: [
          { label: "$\\mu_B$: magnetone di Bohr" },
          { label: "$g_s \\approx 2$: fattore di Landé di spin" },
        ] },
        { label: "Forma finale: $E_{so} = a\\,\\vec{S}\\cdot\\vec{L}$" },
        { label: "Costante $a$", children: [
          { label: "Raggruppa massa, carica, $\\mu_0$, $\\hbar$" },
          { label: "Contiene la dipendenza $r^{-3}$" },
        ] },
      ] },
      { label: "Conseguenze", children: [
        { label: "Energia non dipende più solo da $n$" },
        { label: "Dipende dall'orientazione relativa di $\\vec{S}$ e $\\vec{L}$" },
        { label: "$\\vec{S}\\cdot\\vec{L}$ diverso se paralleli o antiparalleli" },
        { label: "Ogni livello si scinde in sottolivelli" },
        { label: "Righe spettrali \"singole\" → più componenti vicine" },
      ] },
    ],
  },
});
