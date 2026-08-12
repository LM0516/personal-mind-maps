/* Generated from: Legge di Stefan-Boltzmann - dimostrazione termodinamica di Boltzmann */
registerMindMap({
  id: "stefan-boltzmann-dimostrazione-termodinamica",
  title: "Legge di Stefan-Boltzmann — dimostrazione termodinamica di Boltzmann",
  subject: "Fisica III",
  description:
    "Derivazione termodinamica di $R = \\sigma T^4$ (Boltzmann, 1884): pressione di radiazione, radianza e esattezza di $dS$.",
  tags: ["Stefan-Boltzmann", "corpo nero", "pressione di radiazione", "entropia"],
  root: {
    label: "Stefan-Boltzmann (dim. termodinamica)",
    children: [
      { label: "Inquadramento", children: [
        { label: "Boltzmann, 1884" },
        { label: "Giustifica la relazione empirica $R = \\sigma T^4$" },
        { label: "Radiazione = \"gas\" di fotoni in cavità" },
        { label: "Strumenti: termodinamica classica" },
      ] },
      { label: "1. Pressione di radiazione", children: [
        { label: "Onda EM trasporta energia e quantità di moto" },
        { label: "Singolo raggio ad angolo $\\theta$: $P = u\\cos^2\\theta$" },
        { label: "Cavità isoterma → radiazione isotropa", children: [
          { label: "Media su semisfera (integrale sugli angoli)" },
          { label: "$P = \\dfrac{U}{3}$" },
          { label: "$U$ = densità volumica di energia" },
        ] },
      ] },
      { label: "2. Radianza ↔ densità di energia", children: [
        { label: "$R = \\dfrac{c}{4}U$" },
        { label: "Solo raggi uscenti dal foro" },
        { label: "Fattore $1/4$ dall'integrazione sugli angoli solidi" },
      ] },
      { label: "3. Termodinamica", children: [
        { label: "I principio via entropia: $dS = \\frac{dQ}{T} = \\frac{dU_{tot} + dL}{T}$" },
        { label: "$U_{tot} = UV$, $dL = P\\,dV$" },
        { label: "Sostituzioni: $P = U/3$, $dU_{tot} = U\\,dV + V\\,dU$" },
        { label: "$dS = \\frac{4}{3}\\frac{U}{T}dV + \\frac{V}{T}\\frac{dU}{dT}dT$" },
      ] },
      { label: "4. Chiusura: $dS$ esatto", children: [
        { label: "$S$ è funzione di stato → derivate seconde miste uguali" },
        { label: "$\\frac{\\partial}{\\partial T}\\left(\\frac{4}{3}\\frac{U}{T}\\right) = \\frac{\\partial}{\\partial V}\\left(\\frac{V}{T}\\frac{dU}{dT}\\right)$" },
        { label: "Equazione differenziale: $\\dfrac{dU}{U} = 4\\dfrac{dT}{T}$" },
      ] },
      { label: "5. Risultato", children: [
        { label: "Integrando: $U \\propto T^4$" },
        { label: "Poiché $R = \\frac{c}{4}U$ → $R = \\sigma T^4$" },
        { label: "Potenza irradiata dipende solo da $T$" },
      ] },
    ],
  },
});
