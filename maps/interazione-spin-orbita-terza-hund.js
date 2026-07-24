/* Generated from: Interazione spin-orbita e terza regola di Hund.md */
registerMindMap({
  id: "interazione-spin-orbita-terza-hund",
  title: "Interazione spin-orbita e terza regola di Hund",
  subject: "Struttura della Materia",
  description: "Accoppiamento L·S, correzione energetica in base accoppiata, terza regola di Hund per la scelta di J e regimi L-S vs j-j.",
  tags: ["atomi", "spin-orbita", "regole di hund", "momento angolare totale", "termini spettroscopici", "accoppiamento LS", "accoppiamento jj"],
  root: {
    label: "Spin-orbita e 3ª regola di Hund",
    children: [
      {
        label: "Interazione spin-orbita",
        children: [
          { label: "Accoppiamento $\\mathbf{L}$-$\\mathbf{S}$ dell'elettrone" },
          { label: "Idrogenoide: $\\hat{H}_{so} = \\xi(r)\\,\\hat{\\mathbf{L}}\\cdot\\hat{\\mathbf{S}}$" },
          { label: "Ultimo tassello: fissa lo stato fondamentale via $J$" },
        ],
      },
      {
        label: "Correzione energetica",
        children: [
          { label: "Base accoppiata $|L,S,J,M_J\\rangle$" },
          { label: "$\\hat{\\mathbf{J}} = \\hat{\\mathbf{L}} + \\hat{\\mathbf{S}}$" },
          { label: "$\\Delta E_{so} = \\frac{\\hbar^2}{2}[J(J{+}1){-}L(L{+}1){-}S(S{+}1)]\\langle\\xi(r)\\rangle$" },
          {
            label: "$\\langle\\xi(r)\\rangle > 0$",
            children: [
              { label: "Paralleli ($J$ max) → $\\Delta E_{so} > 0$" },
              { label: "Antiparalleli ($J$ min) → $\\Delta E_{so} < 0$" },
            ],
          },
        ],
      },
      {
        label: "Terza regola di Hund",
        children: [
          { label: "1ª e 2ª: max $S$, max $L$ (min repulsione coulombiana)" },
          { label: "3ª: sceglie $J$ che minimizza l'energia (spin-orbita)" },
          { label: "Meno che semipiena → $J = |L-S|$" },
          { label: "Più che semipiena → $J = L+S$" },
          { label: "Esattamente semipiena: $L=0$ → $J = S$" },
        ],
      },
      {
        label: "Simboli di termine $^{2S+1}L_J$",
        children: [
          {
            label: "Carbonio $2p^2$",
            children: [
              { label: "$S=1$, $L=1$ ($^3P$)" },
              { label: "Meno che semipiena → $J=0$" },
              { label: "Fondamentale $^3P_0$" },
            ],
          },
          {
            label: "Azoto $2p^3$",
            children: [
              { label: "$S=3/2$ forza $L=0$ ($^4S$)" },
              { label: "Fondamentale $^4S_{3/2}$" },
            ],
          },
          {
            label: "Ossigeno $2p^4$",
            children: [
              { label: "$S=1$, $L=1$ ($^3P$)" },
              { label: "Più che semipiena → $J=2$" },
              { label: "Fondamentale $^3P_2$" },
            ],
          },
        ],
      },
      {
        label: "Regimi di accoppiamento",
        children: [
          {
            label: "L-S (Russell-Saunders)",
            children: [
              { label: "Elementi leggeri $Z \\lesssim 40$" },
              { label: "Interazioni elettrostatiche > spin-orbita" },
            ],
          },
          {
            label: "j-j (atomi pesanti)",
            children: [
              { label: "Spin-orbita cresce come $Z^4$, dominante" },
              { label: "Accoppiamento individuale $j_i = l_i + s_i$" },
              { label: "Poi combinati in $J$ totale" },
              { label: "Fondamentale spesso coincide (es. Stagno $J=0$)" },
              { label: "Stati eccitati differiscono molto" },
            ],
          },
        ],
      },
    ],
  },
});
