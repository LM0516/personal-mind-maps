/* Generated from: Corrente di conduzione e magnetizzazione (equazione di continuità) */
registerMindMap({
  id: "corrente-conduzione-magnetizzazione",
  title: "Corrente di conduzione e magnetizzazione",
  subject: "Fisica 2",
  description: "Equazione di continuità, corrente di conduzione e corrente di magnetizzazione.",
  tags: ["corrente", "magnetizzazione", "continuità", "conservazione carica"],
  root: {
    label: "Correnti e continuità",
    children: [
      {
        label: "Conservazione della carica",
        children: [
          { label: "Forma integrale" },
          { label: "$\\oint \\mathbf{J} \\cdot d\\mathbf{a} = -\\frac{d}{dt}Q_{\\text{int}}$" },
          { label: "Forma differenziale" },
          { label: "$\\nabla \\cdot \\mathbf{J} + \\frac{\\partial \\rho}{\\partial t} = 0$" },
        ],
      },
      {
        label: "Corrente di conduzione",
        children: [
          { label: "Cariche libere" },
          { label: "$\\mathbf{J}$ — densità di corrente" },
          {
            label: "Regime stazionario",
            children: [
              { label: "$\\nabla \\cdot \\mathbf{J} = 0$" },
            ],
          },
        ],
      },
      {
        label: "Corrente di magnetizzazione",
        children: [
          { label: "$\\mathbf{J}_M = \\nabla \\times \\mathbf{M}$" },
          { label: "$\\nabla \\cdot \\mathbf{J}_M = 0$ (sempre)" },
          { label: "Correnti chiuse" },
          { label: "No accumulo di carica" },
        ],
      },
      {
        label: "Confronto $\\mathbf{J}$ vs $\\mathbf{J}_M$",
        children: [
          { label: "$\\mathbf{J}$: $\\nabla \\cdot \\mathbf{J} = 0$ solo stazionario" },
          { label: "$\\mathbf{J}_M$: $\\nabla \\cdot \\mathbf{J}_M = 0$ sempre (rotore)" },
        ],
      },
    ],
  },
});
