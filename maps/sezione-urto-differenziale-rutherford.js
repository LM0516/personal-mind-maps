/* Generated from: Sezione d'urto differenziale di Rutherford */
registerMindMap({
  id: "sezione-urto-differenziale-rutherford",
  title: "Sezione d'urto differenziale di Rutherford",
  subject: "Fisica III",
  description: "Derivazione della formula di Rutherford per lo scattering coulombiano, dipendenze fisiche e limiti del modello.",
  tags: ["fisica nucleare", "scattering", "forza di Coulomb", "sezione d'urto"],
  root: {
    label: "Sezione d'urto differenziale di Rutherford",
    children: [
      {
        label: "Cosa descrive",
        children: [
          { label: "Distribuzione angolare delle particelle $\\alpha$ scatterate da nuclei" },
          { label: "Area efficace offerta da un nucleo per deflettere in $d\\Omega$" },
          { label: "Urto elastico governato dalla forza di Coulomb" },
        ],
      },
      {
        label: "Parametri geometrici",
        children: [
          {
            label: "D — massimo avvicinamento",
            children: [
              { label: "Distanza minima raggiunta in collisione frontale" },
              { label: "$D = \\frac{zZe^2}{4\\pi\\epsilon_0 E_k}$" },
              { label: "Inversamente proporzionale a $E_k$" },
            ],
          },
          {
            label: "b — parametro d'impatto",
            children: [
              { label: "Distanza perpendicolare traiettoria–asse del nucleo" },
              { label: "$b = \\frac{D}{2}\\cot(\\theta/2)$ (da conservazione energia e momento angolare)" },
            ],
          },
        ],
      },
      {
        label: "Derivazione",
        children: [
          { label: "$d\\sigma = 2\\pi b\\,|db|$ — area dell'anello circolare" },
          { label: "$db = -\\frac{D}{4}\\frac{1}{\\sin^2(\\theta/2)} d\\theta$" },
          { label: "$d\\Omega = 2\\pi \\sin\\theta\\, d\\theta$" },
          { label: "$\\frac{d\\sigma}{d\\Omega} = \\frac{D^2}{16}\\frac{1}{\\sin^4(\\theta/2)}$" },
          { label: "Con fascio $I_0$ e $n$ nuclei: $\\frac{dN}{d\\Omega} = nI_0 \\frac{D^2}{16}\\frac{1}{\\sin^4(\\theta/2)}$" },
        ],
      },
      {
        label: "Dipendenze verificate sperimentalmente",
        children: [
          { label: "Angolare: $1/\\sin^4(\\theta/2)$ — pochi urti a grande angolo" },
          { label: "Materiale: scala con $Z^2$ (da $D \\propto Z$)" },
          { label: "Energia: inversamente proporzionale a $E_k^2$" },
          { label: "Confermata da Geiger e Marsden tra $5^\\circ$ e $180^\\circ$" },
        ],
      },
      {
        label: "Limiti del modello",
        children: [
          { label: "Divergenza a piccoli angoli: forza coulombiana a raggio infinito" },
          {
            label: "Deviazioni ad alte energie",
            children: [
              { label: "Particelle molto energetiche risentono delle forze nucleari a corto raggio" },
              { label: "Permette di stimare il raggio del nucleo ($\\approx 10^{-14}$ m)" },
            ],
          },
        ],
      },
    ],
  },
});
