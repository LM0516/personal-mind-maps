/* Generated from: Energia totale e calore specifico elettronico */
registerMindMap({
  id: "calore-specifico-elettronico",
  title: "Energia totale e calore specifico elettronico",
  subject: "Struttura della materia",
  description:
    "Modello di Sommerfeld: U(0)=3/5 N e_F, C_V lineare in T, ruolo di Pauli e confronto con i fononi.",
  tags: [
    "sommerfeld",
    "calore specifico",
    "energia di fermi",
    "pauli",
    "fononi",
  ],
  root: {
    label: "Calore specifico elettronico",
    children: [
      {
        label: "Energia a $T=0$",
        children: [
          { label: "Riempimento fino a $\\epsilon_F$" },
          { label: "$U(0)=\\int_0^{\\epsilon_F}\\epsilon\\, g(\\epsilon)\\,d\\epsilon$" },
          { label: "$U(0)=\\frac{3}{5}N\\epsilon_F$" },
        ],
      },
      {
        label: "Calore specifico",
        children: [
          { label: "$C_V = \\partial_T U$ per $T\\ll T_F$" },
          { label: "$C_V=\\frac{\\pi^2}{3}g(\\epsilon_F)k_B^2 T$" },
          { label: "Lineare in $T$" },
          { label: "Classico: $\\frac{3}{2}Nk_B$ costante" },
        ],
      },
      {
        label: "Origine fisica",
        children: [
          { label: "Principio di Pauli" },
          { label: "Elettroni profondi bloccati" },
          { label: "Solo $\\sim k_B T$ attorno a $\\epsilon_F$" },
          { label: "Piccola frazione eccitabile" },
        ],
      },
      {
        label: "Nei metalli",
        children: [
          { label: "$T_F \\sim 10^4$-$10^5$ K" },
          { label: "Fortemente degenere a 300 K" },
          { label: "Contributo trascurabile vs fononi" },
          {
            label: "Basse $T$",
            children: [
              { label: "Elettronico $\\propto T$ prevale" },
              { label: "Fononi $\\propto T^3$" },
            ],
          },
        ],
      },
    ],
  },
});
