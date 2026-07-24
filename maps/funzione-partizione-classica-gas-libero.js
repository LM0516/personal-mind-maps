/* Generated from: Funzione di partizione classica per gas di particelle libere */
registerMindMap({
  id: "funzione-partizione-classica-gas-libero",
  title: "Funzione di partizione classica (gas libero)",
  subject: "Struttura della materia",
  description:
    "Z nello spazio delle fasi, fattore 1/N!, calcolo di Z1 e grandezze termodinamiche.",
  tags: [
    "funzione di partizione",
    "spazio delle fasi",
    "paradosso di gibbs",
    "volume quantistico",
    "sackur-tetrode",
  ],
  root: {
    label: "Z classica gas libero",
    children: [
      {
        label: "Definizione",
        children: [
          { label: "Stato = punto $(q,p)$" },
          { label: "$Z=\\iint e^{-\\beta H(q,p)}\\,dq\\,dp$" },
          { label: "$\\beta=(k_B T)^{-1}$" },
        ],
      },
      {
        label: "Non interagenti",
        children: [
          { label: "$H=\\sum_i h(q_i,p_i)$" },
          { label: "Distinguibili: $Z=Z_1^N$" },
          {
            label: "Indistinguibili",
            children: [
              { label: "$Z=\\frac{Z_1^N}{N!}$" },
              { label: "Evita paradosso di Gibbs" },
              { label: "Fattore ad hoc" },
            ],
          },
        ],
      },
      {
        label: "Calcolo di $Z_1$",
        children: [
          { label: "$h=\\frac{|p|^2}{2m}$" },
          { label: "Spaziale $\\to V$" },
          { label: "Momenti $\\to (2\\pi m k_B T)^{3/2}$" },
          { label: "$Z_1=V(2\\pi m k_B T)^{3/2}$" },
        ],
      },
      {
        label: "Confronto quantistico",
        children: [
          { label: "Fattore $1/h^3$" },
          { label: "$Z_{1,q}=\\frac{V}{h^3}(2\\pi m k_B T)^{3/2}$" },
          { label: "$=V/V_Q$" },
          { label: "Celle di volume $h^3$" },
        ],
      },
      {
        label: "Grandezze termodinamiche",
        children: [
          { label: "$\\langle E\\rangle=-\\frac{\\partial\\ln Z}{\\partial\\beta}=\\frac{3}{2}N k_B T$" },
          { label: "$P=\\frac{1}{\\beta}\\frac{\\partial\\ln Z}{\\partial V}=\\frac{N k_B T}{V}$" },
          { label: "Entropia: Sackur-Tetrode" },
          { label: "Estensività da $1/N!$ + Stirling" },
        ],
      },
    ],
  },
});
