/* Generated from: Numeri quantici principale, azimutale e radiale */
registerMindMap({
  id: "numeri-quantici-principale-azimutale-radiale",
  title: "Numeri quantici principale, azimutale e radiale",
  subject: "Fisica III",
  description: "Wilson-Sommerfeld: i numeri quantici $n$, $n_\\vartheta$, $n_r$ e la geometria delle orbite ellittiche.",
  tags: ["Wilson-Sommerfeld", "numeri quantici", "orbite ellittiche", "atomo di idrogeno"],
  root: {
    label: "Numeri quantici $n$, $n_\\vartheta$, $n_r$",
    children: [
      { label: "Contesto: modello di Wilson-Sommerfeld", children: [
        { label: "Estensione del modello di Bohr" },
        { label: "Da orbite circolari a ellittiche" },
        { label: "Bohr: un solo numero quantico" },
        { label: "Due gradi di libertà → due regole indipendenti" },
      ] },
      { label: "Regole di quantizzazione", children: [
        { label: "$\\oint p_q \\, dq = n_q h$ per ogni coordinata periodica" },
        { label: "Coordinate indipendenti: $\\vartheta$ e $r$" },
        { label: "Azimutale ($n_\\vartheta$)", children: [
          { label: "Applicata alla coordinata angolare" },
          { label: "Quantizza il momento angolare" },
          { label: "$L = n_\\vartheta \\hbar$" },
        ] },
        { label: "Radiale ($n_r$)", children: [
          { label: "Applicata alla coordinata radiale" },
          { label: "Vincola la variazione di $r$ nel periodo orbitale" },
        ] },
      ] },
      { label: "Numero quantico principale", children: [
        { label: "$n = n_\\vartheta + n_r$" },
        { label: "Energia", children: [
          { label: "Dipende solo da $n$ (senza effetti relativistici)" },
          { label: "$E_n \\propto -1/n^2$ (come Bohr)" },
        ] },
        { label: "Dimensione dell'orbita", children: [
          { label: "$n$ fissa il semiasse maggiore $a$" },
          { label: "$a = r_n$: raggio dell'orbita circolare di Bohr" },
        ] },
      ] },
      { label: "Geometria dell'ellisse", children: [
        { label: "$\\frac{b}{a} = \\frac{n_\\vartheta}{n}$" },
        { label: "$b$ semiasse minore, $a$ semiasse maggiore" },
      ] },
      { label: "Vincoli sui valori", children: [
        { label: "$n_\\vartheta = 1, 2, \\dots, n$" },
        { label: "$n_\\vartheta \\neq 0$: $L=0$ → moto rettilineo sul nucleo" },
        { label: "$n_r = 0, 1, 2, \\dots$" },
        { label: "$n_r = 0 \\Rightarrow n = n_\\vartheta,\\ b/a = 1$: circonferenza" },
      ] },
      { label: "Degenerazione", children: [
        { label: "Stesso $n$, diverse coppie $(n_\\vartheta, n_r)$" },
        { label: "Stessa energia e stesso semiasse maggiore" },
        { label: "Eccentricità diverse" },
      ] },
      { label: "Conseguenza", children: [
        { label: "Coerenza con i livelli energetici di Bohr" },
        { label: "Base per la struttura fine" },
        { label: "Correzioni relativistiche → sdoppiamento righe" },
      ] },
    ],
  },
});
