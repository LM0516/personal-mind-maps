/* Generated from: Distribuzione di Boltzmann - derivazione e applicazioni.md */
registerMindMap({
  id: "distribuzione-boltzmann-derivazione-applicazioni",
  title: "Distribuzione di Boltzmann — derivazione e applicazioni",
  subject: "Fisica III",
  description: "Derivazione combinatoria della distribuzione di Boltzmann e sue principali applicazioni.",
  tags: ["meccanica statistica", "boltzmann", "funzione di partizione", "maxwell-boltzmann"],
  root: {
    label: "Distribuzione di Boltzmann",
    children: [
      {
        label: "Idea di base",
        children: [
          { label: "Ripartizione particelle tra stati energetici" },
          { label: "Sistema in equilibrio termico" },
          { label: "Micro → macro (proprietà macroscopiche)" },
          { label: "Particelle identiche ma distinguibili" },
        ],
      },
      {
        label: "Micro vs macrostato",
        children: [
          {
            label: "Microstato",
            children: [ { label: "Posizioni e momenti di tutte le $N$ particelle" } ],
          },
          {
            label: "Macrostato",
            children: [
              { label: "Variabili globali ($U$, $N$)" },
              { label: "Distribuzione $\\{n_i\\}$ nei livelli $\\{E_i\\}$" },
            ],
          },
        ],
      },
      {
        label: "Derivazione",
        children: [
          {
            label: "Equiprobabilità a priori",
            children: [ { label: "Ogni microstato equiprobabile" } ],
          },
          {
            label: "Equilibrio = max microstati",
            children: [ { label: "Macrostato più probabile" } ],
          },
          {
            label: "Probabilità termodinamica",
            children: [ { label: "$W = \\dfrac{N!}{n_1!\\,n_2!\\cdots n_r!}$" } ],
          },
          {
            label: "Massimizzare $\\ln W$",
            children: [
              { label: "Vincolo $\\sum n_i = N$" },
              { label: "Vincolo $\\sum n_i E_i = U$" },
              { label: "Moltiplicatori di Lagrange $\\alpha,\\ \\beta$" },
            ],
          },
          {
            label: "Risultato",
            children: [ { label: "$n_i = \\dfrac{N}{Z}\\,g_i\\,e^{-E_i/kT}$" } ],
          },
        ],
      },
      {
        label: "Grandezze chiave",
        children: [
          {
            label: "Peso statistico $g_i$",
            children: [ { label: "Degenerazione: stati con stessa $E_i$" } ],
          },
          {
            label: "Funzione di partizione $Z$",
            children: [
              { label: "$Z = \\sum_i g_i\\,e^{-E_i/kT}$" },
              { label: "Normalizza la distribuzione" },
              { label: "$U = NkT^2\\,\\dfrac{d}{dT}\\ln Z$" },
            ],
          },
          {
            label: "Fattore di Boltzmann $e^{-E_i/kT}$",
            children: [ { label: "Occupazione ↓ esponenziale con $E$" } ],
          },
        ],
      },
      {
        label: "Applicazioni",
        children: [
          {
            label: "Maxwell-Boltzmann (velocità)",
            children: [
              { label: "$E = \\tfrac{1}{2}mv^2$" },
              { label: "$n(v)dv = 4\\pi N\\left(\\dfrac{m}{2\\pi kT}\\right)^{3/2} v^2 e^{-mv^2/2kT}dv$" },
              { label: "$v_{mp} = \\sqrt{2kT/m}$" },
              { label: "$v_{rms} = \\sqrt{3kT/m}$" },
            ],
          },
          {
            label: "Legge dell'atmosfera",
            children: [
              { label: "$E_p = mgz$" },
              { label: "$n = n_0\\,e^{-mgz/kT}$" },
              { label: "Perrin → numero di Avogadro" },
            ],
          },
          {
            label: "Modelli quantistici",
            children: [
              { label: "Planck: $\\langle E\\rangle = \\dfrac{h\\nu}{e^{h\\nu/kT}-1}$" },
              { label: "Einstein / Debye: $c_v \\to 0$ a basse $T$" },
            ],
          },
          {
            label: "Allargamento Doppler",
            children: [
              { label: "Agitazione termica → righe a campana" },
              { label: "Ampiezza $\\propto \\sqrt{T}$" },
            ],
          },
        ],
      },
    ],
  },
});
