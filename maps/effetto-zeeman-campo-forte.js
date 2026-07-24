/* Generated from: Effetto Zeeman normale (campo forte).md */
registerMindMap({
  id: "effetto-zeeman-campo-forte",
  title: "Effetto Zeeman normale (campo forte)",
  subject: "Struttura della Materia",
  description: "Splitting dei livelli in campo magnetico forte, dove lo spin-orbita è trascurabile.",
  tags: ["zeeman", "campo magnetico", "spin-orbita", "magnetone di bohr", "atomo"],
  root: {
    label: "Zeeman normale (campo forte)",
    children: [
      {
        label: "Regime di campo forte",
        children: [
          { label: "$B$ domina lo spin-orbita" },
          { label: "Spin-orbita trascurabile" },
          { label: "$|B| \\gg 1$ T (tipico $\\sim 10$ T)" },
          { label: "Soglia dipende da $Z$" },
        ],
      },
      {
        label: "Hamiltoniana Zeeman",
        children: [
          { label: "Somma su $Z$ elettroni: $\\frac{e}{2m_e}\\sum_i(\\hat{\\mathbf{l}}_i + 2\\hat{\\mathbf{s}}_i)\\cdot\\mathbf{B}$" },
          { label: "Con $z \\parallel \\mathbf{B}$: $\\frac{eB_0}{2m_e}(\\hat{L}_z + 2\\hat{S}_z)$" },
        ],
      },
      {
        label: "Stati e autovalori",
        children: [
          { label: "Base disaccoppiata $|L, M_L, S, M_S\\rangle$" },
          { label: "$\\Delta E = \\mu_B B_0 (M_L + 2M_S)$" },
          { label: "$\\mu_B = \\frac{e\\hbar}{2m_e}$ (magnetone di Bohr)" },
          { label: "Momento magnetico naturale $e^-$" },
        ],
      },
      {
        label: "Splitting dei livelli",
        children: [
          { label: "Rimuove degenerazione in $M_L, M_S$" },
          { label: "Separazione adiacenti: $\\Delta E = \\mu_B B_0$" },
          { label: "Anche a 10 T: $\\sim 10^{-4}$ eV" },
        ],
      },
      {
        label: "Esempio: Ossigeno $^3P$ ($Z=8$)",
        children: [
          { label: "$M_L \\in \\{1,0,-1\\}$, $2M_S \\in \\{2,0,-2\\}$" },
          { label: "Senza campo: 9 volte degenere" },
          { label: "Campo forte: 7 livelli distinti" },
          { label: "Degenerazione residua (stessa somma)" },
        ],
      },
    ],
  },
});
