/* Generated from: Relazione di dispersione nel modello del solido */
registerMindMap({
  id: "relazione-dispersione-solido",
  title: "Relazione di dispersione nel modello del solido",
  subject: "Fisica III",
  description: "Come ω(k) emerge da una catena 1D di atomi con interazione ai primi vicini, e i suoi limiti (Debye, zona di Brillouin).",
  tags: ["solidi", "fononi", "dispersione", "debye", "brillouin"],
  root: {
    label: "Relazione di dispersione ω(k)",
    children: [
      {
        label: "Cos'è",
        children: [
          { label: "Lega frequenza di vibrazione $\\omega$ al numero d'onda $k$" },
          { label: "Determina lo spettro di eccitazioni del reticolo" },
          { label: "Fondamentale per le proprietà termiche (es. calore specifico)" },
        ],
      },
      {
        label: "Modello semplificato del solido",
        children: [
          { label: "Catena 1D di particelle" },
          { label: "Massa $m$, distanza di equilibrio $a$" },
          {
            label: "Approssimazione dei primi vicini",
            children: [
              { label: "Ogni atomo interagisce solo con n−1 e n+1" },
              { label: "Interazione elastica: molla di costante $\\beta$" },
            ],
          },
        ],
      },
      {
        label: "Derivazione",
        children: [
          {
            label: "Equazione del moto",
            children: [
              { label: "$m \\ddot{\\xi}_n = \\beta(\\xi_{n+1}+\\xi_{n-1}-2\\xi_n)$" },
            ],
          },
          {
            label: "Ansatz onda viaggiante",
            children: [
              { label: "$\\xi_n = \\xi_0 e^{i(\\omega t + kna)}$" },
            ],
          },
          {
            label: "Relazione algebrica",
            children: [
              { label: "$-m\\omega^2 = 2\\beta(\\cos ka - 1)$" },
            ],
          },
          {
            label: "Identità trigonometrica",
            children: [
              { label: "$1-\\cos ka = 2\\sin^2\\frac{ka}{2}$" },
            ],
          },
          {
            label: "Risultato finale",
            children: [
              { label: "$\\omega = \\pm 2\\sqrt{\\beta/m}\\,\\sin(ka/2)$" },
            ],
          },
        ],
      },
      {
        label: "Regimi al variare di $k$",
        children: [
          {
            label: "Grandi lunghezze d'onda ($k \\to 0$)",
            children: [
              { label: "$\\sin(ka/2) \\approx ka/2$" },
              { label: "Relazione lineare: $\\omega \\approx v_s k$" },
              { label: "$v_s$ = velocità del suono nel solido" },
            ],
          },
          {
            label: "Modello di Debye",
            children: [
              { label: "Si basa sull'approssimazione lineare" },
              { label: "Solido trattato come continuo elastico isotropo" },
              { label: "Ignora la natura discreta degli atomi" },
              { label: "Accurato a basse temperature (solo modi a bassa frequenza eccitati)" },
            ],
          },
          {
            label: "Bordo zona di Brillouin ($\\lambda \\to a$)",
            children: [
              { label: "Natura discreta del reticolo diventa rilevante" },
              { label: "Linearità si perde" },
              { label: "Velocità di gruppo $d\\omega/dk \\to 0$" },
            ],
          },
        ],
      },
      {
        label: "Significato",
        children: [
          { label: "Debye = continuo elastico, valido solo per basse frequenze (molti atomi coinvolti)" },
          { label: "Modello microscopico rivela la struttura granulare della materia" },
        ],
      },
    ],
  },
});
