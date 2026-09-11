/* Generated from: Sezione d'urto di Thomson - derivazione e risultato.md */
registerMindMap({
  id: "sezione-urto-thomson-derivazione",
  title: "Sezione d'urto di Thomson — derivazione e risultato",
  subject: "Fisica III",
  description:
    "Assunzioni teoriche, passaggi matematici della derivazione e connessione con il raggio classico dell'elettrone per la sezione d'urto di Thomson.",
  tags: ["sezione d'urto", "Thomson", "derivazione", "Larmor", "elettrodinamica classica"],
  root: {
    label: "Sezione d'urto di Thomson (derivazione e risultato)",
    children: [
      {
        label: "Assunzioni del modello",
        children: [
          {
            label: "Interazione singola",
            children: [{ label: "Ogni elettrone agisce come diffusore indipendente" }],
          },
          {
            label: "Meccanismo di scattering",
            children: [
              { label: "Oscillazione forzata indotta da campo elettrico dell'onda" },
              { label: "Ri-irraggiamento sferico di energia in tutte le direzioni" },
              { label: "Potenza sottratta alla direzione del fascio primario" },
            ],
          },
          {
            label: "Approssimazioni elettrodinamiche",
            children: [
              { label: "Zona di radiazione: campi $E, B \\propto 1/r$" },
              { label: "Trattazione locale a onda piana nella far-zone" },
            ],
          },
        ],
      },
      {
        label: "Passaggi della derivazione",
        children: [
          {
            label: "Definizione formale",
            children: [
              { label: "$\\sigma_{el} = \\frac{P}{I}$" },
              { label: "$P$: potenza totale diffusa; $I$: intensità incidente" },
            ],
          },
          {
            label: "Intensità dell'onda piana",
            children: [{ label: "$I = \\sqrt{\\frac{\\varepsilon_0}{\\mu_0}} E^2 = c\\varepsilon_0 E^2$" }],
          },
          {
            label: "Dinamica dell'elettrone",
            children: [
              { label: "Forza di Lorentz su elettrone libero: $F = eE$" },
              { label: "Accelerazione istantanea: $a = \\frac{eE}{m_e}$" },
            ],
          },
          {
            label: "Formula di Larmor",
            children: [
              { label: "Flusso del vettore di Poynting su superficie chiusa" },
              { label: "$P = \\frac{e^2 a^2}{6\\pi\\varepsilon_0 c^3} = \\frac{e^4 E^2}{6\\pi\\varepsilon_0 c^3 m_e^2}$" },
            ],
          },
        ],
      },
      {
        label: "Risultato teorico",
        children: [
          {
            label: "Formula analitica",
            children: [
              { label: "$\\sigma_{el} = \\frac{e^4}{6\\pi\\varepsilon_0^2 m_e^2 c^4}$" },
            ],
          },
          {
            label: "Invarianza e scalamento",
            children: [
              { label: "Scalamento con la massa: $\\sigma \\propto \\frac{1}{m^2}$" },
              { label: "Diffusione nucleare trascurabile ($m_{\\text{nucleo}} \\gg m_e$)" },
            ],
          },
          {
            label: "Legame con il raggio classico $r_{cl}$",
            children: [
              { label: "$r_{cl} = \\frac{1}{4\\pi\\varepsilon_0}\\frac{e^2}{m_e c^2}$" },
              { label: "$\\sigma_{el} = \\frac{8\\pi}{3} r_{cl}^2$" },
            ],
          },
          {
            label: "Valore numerico",
            children: [
              { label: "$\\sigma_{el} \\approx 0{,}666 \\times 10^{-28}\\text{ m}^2 = 0{,}666\\text{ barn}$" },
            ],
          },
        ],
      },
      {
        label: "Limiti della trattazione classica",
        children: [
          {
            label: "Previsione di invarianza",
            children: [{ label: "$\\sigma_{el}$ costante universale indipendente da $\\lambda$" }],
          },
          {
            label: "Evidenza sperimentale (Barkla, 1909)",
            children: [
              { label: "Forte dipendenza dell'assorbimento reale dall'energia" },
              { label: "Spiegazione quantistica: effetto fotoelettrico e Compton" },
            ],
          },
        ],
      },
    ],
  },
});
