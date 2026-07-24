/* Generated from: Perché si utilizza una formula alternativa per Z canonica ad alte temperature */
registerMindMap({
  id: "z-canonica-alte-temperature",
  title: "Z canonica ad alte temperature",
  subject: "Struttura della materia",
  description: "Perché si usa Z_1^N/N! per particelle indistinguibili nel limite di alte temperature.",
  tags: ["funzione di partizione", "indistinguibilità", "Boltzmann", "Gibbs", "alte temperature"],
  root: {
    label: "$Z_{can} \\approx Z_1^N / N!$",
    children: [
      {
        label: "Problema",
        children: [
          { label: "Distinguibili: $Z_1^N$" },
          { label: "Scambio = stesso stato" },
          { label: "Conta troppe volte" },
        ],
      },
      {
        label: "Correzione $1/N!$",
        children: [
          { label: "$N!$ permutazioni = 1 stato" },
          { label: "Elimina sovracontaggio" },
          {
            label: "Condizione $M \\gg N$",
            children: [
              { label: "Alte $T$ o basse densità" },
              { label: "Doppia occupazione trascurabile" },
            ],
          },
        ],
      },
      {
        label: "Entropia estensiva",
        children: [
          { label: "$S$ scala con $N$" },
          { label: "Senza $N!$: paradosso di Gibbs" },
        ],
      },
      {
        label: "Statistica di Boltzmann",
        children: [
          { label: "Classica con livelli quantici" },
          {
            label: "Limite $T \\to 0$",
            children: [
              { label: "Accumulo nei livelli bassi" },
              { label: "Occupazione multipla non trascurabile" },
              { label: "$Z_1^N/N!$ fallisce" },
              { label: "Fermi-Dirac / Bose-Einstein" },
            ],
          },
        ],
      },
    ],
  },
});
