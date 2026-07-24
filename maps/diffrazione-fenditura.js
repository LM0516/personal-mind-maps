/* Generated from: Diffrazione da una fenditura (con tutti i calcoli) */
registerMindMap({
  id: "diffrazione-fenditura",
  title: "Diffrazione da una fenditura (con tutti i calcoli)",
  subject: "Fisica II",
  description: "Derivazione completa del pattern di diffrazione da singola fenditura via Huygens-Fresnel.",
  tags: ["diffrazione", "Huygens-Fresnel", "sinc", "risoluzione", "Fourier"],
  root: {
    label: "Diffrazione da fenditura",
    children: [
      {
        label: "Setup",
        children: [
          { label: "Onda piana su fenditura $a$" },
          { label: "Schermo a $L \\gg a$" },
          { label: "Striscioline $dy$" },
        ],
      },
      {
        label: "Huygens-Fresnel",
        children: [
          { label: "Sorgenti secondarie" },
          { label: "Tutte in fase" },
          { label: "$\\Delta r = y \\sin\\theta$" },
          { label: "$d\\phi = \\frac{2\\pi}{\\lambda} y \\sin\\theta$" },
        ],
      },
      {
        label: "Integrale del campo",
        children: [
          { label: "$E(\\theta) = \\frac{E_0}{a} \\int_{-a/2}^{a/2} e^{i \\frac{2\\beta}{a} y} dy$" },
          { label: "$\\beta = \\frac{\\pi a \\sin\\theta}{\\lambda}$" },
          { label: "Eulero: $\\sin\\beta = \\frac{e^{i\\beta}-e^{-i\\beta}}{2i}$" },
          { label: "$E(\\theta) = E_0 \\frac{\\sin\\beta}{\\beta}$" },
        ],
      },
      {
        label: "Intensità",
        children: [
          { label: "$I(\\theta) = I_0 \\left(\\frac{\\sin\\beta}{\\beta}\\right)^2$" },
          {
            label: "Minimi",
            children: [
              { label: "$\\sin\\beta = 0,\\; \\beta \\neq 0$" },
              { label: "$a \\sin\\theta = m\\lambda$" },
              { label: "$y_m \\approx m \\frac{\\lambda L}{a}$" },
            ],
          },
          {
            label: "Massimo centrale",
            children: [
              { label: "$\\lim_{\\beta\\to 0} \\frac{\\sin\\beta}{\\beta} = 1$" },
              { label: "Larghezza: $\\Delta y = \\frac{2\\lambda L}{a}$" },
              { label: "$a$ piccolo → massimo largo" },
            ],
          },
          {
            label: "Massimi secondari",
            children: [
              { label: "$\\tan\\beta = \\beta$" },
              { label: "Primo: $4.5\\% \\, I_0$" },
              { label: "Secondo: $1.6\\% \\, I_0$" },
            ],
          },
        ],
      },
      {
        label: "Apertura circolare",
        children: [
          { label: "$a \\sin\\alpha_z = 1.22\\, m_z \\lambda$" },
          { label: "Disco + anelli concentrici" },
          { label: "Anche per ostacolo opaco" },
        ],
      },
      {
        label: "Regimi",
        children: [
          { label: "$a \\gg \\lambda$ → ottica geometrica" },
          { label: "$a \\sim \\lambda$ → diffrazione dominante" },
        ],
      },
      {
        label: "Conseguenze",
        children: [
          { label: "Limite di risoluzione" },
          { label: "Pattern = trasformata di Fourier" },
          { label: "Analogia: $\\Delta x \\cdot \\Delta p \\geq \\hbar/2$" },
        ],
      },
    ],
  },
});
