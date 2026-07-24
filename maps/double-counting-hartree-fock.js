/* Generated from: Il problema del double counting - cenni a Hartree-Fock.md */
registerMindMap({
  id: "double-counting-hartree-fock",
  title: "Il problema del double counting - cenni a Hartree-Fock",
  subject: "Struttura della Materia",
  description: "Correzione del doppio conteggio nell'energia di Hartree e passaggio a Hartree-Fock: antisimmetria, scambio e correlazione.",
  tags: ["atomo", "hartree", "hartree-fock", "double counting", "scambio", "koopmans", "slater"],
  root: {
    label: "Double counting e Hartree-Fock",
    children: [
      {
        label: "Problema del double counting",
        children: [
          { label: "$E_{TOT} \\neq \\sum_i \\epsilon_i$" },
          {
            label: "Origine fisica",
            children: [
              { label: "$V_H$ include repulsione di tutti gli altri e-" },
              { label: "Coppia $(i,j)$: $J_{ij}$ contato in $i$ e in $j$" },
              { label: "$J_{ij}$ = integrale diretto (contato 2 volte)" },
            ],
          },
          {
            label: "Relazione corretta",
            children: [
              { label: "$E_{TOT} = \\sum_{i=1}^{Z} \\epsilon_i - \\frac{1}{2}\\sum_{i}\\sum_{j\\neq i} J_{ij}$" },
              { label: "Si sottrae l'interazione eccedente" },
            ],
          },
        ],
      },
      {
        label: "Teorema di Koopmans",
        children: [
          { label: "$\\epsilon_k$ mantiene significato fisico" },
          { label: "Energia di ionizzazione dal livello $k \\approx \\epsilon_k$" },
          { label: "Ipotesi: orbitali \"congelati\" (no rilassamento)" },
        ],
      },
      {
        label: "Limite di Hartree",
        children: [
          { label: "Non impone antisimmetria (Pauli)" },
          { label: "Funzione d'onda non adatta ai fermioni" },
        ],
      },
      {
        label: "Metodo di Hartree-Fock",
        children: [
          {
            label: "Determinante di Slater",
            children: [
              { label: "Funzione d'onda totale antisimmetrica" },
              { label: "Include indistinguibilità" },
            ],
          },
          {
            label: "Termini di scambio $K$",
            children: [
              { label: "Oltre agli integrali diretti $J$" },
              { label: "Nessun analogo classico" },
              { label: "Da simmetrizzazione spaziale imposta dallo spin" },
            ],
          },
          {
            label: "Effetti fisici",
            children: [
              { label: "Prima regola di Hund" },
              { label: "Spin paralleli minimizzano repulsione coulombiana" },
            ],
          },
        ],
      },
      {
        label: "Limite di Hartree-Fock",
        children: [
          { label: "Resta descrizione a particella singola (campo medio)" },
          { label: "Trascura correlazione elettronica istantanea" },
          { label: "e- si evitano istante per istante, non solo in media" },
        ],
      },
    ],
  },
});
