/* Generated from: Regole di quantizzazione di Wilson-Sommerfeld.md */
registerMindMap({
  id: "regole-quantizzazione-wilson-sommerfeld",
  title: "Regole di quantizzazione di Wilson-Sommerfeld",
  subject: "Fisica III",
  description: "Generalizzazione del modello di Bohr: quantizzazione dell'azione per ogni coordinata periodica, applicazioni e struttura fine.",
  tags: ["vecchia teoria dei quanti", "quantizzazione", "Bohr", "Sommerfeld", "struttura fine"],
  root: {
    label: "Wilson-Sommerfeld (1915-16)",
    children: [
      { label: "Idea generale", children: [
        { label: "Generalizza il modello di Bohr" },
        { label: "Base della \"vecchia teoria dei quanti\"" },
        { label: "Vale per ogni sistema con variabili periodiche nel tempo" },
      ] },
      { label: "Enunciato", children: [
        { label: "$\\oint p_q \\, dq = n_q h$" },
        { label: "Integrale su un periodo completo di $q$" },
        { label: "$p_q$: momento coniugato di $q$" },
        { label: "$h$: costante di Planck" },
        { label: "$n_q$: numero quantico intero positivo" },
        { label: "Azione su traiettoria chiusa = multiplo intero di $h$" },
      ] },
      { label: "Applicazioni", children: [
        { label: "Orbita circolare (Bohr)", children: [
          { label: "Coordinata periodica: angolo $\\theta$" },
          { label: "Momento coniugato: momento angolare $L$ (costante)" },
          { label: "$\\oint L \\, d\\theta = 2\\pi L$" },
          { label: "$2\\pi L = nh \\Rightarrow L = n\\hbar$" },
          { label: "Il postulato di Bohr diventa conseguenza" },
        ] },
        { label: "Oscillatore armonico", children: [
          { label: "Spazio delle fasi $(x, p_x)$: traiettoria ellittica" },
          { label: "Area dell'ellisse $= E/\\nu$" },
          { label: "$E/\\nu = nh \\Rightarrow E = nh\\nu$" },
          { label: "Ritrova l'ipotesi di Planck" },
        ] },
        { label: "Particella in buca di lunghezza $L$", children: [
          { label: "Moto periodico: rimbalzi tra le pareti" },
          { label: "$p_x = nh/2L$" },
          { label: "$E_n = \\frac{n^2 h^2}{8mL^2}$" },
        ] },
      ] },
      { label: "Orbite ellittiche di Sommerfeld", children: [
        { label: "Due gradi di libertà $(r, \\theta)$" },
        { label: "Quantizzazione azimutale: $\\oint p_\\theta \\, d\\theta = n_\\theta h$", children: [
          { label: "Determina il momento angolare $L$" },
        ] },
        { label: "Quantizzazione radiale: $\\oint p_r \\, dr = n_r h$" },
        { label: "$b/a = n_\\theta / n$" },
        { label: "$n = n_\\theta + n_r$: numero quantico principale" },
      ] },
      { label: "Successi", children: [
        { label: "Struttura fine", children: [
          { label: "Stesso $n$, diverso $n_\\theta$: degeneri in fisica classica" },
          { label: "Correzioni relativistiche rimuovono la degenerazione" },
          { label: "Spiega lo sdoppiamento delle righe spettrali" },
        ] },
        { label: "Quantizzazione spaziale", children: [
          { label: "Numero quantico magnetico $m$" },
          { label: "Orientazione dell'orbita rispetto a $\\vec{B}$ esterno" },
          { label: "$\\cos\\alpha = m/n_\\theta$ (angoli discreti)" },
        ] },
      ] },
      { label: "Limiti", children: [
        { label: "Teoria semiclassica" },
        { label: "Non spiega l'intensità delle righe" },
        { label: "Fallisce per atomi a più elettroni" },
      ] },
    ],
  },
});
