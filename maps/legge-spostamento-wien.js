/* Generated from: Legge dello spostamento di Wien */
registerMindMap({
  id: "legge-spostamento-wien",
  title: "Legge dello spostamento di Wien",
  subject: "Fisica III",
  description: "Posizione del massimo dello spettro di corpo nero: enunciato, derivazione da Planck e applicazioni.",
  tags: ["corpo nero", "radiazione", "Planck", "astrofisica"],
  root: {
    label: "Legge di Wien",
    children: [
      { label: "Enunciato", children: [
        { label: "Wien, 1893" },
        { label: "$\\lambda_{\\max} T = b$" },
        { label: "$\\lambda_{\\max}$ inversamente $\\propto T$" },
        { label: "$T$ assoluta (K)" },
        { label: "$b \\approx 2{,}8978 \\cdot 10^{-3}\\ \\mathrm{m\\,K}$" },
      ] },
      { label: "Lettura geometrica", children: [
        { label: "Massimi delle curve nel piano $(\\lambda, R_\\lambda)$" },
        { label: "Giacciono su un'iperbole" },
      ] },
      { label: "\"Spostamento\"", children: [
        { label: "$T$ cresce", children: [
          { label: "$\\lambda_{\\max}$ diminuisce" },
          { label: "Verso alte frequenze/energie" },
          { label: "Infrarosso → rosso → giallo → bianco/azzurro" },
        ] },
        { label: "$T$ cala", children: [
          { label: "$\\lambda_{\\max}$ cresce" },
          { label: "Verso rosso/infrarosso" },
        ] },
      ] },
      { label: "Derivazione da Planck", children: [
        { label: "Legge fenomenologica, poi rigorosa" },
        { label: "$U_\\lambda d\\lambda = \\frac{8\\pi hc}{\\lambda^5}\\frac{1}{e^{hc/\\lambda kT}-1} d\\lambda$" },
        { label: "Condizione di massimo: $\\frac{d}{d\\lambda}U_\\lambda = 0$" },
        { label: "Sostituzione $x = \\frac{hc}{\\lambda k T}$" },
        { label: "Equazione trascendente $x = 5(1-e^{-x})$" },
        { label: "Soluzione numerica $\\bar{x} \\approx 4{,}9651$" },
        { label: "$\\lambda_{\\max} T = \\frac{hc}{4{,}9651\\,k}$" },
      ] },
      { label: "Applicazioni", children: [
        { label: "Temperatura superficiale delle stelle" },
        { label: "Temperatura di colore", children: [
          { label: "Colore = indicatore di $T$" },
        ] },
        { label: "Curva universale di corpo nero", children: [
          { label: "Riscalamento con la variabile $\\lambda T$" },
        ] },
      ] },
    ],
  },
});
