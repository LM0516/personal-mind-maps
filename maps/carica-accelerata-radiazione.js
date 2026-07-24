/* Generated from: Moto di una carica accelerata - radiazione */
registerMindMap({
  id: "carica-accelerata-radiazione",
  title: "Moto di una carica accelerata — radiazione",
  subject: "Fisica II",
  description: "Campi di radiazione, formula di Larmor, pattern angolare di emissione.",
  tags: ["radiazione", "Larmor", "Poynting", "Lienard", "carica accelerata"],
  root: {
    label: "Carica accelerata",
    children: [
      {
        label: "Perturbazione",
        children: [
          { label: "\"Gomito\" nelle linee di campo" },
          { label: "Si propaga a $c$" },
          { label: "Raccorda campo statico e in moto" },
        ],
      },
      {
        label: "Campi di radiazione",
        children: [
          {
            label: "Decadimento $1/r$",
            children: [
              { label: "vs statico: $1/r^2$" },
              { label: "Energia a grandi distanze" },
            ],
          },
          { label: "$E_{rad} = \\frac{q}{4\\pi\\epsilon_0} \\frac{a \\sin\\theta}{c^2 r} \\hat{u}_\\theta$" },
          { label: "$B_{rad} = \\frac{\\hat{u}_r \\times E_{rad}}{c}$" },
        ],
      },
      {
        label: "Poynting",
        children: [
          { label: "$S = c\\varepsilon_0 E^2_{rad} \\hat{u}_r$" },
          { label: "$\\propto \\frac{a^2 \\sin^2\\theta}{r^2}$" },
        ],
      },
      {
        label: "Larmor",
        children: [
          { label: "$P = \\frac{2}{3} \\frac{q^2 a^2}{4\\pi\\epsilon_0 c^3}$" },
          { label: "Integrale su angolo solido" },
        ],
      },
      {
        label: "Pattern angolare",
        children: [
          { label: "Nulla lungo $\\vec{a}$" },
          { label: "Massima a $\\theta = 90°$" },
        ],
      },
      {
        label: "Caso relativistico",
        children: [
          { label: "Lienard" },
          { label: "Fino a $\\gamma^6$ (longitudinale)" },
        ],
      },
    ],
  },
});
