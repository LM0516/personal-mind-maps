/* Generated from: Metodo di Heitler-London.md */
registerMindMap({
  id: "metodo-heitler-london",
  title: "Metodo di Heitler-London",
  subject: "Struttura della Materia",
  description: "Teoria del legame di valenza per H2: dal limite di atomi separati.",
  tags: ["legame chimico", "valence bond", "H2", "integrale di scambio"],
  root: {
    label: "Heitler-London (H2)",
    children: [
      {
        label: "Idea di base",
        children: [
          { label: "Teoria del legame di valenza" },
          { label: "Parte dal limite di atomi separati" },
          { label: "$R \\to \\infty$: 2 atomi H neutri isolati" },
          { label: "vs MO-LCAO: elettroni delocalizzati" },
        ],
      },
      {
        label: "Vincolo di Pauli",
        children: [
          { label: "Funzione d'onda totale antisimmetrica" },
          { label: "(scambio dei 2 elettroni)" },
        ],
      },
      {
        label: "Stati di spin",
        children: [
          {
            label: "Singoletto $S=0$",
            children: [
              { label: "Spin antisimmetrico → spaziale simmetrica" },
              { label: "Stato legante (favorevole)" },
              { label: "$\\Phi_{HL} \\propto \\psi_A(1)\\psi_B(2) + \\psi_A(2)\\psi_B(1)$" },
            ],
          },
          {
            label: "Tripletto $S=1$",
            children: [
              { label: "Parte spaziale antisimmetrica" },
              { label: "Puramente antilegante (repulsivo)" },
            ],
          },
        ],
      },
      {
        label: "Integrali energetici",
        children: [
          { label: "Diretto $J$: interazione elettrostatica classica" },
          { label: "Scambio $K$: termine quantistico da simmetrizzazione" },
          { label: "$K < 0$ → minimo di energia → lega la molecola" },
        ],
      },
      {
        label: "Risultati per H2",
        children: [
          { label: "$R_0 \\approx 0.87$ Å (sper. $0.74$ Å)" },
          { label: "$D_e \\approx 3.14$ eV (sper. $4.75$ eV)" },
          { label: "Meglio del MO-LCAO semplice ($2.68$ eV)" },
        ],
      },
      {
        label: "HL vs MO-LCAO",
        children: [
          { label: "HL: legame puramente covalente" },
          { label: "MO-LCAO: peso uguale covalente + ionico ($H^-H^+$)" },
          { label: "MO-LCAO sbaglia la dissociazione" },
          { label: "MO-LCAO preferito per molecole complesse" },
          { label: "Mix variazionale MO+HL → $\\approx 4.0$ eV" },
        ],
      },
    ],
  },
});
