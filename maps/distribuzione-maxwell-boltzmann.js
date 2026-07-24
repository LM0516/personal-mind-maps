/* Generated from: Distribuzione di Maxwell-Boltzmann */
registerMindMap({
  id: "distribuzione-maxwell-boltzmann",
  title: "Distribuzione di Maxwell-Boltzmann",
  subject: "Struttura della materia",
  description:
    "Distribuzione classica delle velocità: derivazione, velocità tipiche, equipartizione e limite di validità.",
  tags: [
    "maxwell-boltzmann",
    "distribuzione velocità",
    "gas ideale",
    "equipartizione",
    "volume quantistico",
  ],
  root: {
    label: "Maxwell-Boltzmann",
    children: [
      {
        label: "Punto di partenza",
        children: [
          { label: "Limite classico FD/BE" },
          { label: "Gas ideale in equilibrio" },
          { label: "Spazio delle fasi $(q,p)$" },
          { label: "$f_1=\\frac{e^{-\\beta h(q,p)}}{Z_1}$" },
          { label: "$h=\\frac{|p|^2}{2m}+U(q)$" },
        ],
      },
      {
        label: "Distribuzioni",
        children: [
          {
            label: "Componente 1D",
            children: [
              { label: "Gaussiana centrata in 0" },
              { label: "$f(v_x)=\\sqrt{\\frac{m}{2\\pi k_B T}}\\,e^{-\\frac{mv_x^2}{2k_B T}}$" },
            ],
          },
          {
            label: "Modulo 3D (speed)",
            children: [
              { label: "Coordinate sferiche" },
              { label: "Fattore $v^2$" },
              { label: "$f(v)=4\\pi\\left(\\frac{m}{2\\pi k_B T}\\right)^{3/2}v^2 e^{-\\frac{mv^2}{2k_B T}}$" },
            ],
          },
        ],
      },
      {
        label: "Velocità tipiche",
        children: [
          { label: "Più probabile: $v_p=\\sqrt{\\frac{2k_B T}{m}}$" },
          { label: "Media: $\\langle v\\rangle=\\sqrt{\\frac{8k_B T}{\\pi m}}$" },
          { label: "Quadratica media: $v_{rms}=\\sqrt{\\frac{3k_B T}{m}}$" },
        ],
      },
      {
        label: "Equipartizione",
        children: [
          { label: "$\\langle E_{kin}\\rangle=\\frac{1}{2}m\\langle v^2\\rangle$" },
          { label: "$\\langle E_{kin}\\rangle=\\frac{3}{2}k_B T$" },
          { label: "$\\frac{1}{2}k_B T$ per grado quadratico" },
        ],
      },
      {
        label: "Limite di validità",
        children: [
          { label: "$\\langle n_\\alpha\\rangle \\ll 1$" },
          { label: "$V/N \\gg V_Q=\\lambda_T^3$" },
          { label: "Onde non sovrapposte" },
        ],
      },
    ],
  },
});
