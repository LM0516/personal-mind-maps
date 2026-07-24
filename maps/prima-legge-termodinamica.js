/* Generated from: Prima legge della termodinamica - forma differenziale */
registerMindMap({
  id: "prima-legge-termodinamica",
  title: "Prima legge della termodinamica — forma differenziale",
  subject: "Struttura della materia",
  description: "dE = TdS - pdV + μdN, derivate parziali e teorema di Eulero.",
  tags: ["termodinamica", "energia interna", "entropia", "potenziale chimico", "eulero"],
  root: {
    label: "I Principio",
    children: [
      {
        label: "Conservazione energia",
        children: [
          { label: "$dE = \\delta Q + \\delta W$" },
          { label: "Variabili: $N, V, S$" },
        ],
      },
      {
        label: "$dE = TdS - pdV + \\mu dN$",
        children: [
          {
            label: "Calore ($TdS$)",
            children: [
              { label: "$\\delta Q = TdS$ (reversibile)" },
            ],
          },
          {
            label: "Lavoro meccanico ($-pdV$)",
            children: [
              { label: "$p$ = pressione" },
            ],
          },
          {
            label: "Lavoro chimico ($\\mu dN$)",
            children: [
              { label: "$\\mu$ = potenziale chimico" },
            ],
          },
        ],
      },
      {
        label: "Derivate parziali di $E$",
        children: [
          { label: "$T = \\left(\\frac{\\partial E}{\\partial S}\\right)_{V,N}$" },
          { label: "$p = -\\left(\\frac{\\partial E}{\\partial V}\\right)_{S,N}$" },
          { label: "$\\mu = \\left(\\frac{\\partial E}{\\partial N}\\right)_{S,V}$" },
        ],
      },
      {
        label: "Differenziale di $S$",
        children: [
          { label: "$dS = \\frac{1}{T}dE + \\frac{p}{T}dV - \\frac{\\mu}{T}dN$" },
          { label: "$\\left(\\frac{\\partial S}{\\partial N}\\right)_{E,V} = -\\frac{\\mu}{T}$" },
        ],
      },
      {
        label: "Eulero (omogenea grado 1)",
        children: [
          { label: "$E = TS - pV + \\mu N$" },
        ],
      },
    ],
  },
});
