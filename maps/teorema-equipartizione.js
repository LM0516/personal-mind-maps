/* Generated from: Teorema di Equipartizione dell'Energia */
registerMindMap({
  id: "teorema-equipartizione",
  title: "Teorema di Equipartizione dell'Energia",
  subject: "Struttura della materia",
  description:
    "Principio, calori specifici di gas e solidi, e fallimento classico agli effetti quantistici.",
  tags: [
    "equipartizione",
    "gradi di libertà",
    "calore specifico",
    "dulong-petit",
    "catastrofe ultravioletta",
  ],
  root: {
    label: "Equipartizione",
    children: [
      {
        label: "Principio",
        children: [
          { label: "Termine quadratico $\\to \\frac{1}{2}k_B T$" },
          { label: "$\\frac{p^2}{2m}$ cinetico" },
          { label: "$\\frac{1}{2}kx^2$ potenziale" },
          { label: "Solo alte $T$" },
        ],
      },
      {
        label: "Gas monoatomico",
        children: [
          { label: "3 traslazioni" },
          { label: "$U=\\frac{3}{2}N k_B T$" },
          { label: "$c_v=\\frac{3}{2}R \\approx 12{,}5$ J/mol·K" },
          { label: "Accordo con Maxwell-Boltzmann" },
        ],
      },
      {
        label: "Gas biatomico",
        children: [
          {
            label: "Manubrio rigido",
            children: [
              { label: "3 trasl. + 2 rot." },
              { label: "$I$ internucleare nullo" },
              { label: "$c_v=\\frac{5}{2}R \\approx 20{,}8$ J/mol·K" },
            ],
          },
          {
            label: "Con vibrazione",
            children: [
              { label: "+2 vibraz. (cin.+pot.)" },
              { label: "7 gradi totali" },
              { label: "$c_v=\\frac{7}{2}R$" },
            ],
          },
        ],
      },
      {
        label: "Solidi — Dulong-Petit",
        children: [
          { label: "Oscillatori armonici 3D" },
          { label: "6 termini (3 cin.+3 pot.)" },
          { label: "$U=3N k_B T$" },
          { label: "$c_v=3R$" },
        ],
      },
      {
        label: "Fallimento classico",
        children: [
          {
            label: "Congelamento gradi",
            children: [
              { label: "$\\Delta E \\gg k_B T$" },
              { label: "$\\theta_{rot}$, $\\theta_{vib}$" },
              { label: "Attivi solo per $T \\gg \\theta$" },
            ],
          },
          {
            label: "Corpo nero",
            children: [
              { label: "Rayleigh-Jeans" },
              { label: "Catastrofe ultravioletta" },
            ],
          },
          {
            label: "Quantizzazione",
            children: [
              { label: "Planck — quanti discreti" },
              { label: "Recupera classico ad alte $T$" },
            ],
          },
        ],
      },
    ],
  },
});
