/* Generated from: Moto browniano - descrizione ed evidenza sperimentale.md */
registerMindMap({
  id: "moto-browniano",
  title: "Moto browniano — descrizione ed evidenza sperimentale",
  subject: "Fisica III",
  description: "Moto browniano: causa microscopica, random walk, teoria di Einstein e verifica di Perrin.",
  tags: ["moto-browniano", "random-walk", "einstein", "perrin", "numero-avogadro", "colloidi"],
  root: {
    label: "Moto browniano",
    children: [
      {
        label: "Descrizione",
        children: [
          { label: "Moto disordinato e incessante" },
          { label: "Particelle leggere in fluido" },
          { label: "Fluido in equilibrio termodinamico" },
          { label: "Osservato da R. Brown" },
          { label: "Prova: natura granulare della materia + agitazione termica" },
        ],
      },
      {
        label: "Causa microscopica",
        children: [
          { label: "Gran numero di urti casuali" },
          { label: "Molecole del fluido in agitazione termica" },
          { label: "Impatti non compensati istantaneamente" },
          { label: "Forza risultante variabile → cammino erratico" },
        ],
      },
      {
        label: "Caratteristiche",
        children: [
          { label: "Più rapido/visibile se particelle piccole" },
          {
            label: "Stabilità soluzioni colloidali",
            children: [
              { label: "Contrasta la gravità → no sedimentazione" },
              { label: "Particelle grandi: risultante urti → 0 → sospensione instabile" },
            ],
          },
        ],
      },
      {
        label: "Random walk (cammino dell'ubriaco)",
        children: [
          { label: "$N$ passi di lunghezza $l_0$ in direzioni casuali" },
          { label: "Distanza quadratica media: $\\sqrt{\\langle l_N^2 \\rangle} = \\sqrt{N}\\,l_0$" },
          { label: "$N \\propto t$" },
          { label: "$L_{rms} \\propto \\sqrt{t}$" },
        ],
      },
      {
        label: "Teoria di Einstein",
        children: [
          { label: "Teoria cinetica + legge di Stokes" },
          { label: "Attrito viscoso $\\mu\\dot{x}$, con $\\mu = 6\\pi\\eta a$" },
          { label: "Forza casuale $F_{br}(t)$" },
          { label: "$\\langle x^2 \\rangle = \\dfrac{2k_BT}{\\mu}\\,t = \\dfrac{RT}{3\\pi\\eta N_A a}\\,t$" },
          { label: "Lega $\\langle x^2 \\rangle$ macroscopico a $N_A$" },
        ],
      },
      {
        label: "Verifica di Perrin",
        children: [
          { label: "Particelle di gommagutta (~1 μm)" },
          { label: "Distribuzione verticale in equilibrio" },
          { label: "Legge dell'atmosfera (distribuzione di Boltzmann): $n = n_0 e^{-\\frac{mg N_A (\\rho_p - \\rho_f) z}{\\rho_p RT}}$" },
          { label: "Ricava $N_A$ preciso (con spinta di Archimede)" },
          { label: "Prova dell'esistenza delle molecole" },
        ],
      },
    ],
  },
});
