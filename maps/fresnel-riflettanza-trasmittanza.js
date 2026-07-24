/* Generated from: Riflessione e Rifrazione in un mezzo */
registerMindMap({
  id: "fresnel-riflettanza-trasmittanza",
  title: "Riflessione e Rifrazione in un mezzo",
  subject: "Fisica II",
  description: "Equazioni di Fresnel, coefficienti r e t, riflettanza R e trasmittanza T.",
  tags: ["fresnel", "riflessione", "rifrazione", "riflettanza", "trasmittanza", "polarizzazione", "snell"],
  root: {
    label: "Fresnel",
    children: [
      {
        label: "Leggi cinematiche",
        children: [
          { label: "$\\theta_I = \\theta_R$" },
          { label: "Snell: $n_1 \\sin\\theta_1 = n_2 \\sin\\theta_2$" },
          { label: "Continuità fasi all'interfaccia" },
        ],
      },
      {
        label: "Condizioni al contorno",
        children: [
          { label: "Dielettrici non magnetici ($\\mu \\approx \\mu_0$)" },
          { label: "$\\vec{E}_{\\parallel}$ continuo" },
          { label: "$\\vec{B}_{\\parallel}$ continuo" },
          { label: "$B = \\frac{n}{c} E$" },
        ],
      },
      {
        label: "Polarizzazione $s$ (TE)",
        children: [
          { label: "$\\vec{E} \\perp$ piano incidenza" },
          {
            label: "$r_s$",
            children: [
              { label: "$\\frac{n_1 \\cos\\theta_1 - n_2 \\cos\\theta_2}{n_1 \\cos\\theta_1 + n_2 \\cos\\theta_2}$" },
            ],
          },
          {
            label: "$t_s$",
            children: [
              { label: "$\\frac{2 n_1 \\cos\\theta_1}{n_1 \\cos\\theta_1 + n_2 \\cos\\theta_2}$" },
            ],
          },
        ],
      },
      {
        label: "Polarizzazione $p$ (TM)",
        children: [
          { label: "$\\vec{B} \\perp$ piano incidenza" },
          {
            label: "$r_p$",
            children: [
              { label: "$\\frac{n_2 \\cos\\theta_1 - n_1 \\cos\\theta_2}{n_2 \\cos\\theta_1 + n_1 \\cos\\theta_2}$" },
            ],
          },
          {
            label: "$t_p$",
            children: [
              { label: "$\\frac{2 n_1 \\cos\\theta_1}{n_2 \\cos\\theta_1 + n_1 \\cos\\theta_2}$" },
            ],
          },
        ],
      },
      {
        label: "Significato di $r$ e $t$",
        children: [
          { label: "Rapporti di ampiezze (numeri puri)" },
          { label: "$r < 0$ → inversione di fase ($180°$)" },
          { label: "$t > 0$ sempre" },
        ],
      },
      {
        label: "Riflettanza $R$",
        children: [
          { label: "$R = |r|^2$" },
          { label: "Stesso mezzo, stesso angolo → no fattore correttivo" },
        ],
      },
      {
        label: "Trasmittanza $T$",
        children: [
          { label: "$T = \\frac{n_2 \\cos\\theta_2}{n_1 \\cos\\theta_1} |t|^2$" },
          { label: "Fattore correttivo: mezzo diverso + angolo diverso" },
          { label: "Poynting: $I = \\frac{1}{2} c \\varepsilon_0 n |E|^2$" },
        ],
      },
      {
        label: "Conservazione energia",
        children: [
          { label: "$R + T = 1$" },
          { label: "Valido senza assorbimento" },
        ],
      },
    ],
  },
});
