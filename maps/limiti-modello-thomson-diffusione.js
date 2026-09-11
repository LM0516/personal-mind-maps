/* Generated from: Limiti del modello di Thomson per la diffusione.md */
registerMindMap({
  id: "limiti-modello-thomson-diffusione",
  title: "Limiti del modello di Thomson per la diffusione dei raggi X",
  subject: "Fisica III",
  description:
    "Confronto tra previsioni classiche di Thomson e dati sperimentali (Barkla), e processi quantistici di interazione radiazione-materia.",
  tags: [
    "Thomson",
    "diffusione raggi X",
    "limiti classici",
    "effetto fotoelettrico",
    "effetto Compton",
    "produzione di coppie",
  ],
  root: {
    label: "Limiti del modello di Thomson per la diffusione",
    children: [
      {
        label: "Previsioni del modello classico",
        children: [
          {
            label: "Sezione d'urto costante",
            children: [
              { label: "$\\sigma_{el} = \\frac{8\\pi}{3} r_{cl}^2 \\approx 0{,}666\\text{ barn}$" },
              { label: "Dipende unicamente da costanti universali ($e, m_e, c, \\varepsilon_0$)" },
            ],
          },
          {
            label: "Indipendenza da lunghezza d'onda",
            children: [{ label: "Nessuna variazione con $\\lambda$ o energia del fascio" }],
          },
          {
            label: "Rapporto teorico",
            children: [
              { label: "$\\frac{\\sigma_{\\text{sperimentale}}}{Z\\sigma_{el}} = 1$" },
              { label: "Valore atteso identico per qualsiasi elemento chimico" },
            ],
          },
        ],
      },
      {
        label: "Evidenza sperimentale (Barkla, 1909)",
        children: [
          {
            label: "Dipendenza dalla lunghezza d'onda",
            children: [
              { label: "Forte variazione del rapporto con $\\lambda$" },
              { label: "Crescita rapida al crescere di $\\lambda$ (basse energie)" },
            ],
          },
          {
            label: "Ruolo del numero atomico $Z$",
            children: [
              { label: "Divergenza estrema per atomi pesanti (alto $Z$, es. Sn, Au)" },
              { label: "Attenuazione reale superiore di diversi ordini di grandezza" },
            ],
          },
          {
            label: "Regime di validità approssimata",
            children: [
              { label: "Accordo ($\approx 1$) solo per elementi molto leggeri (es. H)" },
              { label: "Radiazioni a brevissima lunghezza d'onda (energie elevate)" },
            ],
          },
        ],
      },
      {
        label: "Processi quantistici reali",
        children: [
          {
            label: "Effetto fotoelettrico",
            children: [
              { label: "Dominante a basse energie e alti $Z$" },
              { label: "Assorbimento totale del fotone ed espulsione elettroni interni" },
              { label: "Spiega l'enorme attenuazione rispetto alla sola diffusione" },
            ],
          },
          {
            label: "Effetto Compton",
            children: [
              { label: "Dominante a energie intermedie ($>10\\text{ keV}$)" },
              { label: "Diffusione anelastica su elettroni debolmente legati" },
              { label: "Spostamento in lunghezza d'onda: $\\lambda' > \\lambda_0$" },
            ],
          },
          {
            label: "Produzione di coppie",
            children: [
              { label: "Soglia energetica minima: $E \\ge 2 m_e c^2 \\approx 1{,}02\\text{ MeV}$" },
              { label: "Creazione coppia $e^- e^+$ nel campo coulombiano nucleare" },
            ],
          },
        ],
      },
      {
        label: "Origine concettuale del fallimento",
        children: [
          {
            label: "Ipotesi classica limitata",
            children: [{ label: "Raggi X trattati puramente come onde continue su cariche libere" }],
          },
          {
            label: "Necessità quantistica",
            children: [
              { label: "Quantizzazione dell'energia radiante (fotoni)" },
              { label: "Scambi energetici discreti e stati legati atomici" },
            ],
          },
        ],
      },
    ],
  },
});
