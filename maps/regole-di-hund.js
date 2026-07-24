/* Generated from: Regole di Hund - interazione elettrone-elettrone.md */
registerMindMap({
  id: "regole-di-hund",
  title: "Regole di Hund",
  subject: "Struttura della Materia",
  description: "Criteri empirici per lo stato fondamentale di un atomo multielettronico: massimizzazione di S, di L e scelta di J via spin-orbita.",
  tags: ["atomi", "regole di hund", "interazione elettrone-elettrone", "spin-orbita", "termini spettroscopici"],
  root: {
    label: "Regole di Hund",
    children: [
      {
        label: "Scopo e origine",
        children: [
          { label: "Determinano lo stato fondamentale in una configurazione" },
          { label: "Correggono il potenziale centrale (interazione $e$-$e$ non sferica)" },
          { label: "Hartree: energia solo da $n, l$" },
          { label: "Repulsione residua → dipende da $L$ e $S$" },
        ],
      },
      {
        label: "1ª regola — max $S$",
        children: [
          { label: "Stato minimo = massimo $S$ possibile" },
          {
            label: "Origine: energia di scambio",
            children: [
              { label: "Spin paralleli → spaziale antisimmetrica (Pauli)" },
              { label: "Buca di Fermi: elettroni lontani" },
              { label: "Minor repulsione coulombiana" },
            ],
          },
        ],
      },
      {
        label: "2ª regola — max $L$",
        children: [
          { label: "A parità di $S$ max, massimo $L$ possibile" },
          { label: "Orbite nello stesso verso → si incontrano meno" },
          { label: "Repulsione elettrostatica ridotta" },
        ],
      },
      {
        label: "3ª regola — scelta di $J$",
        children: [
          { label: "Interazione spin-orbita $\\mathbf{L}\\cdot\\mathbf{S}$" },
          { label: "Meno che semipiena → $J = |L-S|$" },
          { label: "Più che semipiena → $J = L+S$" },
          { label: "Semipiena: $L=0$ → $J = S$" },
        ],
      },
      {
        label: "Esempi",
        children: [
          {
            label: "Carbonio $2p^2$",
            children: [
              { label: "$S=1$, $L=1$ ($^3P$)" },
              { label: "Meno che semipiena → $J=0$" },
              { label: "Fondamentale $^3P_0$" },
            ],
          },
          {
            label: "Ossigeno $2p^4$",
            children: [
              { label: "$S=1$ ($^3P$)" },
              { label: "Più che semipiena → $J$ max" },
              { label: "Fondamentale $^3P_2$" },
            ],
          },
        ],
      },
    ],
  },
});
