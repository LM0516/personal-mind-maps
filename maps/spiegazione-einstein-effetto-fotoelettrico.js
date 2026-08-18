/* Generated from: Spiegazione di Einstein - ipotesi del fotone e relazione E = h nu.md */
registerMindMap({
  id: "spiegazione-einstein-effetto-fotoelettrico",
  title: "Spiegazione di Einstein — ipotesi del fotone e $E = h\\nu$",
  subject: "Fisica III",
  description:
    "Come Einstein (1905) spiega l'effetto fotoelettrico con l'ipotesi del fotone, la relazione di Planck-Einstein e il bilancio energetico.",
  tags: ["effetto fotoelettrico", "fotone", "Planck-Einstein", "frequenza di soglia"],
  root: {
    label: "Spiegazione di Einstein (1905)",
    children: [
      {
        label: "Contesto",
        children: [
          { label: "Basata sull'ipotesi di quantizzazione di Planck (1900, corpo nero)" },
          { label: "Estesa alla natura stessa della luce" },
          { label: "Nobel per la fisica, 1921" },
        ],
      },
      {
        label: "Ipotesi del fotone",
        children: [
          { label: "Radiazione EM non è onda continua, ma pacchetti discreti di energia" },
          { label: "Questi quanti sono i fotoni" },
        ],
      },
      {
        label: "Relazione di Planck-Einstein",
        children: [
          { label: "$E = h\\nu$" },
          { label: "$h$ = costante di Planck, $\\nu$ = frequenza" },
        ],
      },
      {
        label: "Interazione locale",
        children: [
          { label: "Un elettrone assorbe un solo fotone alla volta" },
          { label: "Spiega l'istantaneità (no accumulo energetico nel tempo)" },
        ],
      },
      {
        label: "Bilancio energetico",
        children: [
          { label: "Lavoro di estrazione $W_0$ ($\\Phi_0$)", children: [
            { label: "Energia per vincere il legame dell'elettrone nel metallo" },
            { label: "Caratteristico di ogni materiale" },
          ] },
          { label: "Energia cinetica $K_{max}$", children: [
            { label: "Energia residua del fotone" },
          ] },
          { label: "$K_{max} = h\\nu - W_0$" },
          { label: "Misura sperimentale: $K_{max} = e \\cdot V_{stop}$ (potenziale di arresto)" },
        ],
      },
      {
        label: "Cosa spiega (vs fisica classica)",
        children: [
          { label: "Frequenza di soglia", children: [
            { label: "$\\nu_{soglia} = W_0/h$" },
            { label: "Sotto soglia: nessuna emissione, a qualsiasi intensità" },
          ] },
          { label: "Indipendenza da intensità", children: [
            { label: "Più intensità → più fotoni → più fotocorrente" },
            { label: "$K_{max}$ dipende solo dalla frequenza, non dall'intensità" },
          ] },
          { label: "Istantaneità", children: [
            { label: "Emissione in ns, non accumulo di minuti come nel modello classico" },
          ] },
        ],
      },
      {
        label: "Grafico $K_{max}$ (o $V_{stop}$) vs $\\nu$",
        children: [
          { label: "È una retta" },
          { label: "Pendenza = $h$" },
          { label: "Intercetta con asse $\\nu$ → $\\nu_0$" },
          { label: "Intercetta con asse $K$ (estrapolata, negativa) → $-W_0$" },
        ],
      },
    ],
  },
});
