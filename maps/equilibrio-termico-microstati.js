/* Generated from: Condizione di equilibrio termico - massimizzazione degli stati accessibili */
registerMindMap({
  id: "equilibrio-termico-microstati",
  title: "Condizione di equilibrio termico",
  subject: "Struttura della materia",
  description: "Equilibrio termico dalla massimizzazione dei microstati accessibili nel formalismo microcanonico.",
  tags: ["equilibrio termico", "microstati", "entropia", "temperatura", "microcanonico"],
  root: {
    label: "Equilibrio termico",
    children: [
      {
        label: "Sistema isolato",
        children: [
          { label: "$N$ particelle" },
          { label: "Volume $V$" },
          { label: "Energia $E$ conservata" },
          {
            label: "Due sottosistemi",
            children: [
              { label: "$E = E_1 + E_2$" },
              { label: "$V_1, V_2$ fissati" },
              { label: "$N_1, N_2$ fissati" },
            ],
          },
        ],
      },
      {
        label: "Microstati accessibili",
        children: [
          { label: "$g(E)$ — n° stati" },
          {
            label: "Probabilità",
            children: [
              { label: "$P_E(E_1) = \\frac{g_1(E_1)\\,g_2(E - E_1)}{g(E)}$" },
              { label: "$g(E) = \\sum g_1 \\, g_2$" },
            ],
          },
          { label: "Equilibrio = config. più probabile" },
        ],
      },
      {
        label: "Massimizzazione $g_1 g_2$",
        children: [
          { label: "$\\frac{\\partial}{\\partial E_1}[g_1 g_2] = 0$" },
          { label: "$\\frac{1}{g_1}\\frac{\\partial g_1}{\\partial E_1} = \\frac{1}{g_2}\\frac{\\partial g_2}{\\partial E_2}$" },
        ],
      },
      {
        label: "Grandezze termodinamiche",
        children: [
          {
            label: "Temperatura $T$",
            children: [
              { label: "$\\frac{1}{g}\\frac{\\partial g}{\\partial E} = \\frac{1}{k_B T}$" },
            ],
          },
          {
            label: "Entropia $S$",
            children: [
              { label: "$S \\equiv k_B \\log g(E)$" },
              { label: "Max microstati $\\Leftrightarrow$ max $S$" },
            ],
          },
        ],
      },
      {
        label: "Condizioni di equilibrio",
        children: [
          {
            label: "Termico",
            children: [
              { label: "$\\frac{\\partial S_1}{\\partial E_1} = \\frac{\\partial S_2}{\\partial E_2}$" },
              { label: "$T_1 = T_2$" },
            ],
          },
          {
            label: "Meccanico",
            children: [
              { label: "$\\frac{\\partial S_1}{\\partial V_1} = \\frac{\\partial S_2}{\\partial V_2}$" },
            ],
          },
          {
            label: "Chimico",
            children: [
              { label: "$\\frac{\\partial S_1}{\\partial N_1} = \\frac{\\partial S_2}{\\partial N_2}$" },
            ],
          },
        ],
      },
      {
        label: "Formalismo microcanonico",
        children: [
          { label: "$g = g(N, V, E)$" },
          { label: "$dS = \\frac{\\partial S}{\\partial N}dN + \\frac{\\partial S}{\\partial V}dV + \\frac{\\partial S}{\\partial E}dE$" },
        ],
      },
    ],
  },
});
