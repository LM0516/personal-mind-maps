/* Generated from: Funzione di distribuzione dei Fermioni (Fermi-Dirac) */
registerMindMap({
  id: "distribuzione-fermi-dirac",
  title: "Funzione di distribuzione di Fermi-Dirac",
  subject: "Struttura della materia",
  description:
    "Occupazione media dei fermioni: formula, derivazione, andamento e caso elettroni nei metalli.",
  tags: [
    "fermi-dirac",
    "pauli",
    "energia di fermi",
    "degenerazione",
    "potenziale chimico",
  ],
  root: {
    label: "Distribuzione di Fermi-Dirac",
    children: [
      {
        label: "Fermioni",
        children: [
          { label: "Spin semi-intero" },
          { label: "Pauli: max 1 per stato" },
          { label: "$n = 0$ o $1$" },
        ],
      },
      {
        label: "Formula",
        children: [
          { label: "$f^{FD}=\\frac{1}{e^{\\beta(\\epsilon-\\mu)}+1}$" },
          { label: "$\\beta = 1/k_B T$" },
          { label: "$\\mu$ = potenziale chimico" },
        ],
      },
      {
        label: "Derivazione",
        children: [
          { label: "Formalismo grancanonico" },
          { label: "Somma $=1+e^{-\\beta(\\epsilon_\\alpha-\\mu)}$" },
          { label: "$\\frac{1}{\\beta}\\partial_\\mu \\log(\\ldots)$" },
        ],
      },
      {
        label: "Andamento",
        children: [
          { label: "$\\epsilon=\\mu \\Rightarrow f=1/2$" },
          { label: "$\\epsilon \\ll \\mu \\Rightarrow f\\to 1$" },
          { label: "$\\epsilon \\gg \\mu \\Rightarrow f\\to 0$" },
          {
            label: "$T\\to 0$: gradino",
            children: [
              { label: "$f=1$ se $\\epsilon<\\mu$" },
              { label: "$f=0$ se $\\epsilon>\\mu$" },
              { label: "$\\mu(0)=\\epsilon_F$ (Fermi)" },
            ],
          },
          {
            label: "Limite classico",
            children: [
              { label: "$e^{\\beta(\\epsilon-\\mu)}\\gg 1$" },
              { label: "$\\to$ Maxwell-Boltzmann" },
              { label: "$V/N \\gg V_Q$" },
            ],
          },
        ],
      },
      {
        label: "Esempio: elettroni metallo",
        children: [
          { label: "Mai classico a $T$ ordinaria" },
          { label: "$T_F \\sim 10^4$-$10^5$ K" },
          { label: "Fortemente degenere" },
          { label: "Quasi un gradino" },
        ],
      },
    ],
  },
});
