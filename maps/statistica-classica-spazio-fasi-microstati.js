/* Generated from: Cenni di statistica classica - spazio delle fasi e microstati */
registerMindMap({
  id: "statistica-classica-spazio-fasi-microstati",
  title: "Statistica classica: spazio delle fasi e microstati",
  subject: "Fisica III",
  description: "Micro/macrostati, postulato di Boltzmann e quantizzazione nello spazio delle fasi.",
  tags: ["statistica-classica", "microstati", "boltzmann", "spazio-delle-fasi", "wilson-sommerfeld"],
  root: {
    label: "Statistica classica",
    children: [
      {
        label: "Motivazione",
        children: [
          { label: "Sistemi con $N$ enorme" },
          { label: "Impossibile studiare le singole particelle" },
          { label: "Macro da descrizione probabilistica del micro" },
        ],
      },
      {
        label: "Microstato",
        children: [
          { label: "Configurazione completa e specifica" },
          { label: "$6N$ coordinate (posizioni + momenti)" },
          { label: "Particelle identiche ma distinguibili" },
          { label: "Scambio → microstato diverso" },
        ],
      },
      {
        label: "Macrostato",
        children: [
          { label: "Variabili globali $U, V, N$" },
          { label: "Distribuzione $n_i$ nei livelli $E_i$" },
          { label: "Molti microstati → stesso macrostato" },
        ],
      },
      {
        label: "Statistica di Boltzmann",
        children: [
          {
            label: "Equiprobabilità a priori",
            children: [
              { label: "Sistema isolato in equilibrio" },
              { label: "Ogni microstato ugualmente probabile" },
            ],
          },
          { label: "Equilibrio = max n° di microstati" },
          {
            label: "Molteplicità",
            children: [
              { label: "$W = \\frac{N!}{n_1!\\,n_2!\\dots n_r!}$" },
              { label: "Permutazioni con ripetizione" },
            ],
          },
          { label: "Max di $\\ln W$ (Lagrange) → distribuzione di Boltzmann" },
        ],
      },
      {
        label: "Spazio delle fasi",
        children: [
          { label: "Coordinate: posizioni $q$, momenti coniugati $p$" },
          { label: "1D → piano $(x, p_x)$" },
          {
            label: "Oscillatore armonico",
            children: [
              { label: "$E = \\frac{p_x^2}{2m} + \\frac{1}{2}kx^2$" },
              { label: "Traiettoria ellittica" },
            ],
          },
          {
            label: "Regola di Wilson-Sommerfeld",
            children: [
              { label: "$\\oint p\\,dq = nh$" },
              { label: "Area della traiettoria quantizzata" },
              { label: "→ momento angolare di Bohr, oscillatore di Planck" },
            ],
          },
        ],
      },
    ],
  },
});
