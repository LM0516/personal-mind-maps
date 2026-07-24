/* Generated from: Funzione di partizione grancanonica per sistemi non interagenti */
registerMindMap({
  id: "z-grancanonica-non-interagenti",
  title: "Z grancanonica per sistemi non interagenti",
  subject: "Struttura della materia",
  description:
    "Fattorizzazione di Z_gr stato per stato, casi fermioni/bosoni, potenziale grancanonico e degenerazione.",
  tags: [
    "grancanonico",
    "funzione di partizione",
    "fermi-dirac",
    "bose-einstein",
    "degenerazione",
  ],
  root: {
    label: "Z grancanonica (non interagenti)",
    children: [
      {
        label: "Ipotesi",
        children: [
          { label: "Non interagenti" },
          { label: "Indistinguibili" },
          { label: "$E = \\sum_\\alpha n_\\alpha \\epsilon_\\alpha$" },
        ],
      },
      {
        label: "Fattorizzazione",
        children: [
          { label: "$Z_{gr}=\\sum_N\\sum_{\\{n_\\alpha\\}}\\prod_\\alpha(\\ldots)^{n_\\alpha}$" },
          { label: "Vincolo su $N$ scompare" },
          { label: "Somma di prodotti $\\to$ prodotto di somme" },
          { label: "$Z_{gr}=\\prod_\\alpha \\sum_n (e^{-\\beta(\\epsilon_\\alpha-\\mu)})^n$" },
        ],
      },
      {
        label: "Casi",
        children: [
          {
            label: "Fermioni",
            children: [
              { label: "Pauli: $n=0,1$" },
              { label: "Somma $=1+e^{-\\beta(\\epsilon_\\alpha-\\mu)}$" },
              { label: "$Z^{FD}=\\prod_\\alpha(1+e^{-\\beta(\\epsilon_\\alpha-\\mu)})$" },
            ],
          },
          {
            label: "Bosoni",
            children: [
              { label: "$n=0,1,2,\\dots$" },
              { label: "Serie geometrica ($\\epsilon_\\alpha>\\mu$)" },
              { label: "$Z^{BE}=\\prod_\\alpha \\frac{1}{1-e^{-\\beta(\\epsilon_\\alpha-\\mu)}}$" },
            ],
          },
        ],
      },
      {
        label: "Grandezze macroscopiche",
        children: [
          { label: "$\\Omega = -k_B T \\ln Z_{gr}$" },
          { label: "$\\langle N\\rangle = \\frac{1}{\\beta}\\partial_\\mu \\ln Z_{gr}$" },
          { label: "$\\langle N\\rangle = \\sum_\\alpha \\langle n_\\alpha\\rangle$" },
        ],
      },
      {
        label: "Perché serve",
        children: [
          { label: "Alta degenerazione" },
          { label: "Boltzmann fallisce a basse $T$" },
          { label: "Scompone stato per stato" },
          { label: "Deriva Fermi-Dirac / Bose-Einstein" },
        ],
      },
    ],
  },
});
