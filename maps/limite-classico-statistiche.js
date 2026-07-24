/* Generated from: Il limite classico delle statistiche quantistiche */
registerMindMap({
  id: "limite-classico-statistiche",
  title: "Il limite classico delle statistiche quantistiche",
  subject: "Struttura della materia",
  description:
    "Quando FD e BE convergono a Maxwell-Boltzmann: condizioni, criterio V_Q, correzione N! ed esempi.",
  tags: [
    "limite classico",
    "maxwell-boltzmann",
    "volume quantistico",
    "degenerazione",
    "paradosso di gibbs",
  ],
  root: {
    label: "Limite classico",
    children: [
      {
        label: "Condizione",
        children: [
          { label: "$\\langle n_\\alpha\\rangle = \\frac{1}{e^{\\beta(\\epsilon-\\mu)}\\pm 1}$" },
          { label: "$e^{\\beta(\\epsilon-\\mu)}\\gg 1$" },
          { label: "$\\pm 1$ trascurabile" },
          { label: "$\\langle n_\\alpha\\rangle \\approx e^{-\\beta(\\epsilon-\\mu)}$" },
          { label: "$\\to$ Maxwell-Boltzmann" },
        ],
      },
      {
        label: "Quando accade",
        children: [
          { label: "$\\langle n_\\alpha\\rangle \\ll 1$" },
          { label: "Alte $T$: stati $M \\gg N$" },
          { label: "Basse densità $N/V\\to 0$" },
          { label: "Grandi masse" },
        ],
      },
      {
        label: "Criterio operativo",
        children: [
          { label: "$\\lambda_T=\\frac{h}{\\sqrt{2\\pi m k_B T}}$" },
          { label: "$V_Q=\\lambda_T^3$" },
          {
            label: "Classico ($V/N \\gg V_Q$)",
            children: [
              { label: "Nubi non sovrapposte" },
              { label: "Boltzmann valido" },
            ],
          },
          {
            label: "Degenere ($V/N \\ll V_Q$)",
            children: [
              { label: "Onde sovrapposte" },
              { label: "FD / BE dominano" },
            ],
          },
        ],
      },
      {
        label: "Correzione canonica",
        children: [
          { label: "$Z_{can}\\approx \\frac{Z_1^N}{N!}$" },
          { label: "Risolve paradosso di Gibbs" },
          { label: "Entropia estensiva (Sackur-Tetrode)" },
          { label: "Giustificata da occupazioni scarse" },
          { label: "Fallisce a $T\\to 0$" },
        ],
      },
      {
        label: "Esempi",
        children: [
          {
            label: "Elettroni metallo",
            children: [
              { label: "$V_Q \\gg V/N$ (~$10^4$)" },
              { label: "Sempre degenere" },
            ],
          },
          {
            label: "Gas atomico standard",
            children: [
              { label: "$V/N \\gg V_Q$ (~6 ordini)" },
              { label: "Classico accurato" },
            ],
          },
          {
            label: "Calore specifico biatomico",
            children: [
              { label: "Limiti $5/2R$, $7/2R$ ad alte $T$" },
              { label: "Gradi congelati a basse $T$" },
            ],
          },
        ],
      },
    ],
  },
});
