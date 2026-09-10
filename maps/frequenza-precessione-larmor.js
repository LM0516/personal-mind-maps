/* Generated from: Frequenza di precessione di Larmor.md */
registerMindMap({
  id: "frequenza-precessione-larmor",
  title: "Frequenza di precessione di Larmor",
  subject: "Fisica III",
  description: "Precessione del momento angolare atomico attorno a un campo magnetico esterno: derivazione, significato fisico e legame con l'effetto Zeeman.",
  tags: ["larmor", "precessione", "momento magnetico", "campo magnetico", "zeeman"],
  root: {
    label: "Precessione di Larmor",
    children: [
      {
        label: "Definizione",
        children: [
          { label: "Rotazione di $\\vec{L}$ attorno a $\\vec{B}$" },
          { label: "$\\vec{B}$ esterno uniforme" },
        ],
      },
      {
        label: "Ingredienti",
        children: [
          {
            label: "Momento magnetico orbitale",
            children: [
              { label: "$\\vec{\\mu_l} = -\\frac{g_l \\mu_B}{\\hbar}\\vec{L}$" },
              { label: "Magnetone di Bohr $\\mu_B = \\frac{e\\hbar}{2m}$" },
              { label: "Landé $g_l = 1$ (solo orbitale)" },
            ],
          },
          {
            label: "Momento torcente",
            children: [
              { label: "$\\vec{\\tau} = \\vec{\\mu_l} \\times \\vec{B}$" },
            ],
          },
        ],
      },
      {
        label: "Derivazione",
        children: [
          { label: "$\\frac{d\\vec{L}}{dt} = \\vec{\\tau}$" },
          { label: "Sostituzione: $\\frac{d\\vec{L}}{dt} = \\left(-\\frac{g_l\\mu_B}{\\hbar}\\vec{L}\\right)\\times\\vec{B}$" },
          { label: "Anticommutatività: $\\vec{A}\\times\\vec{B} = -\\vec{B}\\times\\vec{A}$" },
          { label: "$\\frac{d\\vec{L}}{dt} = \\left(\\frac{g_l\\mu_B}{\\hbar}\\vec{B}\\right)\\times\\vec{L}$" },
          { label: "Forma di rotazione $\\frac{d\\vec{L}}{dt} = \\vec{\\omega}\\times\\vec{L}$" },
        ],
      },
      {
        label: "Risultato",
        children: [
          { label: "$\\vec{\\omega} = \\frac{g_l \\mu_B}{\\hbar}\\vec{B}$" },
          { label: "$\\omega \\propto B$" },
        ],
      },
      {
        label: "Significato fisico",
        children: [
          { label: "$\\vec{\\tau} \\perp \\vec{L}, \\vec{B}$" },
          { label: "$|\\vec{L}|$ e angolo $\\theta$ costanti" },
          { label: "$\\vec{L}$ (e $\\vec{\\mu_l}$) descrive un cono attorno a $\\vec{B}$" },
        ],
      },
      {
        label: "Collegamenti",
        children: [
          { label: "Energia di orientazione $E_B = -\\vec{\\mu_l}\\cdot\\vec{B}$" },
          { label: "Quantizzazione di $L_z$ con $m$" },
          { label: "Livelli discreti $E_B = \\mu_B g_l m B$" },
          { label: "Bohr-Sommerfeld → effetto Zeeman" },
        ],
      },
    ],
  },
});
