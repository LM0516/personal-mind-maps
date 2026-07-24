/* Generated from: Diffrazione - un modo per trovare il primo massimo senza fare il conto completo */
registerMindMap({
  id: "diffrazione-massimi-secondari",
  title: "Diffrazione — trovare i massimi secondari",
  subject: "Fisica II",
  description: "Scorciatoia per localizzare i massimi secondari della singola fenditura senza risolvere tan β = β.",
  tags: ["diffrazione", "fenditura", "fasori", "Huygens", "minimi"],
  root: {
    label: "Massimi secondari",
    children: [
      {
        label: "Intensità",
        children: [
          { label: "$I = I_0 \\left(\\frac{\\sin\\beta}{\\beta}\\right)^2$" },
          { label: "$\\beta = \\frac{\\pi a \\sin\\theta}{\\lambda}$" },
        ],
      },
      {
        label: "Problema: $\\tan\\beta = \\beta$",
        children: [
          { label: "Equazione trascendente" },
          { label: "Non risolvibile a mano" },
        ],
      },
      {
        label: "Scorciatoia: metà tra minimi",
        children: [
          {
            label: "Minimi (facili)",
            children: [
              { label: "$a \\sin\\theta = m\\lambda$" },
              { label: "$m = 1, 2, 3, \\ldots$" },
            ],
          },
          {
            label: "Primo massimo secondario",
            children: [
              { label: "$\\sin\\theta \\approx \\frac{3}{2}\\frac{\\lambda}{a}$" },
              { label: "A metà tra $m=1$ e $m=2$" },
            ],
          },
        ],
      },
      {
        label: "Perché i minimi: annullamento a coppie",
        children: [
          {
            label: "Meccanismo",
            children: [
              { label: "Dividi fenditura in 2 metà" },
              { label: "Raggi distanti $a/2$" },
              { label: "Differenza cammino $\\lambda/2$ → cancellazione" },
            ],
          },
          {
            label: "Minimi successivi",
            children: [
              { label: "Dividi in 4, 6, 8 parti" },
              { label: "$\\frac{a}{2}\\sin\\theta = \\frac{\\lambda}{2} \\Rightarrow a\\sin\\theta = \\lambda$" },
            ],
          },
        ],
      },
      {
        label: "Fasori (visione completa)",
        children: [
          { label: "Huygens: ogni punto = sorgentina" },
          {
            label: "Frecce punta-coda",
            children: [
              { label: "1 giro ($360°$) → cerchio → minimo" },
              { label: "$m$ giri → $m$-esimo minimo" },
              { label: "Rotazione piccola → linea → massimo centrale" },
            ],
          },
        ],
      },
      {
        label: "Nota: solo singola fenditura",
        children: [
          { label: "Reticolo: $d\\sin\\theta = m\\lambda$ (esatto)" },
          { label: "→ vedi: Interferenza N sorgenti" },
        ],
      },
    ],
  },
});
