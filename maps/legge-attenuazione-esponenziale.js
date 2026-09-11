/* Generated from: Legge di attenuazione esponenziale, coefficiente di diffusione lineare.md */
registerMindMap({
  id: "legge-attenuazione-esponenziale",
  title: "Attenuazione esponenziale e diffusione dei raggi X",
  subject: "Fisica III",
  description:
    "Legge di attenuazione esponenziale, coefficiente lineare di assorbimento e sezione d'urto classica di Thomson per i raggi X.",
  tags: ["raggi X", "attenuazione", "diffusione lineare", "sezione d'urto", "modello di Thomson"],
  root: {
    label: "Attenuazione esponenziale e diffusione (raggi X)",
    children: [
      {
        label: "Legge macroscopica",
        children: [
          {
            label: "Forma differenziale",
            children: [
              { label: "$dI = -\\mu I dx$" },
              { label: "Assorbimento proporzionale a spessore $dx$ e intensità $I$" },
            ],
          },
          {
            label: "Forma integrata",
            children: [
              { label: "$I(x) = I_0 e^{-\\mu x}$" },
              { label: "$I_0$: intensità iniziale incidente" },
              { label: "$x$: spessore attraversato" },
            ],
          },
          {
            label: "Coefficiente lineare $\\mu$",
            children: [
              { label: "Probabilità per unità di lunghezza di rimozione fotone" },
              { label: "Dipende dalle proprietà del materiale attraversato" },
            ],
          },
        ],
      },
      {
        label: "Descrizione microscopica",
        children: [
          {
            label: "Relazione fondamentale",
            children: [
              { label: "$\\mu = n_{el} \\sigma_{el}$" },
              { label: "Ipotesi: elettroni come diffusori indipendenti" },
            ],
          },
          {
            label: "Densità elettronica $n_{el}$",
            children: [
              { label: "$n_{el} = n_{\\text{atomi}} Z$" },
              { label: "Numero di elettroni per unità di volume" },
            ],
          },
          {
            label: "Sezione d'urto $\\sigma_{el}$",
            children: [
              { label: "Area efficace offerta dal singolo elettrone" },
              { label: "Definizione: $\\sigma_{el} = \\frac{P}{I}$" },
              { label: "$P$: potenza media irraggiata diffusa" },
            ],
          },
        ],
      },
      {
        label: "Modello classico di Thomson",
        children: [
          {
            label: "Meccanismo fisico",
            children: [
              { label: "Onda e.m. induce oscillazione dell'elettrone" },
              { label: "Carica accelerata ri-irradia in tutte le direzioni" },
              { label: "Energia sottratta al fascio primario (diffusione)" },
            ],
          },
          {
            label: "Sezione d'urto classica",
            children: [
              { label: "$\\sigma_{el} = \\frac{8\\pi}{3} r_{cl}^2$" },
              { label: "Valore numerico: $\\approx 0{,}666 \\times 10^{-28}\\text{ m}^2$" },
            ],
          },
          {
            label: "Raggio classico dell'elettrone",
            children: [
              { label: "$r_{cl} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{e^2}{m_e c^2}$" },
            ],
          },
        ],
      },
      {
        label: "Limiti del modello classico",
        children: [
          {
            label: "Previsione di Thomson",
            children: [
              { label: "$\\sigma_{el}$ costante indipendente da lunghezza d'onda $\\lambda$" },
            ],
          },
          {
            label: "Evidenza sperimentale (Barkla, 1909)",
            children: [
              { label: "Attenuazione reale fortemente dipendente da $\\lambda$ ed energia" },
              { label: "Spiegazione quantistica: effetto fotoelettrico ed effetto Compton" },
            ],
          },
        ],
      },
    ],
  },
});
