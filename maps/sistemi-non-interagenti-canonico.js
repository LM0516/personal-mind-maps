/* Generated from: Sistemi non interagenti nel formalismo canonico */
registerMindMap({
  id: "sistemi-non-interagenti-canonico",
  title: "Sistemi non interagenti nel formalismo canonico",
  subject: "Struttura della materia",
  description: "Fattorizzazione di Z, correzione 1/N!, osservabili e limiti di validità classica.",
  tags: ["canonico", "funzione di partizione", "Gibbs", "Boltzmann", "particelle identiche"],
  root: {
    label: "Sistemi non interagenti",
    children: [
      {
        label: "Hamiltoniana",
        children: [
          { label: "$\\hat{H} = \\sum_i \\hat{h}(i)$" },
          { label: "$\\hat{h}(i)$ su una particella" },
          { label: "Nessuna interazione" },
        ],
      },
      {
        label: "Funzione di partizione",
        children: [
          { label: "Singola particella $Z_1 = \\sum_l e^{-\\beta\\epsilon_l}$" },
          {
            label: "Distinguibili",
            children: [
              { label: "$Z_{can} = (Z_1)^N$" },
              { label: "Prodotto diretto" },
            ],
          },
          {
            label: "Indistinguibili",
            children: [
              { label: "$Z_{can} \\approx Z_1^N / N!$" },
              { label: "$1/N!$ = sovracontaggio Gibbs" },
              { label: "Valida per $M \\gg N$" },
            ],
          },
        ],
      },
      {
        label: "Osservabili",
        children: [
          { label: "Energia $\\langle E \\rangle = N\\langle\\epsilon\\rangle$" },
          { label: "Helmholtz $F = -k_B T \\ln Z_{can}$" },
          { label: "Pressione $P = \\frac{1}{\\beta}\\partial_V \\ln Z_{can}$" },
          { label: "Gas ideale $PV = Nk_B T$" },
        ],
      },
      {
        label: "Distribuzione di Boltzmann",
        children: [
          { label: "$P_l = e^{-\\beta\\epsilon_l}/Z_1$" },
          { label: "$T \\to 0$: stato fondamentale $\\epsilon_0$" },
          { label: "Inadeguata a basse $T$" },
        ],
      },
      {
        label: "Validità classica",
        children: [
          { label: "Volume quantistico $V_Q = \\lambda_T^3$" },
          { label: "Classico $V/N \\gg V_Q$" },
          { label: "Quantistico $V/N \\ll V_Q$" },
          { label: "Degenere: Fermi / Bose" },
        ],
      },
    ],
  },
});
