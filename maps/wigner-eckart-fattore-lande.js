/* Generated from: Teorema di Wigner-Eckart e fattore di Landé.md */
registerMindMap({
  id: "wigner-eckart-fattore-lande",
  title: "Teorema di Wigner-Eckart e fattore di Landé",
  subject: "Struttura della Materia",
  description: "Come Wigner-Eckart e il fattore di Landé descrivono l'effetto Zeeman anomalo in campo debole.",
  tags: ["zeeman-anomalo", "wigner-eckart", "fattore-lande", "spin-orbita", "atomo"],
  root: {
    label: "Wigner-Eckart e Landé",
    children: [
      {
        label: "Contesto: Zeeman anomalo",
        children: [
          { label: "Campo debole $|B| \\lesssim 10^{-2}$ T" },
          { label: "Spin-orbita NON rotto" },
          { label: "Base accoppiata $|L,S,J,M_J\\rangle$" },
          { label: "$J$ = momento angolare totale" },
        ],
      },
      {
        label: "Hamiltoniana di Zeeman",
        children: [
          { label: "$\\hat{H}_{Z} = \\frac{eB_0}{2m_e}(\\hat{J}_z + \\hat{S}_z)$" },
          {
            label: "Problema",
            children: [
              { label: "Stati: autofunzioni di $\\hat{J}_z$" },
              { label: "MA non di $\\hat{S}_z$" },
              { label: "Diagonalizzare $(2J+1)\\times(2J+1)$" },
            ],
          },
        ],
      },
      {
        label: "Teorema di Wigner-Eckart",
        children: [
          { label: "A $J$ fissato" },
          { label: "Elementi op. vettoriale $\\hat{\\mathbf{S}} \\propto \\hat{\\mathbf{J}}$" },
          {
            label: "Conseguenza",
            children: [
              { label: "Solo elementi diagonali" },
              { label: "$\\Delta E = \\langle L,S,J,M_J|\\hat{H}_Z|L,S,J,M_J\\rangle$" },
            ],
          },
          { label: "$\\Delta E \\simeq g_{LJS}\\,\\mu_B B_0 M_J$" },
          { label: "$M_J \\in [-J, +J]$" },
        ],
      },
      {
        label: "Fattore di Landé",
        children: [
          { label: "Contributo relativo di $L$ e $S$ al momento magnetico" },
          { label: "$g_{LJS} = 1 + \\frac{J(J+1)-L(L+1)+S(S+1)}{2J(J+1)}$" },
          {
            label: "Casi limite",
            children: [
              { label: "Puro orbitale ($S=0,J=L$): $g=1$" },
              { label: "Puro spin ($L=0,J=S$): $g=2$" },
              { label: "Reale: valori intermedi" },
            ],
          },
        ],
      },
      {
        label: "Applicazione: spettri",
        children: [
          { label: "Simbolo di termine $^{2S+1}L_J$ → $L,S,J$" },
          { label: "Livello $J$ → $2J+1$ sottolivelli equispaziati" },
          { label: "Separazione $\\propto g_{LJS}$ (non fissa)" },
          { label: "vs Zeeman normale: spaziatura fissa" },
        ],
      },
    ],
  },
});
