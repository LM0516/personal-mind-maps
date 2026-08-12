/* Generated from: Modello di Rayleigh-Jeans — derivazione classica */
registerMindMap({
  id: "modello-rayleigh-jeans-derivazione-classica",
  title: "Modello di Rayleigh-Jeans — derivazione classica",
  subject: "Fisica III",
  description: "Derivazione classica della legge del corpo nero in cavità isoterma, densità dei modi e catastrofe ultravioletta.",
  tags: ["corpo nero", "Rayleigh-Jeans", "catastrofe ultravioletta", "equipartizione"],
  root: {
    label: "Modello di Rayleigh-Jeans",
    children: [
      { label: "Impostazione", children: [
        { label: "Cavità cubica di lato $L$" },
        { label: "Pareti conduttrici a $T$ costante" },
        { label: "Radiazione termica = onde EM (Maxwell)" },
        { label: "Condizione al contorno $\\vec{E} = 0$ sulle pareti" },
        { label: "Onde stazionarie $\\Rightarrow$ frequenze discrete" },
      ] },
      { label: "Frequenze permesse", children: [
        { label: "$\\nu = \\frac{c}{2L}\\sqrt{n_1^2+n_2^2+n_3^2}$" },
        { label: "$n_1, n_2, n_3$ interi positivi" },
        { label: "Ogni terna = un modo di oscillazione" },
      ] },
      { label: "Conteggio dei modi", children: [
        { label: "Spazio cartesiano $(n_1,n_2,n_3)$" },
        { label: "Solo ottante positivo ($1/8$ di sfera)" },
        { label: "Raggio $R = \\frac{2L}{c}\\nu$" },
        { label: "Guscio sferico tra $R$ e $R+dR$" },
        { label: "Fattore 2: due polarizzazioni trasversali" },
        { label: "$G(\\nu)\\,d\\nu = \\frac{8\\pi\\nu^2}{c^3}\\,d\\nu$" },
        { label: "Risultato corretto, ripreso da Planck" },
      ] },
      { label: "Energia per modo (errore fatale)", children: [
        { label: "Meccanica statistica classica" },
        { label: "Teorema di equipartizione" },
        { label: "Energia media $= kT$ per grado di libertà" },
        { label: "Scambio di energia continuo" },
      ] },
      { label: "Legge di Rayleigh-Jeans", children: [
        { label: "$U_\\nu\\,d\\nu = \\frac{8\\pi\\nu^2}{c^3}kT\\,d\\nu$" },
        { label: "$U_\\lambda\\,d\\lambda = \\frac{8\\pi}{\\lambda^4}kT\\,d\\lambda$" },
      ] },
      { label: "Confronto con l'esperimento", children: [
        { label: "Divergenza per $\\nu \\to \\infty$, $\\lambda \\to 0$" },
        { label: "Catastrofe ultravioletta", children: [
          { label: "Nessun massimo previsto" },
          { label: "Dati: energia $\\to 0$ per $\\lambda$ piccole" },
        ] },
        { label: "Validità nel limite classico", children: [
          { label: "Basse frequenze" },
          { label: "Alte temperature" },
        ] },
      ] },
      { label: "Soluzione di Planck", children: [
        { label: "Abbandono dello scambio continuo" },
        { label: "Quanti di energia $E = n h \\nu$" },
      ] },
    ],
  },
});
