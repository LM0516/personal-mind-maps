/* Generated from: Derivazione delle statistiche quantistiche - Fermi-Dirac e Bose-Einstein */
registerMindMap({
  id: "derivazione-statistiche-quantistiche",
  title: "Derivazione delle statistiche quantistiche",
  subject: "Struttura della materia",
  description:
    "Da Z_gc all'occupazione media: Fermi-Dirac, Bose-Einstein e limite classico.",
  tags: [
    "fermi-dirac",
    "bose-einstein",
    "grancanonico",
    "occupazione media",
    "maxwell-boltzmann",
  ],
  root: {
    label: "Statistiche quantistiche",
    children: [
      {
        label: "Punto di partenza",
        children: [
          { label: "Formalismo grancanonico" },
          { label: "Non interagenti" },
          { label: "$E = \\sum_\\alpha n_\\alpha \\epsilon_\\alpha$" },
          { label: "$Z_{gc}=\\prod_\\alpha \\sum_n (e^{-\\beta(\\epsilon_\\alpha-\\mu)})^n$" },
        ],
      },
      {
        label: "Occupazione media",
        children: [
          { label: "$\\langle N\\rangle = \\sum_\\alpha \\langle n_\\alpha\\rangle$" },
          { label: "$\\langle n_\\alpha\\rangle = \\frac{1}{\\beta}\\partial_\\mu \\log\\sum_n(\\ldots)$" },
        ],
      },
      {
        label: "Fermi-Dirac",
        children: [
          { label: "Pauli: $n=0,1$" },
          { label: "Somma $=1+e^{-\\beta(\\epsilon_\\alpha-\\mu)}$" },
          { label: "$f^{FD}=\\frac{1}{e^{\\beta(\\epsilon-\\mu)}+1}$" },
        ],
      },
      {
        label: "Bose-Einstein",
        children: [
          { label: "$n=0,1,2,\\dots,\\infty$" },
          { label: "Serie geometrica ($\\epsilon_\\alpha>\\mu$)" },
          { label: "$f^{BE}=\\frac{1}{e^{\\beta(\\epsilon-\\mu)}-1}$" },
        ],
      },
      {
        label: "Limite classico",
        children: [
          { label: "$e^{\\beta(\\epsilon-\\mu)}\\gg 1$" },
          { label: "$\\pm 1$ trascurabile" },
          { label: "$\\langle n_\\alpha\\rangle \\approx e^{-\\beta(\\epsilon_\\alpha-\\mu)}$" },
          { label: "Maxwell-Boltzmann" },
          { label: "$V/N \\gg V_Q$" },
        ],
      },
    ],
  },
});
