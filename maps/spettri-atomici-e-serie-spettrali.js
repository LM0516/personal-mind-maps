/* Generated from: Spettri atomici e serie spettrali (Lyman, Balmer, Paschen, ecc.) */
registerMindMap({
  id: "spettri-atomici-e-serie-spettrali",
  title: "Spettri atomici e serie spettrali",
  subject: "Fisica III",
  description: "Righe discrete, leggi empiriche di Balmer e Rydberg, quarto postulato di Bohr e serie spettrali dell'idrogeno.",
  tags: ["spettri atomici", "serie di Balmer", "modello di Bohr", "quantizzazione"],
  root: {
    label: "Spettri atomici e serie spettrali",
    children: [
      {
        label: "Spettri a righe discrete",
        children: [
          { label: "prova sperimentale della quantizzazione dell'energia" },
          { label: "righe discrete, non distribuzione continua (a differenza del corpo nero)" },
        ],
      },
      {
        label: "Leggi empiriche pre-Bohr",
        children: [
          {
            label: "Serie di Balmer (1885)",
            children: [
              { label: "spettro visibile dell'idrogeno" },
              { label: "$\\lambda = 3646\\, \\dfrac{n^2}{n^2-4}\\ \\text{Å}$" },
            ],
          },
          {
            label: "Formula di Rydberg",
            children: [
              { label: "generalizza Balmer usando i numeri d'onda $\\tilde\\nu = 1/\\lambda$" },
              { label: "$\\tilde\\nu = R_H \\left( \\dfrac{1}{m^2} - \\dfrac{1}{n^2} \\right)$" },
              { label: "$R_H \\approx 1{,}1 \\times 10^5\\ \\text{cm}^{-1}$" },
            ],
          },
        ],
      },
      {
        label: "Modello di Bohr (1913)",
        children: [
          { label: "IV postulato: emissione/assorbimento solo per salto tra orbite stazionarie" },
          { label: "$\\Delta E = E_i - E_f = h\\nu$" },
          { label: "$R_H$ ricavata da costanti universali (massa e carica dell'elettrone)" },
        ],
      },
      {
        label: "Serie spettrali (per livello finale $n_f$)",
        children: [
          { label: "Lyman ($n_f=1$)", children: [{ label: "verso lo stato fondamentale" }, { label: "ultravioletto (UV)" }] },
          { label: "Balmer ($n_f=2$)", children: [{ label: "unica serie nel visibile" }, { label: "prima ad essere studiata" }] },
          { label: "Paschen ($n_f=3$)", children: [{ label: "infrarosso" }] },
          { label: "Brackett ($n_f=4$)", children: [{ label: "infrarosso" }] },
          { label: "Pfund ($n_f=5$)", children: [{ label: "infrarosso lontano" }] },
        ],
      },
      {
        label: "Caratteristiche avanzate",
        children: [
          { label: "Limite di convergenza", children: [{ label: "righe convergono all'aumentare di $n$" }, { label: "corrisponde all'energia di ionizzazione" }] },
          { label: "Massa ridotta $\\mu$", children: [{ label: "corregge il rinculo del nucleo" }, { label: "spiega differenze H/He e tra isotopi" }] },
          { label: "Struttura fine", children: [{ label: "ogni riga composta da più righe vicine" }, { label: "spiegata da Sommerfeld con relatività e numero quantico azimutale" }] },
          { label: "Larghezza naturale", children: [{ label: "dovuta al principio di indeterminazione di Heisenberg" }, { label: "lega incertezza sull'energia al tempo di vita dello stato eccitato" }] },
        ],
      },
    ],
  },
});
