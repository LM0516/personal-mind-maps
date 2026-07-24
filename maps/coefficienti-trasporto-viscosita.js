/* Generated from: Coefficienti di trasporto - viscosità */
registerMindMap({
  id: "coefficienti-trasporto-viscosita",
  title: "Coefficienti di trasporto — viscosità",
  subject: "Fisica 3",
  description: "Viscosità come trasporto di quantità di moto: definizione, derivazione cinetica e proprietà.",
  tags: ["teoria cinetica", "viscosità", "trasporto", "libero cammino medio", "conducibilità"],
  root: {
    label: "Viscosità",
    children: [
      {
        label: "Trasporto",
        children: [
          { label: "Quantità di moto $\\to$ viscosità" },
          { label: "Energia $\\to$ conducibilità" },
          { label: "Materia $\\to$ diffusione" },
        ],
      },
      {
        label: "Definizione",
        children: [
          { label: "Attrito interno del fluido" },
          { label: "Gradiente $\\partial u_x/\\partial z$" },
          { label: "Pressione tangenziale $P_{zx}$" },
          { label: "$P_{zx} = -\\eta\\,\\frac{\\partial u_x}{\\partial z}$" },
        ],
      },
      {
        label: "Meccanismo microscopico",
        children: [
          { label: "Molecole trasportano q. di moto" },
          { label: "$n/6$ su, $n/6$ giù" },
          { label: "Ultima collisione a $l$" },
          { label: "$P_{zx} = -\\frac{1}{3}n\\langle v\\rangle m l\\,\\frac{\\partial u_x}{\\partial z}$" },
          { label: "$\\eta = \\frac{1}{3}nm\\langle v\\rangle l = \\frac{m\\langle v\\rangle}{3\\sqrt{2}\\sigma}$" },
        ],
      },
      {
        label: "Proprietà",
        children: [
          { label: "Indipendente da P e densità ($n\\,l$ si elidono)" },
          { label: "$\\eta \\propto \\sqrt{T}$" },
        ],
      },
      {
        label: "Osservazioni",
        children: [
          { label: "Loschmidt $\\to$ stima $N_A$" },
          { label: "$N_2$: $\\eta \\approx 1.78\\cdot10^{-4}$ g/(cm s)" },
          { label: "$\\frac{k}{\\eta}\\frac{m}{c}$: sperim. 1.3–2.5 (ideale 1)" },
        ],
      },
    ],
  },
});
