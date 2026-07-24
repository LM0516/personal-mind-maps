/* Generated from: Calcolo delle grandezze termodinamiche del gas ideale */
registerMindMap({
  id: "grandezze-termodinamiche-gas-ideale",
  title: "Grandezze termodinamiche del gas ideale",
  subject: "Struttura della materia",
  description:
    "Da Z canonica a energia, pressione, entropia di Sackur-Tetrode e calore specifico.",
  tags: [
    "funzione di partizione",
    "gas ideale",
    "equipartizione",
    "sackur-tetrode",
    "calore specifico",
  ],
  root: {
    label: "Termodinamica gas ideale",
    children: [
      {
        label: "Funzione di partizione",
        children: [
          { label: "Ponte micro-macro" },
          { label: "$Z_{can} \\approx \\frac{Z_1^N}{N!}$" },
          { label: "$Z_1 = \\frac{V}{V_Q}$" },
          { label: "$Z_1 = V\\left(\\frac{2\\pi m k_B T}{h^2}\\right)^{3/2}$" },
        ],
      },
      {
        label: "Energia interna",
        children: [
          { label: "$\\langle E\\rangle = -\\partial_\\beta \\ln Z$" },
          { label: "$\\langle E\\rangle = \\frac{3}{2}Nk_B T$" },
          {
            label: "Equipartizione",
            children: [
              { label: "$\\frac{1}{2}k_B T$ per grado" },
              { label: "$3N$ gradi quadratici" },
            ],
          },
        ],
      },
      {
        label: "Pressione",
        children: [
          { label: "$P = \\frac{1}{\\beta}\\partial_V \\ln Z$" },
          { label: "$Z \\propto V^N$" },
          { label: "$PV = Nk_B T$" },
        ],
      },
      {
        label: "Entropia",
        children: [
          { label: "Serve $1/N!$" },
          { label: "Paradosso di Gibbs" },
          { label: "Stirling: $\\ln N! \\approx N\\ln N - N$" },
          { label: "Sackur-Tetrode: $S=\\frac{5}{2}Nk_B + Nk_B\\ln[\\ldots]$" },
          { label: "Estensiva" },
        ],
      },
      {
        label: "Calore specifico $C_V$",
        children: [
          { label: "$C_V = (\\partial_T \\langle E\\rangle)_V$" },
          {
            label: "Monoatomico",
            children: [
              { label: "Solo traslazione" },
              { label: "$C_V = \\frac{3}{2}Nk_B$" },
            ],
          },
          {
            label: "Biatomico",
            children: [
              { label: "$C_{tr}+C_{rot}+C_{vib}$" },
              { label: "Rotazioni: $C_{rot}=Nk_B$" },
              { label: "$C_V = \\frac{5}{2}Nk_B$ a $T$ ambiente" },
              { label: "Vibrazioni ad alte $T$" },
            ],
          },
        ],
      },
    ],
  },
});
