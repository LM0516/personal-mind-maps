/* Generated from: Effetto Zeeman anomalo (campo debole).md */
registerMindMap({
  id: "effetto-zeeman-anomalo",
  title: "Effetto Zeeman anomalo (campo debole)",
  subject: "Struttura della Materia",
  description: "Splitting dei livelli atomici in campo magnetico debole con accoppiamento spin-orbita dominante.",
  tags: ["zeeman", "campo debole", "spin-orbita", "landé", "wigner-eckart"],
  root: {
    label: "Zeeman anomalo (campo debole)",
    children: [
      {
        label: "Regime di campo debole",
        children: [
          { label: "$B$ non rompe l'accoppiamento spin-orbita" },
          { label: "Tipicamente $B < 10^{-2}$ T" },
          { label: "Interazione spin-orbita dominante" },
        ],
      },
      {
        label: "Base accoppiata",
        children: [
          { label: "$|L, S, J, M_J\\rangle$" },
          { label: "$J$ = momento angolare totale" },
          { label: "Autofunzioni di $\\hat{J}_z$, non di $\\hat{S}_z$" },
        ],
      },
      {
        label: "Hamiltoniana ($\\mathbf{B} \\parallel z$)",
        children: [
          { label: "$\\hat{H}_{Z} = \\frac{eB_0}{2m_e}(\\hat{L}_z + 2\\hat{S}_z)$" },
          { label: "$= \\frac{eB_0}{2m_e}(\\hat{J}_z + \\hat{S}_z)$" },
          { label: "Matrice $(2J+1)\\times(2J+1)$ per livello" },
        ],
      },
      {
        label: "Teorema di Wigner-Eckart",
        children: [
          { label: "Evita la diagonalizzazione" },
          { label: "Correzione = valori medi diagonali" },
        ],
      },
      {
        label: "Spostamento energetico",
        children: [
          { label: "$\\Delta E \\simeq g_{LJS}\\,\\mu_B B_0 M_J$" },
          { label: "$M_J$ da $-J$ a $+J$" },
          { label: "$\\mu_B$ = magnetone di Bohr" },
        ],
      },
      {
        label: "Fattore di Landé",
        children: [
          { label: "$g_{LJS} = 1 + \\frac{J(J+1)-L(L+1)+S(S+1)}{2J(J+1)}$" },
          { label: "Puro orbitale ($S=0$): $g=1$" },
          { label: "Puro spin ($L=0$): $g=2$" },
        ],
      },
      {
        label: "Struttura dei livelli",
        children: [
          { label: "$2J+1$ sottolivelli equispaziati" },
          { label: "Spaziatura dipende da $g_{LJS}$ (termine)" },
          { label: "Spettro più ricco vs Zeeman normale" },
          { label: "Splitting prevedibile dal simbolo di termine" },
        ],
      },
    ],
  },
});
