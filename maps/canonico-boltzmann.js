/* Generated from: Formalismo canonico — derivazione della distribuzione di Boltzmann */
registerMindMap({
  id: "canonico-boltzmann",
  title: "Formalismo canonico — distribuzione di Boltzmann",
  subject: "Struttura della materia",
  description: "Derivazione della distribuzione canonica di Gibbs e caso particolare di Boltzmann per particelle non interagenti.",
  tags: ["canonico", "boltzmann", "gibbs", "funzione di partizione", "reservoir", "fermi-dirac", "bose-einstein"],
  root: {
    label: "Canonico → Boltzmann",
    children: [
      {
        label: "Setup",
        children: [
          { label: "Sistema + reservoir" },
          { label: "$N, V, T$ costanti" },
          { label: "$E = E_1 + E_2$ conservata" },
        ],
      },
      {
        label: "Derivazione",
        children: [
          {
            label: "$P_l \\propto g_2(E - E_l)$",
            children: [
              { label: "Microstato: no $g_1$" },
              { label: "Macrostato: sì $g_1$" },
            ],
          },
          {
            label: "Taylor di $S_R$",
            children: [
              { label: "$g_2 = e^{S_R / k_B}$" },
              { label: "$\\frac{\\partial S_R}{\\partial E} = \\frac{1}{T}$" },
              { label: "$g_2 \\propto e^{-E_l / k_B T}$" },
            ],
          },
        ],
      },
      {
        label: "Canonica (Gibbs)",
        children: [
          { label: "$P_l = \\frac{e^{-\\beta E_l}}{Z_{can}}$" },
          { label: "$Z_{can} = \\sum_l e^{-\\beta E_l}$" },
          { label: "$\\beta = 1/k_B T$" },
          { label: "Intero sistema" },
        ],
      },
      {
        label: "Boltzmann (caso particolare)",
        children: [
          {
            label: "Non interagenti",
            children: [
              { label: "$H = \\sum_i h_i$" },
              { label: "$e^{-\\beta H} = \\prod_i e^{-\\beta h_i}$" },
            ],
          },
          {
            label: "Fattorizzazione $Z$",
            children: [
              { label: "$Z_{can} = (Z_1)^N$" },
              { label: "$Z_1 = \\sum_l e^{-\\beta \\epsilon_l}$" },
            ],
          },
          { label: "$P_l = \\frac{e^{-\\beta \\epsilon_l}}{Z_1}$" },
          { label: "Singola particella" },
        ],
      },
      {
        label: "Limite classico",
        children: [
          { label: "$M \\gg N$ (stati $\\gg$ particelle)" },
          { label: "$V/N \\gg V_Q$" },
          {
            label: "Violazione → quantistico",
            children: [
              { label: "Fermi-Dirac (fermioni)" },
              { label: "Bose-Einstein (bosoni)" },
            ],
          },
        ],
      },
    ],
  },
});
