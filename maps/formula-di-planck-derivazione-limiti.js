/* Generated from: Formula di Planck - derivazione e limiti classico-quantistico */
registerMindMap({
  id: "formula-di-planck-derivazione-limiti",
  title: "Formula di Planck — derivazione e limiti classico-quantistico",
  subject: "Fisica III",
  description: "Dalla crisi di Rayleigh-Jeans alla legge di Planck, con i limiti $h\\nu \\ll kT$ e $h\\nu \\gg kT$ e le leggi derivate.",
  tags: ["corpo nero", "Planck", "catastrofe ultravioletta", "Rayleigh-Jeans", "Wien", "Stefan-Boltzmann"],
  root: {
    label: "Formula di Planck (1900)",
    children: [
      { label: "Problema classico: Rayleigh-Jeans", children: [
        { label: "Principio di equipartizione" },
        { label: "Energia media per modo $\\langle E \\rangle = kT$", children: [
          { label: "Indipendente dalla frequenza" },
        ] },
        { label: "Catastrofe ultravioletta", children: [
          { label: "Divergenza per $\\nu \\to \\infty$ ($\\lambda \\to 0$)" },
          { label: "Smentita dall'esperimento" },
        ] },
      ] },
      { label: "Ipotesi dei quanti", children: [
        { label: "Oscillatori nelle pareti della cavità" },
        { label: "Scambio di energia non continuo" },
        { label: "$\\Delta E = h\\nu$" },
        { label: "$E_n = n h \\nu$" },
      ] },
      { label: "Derivazione", children: [
        { label: "Statistica di Boltzmann su livelli discreti", children: [
          { label: "$p(E_n) \\propto e^{-n h\\nu / kT}$" },
          { label: "Sommatoria al posto dell'integrale" },
          { label: "Serie geometrica" },
        ] },
        { label: "Energia media", children: [
          { label: "$\\langle E \\rangle = \\frac{\\sum_n n h\\nu\\, e^{-n h\\nu/kT}}{\\sum_n e^{-n h\\nu/kT}}$" },
          { label: "$\\langle E \\rangle = \\frac{h\\nu}{e^{h\\nu/kT} - 1}$" },
        ] },
        { label: "Densità dei modi (da Rayleigh-Jeans)", children: [
          { label: "$G(\\nu)\\,d\\nu = \\frac{8\\pi\\nu^2}{c^3}\\,d\\nu$" },
        ] },
        { label: "Legge di Planck", children: [
          { label: "$U_\\nu\\,d\\nu = \\frac{8\\pi\\nu^2}{c^3}\\frac{h\\nu}{e^{h\\nu/kT}-1}\\,d\\nu$" },
          { label: "In $\\lambda$: $U_\\lambda\\,d\\lambda = \\frac{8\\pi h c}{\\lambda^5}\\frac{1}{e^{hc/\\lambda kT}-1}\\,d\\lambda$" },
        ] },
      ] },
      { label: "Limite classico $h\\nu \\ll kT$", children: [
        { label: "Taylor $e^x \\approx 1 + x$" },
        { label: "$\\frac{1}{e^{h\\nu/kT}-1} \\approx \\frac{kT}{h\\nu}$" },
        { label: "$U_\\nu\\,d\\nu \\approx \\frac{8\\pi\\nu^2}{c^3} kT\\,d\\nu$ (Rayleigh-Jeans)" },
        { label: "Classico = caso particolare del quantistico" },
      ] },
      { label: "Limite quantistico $h\\nu \\gg kT$", children: [
        { label: "Il $-1$ è trascurabile" },
        { label: "$U_\\nu\\,d\\nu \\approx \\frac{8\\pi h \\nu^3}{c^3} e^{-h\\nu/kT}\\,d\\nu$" },
        { label: "Densità di energia $\\to 0$" },
        { label: "Spegnimento dei modi UV" },
      ] },
      { label: "Leggi derivate", children: [
        { label: "Integrazione su $\\nu$ → Stefan-Boltzmann", children: [
          { label: "$R \\propto T^4$" },
        ] },
        { label: "Massimo della curva → spostamento di Wien", children: [
          { label: "$\\lambda_{max} T = \\text{cost}$" },
        ] },
      ] },
      { label: "Significato", children: [
        { label: "Energia granulare, costante $h$" },
        { label: "Apre a effetto fotoelettrico" },
        { label: "Apre a calore specifico dei solidi" },
      ] },
    ],
  },
});
