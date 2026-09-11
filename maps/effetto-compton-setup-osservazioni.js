/* Generated from: Effetto Compton con raggi X - setup sperimentale e osservazioni.md */
registerMindMap({
  id: "effetto-compton-setup-osservazioni",
  title: "Effetto Compton — setup sperimentale e osservazioni",
  subject: "Fisica III",
  description:
    "Apparato sperimentale, spettri a due picchi, dipendenza angolare e spiegazione microscopica dell'effetto Compton.",
  tags: [
    "Compton",
    "raggi X",
    "natura corpuscolare",
    "fotone",
    "quantità di moto",
    "scattering anelastico",
  ],
  root: {
    label: "Effetto Compton (setup e fenomenologia)",
    children: [
      {
        label: "Significato fisico fondamentale",
        children: [
          {
            label: "Natura corpuscolare del fotone",
            children: [
              { label: "Comportamento da particella nell'urto con l'elettrone" },
              { label: "Quantizzazione del momento lineare: $p = \\frac{h}{\\lambda}$" },
              { label: "Energia del quanto: $E = h\\nu = \\frac{hc}{\\lambda}$" },
            ],
          },
        ],
      },
      {
        label: "Apparato sperimentale (1923)",
        children: [
          {
            label: "Sorgente monocromatica",
            children: [
              { label: "Riga caratteristica $K_\\alpha$ del Molibdeno" },
              { label: "Lunghezza d'onda: $\\lambda_0 \\approx 0{,}0709\\text{ \\AA}$" },
            ],
          },
          {
            label: "Bersaglio diffusore",
            children: [
              { label: "Cristallo di grafite (carbonio)" },
              { label: "Elettroni periferici debolmente legati (quasi liberi)" },
            ],
          },
          {
            label: "Rivelatore a spettrometro",
            children: [
              { label: "Braccio rotante ad angolo di diffusione $\\theta$ variabile" },
              { label: "Misura dell'intensità diffusa in funzione di $\\lambda$" },
            ],
          },
        ],
      },
      {
        label: "Evidenze sperimentali",
        children: [
          {
            label: "Struttura a due picchi",
            children: [
              { label: "Picco immodificato alla lunghezza d'onda iniziale $\\lambda_0$" },
              { label: "Picco modificato spostato a $\\lambda' > \\lambda_0$" },
            ],
          },
          {
            label: "Dipendenza angolare",
            children: [
              { label: "Spostamento $\\Delta\\lambda = \\lambda' - \\lambda_0$ cresce con $\\theta$" },
              { label: "A $\\theta = 0^\\circ$: $\\Delta\\lambda = 0$ (un solo picco)" },
              { label: "A $\\theta = 180^\\circ$: spostamento massimo (backscattering)" },
            ],
          },
          {
            label: "Universalità del fenomeno",
            children: [
              { label: "$\\Delta\\lambda$ indipendente dalla natura chimica del bersaglio" },
              { label: "$\\Delta\\lambda$ indipendente dalla lunghezza d'onda iniziale $\\lambda_0$" },
            ],
          },
        ],
      },
      {
        label: "Interpretazione microscopica",
        children: [
          {
            label: "Picco modificato ($\\lambda' > \\lambda_0$)",
            children: [
              { label: "Urto elastico fotone - singolo elettrone quasi libero" },
              { label: "Elettrone rincula acquisendo energia cinetica" },
              { label: "Fotone diffuso perde energia ($E' < E_0 \\implies \\lambda' > \\lambda_0$)" },
            ],
          },
          {
            label: "Picco immodificato ($\\lambda_0$)",
            children: [
              { label: "Urto con elettroni interni fortemente legati al nucleo" },
              { label: "Interazione con l'intero atomo ($M_{\\text{atomo}} \\gg m_e$)" },
              { label: "Rinculo trascurabile $\\implies$ fotone mantiene $\\lambda_0$" },
            ],
          },
        ],
      },
      {
        label: "Legge di Compton",
        children: [
          {
            label: "Formula dello spostamento",
            children: [
              { label: "$\\Delta\\lambda = \\frac{h}{m_e c}(1 - \\cos\\theta)$" },
            ],
          },
          {
            label: "Lunghezza d'onda Compton",
            children: [
              { label: "$\\lambda_C = \\frac{h}{m_e c} \\approx 0{,}0243\\text{ \\AA} = 2{,}43\\text{ pm}$" },
              { label: "Spostamento massimo: $\\Delta\\lambda_{\\max} = 2\\lambda_C \\approx 0{,}0486\\text{ \\AA}$" },
            ],
          },
        ],
      },
    ],
  },
});
