/* Generated from: Correzione perturbativa degli stati eccitati.md */
registerMindMap({
  id: "correzione-perturbativa-stati-eccitati",
  title: "Correzione perturbativa degli stati eccitati",
  subject: "Struttura della Materia",
  description:
    "Stati eccitati dell'elio: repulsione elettronica e principio di Pauli separano singoletto e tripletto.",
  tags: ["elio", "perturbazioni", "pauli", "singoletto-tripletto", "atomo"],
  root: {
    label: "Stati eccitati He",
    children: [
      {
        label: "Stato imperturbato",
        children: [
          { label: "Config. $1s2s$ (promozione elettrone)" },
          { label: "$V_{e-e}=0$ → H separabile" },
          { label: "Somma di 2 ioni $He^+$ idrogenoidi" },
          { label: "$E^{(I)} = -68\\,\\text{eV}$" },
          { label: "Degenerazione 16 (2 spin × 8 per $n=2$)" },
        ],
      },
      {
        label: "Simmetria & Pauli",
        children: [
          { label: "Fun. d'onda totale antisimmetrica" },
          {
            label: "Paraelio — Singoletto $S=0$",
            children: [
              { label: "Spin antisimmetrico" },
              { label: "Spaziale simmetrica" },
            ],
          },
          {
            label: "Ortoelio — Tripletto $S=1$",
            children: [
              { label: "Spin simmetrico" },
              { label: "Spaziale antisimmetrica" },
            ],
          },
        ],
      },
      {
        label: "Correzione al 1° ordine",
        children: [
          { label: "Include repulsione $V_{e-e}$" },
          { label: "$E = E^{(0)} + J \\pm K$" },
          { label: "$+$ → Paraelio, $-$ → Ortoelio" },
          {
            label: "Integrale diretto $J$",
            children: [
              { label: "Interazione elettrostatica classica" },
              { label: "$1s2s$: $\\approx +9{,}1\\,\\text{eV}$" },
            ],
          },
          {
            label: "Integrale di scambio $K$",
            children: [
              { label: "Termine puramente quantistico" },
              { label: "Da simmetrizzazione spaziale" },
              { label: "$1s2s$: $\\approx +0{,}4\\,\\text{eV}$" },
            ],
          },
        ],
      },
      {
        label: "Tripletto più basso",
        children: [
          { label: "Ortoelio sempre $E$ inferiore" },
          { label: "Spaziale antisim. → si annulla a $r_1 \\approx r_2$" },
          { label: "Buca di Fermi (elettroni distanti)" },
          { label: "Repulsione ridotta → energia più bassa" },
        ],
      },
      {
        label: "Confronto sperimentale ($1s2s$)",
        children: [
          { label: "Paraelio: $-58{,}5$ (sper. $-58{,}3$) eV" },
          { label: "Ortoelio: $-59{,}3$ (sper. $-59{,}16$) eV" },
        ],
      },
      {
        label: "Spettroscopia",
        children: [
          { label: "Transizioni dipolo: $\\Delta S = 0$" },
          { label: "Spettri Para/Orto disgiunti" },
          { label: "Storicamente creduti 2 gas diversi" },
        ],
      },
    ],
  },
});
