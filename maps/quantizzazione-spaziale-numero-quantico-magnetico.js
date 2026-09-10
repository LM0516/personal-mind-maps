/* Generated from: Quantizzazione spaziale del momento angolare - numero quantico magnetico */
registerMindMap({
  id: "quantizzazione-spaziale-numero-quantico-magnetico",
  title: "Quantizzazione spaziale del momento angolare — numero quantico magnetico",
  subject: "Fisica III",
  description: "Terzo numero quantico di Sommerfeld: orientazioni discrete dell'orbita rispetto a B e origine dell'effetto Zeeman.",
  tags: ["Sommerfeld", "numero quantico magnetico", "quantizzazione spaziale", "effetto Zeeman"],
  root: {
    label: "Quantizzazione spaziale di $\\vec{L}$",
    children: [
      { label: "Motivazione", children: [
        { label: "Estensione del modello di Bohr-Sommerfeld" },
        { label: "Superare la struttura \"piatta\" (2D) dell'atomo" },
        { label: "Descrizione nello spazio tridimensionale" },
        { label: "3 gradi di libertà → 3 numeri quantici" },
      ] },
      { label: "Numero quantico magnetico $m$", children: [
        { label: "Terzo numero quantico" },
        { label: "Orientazione spaziale dell'orbita" },
        { label: "Riferimento: campo magnetico esterno $\\vec{B}$" },
        { label: "Angolo $\\alpha$", children: [
          { label: "Fra $\\vec{L}$ e $\\vec{B}$" },
          { label: "$\\vec{L} \\perp$ piano dell'orbita" },
        ] },
      ] },
      { label: "Regole di Wilson-Sommerfeld", children: [
        { label: "$\\oint p_q \\, dq = n_q h$" },
        { label: "Coordinate sferiche $(r, \\psi, \\phi)$" },
        { label: "Radiale: $\\oint p_r \\, dr = n_r h$" },
        { label: "Azimutale: $\\oint p_\\psi \\, d\\psi = n_\\psi h$" },
        { label: "Lungo $z$: $\\oint p_\\phi \\, d\\phi = m h$" },
      ] },
      { label: "Derivazione di $\\cos\\alpha$", children: [
        { label: "$p_\\phi$ = proiezione di $L$ su $z$" },
        { label: "$p_\\phi = L \\cos\\alpha$" },
        { label: "$L = n_\\vartheta \\hbar$" },
        { label: "$p_\\phi = m \\hbar$" },
        { label: "$\\cos\\alpha = \\dfrac{m}{n_\\vartheta}$" },
      ] },
      { label: "Vincoli e proprietà", children: [
        { label: "Valori di $m$", children: [
          { label: "Interi discreti" },
          { label: "$m \\in [\\pm 1, \\dots, \\pm n_\\vartheta]$" },
          { label: "Zero incluso nella QM moderna" },
        ] },
        { label: "Discretezza", children: [
          { label: "Classicamente: inclinazione qualsiasi" },
          { label: "Solo determinate angolazioni permesse" },
          { label: "Proiezione di $\\vec{L}$ discretizzata" },
        ] },
        { label: "Relazione con $n_\\vartheta$", children: [
          { label: "$n_\\vartheta = n_\\psi + m$" },
          { label: "$2n_\\vartheta + 1$ orientazioni stabili" },
        ] },
      ] },
      { label: "Effetto Zeeman", children: [
        { label: "Sdoppiamento delle righe spettrali in campo $B$ uniforme" },
        { label: "$E_B = \\mu_B g_l m B$" },
        { label: "Energia dipendente da $m$" },
        { label: "Livelli degeneri → sottolivelli distinti" },
        { label: "Un sottolivello per orientazione spaziale" },
      ] },
    ],
  },
});
