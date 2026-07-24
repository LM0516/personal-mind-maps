/* Generated from: Potenza di Larmor (non relativistica) - derivazione e significato */
registerMindMap({
  id: "larmor-derivazione",
  title: "Potenza di Larmor — derivazione non relativistica",
  subject: "Fisica II",
  description: "Derivazione della formula di Larmor dal kink nelle linee di campo, via Poynting e integrazione angolare.",
  tags: ["Larmor", "radiazione", "Poynting", "kink"],
  root: {
    label: "Larmor (derivazione)",
    children: [
      {
        label: "Risultato",
        children: [
          { label: "$P = \\frac{q^2 a^2}{6\\pi\\epsilon_0 c^3}$" },
          { label: "$\\propto \\sin^2\\theta$" },
          { label: "Max a $\\theta = 90°$, nulla lungo $\\vec{a}$" },
        ],
      },
      {
        label: "Setup — kink",
        children: [
          { label: "Carica a riposo, poi $a$ per $\\Delta t$" },
          { label: "Velocità finale $\\Delta v = a \\Delta t$" },
          { label: "Componente radiale + trasversale" },
        ],
      },
      {
        label: "Campo $E_\\theta$",
        children: [
          {
            label: "Rapporto $E_\\theta / E_r$",
            children: [
              { label: "$\\frac{aR\\sin\\theta}{c^2}$" },
            ],
          },
          { label: "$E_r = \\frac{q}{4\\pi\\epsilon_0 R^2}$ (Coulomb)" },
          { label: "$E_\\theta = \\frac{qa\\sin\\theta}{4\\pi\\epsilon_0 c^2 R}$" },
        ],
      },
      {
        label: "Poynting",
        children: [
          { label: "$S = c\\epsilon_0 E_\\theta^2$" },
          { label: "$S = \\frac{q^2 a^2 \\sin^2\\theta}{16\\pi^2\\epsilon_0 c^3 R^2}$" },
        ],
      },
      {
        label: "Integrazione",
        children: [
          { label: "$dA = 2\\pi R^2 \\sin\\theta\\, d\\theta$" },
          { label: "$\\int_0^\\pi \\sin^3\\theta\\, d\\theta = 4/3$" },
          { label: "→ $P = \\frac{q^2 a^2}{6\\pi\\epsilon_0 c^3}$" },
        ],
      },
    ],
  },
});
