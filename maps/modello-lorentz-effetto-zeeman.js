/* Generated from: Modello di Lorentz per l'effetto Zeeman.md */
registerMindMap({
  id: "modello-lorentz-effetto-zeeman",
  title: "Modello di Lorentz per l'effetto Zeeman",
  subject: "Fisica III",
  description: "Spiegazione classica dello splitting Zeeman: carica legata elasticamente, forza di Lorentz, tripletto/doppietto e misura di q/m.",
  tags: ["zeeman", "lorentz", "fisica classica", "elettrone", "q/m"],
  root: {
    label: "Modello di Lorentz (Zeeman)",
    children: [
      {
        label: "Ipotesi del modello",
        children: [
          { label: "Forza elastica centrale: $\\vec{F} = -b\\vec{r}$" },
          { label: "Frequenza propria $\\nu_0 = \\frac{1}{2\\pi}\\sqrt{\\frac{b}{m}}$" },
          { label: "Carica accelerata → irraggia a $\\nu_0$" },
          { label: "Luce = onda trasversale" },
        ],
      },
      {
        label: "Atomo in campo $\\vec{B} \\parallel z$",
        children: [
          {
            label: "Forza di Lorentz $\\vec{F} = q(\\vec{v}\\times\\vec{B})$",
          },
          {
            label: "Componente $\\parallel B$",
            children: [
              { label: "$\\vec{v}\\times\\vec{B} = 0$" },
              { label: "Resta a $\\nu_0$" },
            ],
          },
          {
            label: "Componenti $\\perp B$ (piano $xy$)",
            children: [
              { label: "Due moti circolari controrotanti" },
              { label: "$B$ altera la forza centripeta" },
              { label: "Frequenze $\\nu_0 \\pm \\Delta\\nu$" },
            ],
          },
        ],
      },
      {
        label: "Risultato",
        children: [
          { label: "$\\Delta\\nu = \\frac{q}{m}\\frac{B}{2\\pi}$" },
          { label: "Approx: $\\Delta\\nu \\ll \\nu_0$" },
        ],
      },
      {
        label: "Confronto con l'esperimento",
        children: [
          {
            label: "Osservazione ortogonale",
            children: [
              { label: "Tripletto $\\nu_0-\\Delta\\nu,\\ \\nu_0,\\ \\nu_0+\\Delta\\nu$" },
              { label: "Centrale = oscillazione $\\parallel B$" },
            ],
          },
          {
            label: "Osservazione longitudinale",
            children: [
              { label: "Doppietto $\\nu_0 \\pm \\Delta\\nu$" },
              { label: "Centrale assente: no onde trasversali lungo l'osservazione" },
            ],
          },
        ],
      },
      {
        label: "Significato storico",
        children: [
          { label: "Determina $q/m$ dell'emittente" },
          { label: "$q/m \\approx 1{,}6\\cdot10^{11}$ C/kg" },
          { label: "Accordo con Thomson (raggi catodici)" },
          { label: "Elettroni dentro gli atomi" },
        ],
      },
      {
        label: "Limiti",
        children: [
          { label: "Fallisce sullo Zeeman anomalo" },
          { label: "Serve MQ + spin dell'elettrone" },
        ],
      },
    ],
  },
});
