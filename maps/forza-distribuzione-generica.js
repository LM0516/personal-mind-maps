/* Generated from: Legge di forza per distribuzione generica */
registerMindMap({
  id: "forza-distribuzione-generica",
  title: "Legge di forza per distribuzione generica di corrente",
  subject: "Fisica II",
  description: "Da Lorentz su singola carica alla densità di forza magnetica J × B e integrale di volume.",
  tags: ["Lorentz", "densità di corrente", "forza magnetica"],
  root: {
    label: "Forza su distribuzione $\\vec{J}$",
    children: [
      {
        label: "Lorentz (carica singola)",
        children: [
          { label: "$\\vec{F}_B = q\\vec{v} \\times \\vec{B}$" },
        ],
      },
      {
        label: "Passaggio a $\\vec{J}$",
        children: [
          { label: "$dq = \\rho\\, dV$" },
          { label: "$\\vec{J} = \\rho\\vec{v}$" },
          { label: "$d\\vec{F} = (\\vec{J} \\times \\vec{B})\\, dV$" },
        ],
      },
      {
        label: "Densità di forza",
        children: [
          { label: "$\\vec{f}_m = \\vec{J} \\times \\vec{B}$" },
          { label: "Forza per unità di volume" },
        ],
      },
      {
        label: "Forza totale",
        children: [
          { label: "$\\vec{F}_m = \\int_V (\\vec{J} \\times \\vec{B})\\, dV$" },
        ],
      },
    ],
  },
});
