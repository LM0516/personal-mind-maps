/* Generated from: Caratterizzazione molecolare di un gas ideale */
registerMindMap({
  id: "caratterizzazione-molecolare-gas-ideale",
  title: "Caratterizzazione molecolare di un gas ideale",
  subject: "Fisica 3",
  description: "Teoria cinetica: ipotesi, pressione, temperatura, Maxwell, equipartizione, trasporto.",
  tags: ["teoria cinetica", "gas ideale", "maxwell", "equipartizione", "libero cammino medio"],
  root: {
    label: "Gas ideale — teoria cinetica",
    children: [
      {
        label: "Ipotesi del modello",
        children: [
          { label: "$N$ molecole uguali" },
          { label: "Urti elastici" },
          {
            label: "Assenza interazioni",
            children: [
              { label: "Energia solo cinetica" },
              { label: "Volume proprio trascurabile" },
            ],
          },
          {
            label: "Caos molecolare",
            children: [
              { label: "Densità uniforme" },
              { label: "Spazio isotropo" },
            ],
          },
        ],
      },
      {
        label: "Pressione",
        children: [
          { label: "Urti sulle pareti" },
          { label: "$\\Delta p = 2 m v_x$" },
          { label: "$\\langle v_x^2\\rangle = \\frac{1}{3}\\langle v^2\\rangle$" },
          { label: "$P = \\frac{Nm\\langle v^2\\rangle}{3V}$" },
        ],
      },
      {
        label: "Temperatura",
        children: [
          { label: "Confronto $PV = NkT$" },
          { label: "$\\langle E_k\\rangle = \\frac{3}{2}kT$" },
          { label: "$k = 1.38\\cdot10^{-23}$ J/K" },
          { label: "T = energia cinetica media" },
          { label: "300 K: N$_2$ ~ 0.025 eV" },
        ],
      },
      {
        label: "Distribuzione di Maxwell",
        children: [
          { label: "$n(v)dv = 4\\pi N\\left(\\frac{m}{2\\pi kT}\\right)^{3/2} v^2 e^{-\\frac{mv^2}{2kT}}dv$" },
          { label: "$v_{mp} = \\sqrt{\\frac{2kT}{m}}$" },
          { label: "$\\langle v\\rangle = \\sqrt{\\frac{8kT}{\\pi m}}$" },
          { label: "$v_{rms} = \\sqrt{\\frac{3kT}{m}}$" },
          { label: "$v_{rms} > \\langle v\\rangle > v_{mp}$" },
        ],
      },
      {
        label: "Equipartizione",
        children: [
          { label: "$\\frac{1}{2}kT$ per grado di libertà" },
          {
            label: "Monoatomico",
            children: [
              { label: "3 gdl traslazionali" },
              { label: "$C_v = \\frac{3}{2}R$" },
            ],
          },
          {
            label: "Biatomico",
            children: [
              { label: "5 gdl (3 tras + 2 rot)" },
              { label: "$C_v = \\frac{5}{2}R$" },
            ],
          },
          { label: "Vibrazioni: solo alte T" },
        ],
      },
      {
        label: "Libero cammino medio",
        children: [
          { label: "$l = \\frac{1}{\\sqrt{2}\\,n\\sigma}$" },
          { label: "$\\sigma = \\pi d^2$ (sezione d'urto)" },
          {
            label: "Trasporto",
            children: [
              { label: "Viscosità $\\eta \\propto \\sqrt{T}$, indip. da P" },
              { label: "Conducibilità $k \\propto \\sqrt{T}$" },
            ],
          },
        ],
      },
    ],
  },
});
