/* Generated from: Simboli di termine molecolari.md */
registerMindMap({
  id: "simboli-di-termine-molecolari",
  title: "Simboli di termine molecolari",
  subject: "Struttura della Materia",
  description: "Notazione degli stati elettronici delle molecole biatomiche.",
  tags: ["molecole", "termini spettrali", "simmetria", "MO-LCAO"],
  root: {
    label: "Simboli di termine molecolari",
    children: [
      {
        label: "Scopo",
        children: [
          { label: "Identificano stati elettronici" },
          { label: "Molecole biatomiche" },
          { label: "Analogo termini atomici" },
        ],
      },
      {
        label: "Simmetria",
        children: [
          { label: "Asse internucleare ($z$) rompe simmetria sferica" },
          { label: "$L$ non conservato" },
          {
            label: "Simmetria cilindrica",
            children: [ { label: "Conserva $L_z$" } ],
          },
        ],
      },
      {
        label: "Notazione $^{2S+1}\\Lambda_{g,u}^{+,-}$",
        children: [
          {
            label: "Molteplicità $2S+1$",
            children: [ { label: "$S$ = spin totale" } ],
          },
          {
            label: "$\\Lambda = |M_L|$",
            children: [
              { label: "$\\Lambda=0 \\to \\Sigma$" },
              { label: "$\\Lambda=1 \\to \\Pi$" },
              { label: "$\\Lambda=2 \\to \\Delta$" },
            ],
          },
          {
            label: "Parità $g,u$",
            children: [
              { label: "Solo omonucleari (centrosimmetriche)" },
              { label: "Gerade $g$: non cambia segno (inversione)" },
              { label: "Ungerade $u$: cambia segno" },
            ],
          },
          {
            label: "Riflessione $+,-$",
            children: [
              { label: "Piano contenente asse internucleare" },
              { label: "Usata per stati $\\Sigma$" },
            ],
          },
        ],
      },
      {
        label: "Stati fondamentali (omonucleari)",
        children: [
          { label: "$H_2^+$: $^2\\Sigma_g^+$" },
          { label: "$H_2$, $N_2$, $C_2$: $^1\\Sigma_g^+$" },
          { label: "$B_2$: $^3\\Sigma_g^-$ (Hund, $S=1$)" },
          { label: "$O_2$: $^3\\Sigma_g^-$ → paramagnetismo" },
        ],
      },
      {
        label: "Eteronucleari",
        children: [
          { label: "No etichette $g$/$u$" },
          { label: "CO, HF, LiH: $^1\\Sigma$" },
          { label: "NO: $^2\\Pi$ (elettrone spaiato $\\pi^*$)" },
        ],
      },
    ],
  },
});
