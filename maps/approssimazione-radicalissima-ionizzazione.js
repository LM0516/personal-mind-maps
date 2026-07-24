/* Generated from: Approssimazione radicalissima (senza spin) - potenziale di prima ionizzazione.md */
registerMindMap({
  id: "approssimazione-radicalissima-ionizzazione",
  title: "Approssimazione radicalissima — potenziale di prima ionizzazione",
  subject: "Struttura della Materia",
  description: "Modello atomico più semplificato (no V_ee, no spin) e sue previsioni errate sul potenziale di ionizzazione.",
  tags: ["struttura materia", "atomo", "ionizzazione", "schermo", "idrogenoide"],
  root: {
    label: "Approssimazione radicalissima",
    children: [
      {
        label: "Ruolo teorico",
        children: [
          { label: "Modello più semplificato di atomo multi-elettronico" },
          { label: "Punto di partenza: mostra l'importanza dei termini trascurati" },
        ],
      },
      {
        label: "Ipotesi",
        children: [
          { label: "No interazione e-e: $V_{e-e}=0$" },
          {
            label: "No spin",
            children: [{ label: "⇒ niente principio di Pauli" }],
          },
        ],
      },
      {
        label: "Conseguenze sul modello",
        children: [
          { label: "$H$ = somma di $Z$ Hamiltoniane idrogenoidi (carica $Z$)" },
          { label: "Livelli: $\\epsilon_{m_i} = \\dfrac{Z^2 E_H^g}{m_i^2}$" },
          { label: "$E_H^g \\approx -13{,}6$ eV" },
          { label: "Tutti gli $Z$ elettroni in $m_i=1$" },
          { label: "Energia totale: $E_{TOT}^g = Z^3 E_H^g$" },
        ],
      },
      {
        label: "Potenziale di ionizzazione",
        children: [
          { label: "Def: energia minima per togliere 1 e⁻ all'atomo neutro" },
          { label: "$V^I = E_{ion} - E_{neutro}$" },
          { label: "Risultato: $V^I = -Z^2 E_H^g$" },
          { label: "Previsione: crescita $\\propto Z^2$" },
          { label: "Es. Fluoro ($Z=9$): $V^I \\approx 1101$ eV" },
        ],
      },
      {
        label: "Perché è errato",
        children: [
          {
            label: "Andamento reale periodico",
            children: [
              { label: "Massimi: gas nobili" },
              { label: "Minimi: metalli alcalini" },
            ],
          },
          {
            label: "Manca lo schermo (trascura $V_{e-e}$)",
            children: [
              { label: "e⁻ interni schermano il nucleo" },
              { label: "Alcalini: $Z_{eff} \\approx 1$" },
            ],
          },
          { label: "Ignora la dipendenza dal numero quantico $l$" },
        ],
      },
    ],
  },
});
