/* Generated from: Effetto fotoelettrico - andamenti sperimentali.md */
registerMindMap({
  id: "effetto-fotoelettrico-andamenti-sperimentali",
  title: "Effetto fotoelettrico — andamenti sperimentali",
  subject: "Fisica III",
  description:
    "Andamenti sperimentali della fotoemissione inspiegabili classicamente: saturazione, potenziale di arresto, frequenza di soglia, linearità.",
  tags: ["effetto fotoelettrico", "quanti", "fotoni", "costante di Planck"],
  root: {
    label: "Effetto fotoelettrico\nandamenti sperimentali",
    children: [
      {
        label: "Variando il potenziale",
        children: [
          { label: "(intensità e frequenza fisse)" },
          {
            label: "Corrente di saturazione",
            children: [
              { label: "$V$ accelerante ↑ → corrente ↑ poi costante" },
              { label: "Collettore raccoglie tutti gli elettroni emessi" },
            ],
          },
          {
            label: "Corrente a $V=0$",
            children: [
              { label: "Non nulla" },
              { label: "Fotoelettroni emessi con $K$ iniziale" },
            ],
          },
          {
            label: "Potenziale di arresto $V_s$",
            children: [
              { label: "$V$ ritardante che annulla la corrente" },
              { label: "$K_{max} = e\\,V_s$" },
              { label: "Indipendente dall'intensità" },
              { label: "→ energia del singolo elettrone ≠ potenza sorgente" },
            ],
          },
        ],
      },
      {
        label: "Frequenza di soglia $\\nu_0$",
        children: [
          { label: "Sotto soglia: nessuna fotocorrente" },
          {
            label: "Indipendenza dall'intensità",
            children: [
              { label: "$\\nu < \\nu_0$ → niente emissione, a qualsiasi intensità" },
              { label: "Classicamente inspiegabile ($E$ più intenso ⇒ estrazione)" },
            ],
          },
          { label: "Dipende solo dal metallo dell'emettitore" },
        ],
      },
      {
        label: "Andamento lineare $V_s(\\nu)$",
        children: [
          { label: "$\\nu$ ↑ → $K_{max}$ ↑ linearmente" },
          { label: "Pendenza universale: costante di Planck $h$" },
          { label: "Intersezione asse ascisse: $\\nu_0$" },
          {
            label: "Intercetta ordinate negativa",
            children: [
              { label: "Lavoro di estrazione $\\Phi_0$ ($W_0$)" },
              { label: "Energia minima per estrarre l'elettrone" },
            ],
          },
        ],
      },
      {
        label: "Intensità vs fotocorrente ($\\nu > \\nu_0$)",
        children: [
          { label: "Proporzionalità lineare" },
          { label: "Più intensità = più fotoni" },
          { label: "→ più fotoelettroni al secondo" },
        ],
      },
    ],
  },
});
