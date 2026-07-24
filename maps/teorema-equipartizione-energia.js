/* Generated from: Teorema di Equipartizione dell'Energia */
registerMindMap({
  id: "teorema-equipartizione-energia",
  title: "Teorema di equipartizione dell'energia",
  subject: "Fisica 3",
  description: "Enunciato, gradi di libertà, calori specifici e fallimento classico.",
  tags: ["meccanica statistica", "equipartizione", "calore specifico", "gradi di libertà", "quantizzazione"],
  root: {
    label: "Equipartizione",
    children: [
      {
        label: "Principio",
        children: [
          { label: "Sistema in equilibrio termico" },
          { label: "Termine quadratico $\\to \\frac{1}{2}k_B T$" },
          { label: "H = somma di quadrati" },
          { label: "es. $\\frac{p^2}{2m}$, $\\frac{1}{2}kx^2$" },
        ],
      },
      {
        label: "Gradi di libertà",
        children: [
          { label: "Traslazioni: 3 $\\to \\frac{3}{2}RT$" },
          { label: "Rotazioni: 2 $\\to RT$" },
          { label: "Vibrazioni: 2 (cin+pot) $\\to RT$" },
        ],
      },
      {
        label: "Calore specifico $c_v$",
        children: [
          { label: "Monoatomico: $\\frac{3}{2}R \\approx 12.5$" },
          { label: "Biatomico rigido: $\\frac{5}{2}R \\approx 20.8$" },
          { label: "Biatomico vibrante: $\\frac{7}{2}R$" },
          {
            label: "Solidi — Dulong-Petit",
            children: [
              { label: "Oscillatore 3D: 6 gdl" },
              { label: "$c_v = 3R$" },
            ],
          },
        ],
      },
      {
        label: "Fallimento classico",
        children: [
          { label: "Congelamento gdl: $\\Delta E \\gg k_B T$" },
          { label: "$\\theta_{rot}$, $\\theta_{vib}$ caratteristiche" },
          { label: "$c_v$ varia con T (es. $H_2$)" },
          { label: "Catastrofe UV (Rayleigh-Jeans)" },
          { label: "Planck: quantizzazione" },
        ],
      },
    ],
  },
});
