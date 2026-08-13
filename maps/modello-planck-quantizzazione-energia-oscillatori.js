/* Generated from: Modello di Planck - quantizzazione dell'energia degli oscillatori */
registerMindMap({
  id: "modello-planck-quantizzazione-energia-oscillatori",
  title: "Modello di Planck — quantizzazione dell'energia degli oscillatori",
  subject: "Fisica III",
  description: "Ipotesi dei quanti, energia media di Planck, legge del corpo nero e limite classico di Rayleigh-Jeans.",
  tags: ["corpo nero", "quanti", "Planck", "catastrofe ultravioletta", "Boltzmann"],
  root: {
    label: "Modello di Planck (1900)",
    children: [
      { label: "Contesto", children: [
        { label: "Nascita della meccanica quantistica" },
        { label: "Risolve la catastrofe ultravioletta" },
        { label: "Fallimento di Rayleigh-Jeans" },
        { label: "Abbandono dello scambio continuo di energia" },
      ] },
      { label: "Ipotesi dei quanti", children: [
        { label: "Oscillatori armonici nelle pareti della cavità" },
        { label: "Scambio solo in quantità discrete = quanti" },
        { label: "Proporzionalità alla frequenza", children: [
          { label: "$\\Delta E = h\\nu$" },
          { label: "$h$ = costante universale di Planck" },
        ] },
        { label: "Livelli energetici discreti", children: [
          { label: "$E_n = n h \\nu$" },
          { label: "$n = 0, 1, 2, \\dots$ (multipli interi)" },
        ] },
      ] },
      { label: "Energia media dell'oscillatore", children: [
        { label: "Previsione classica", children: [
          { label: "Teorema di equipartizione" },
          { label: "$\\langle E \\rangle = kT$, costante" },
        ] },
        { label: "Calcolo di Planck", children: [
          { label: "Distribuzione di Boltzmann su livelli discreti" },
          { label: "$p(E_n) = \\frac{1}{kT} e^{-\\frac{n h \\nu}{kT}}$" },
          { label: "$\\langle E \\rangle = \\frac{\\sum E_n p(E_n)}{\\sum p(E_n)}$" },
          { label: "Sommatoria al posto dell'integrale" },
          { label: "Serie geometrica" },
        ] },
        { label: "Risultato", children: [
          { label: "$\\langle E \\rangle = \\frac{h\\nu}{e^{\\frac{h\\nu}{kT}} - 1}$" },
          { label: "Dipende dalla frequenza" },
        ] },
      ] },
      { label: "Conseguenze sullo spettro", children: [
        { label: "Risoluzione della catastrofe", children: [
          { label: "$\\langle E \\rangle \\to 0$ per $h\\nu \\gg kT$" },
          { label: "Spegne i modi ad alta frequenza" },
          { label: "Nessuna divergenza della densità di energia" },
        ] },
        { label: "Legge di Planck", children: [
          { label: "Densità dei modi $G(\\nu) \\propto \\nu^2$" },
          { label: "$U_\\nu\\,d\\nu = \\frac{8\\pi\\nu^2}{c^3}\\frac{h\\nu}{e^{\\frac{h\\nu}{kT}}-1}\\,d\\nu$" },
          { label: "Accordo perfetto con i dati sperimentali" },
        ] },
        { label: "Limite classico", children: [
          { label: "$h\\nu \\ll kT$: basse frequenze o alte $T$" },
          { label: "Taylor $e^x \\approx 1 + x$" },
          { label: "$\\langle E \\rangle \\to kT$" },
          { label: "Si riottiene Rayleigh-Jeans" },
        ] },
      ] },
      { label: "Significato", children: [
        { label: "Natura granulare dell'energia" },
        { label: "Prima ipotesi quantistica" },
      ] },
    ],
  },
});
