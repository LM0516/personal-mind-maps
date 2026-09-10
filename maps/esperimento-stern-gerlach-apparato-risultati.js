/* Generated from: Esperimento di Stern-Gerlach - apparato e risultati */
registerMindMap({
  id: "esperimento-stern-gerlach-apparato-risultati",
  title: "Esperimento di Stern-Gerlach",
  subject: "Fisica III",
  description: "Apparato e risultati dell'esperimento (1922): quantizzazione spaziale e scoperta dello spin.",
  tags: ["stern-gerlach", "quantizzazione spaziale", "spin dell'elettrone", "fattore di Landé"],
  root: {
    label: "Esperimento di Stern-Gerlach",
    children: [
      {
        label: "Contesto e significato",
        children: [
          { label: "Condotto nel 1922" },
          { label: "Prova diretta della quantizzazione spaziale del momento angolare" },
          { label: "Porta alla scoperta dello spin dell'elettrone" },
        ],
      },
      {
        label: "Apparato",
        children: [
          { label: "Forno: gas di atomi (argento) a temperatura $T$" },
          { label: "Collimatori: selezionano un fascio sottile, velocità orizzontale $v_x$" },
          {
            label: "Magnete non omogeneo",
            children: [
              { label: "Forte gradiente lungo $z$: $\\partial B/\\partial z \\neq 0$" },
              { label: "Campo uniforme: solo momento torcente, nessuna deflessione" },
              { label: "Campo non omogeneo: forza netta sul momento magnetico" },
            ],
          },
          { label: "Schermo: rivela la posizione d'arrivo degli atomi" },
        ],
      },
      {
        label: "Trattazione quantitativa",
        children: [
          { label: "Forza: $F_z = \\mu_{Bz}\\,\\dfrac{\\partial B}{\\partial z}$" },
          { label: "Momento magnetico (Bohr-Sommerfeld): $\\mu_{Bz} = -g_l\\,\\mu_B\\,m$" },
          {
            label: "Derivazione della deflessione",
            children: [
              { label: "Velocità: $v_x = \\sqrt{4 K_b T/m}$" },
              { label: "Tempo nel magnete: $t = x/v_x = x\\sqrt{m/4K_bT}$" },
              { label: "Moto: $z = \\tfrac{1}{2}at^2 = \\tfrac{1}{2}(F_z/m)t^2$" },
              { label: "Risultato: $z = -\\dfrac{x^{2}}{8K_bT}\\dfrac{\\partial B}{\\partial z}g_l\\mu_B m$" },
            ],
          },
        ],
      },
      {
        label: "Risultati e significato fisico",
        children: [
          {
            label: "Incompatibilità classica",
            children: [
              { label: "Orientazioni casuali dei momenti magnetici" },
              { label: "Previsione: scia continua allungata sullo schermo" },
            ],
          },
          {
            label: "Quantizzazione spaziale",
            children: [
              { label: "Osservati punti discreti, non una scia" },
              { label: "La proiezione del momento angolare assume valori discreti" },
            ],
          },
          {
            label: "Scoperta dello spin",
            children: [
              { label: "Argento: fascio diviso in due sole componenti" },
              { label: "Numero di componenti $= 2l+1 \\Rightarrow l = 1/2$" },
              { label: "Argento nello stato fondamentale: momento orbitale nullo" },
              { label: "Momento angolare intrinseco: $s = 1/2$" },
            ],
          },
          {
            label: "Fattore di Landé dello spin",
            children: [
              { label: "Dalla separazione delle macchie: $g_s \\approx 2$" },
              { label: "Lo spin è due volte più efficace dell'orbita nel generare momento magnetico" },
            ],
          },
        ],
      },
    ],
  },
});
