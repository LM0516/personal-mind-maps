/* Generated from: Particelle indistinguibili - Fattore N! e sua origine */
registerMindMap({
  id: "indistinguibilita-fattore-n-fattoriale",
  title: "Indistinguibilità e fattore N!",
  subject: "Struttura della materia",
  description: "Origine del fattore 1/N!, condizioni di validità e ruolo nell'estensività dell'entropia.",
  tags: ["indistinguibilità", "Gibbs", "N fattoriale", "Sackur-Tetrode", "entropia"],
  root: {
    label: "Indistinguibilità e $N!$",
    children: [
      {
        label: "Distinguibilità",
        children: [
          {
            label: "Classica",
            children: [
              { label: "Traiettorie uniche" },
              { label: "Sempre distinguibili" },
            ],
          },
          {
            label: "Quantistica",
            children: [
              { label: "Funzioni d'onda" },
              { label: "Sovrapposizione = indistinguibili" },
              { label: "Nessun esperimento le separa" },
            ],
          },
        ],
      },
      {
        label: "Sovracontaggio",
        children: [
          { label: "Distinguibili: $Z_{can} = Z_1^N$" },
          { label: "Conta troppi stati" },
          {
            label: "Esempio $N=3$",
            children: [
              { label: "$3! = 6$ configurazioni" },
              { label: "= 1 solo stato fisico" },
            ],
          },
          { label: "Dividi per $N!$ permutazioni" },
          { label: "$Z_{can} \\approx Z_1^N / N!$" },
        ],
      },
      {
        label: "Validità",
        children: [
          { label: "Alte $T$: $M \\gg N$" },
          { label: "Basse $T$: Fermi / Bose" },
          { label: "Volume quantistico $V/N \\gg \\lambda_T^3$" },
        ],
      },
      {
        label: "Entropia estensiva",
        children: [
          { label: "Senza $N!$: paradosso di Gibbs" },
          { label: "Stirling $\\ln N! \\approx N\\ln N - N$" },
          { label: "Sackur-Tetrode" },
          { label: "$S$ scala con $N$" },
        ],
      },
    ],
  },
});
