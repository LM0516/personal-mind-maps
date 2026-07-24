/* Generated from: Energia cinetica media e temperatura */
registerMindMap({
  id: "energia-cinetica-media-temperatura",
  title: "Energia cinetica media e temperatura",
  subject: "Fisica 3",
  description: "Interpretazione microscopica della temperatura, equipartizione e velocità molecolari.",
  tags: ["teoria cinetica", "temperatura", "energia cinetica", "equipartizione", "boltzmann"],
  root: {
    label: "Energia cinetica e temperatura",
    children: [
      {
        label: "Derivazione",
        children: [
          { label: "$P = \\frac{Nm\\langle v^2\\rangle}{3V}$" },
          { label: "$\\langle E_k\\rangle = \\frac{1}{2}m\\langle v^2\\rangle$" },
          { label: "$PV = \\frac{2}{3}N\\langle E_k\\rangle$" },
          { label: "Confronto $PV = nRT$, $n = N/N_A$" },
          { label: "$\\langle E_k\\rangle = \\frac{3}{2}kT$" },
          { label: "$k \\approx 1.38\\cdot10^{-23}$ J/K" },
          { label: "T = misura energia cinetica media" },
        ],
      },
      {
        label: "Equipartizione",
        children: [
          { label: "$\\frac{1}{2}kT$ per gdl quadratico" },
          { label: "Monoatomico: 3 tras $\\to \\frac{3}{2}kT$" },
          { label: "Biatomico rigido: +2 rot $\\to \\frac{5}{2}kT$" },
          { label: "Biatomico vibrante: +2 vib $\\to \\frac{7}{2}kT$" },
          { label: "Attivazione gdl: origine quantistica" },
        ],
      },
      {
        label: "Velocità molecolari",
        children: [
          { label: "$v_{rms} = \\sqrt{\\frac{3kT}{m}}$" },
          { label: "300 K: N$_2$ ~ 0.025 eV" },
          { label: "300 K: $v_{rms}$ ~ 500 m/s" },
          {
            label: "Maxwell-Boltzmann",
            children: [
              { label: "$v_{mp} = \\sqrt{\\frac{2kT}{m}}$" },
              { label: "$v_{mp} < v_{rms}$" },
            ],
          },
        ],
      },
    ],
  },
});
