/* Generated from: Condizioni di degenerazione quantistica */
registerMindMap({
  id: "condizioni-degenerazione-quantistica",
  title: "Condizioni di degenerazione quantistica",
  subject: "Struttura della materia",
  description:
    "Criterio V/N vs V_Q, regimi classico/degenere, casi limite e limite classico dell'occupazione.",
  tags: [
    "degenerazione",
    "volume quantistico",
    "de broglie",
    "fermi-dirac",
    "bose-einstein",
  ],
  root: {
    label: "Degenerazione quantistica",
    children: [
      {
        label: "Criterio",
        children: [
          { label: "Confronto $V/N$ vs $V_Q$" },
          { label: "Sovrapposizione onde" },
        ],
      },
      {
        label: "Grandezze",
        children: [
          {
            label: "$\\lambda_T$ termica",
            children: [
              { label: "$\\lambda_T=\\frac{h}{\\sqrt{2\\pi m k_B T}}$" },
              { label: "Estensione onda" },
            ],
          },
          {
            label: "Volume quantistico",
            children: [{ label: "$V_Q=\\lambda_T^3$" }],
          },
        ],
      },
      {
        label: "Regimi",
        children: [
          {
            label: "Classico ($V/N \\gg V_Q$)",
            children: [
              { label: "Onde separate" },
              { label: "Diluito / caldo" },
              { label: "Maxwell-Boltzmann" },
            ],
          },
          {
            label: "Degenere ($V/N \\ll V_Q$)",
            children: [
              { label: "Onde sovrapposte" },
              { label: "Indistinguibilità" },
              { label: "Fermi-Dirac (fermioni)" },
              { label: "Bose-Einstein (bosoni)" },
            ],
          },
        ],
      },
      {
        label: "Casi limite (300 K)",
        children: [
          {
            label: "Elettroni metallo",
            children: [
              { label: "Fortemente degenere" },
              { label: "$V_Q \\approx 10^{-25}\\,\\mathrm{m}^3$" },
              { label: "$V/N \\approx 10^{-29}\\,\\mathrm{m}^3$" },
            ],
          },
          {
            label: "Gas atomico standard",
            children: [
              { label: "Classico valido" },
              { label: "$V/N \\approx 10^{-25}\\,\\mathrm{m}^3$" },
              { label: "$V_Q \\approx 10^{-31}\\,\\mathrm{m}^3$" },
            ],
          },
        ],
      },
      {
        label: "Limite classico",
        children: [
          { label: "$\\langle n_\\alpha \\rangle \\ll 1$" },
          { label: "$e^{\\beta(\\epsilon-\\mu)} \\gg 1$" },
          { label: "FD, BE $\\to$ Boltzmann" },
        ],
      },
    ],
  },
});
