/* Generated from: Principio di equiprobabilità a priori di Gibbs */
registerMindMap({
  id: "equiprobabilita-gibbs",
  title: "Principio di equiprobabilità a priori di Gibbs",
  subject: "Struttura della materia",
  description: "Fondamento del formalismo microcanonico: stati equiprobabili, entropia di Boltzmann.",
  tags: ["gibbs", "equiprobabilità", "microcanonico", "entropia", "boltzmann"],
  root: {
    label: "Equiprobabilità (Gibbs)",
    children: [
      {
        label: "Ipotesi",
        children: [
          { label: "Sistema isolato" },
          { label: "Equilibrio termodinamico" },
          { label: "Osservabili costanti nel tempo" },
        ],
      },
      {
        label: "Enunciato",
        children: [
          { label: "Stati con energia $E$ equiprobabili" },
          { label: "$p(m) = \\frac{1}{M}$" },
          { label: "$M$ = degenerazione" },
        ],
      },
      {
        label: "Degenerazione",
        children: [
          { label: "$\\hat{H}\\psi_{r,m} = E_r \\psi_{r,m}$" },
          { label: "$r$ fissato" },
          { label: "$m$ libero ($M$ valori)" },
          { label: "$\\sum_m p(m) = 1$" },
        ],
      },
      {
        label: "Conservazione energia",
        children: [
          {
            label: "Classica",
            children: [
              { label: "$U$ indipendente da $t$" },
            ],
          },
          {
            label: "Quantistica",
            children: [
              { label: "Autostato $\\hat{H}$ conserva $E$" },
            ],
          },
        ],
      },
      {
        label: "Entropia (conseguenza)",
        children: [
          { label: "$S = k_B \\log g(E)$" },
          { label: "$g(E)$ = stati accessibili" },
          { label: "→ vedi: Formalismo microcanonico" },
        ],
      },
      {
        label: "Ruolo concettuale",
        children: [
          { label: "Ponte micro → macro" },
          { label: "Fondamento del microcanonico" },
        ],
      },
    ],
  },
});
