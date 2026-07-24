/* Generated from: Formalismo microcanonico - sistemi isolati e spazio delle fasi */
registerMindMap({
  id: "formalismo-microcanonico",
  title: "Formalismo microcanonico",
  subject: "Struttura della materia",
  description: "Ensemble microcanonico: sistemi isolati, equiprobabilità, entropia e spazio delle fasi.",
  tags: ["microcanonico", "entropia", "boltzmann", "equiprobabilità", "spazio delle fasi"],
  root: {
    label: "Formalismo microcanonico",
    children: [
      {
        label: "Sistema isolato",
        children: [
          { label: "$N$ particelle, volume $V$" },
          { label: "No scambio energia" },
          { label: "No scambio materia" },
        ],
      },
      {
        label: "Hamiltoniana",
        children: [
          {
            label: "Classica",
            children: [
              { label: "$H = K + U$" },
              { label: "$K = \\sum_i \\frac{p_i^2}{2m_i}$" },
              { label: "$U(\\vec{r}_1, \\dots, \\vec{r}_N)$" },
            ],
          },
          {
            label: "Quantistica",
            children: [
              { label: "$\\hat{H} = \\hat{K} + \\hat{U}$" },
              { label: "$\\hat{H}\\varphi_\\Gamma = E_\\Gamma \\varphi_\\Gamma$" },
            ],
          },
        ],
      },
      {
        label: "Conservazione energia",
        children: [
          { label: "$\\frac{d}{dt}\\langle H \\rangle = 0$" },
          { label: "$H$ non dipende da $t$" },
          { label: "Esatta se autostato di $\\hat{H}$" },
        ],
      },
      {
        label: "Equiprobabilità (Gibbs)",
        children: [
          { label: "Equilibrio" },
          { label: "Stati accessibili equiprobabili" },
          { label: "$p(m) = \\frac{1}{M}$" },
          {
            label: "Degenerazione",
            children: [
              { label: "$\\hat{H}\\psi_{r,m} = E_r \\psi_{r,m}$" },
              { label: "$r$ fissato, $m$ libero" },
            ],
          },
        ],
      },
      {
        label: "Entropia",
        children: [
          { label: "$S = k_B \\log g(E)$" },
          { label: "$g(E)$ = stati accessibili" },
          { label: "Equilibrio: $S$ massima" },
        ],
      },
      {
        label: "Temperatura",
        children: [
          { label: "$\\frac{1}{T} = \\frac{\\partial S}{\\partial E}$" },
          { label: "Deriva da entropia" },
        ],
      },
      {
        label: "Spazio delle fasi",
        children: [
          { label: "Formulazione classica" },
          { label: "Stato = punto nel dominio" },
          { label: "Dominio continuo ($6N$ dim.)" },
        ],
      },
    ],
  },
});
