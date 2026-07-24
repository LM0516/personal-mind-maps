/* Generated from: Formalismo grancanonico - derivazione e motivazione */
registerMindMap({
  id: "formalismo-grancanonico",
  title: "Formalismo grancanonico — derivazione e motivazione",
  subject: "Struttura della materia",
  description:
    "Ensemble (mu,V,T): motivazione, derivazione da reservoir, Z_gr, potenziale grancanonico e fattorizzazione.",
  tags: [
    "grancanonico",
    "potenziale chimico",
    "potenziale grancanonico",
    "fermi-dirac",
    "bose-einstein",
  ],
  root: {
    label: "Formalismo grancanonico",
    children: [
      {
        label: "Ensemble $\\mu,V,T$",
        children: [
          { label: "$N$ variabile" },
          { label: "Estende il canonico" },
        ],
      },
      {
        label: "Motivazione",
        children: [
          {
            label: "Sistemi aperti",
            children: [{ label: "Scambio calore + particelle" }],
          },
          {
            label: "Degenerazione quantistica",
            children: [
              { label: "Boltzmann fallisce a basse $T$" },
              { label: "Occupazioni indipendenti" },
              { label: "Deriva Fermi-Dirac / Bose-Einstein" },
            ],
          },
        ],
      },
      {
        label: "Derivazione",
        children: [
          { label: "Sistema + reservoir" },
          { label: "$\\frac{P(E_r,N_r)}{P(E_s,N_s)}=\\frac{g_R(\\ldots)}{g_R(\\ldots)}$" },
          { label: "$g_R = e^{S/k_B}$" },
          { label: "Sviluppo $S$ al 1° ordine" },
          {
            label: "Derivate di $S$",
            children: [
              { label: "$\\partial S/\\partial E = 1/T$" },
              { label: "$\\partial S/\\partial N = -\\mu/T$" },
            ],
          },
        ],
      },
      {
        label: "Distribuzione",
        children: [
          { label: "$P_g \\propto e^{-\\beta(E_r-\\mu N)}$" },
          { label: "$Z_{gr}=\\sum_N\\sum_r e^{-\\beta(E_r-\\mu N)}$" },
          { label: "$\\langle N\\rangle = \\frac{1}{\\beta}\\partial_\\mu \\log Z_{gr}$" },
        ],
      },
      {
        label: "Potenziale grancanonico",
        children: [
          { label: "$\\Omega = -k_B T \\log Z_{gr}$" },
          { label: "Legendre: $\\Omega = F - \\mu N$" },
          { label: "Gas ideale: $\\Omega = -k_B T\\langle N\\rangle$" },
        ],
      },
      {
        label: "Fattorizzazione",
        children: [
          { label: "Non interagenti + indistinguibili" },
          { label: "Vincolo su $N$ sparisce" },
          { label: "$Z_{gr}=\\prod_\\alpha \\sum_n (e^{-\\beta(\\epsilon_\\alpha-\\mu)})^n$" },
          {
            label: "Occupazioni $\\langle n_\\alpha\\rangle$",
            children: [
              { label: "Fermioni: $n=0,1$" },
              { label: "Bosoni: $n=0,1,2,\\dots$" },
            ],
          },
        ],
      },
    ],
  },
});
