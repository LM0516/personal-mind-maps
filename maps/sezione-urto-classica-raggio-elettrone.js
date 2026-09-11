/* Generated from: Sezione d'urto classica e raggio classico dell'elettrone.md */
registerMindMap({
  id: "sezione-urto-classica-raggio-elettrone",
  title: "Raggio classico dell'elettrone e sezione d'urto di Thomson",
  subject: "Fisica III",
  description:
    "Derivazione classica del raggio dell'elettrone, calcolo della sezione d'urto di Thomson e limiti rispetto all'evidenza sperimentale.",
  tags: ["elettrone", "raggio classico", "sezione d'urto", "Thomson", "elettromagnetismo classico"],
  root: {
    label: "Raggio classico dell'elettrone e sezione d'urto (Thomson)",
    children: [
      {
        label: "Raggio classico dell'elettrone ($r_{cl}$)",
        children: [
          {
            label: "Origine concettuale",
            children: [
              { label: "Modellizzazione a estensione finita (non puntiforme)" },
              { label: "Auto-energia elettrostatica associata alla massa" },
            ],
          },
          {
            label: "Condizione di definizione",
            children: [
              { label: "Energia potenziale coulombiana $=$ Energia a riposo ($m_e c^2$)" },
              { label: "$\\frac{1}{4\\pi\\varepsilon_0}\\frac{e^2}{r_{cl}} = m_e c^2$" },
            ],
          },
          {
            label: "Espressione e valore numerico",
            children: [
              { label: "$r_{cl} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{e^2}{m_e c^2}$" },
              { label: "$r_{cl} \\approx 2{,}82 \\times 10^{-15}\\text{ m} = 2{,}82\\text{ fm}$" },
            ],
          },
        ],
      },
      {
        label: "Sezione d'urto classica (Thomson, $\\sigma_{el}$)",
        children: [
          {
            label: "Definizione operativa",
            children: [
              { label: "Area d'interazione efficace del singolo elettrone" },
              { label: "$\\sigma_{el} = \\frac{P}{I}$" },
              { label: "$P$: potenza media diffusa; $I$: intensità incidente" },
            ],
          },
          {
            label: "Dinamica classica",
            children: [
              { label: "Oscillazione forzata indotta dal campo elettrico dell'onda" },
              { label: "Irraggiamento di dipolo accelerato (formula di Larmor)" },
              { label: "Integrazione del vettore di Poynting in zona di radiazione" },
            ],
          },
          {
            label: "Risultato teorico",
            children: [
              { label: "$\\sigma_{el} = \\frac{8\\pi}{3} r_{cl}^2$" },
              { label: "$\\sigma_{el} \\approx 0{,}666 \\times 10^{-28}\\text{ m}^2 = 0{,}666\\text{ barn}$" },
            ],
          },
        ],
      },
      {
        label: "Connessione all'attenuazione macroscopica",
        children: [
          {
            label: "Legge di attenuazione",
            children: [{ label: "$I = I_0 e^{-\\mu x}$" }],
          },
          {
            label: "Coefficiente lineare",
            children: [
              { label: "$\\mu = n_{el} \\sigma_{el}$" },
              { label: "Densità elettronica: $n_{el} = n_{\\text{atomi}} Z$" },
            ],
          },
        ],
      },
      {
        label: "Limiti della trattazione classica",
        children: [
          {
            label: "Previsione di Thomson",
            children: [{ label: "$\\sigma_{el}$ costante universale indipendente da $\\lambda$" }],
          },
          {
            label: "Discrepanza sperimentale (Barkla, 1909)",
            children: [
              { label: "Forte dipendenza dell'assorbimento reale dall'energia" },
              { label: "Risoluzione quantistica: effetto fotoelettrico e Compton" },
            ],
          },
        ],
      },
    ],
  },
});
