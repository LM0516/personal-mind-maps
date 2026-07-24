/* Generated from: Funzione di distribuzione dei Bosoni (Bose-Einstein) */
registerMindMap({
  id: "distribuzione-bose-einstein",
  title: "Funzione di distribuzione di Bose-Einstein",
  subject: "Struttura della materia",
  description:
    "Occupazione media dei bosoni: formula, vincolo su mu, andamento e condensazione di Bose-Einstein.",
  tags: [
    "bose-einstein",
    "bosoni",
    "potenziale chimico",
    "condensazione",
    "temperatura critica",
  ],
  root: {
    label: "Distribuzione di Bose-Einstein",
    children: [
      {
        label: "Bosoni",
        children: [
          { label: "Spin intero" },
          { label: "No Pauli" },
          { label: "$n = 0,1,2,\\dots,\\infty$" },
        ],
      },
      {
        label: "Formula",
        children: [
          { label: "$f^{BE}=\\frac{1}{e^{\\beta(\\epsilon-\\mu)}-1}$" },
          { label: "$\\beta = 1/k_B T$" },
          { label: "$\\mu$ = potenziale chimico" },
        ],
      },
      {
        label: "Derivazione",
        children: [
          { label: "Formalismo grancanonico" },
          { label: "Serie geometrica $\\sum_n (e^{-\\beta(\\epsilon-\\mu)})^n$" },
          {
            label: "Vincolo su $\\mu$",
            children: [
              { label: "$\\mu < \\epsilon_{min}$" },
              { label: "Serve per convergenza" },
              { label: "$\\mu\\to\\epsilon_{min}\\Rightarrow n\\to\\infty$" },
            ],
          },
        ],
      },
      {
        label: "Andamento",
        children: [
          {
            label: "Alte $T$",
            children: [
              { label: "$e^{\\beta(\\epsilon-\\mu)}\\gg 1$" },
              { label: "$\\to$ Maxwell-Boltzmann" },
              { label: "$V/N \\gg V_Q$" },
            ],
          },
          { label: "Basse $\\epsilon$: aggregazione" },
        ],
      },
      {
        label: "Condensazione (BEC)",
        children: [
          { label: "$g(\\epsilon)\\propto\\sqrt{\\epsilon}$ ignora $\\epsilon_0$" },
          {
            label: "Temperatura critica $T_c$",
            children: [
              { label: "Continuo fallisce" },
              { label: "Frazione macroscopica in $\\epsilon_0$" },
              { label: "$\\mu \\approx 0^-$" },
            ],
          },
        ],
      },
    ],
  },
});
