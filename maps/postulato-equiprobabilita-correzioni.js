/* Generated from: Postulato di equiprobabilità e sue correzioni.md */
registerMindMap({
  id: "postulato-equiprobabilita-correzioni",
  title: "Postulato di equiprobabilità e sue correzioni",
  subject: "Fisica III",
  description: "Postulato di equiprobabilità a priori, microstati/macrostati, peso statistico e distribuzione di Boltzmann.",
  tags: ["meccanica statistica", "equiprobabilità", "boltzmann", "degenerazione", "funzione di partizione"],
  root: {
    label: "Equiprobabilità e correzioni",
    children: [
      {
        label: "Postulato di equiprobabilità",
        children: [
          { label: "Sistema isolato in equilibrio termico" },
          { label: "Ogni microstato equiprobabile" },
          { label: "Nessuna configurazione preferita" },
          { label: "$P = 1/\\Omega$ ($\\Omega$ microstati)" },
        ],
      },
      {
        label: "Microstato",
        children: [
          { label: "Coordinate (posizioni + momenti) di tutte le $N$ particelle" },
          { label: "Particelle identiche ma distinguibili" },
          { label: "Scambio tra livelli → nuovo microstato" },
        ],
      },
      {
        label: "Macrostato",
        children: [
          { label: "Variabili globali: $U$, $V$, $N$" },
          { label: "Distribuzione $n_i$ sui livelli $E_i$" },
          { label: "Equilibrio = max n° di microstati" },
        ],
      },
      {
        label: "Probabilità termodinamica $W$",
        children: [
          { label: "$W = \\dfrac{N!}{n_1!\\,n_2!\\dots n_r!}$" },
          { label: "Massimizzazione → distribuzione di Boltzmann" },
        ],
      },
      {
        label: "Correzione: peso statistico $g_i$",
        children: [
          { label: "Livelli non intrinsecamente equiprobabili" },
          { label: "$g_i$ = n° stati quantici con stessa $E_i$ (degenerazione)" },
          { label: "$P = N!\\,\\prod_i \\dfrac{g_i^{n_i}}{n_i!}$" },
        ],
      },
      {
        label: "Distribuzione di Boltzmann",
        children: [
          { label: "Da max $\\ln P$ con moltiplicatori di Lagrange" },
          { label: "Vincoli: conservazione di $N$ e $U$" },
          { label: "$n_i = \\dfrac{N}{Z}\\,g_i\\,e^{-E_i/kT}$" },
        ],
      },
      {
        label: "Funzione di partizione $Z$",
        children: [
          { label: "$Z = \\sum_i g_i\\,e^{-E_i/kT}$" },
          { label: "Ricava proprietà macroscopiche (es. $U$)" },
          { label: "A pari energia, livelli più degeneri più popolati" },
        ],
      },
    ],
  },
});
