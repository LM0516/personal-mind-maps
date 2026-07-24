/* Generated from: Relazione di Gibbs-Duhem e Teorema di Eulero */
registerMindMap({
  id: "gibbs-duhem-eulero",
  title: "Relazione di Gibbs-Duhem e Teorema di Eulero",
  subject: "Struttura della materia",
  description: "Omogenità di E, forma integrata di Eulero e vincolo di Gibbs-Duhem sulle variabili intensive.",
  tags: ["eulero", "gibbs-duhem", "omogenea", "variabili intensive", "potenziale chimico"],
  root: {
    label: "Eulero e Gibbs-Duhem",
    children: [
      {
        label: "Teorema di Eulero",
        children: [
          {
            label: "Omogenea grado 1",
            children: [
              { label: "$E(\\lambda N, \\lambda V, \\lambda S) = \\lambda E$" },
              { label: "Estensive: $N, V, S$" },
            ],
          },
          {
            label: "Forma integrata",
            children: [
              { label: "$E = TS - pV + \\mu N$" },
            ],
          },
        ],
      },
      {
        label: "Gibbs-Duhem",
        children: [
          {
            label: "Derivazione",
            children: [
              { label: "$dE$ da I Principio" },
              { label: "$dE$ da diff. di Eulero" },
              { label: "Uguaglio → cancellazione" },
            ],
          },
          { label: "$SdT - Vdp + Nd\\mu = 0$" },
          {
            label: "Significato",
            children: [
              { label: "$T, p, \\mu$ non indipendenti" },
              { label: "2 fissate → 3ª determinata" },
            ],
          },
        ],
      },
      {
        label: "Conseguenza: $G = \\mu N$",
      },
    ],
  },
});
