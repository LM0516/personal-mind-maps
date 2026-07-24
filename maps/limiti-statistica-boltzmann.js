/* Generated from: Limiti della statistica di Boltzmann */
registerMindMap({
  id: "limiti-statistica-boltzmann",
  title: "Limiti della statistica di Boltzmann",
  subject: "Struttura della materia",
  description: "Quando la statistica classica fallisce: degenerazione, T→0 e correzione 1/N!.",
  tags: ["Boltzmann", "Fermi-Dirac", "Bose-Einstein", "degenerazione", "Gibbs"],
  root: {
    label: "Limiti di Boltzmann",
    children: [
      {
        label: "Condizione di validità",
        children: [
          { label: "$M \\gg N$" },
          { label: "Occupazione multipla trascurabile" },
          { label: "Alte $T$ / basse densità" },
        ],
      },
      {
        label: "Volume quantistico",
        children: [
          { label: "$V_Q = \\lambda_T^3$" },
          {
            label: "Classico $V/N \\gg V_Q$",
            children: [
              { label: "Onde non sovrapposte" },
              { label: "Maxwell-Boltzmann valida" },
            ],
          },
          {
            label: "Degenere $V/N \\ll V_Q$",
            children: [
              { label: "Onde sovrapposte" },
              { label: "Boltzmann fallisce" },
              { label: "Es. elettroni nei metalli" },
            ],
          },
        ],
      },
      {
        label: "Limite $T \\to 0$",
        children: [
          { label: "Boltzmann: tutti nel fondamentale" },
          {
            label: "Fermioni",
            children: [
              { label: "Pauli lo vieta" },
              { label: "Previsione scorretta" },
            ],
          },
          {
            label: "Bosoni",
            children: [
              { label: "Condensazione di Bose-Einstein" },
              { label: "Avviene a $T$ più alte" },
            ],
          },
        ],
      },
      {
        label: "Fattore $1/N!$",
        children: [
          { label: "Inserito ad hoc" },
          { label: "Entropia estensiva (Sackur-Tetrode)" },
          { label: "Risolve Gibbs" },
          { label: "Giustificato solo ad alte $T$" },
        ],
      },
    ],
  },
});
