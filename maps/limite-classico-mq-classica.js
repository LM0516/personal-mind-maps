/* Generated from: Limite classico - dalla MQ alla Meccanica Classica */
registerMindMap({
  id: "limite-classico-mq-classica",
  title: "Limite classico: dalla MQ alla Meccanica Classica",
  subject: "Struttura della materia",
  description:
    "Passaggio discreto-continuo, fattore 1/h^3, indistinguibilità e convergenza a Maxwell-Boltzmann.",
  tags: [
    "limite classico",
    "spazio delle fasi",
    "funzione di partizione",
    "indistinguibilità",
    "maxwell-boltzmann",
    "equipartizione",
  ],
  root: {
    label: "Limite classico MQ $\\to$ classica",
    children: [
      {
        label: "Descrizione dello stato",
        children: [
          {
            label: "Quantistico",
            children: [
              { label: "Numeri quantici $r$" },
              { label: "Autofunzione $\\Psi_r$" },
              { label: "Energia discreta $E_r$" },
            ],
          },
          {
            label: "Classico",
            children: [
              { label: "Punto $(q,p)$" },
              { label: "Spazio delle fasi continuo" },
              { label: "$3N$ coord. $q$ + $3N$ momenti $p$" },
            ],
          },
        ],
      },
      {
        label: "Discreto $\\to$ continuo",
        children: [
          { label: "Somma $\\to$ integrale" },
          { label: "$Z=\\sum_r e^{-\\beta E_r}$" },
          { label: "$Z=\\iint e^{-\\beta H(q,p)}\\,dq\\,dp$" },
          { label: "$\\langle A\\rangle=\\iint A f\\,dq\\,dp$" },
        ],
      },
      {
        label: "Fattore $1/h^3$",
        children: [
          { label: "Classico: $Z_1=V(2\\pi m k_B T)^{3/2}$" },
          { label: "Quantistico: $Z_1=\\frac{V}{h^3}(2\\pi m k_B T)^{3/2}$" },
          { label: "Celle elementari $h^3$" },
        ],
      },
      {
        label: "Indistinguibilità",
        children: [
          {
            label: "Classica",
            children: [
              { label: "Particelle distinguibili" },
              { label: "$1/N!$ ad hoc" },
              { label: "Paradosso di Gibbs" },
            ],
          },
          {
            label: "Quantistica",
            children: [
              { label: "Intrinseca (onde)" },
              { label: "$1/N!$ naturale" },
              { label: "Fermi-Dirac / Bose-Einstein" },
            ],
          },
        ],
      },
      {
        label: "Convergenza a Maxwell-Boltzmann",
        children: [
          { label: "$\\langle n_\\alpha\\rangle \\ll 1$" },
          { label: "$V/N \\gg V_Q=\\lambda_T^3$" },
          { label: "$V_Q=\\frac{h^3}{(2\\pi m k_B T)^{3/2}}$" },
          {
            label: "Condizioni",
            children: [
              { label: "Alte temperature" },
              { label: "Basse densità" },
              { label: "Grandi masse" },
            ],
          },
        ],
      },
      {
        label: "Coerenza termodinamica",
        children: [
          { label: "$U=\\frac{3}{2}N k_B T$" },
          { label: "Gas monoatomico" },
          { label: "Teorema di equipartizione" },
        ],
      },
    ],
  },
});
