/* Generated from: Funzione di partizione canonica Z */
registerMindMap({
  id: "funzione-partizione-canonica",
  title: "Funzione di partizione canonica Z",
  subject: "Struttura della materia",
  description: "Z_can come normalizzazione della distribuzione canonica; ponte tra microstati e grandezze termodinamiche.",
  tags: ["funzione di partizione", "canonico", "helmholtz", "entropia", "gibbs", "sackur-tetrode", "spazio delle fasi"],
  root: {
    label: "Funzione di partizione $Z_{can}$",
    children: [
      {
        label: "Definizione",
        children: [
          { label: "Normalizzazione di $P_l$" },
          { label: "$N, V, T$ fissati" },
          { label: "Ponte micro → macro" },
        ],
      },
      {
        label: "Formula",
        children: [
          { label: "$Z_{can} = \\sum_l e^{-\\beta E_l}$" },
          { label: "$\\beta = 1/k_B T$" },
          { label: "Con degenerazione: $Z_{can} = \\sum_l g_l e^{-\\beta E_l}$" },
        ],
      },
      {
        label: "Grandezze derivate",
        children: [
          { label: "Helmholtz: $F = -k_B T \\ln Z_{can}$" },
          { label: "Energia media: $\\langle E \\rangle = -\\frac{\\partial}{\\partial \\beta} \\ln Z_{can}$" },
          { label: "Pressione: $P = \\frac{1}{\\beta} \\frac{\\partial}{\\partial V} \\ln Z_{can}$" },
          { label: "Entropia: $S = -\\left(\\frac{\\partial F}{\\partial T}\\right)_{N,V}$" },
        ],
      },
      {
        label: "N particelle non interagenti",
        children: [
          { label: "$H = \\sum_i h_i$ (Hamiltoniana somma)" },
          { label: "Distinguibili: $Z_{can} = Z_1^N$" },
          {
            label: "Indistinguibili: $Z_{can} \\approx Z_1^N / N!$",
            children: [
              { label: "Risolve paradosso di Gibbs" },
              { label: "→ Sackur-Tetrode (entropia estensiva)" },
            ],
          },
        ],
      },
      {
        label: "Limite classico continuo",
        children: [
          { label: "$Z = \\iint e^{-\\beta H(q,p)}\\, dq\\, dp$" },
          { label: "Spazio delle fasi $(q,p)$" },
          { label: "Fattore $h^{3N}$: cella minima" },
        ],
      },
    ],
  },
});
