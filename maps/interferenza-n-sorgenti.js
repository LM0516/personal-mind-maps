/* Generated from: Interferenza a n sorgenti - generalizzazione */
registerMindMap({
  id: "interferenza-n-sorgenti",
  title: "Interferenza a n sorgenti",
  subject: "Fisica II",
  description: "Sovrapposizione di N sorgenti coerenti, figura di diffrazione e potere risolutivo.",
  tags: ["interferenza", "diffrazione", "reticolo", "fasori", "Rayleigh"],
  root: {
    label: "Interferenza N sorgenti",
    children: [
      {
        label: "Linearità di Maxwell",
        children: [
          { label: "Sovrapposizione campi" },
          { label: "Metodo fasoriale" },
        ],
      },
      {
        label: "Setup",
        children: [
          { label: "$N$ sorgenti coerenti" },
          { label: "Ampiezza uguale $A_1$" },
          { label: "Sfasamento costante $\\delta$" },
          { label: "$\\delta = k d \\sin\\alpha$" },
        ],
      },
      {
        label: "Campo totale",
        children: [
          {
            label: "Serie geometrica",
            children: [
              { label: "$E_{\\text{tot}} = A_1 \\sum_{n=0}^{N-1} e^{in\\delta}$" },
              { label: "$= A_1 \\frac{1 - e^{iN\\delta}}{1 - e^{i\\delta}}$" },
            ],
          },
          {
            label: "Forma con seni",
            children: [
              { label: "$E_{\\text{tot}} = A_1 e^{i\\frac{N-1}{2}\\delta} \\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)}$" },
            ],
          },
        ],
      },
      {
        label: "Intensità",
        children: [
          { label: "$I = I_1 \\left(\\frac{\\sin(N\\delta/2)}{\\sin(\\delta/2)}\\right)^2$" },
          { label: "$I \\propto |E_{\\text{tot}}|^2$" },
        ],
      },
      {
        label: "Figura di diffrazione",
        children: [
          {
            label: "Massimi principali",
            children: [
              { label: "$\\delta/2 = m\\pi$" },
              { label: "$I_{\\max} = N^2 I_1$" },
              { label: "Più stretti con $N$ grande" },
            ],
          },
          {
            label: "Minimi e massimi secondari",
            children: [
              { label: "$N - 1$ tra due principali" },
              { label: "Molto più deboli" },
            ],
          },
        ],
      },
      {
        label: "Potere risolutivo",
        children: [
          { label: "Criterio di Rayleigh" },
          { label: "$\\frac{\\lambda}{\\Delta\\lambda} = mN$" },
          { label: "$m$ = ordine spettro" },
          { label: "$N$ = numero fenditure" },
        ],
      },
    ],
  },
});
