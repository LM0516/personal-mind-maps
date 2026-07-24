/* Generated from: Funzione di partizione Z - definizione e significato fisico.md */
registerMindMap({
  id: "funzione-partizione-significato-fisico",
  title: "Funzione di partizione Z — definizione e significato fisico",
  subject: "Fisica III",
  description: "Definizione di Z e suo ruolo come ponte tra micro e macro nella meccanica statistica classica.",
  tags: ["meccanica statistica", "funzione di partizione", "boltzmann", "termodinamica"],
  root: {
    label: "Funzione di partizione $Z$",
    children: [
      {
        label: "Ruolo",
        children: [
          { label: "Ponte micro → macro" },
          { label: "Somma dei pesi statistici degli stati" },
          { label: "Sistema: $N$ particelle identiche e distinguibili" },
          { label: "Equilibrio termico a temperatura $T$" },
        ],
      },
      {
        label: "Definizione",
        children: [
          {
            label: "Senza degenerazione",
            children: [ { label: "$Z = \\sum_i e^{-E_i/kT}$" } ],
          },
          {
            label: "Con degenerazione",
            children: [
              { label: "$Z = \\sum_i g_i\\, e^{-E_i/kT}$" },
              { label: "$g_i$ = peso statistico (grado di degenerazione)" },
            ],
          },
          { label: "$k$ = cost. Boltzmann, $T$ = temp. assoluta" },
        ],
      },
      {
        label: "Costante di normalizzazione",
        children: [
          { label: "Normalizza la distribuzione di Boltzmann" },
          { label: "$\\sum_i n_i = N$" },
          { label: "$n_i = \\frac{N}{Z} g_i\\, e^{-E_i/kT}$" },
        ],
      },
      {
        label: "Rappresenta la «partizione»",
        children: [
          { label: "Come le particelle si ripartiscono tra gli stati" },
          { label: "Pesa la disponibilità di stati (degenerazione)" },
        ],
      },
      {
        label: "Generatrice delle proprietà termodinamiche",
        children: [
          { label: "Nota $Z$ → tutte le grandezze macroscopiche" },
          { label: "Energia interna: $U = NkT^2\\frac{d}{dT}(\\ln Z)$" },
          { label: "Energia media: $\\langle E\\rangle = kT^2\\frac{d}{dT}(\\ln Z)$" },
        ],
      },
    ],
  },
});
