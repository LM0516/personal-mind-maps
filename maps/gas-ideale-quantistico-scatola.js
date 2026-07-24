/* Generated from: Gas ideale quantistico - particella libera in una scatola */
registerMindMap({
  id: "gas-ideale-quantistico-scatola",
  title: "Gas ideale quantistico — particella in una scatola",
  subject: "Struttura della materia",
  description:
    "Particella libera in scatola, funzione di partizione, volume quantistico e regimi classico/quantistico.",
  tags: [
    "gas ideale quantistico",
    "funzione di partizione",
    "volume quantistico",
    "de broglie",
    "degenerazione",
  ],
  root: {
    label: "Gas ideale quantistico",
    children: [
      {
        label: "Particella in scatola",
        children: [
          { label: "Non interagenti" },
          { label: "Cubo lato $L$, $V=L^3$" },
          { label: "$\\epsilon = \\frac{\\hbar^2\\pi^2}{2mL^2}(n_x^2+n_y^2+n_z^2)$" },
          { label: "$n_x,n_y,n_z = 1,2,\\dots$" },
        ],
      },
      {
        label: "Funzione di partizione",
        children: [
          { label: "$Z_1 = \\sum e^{-\\beta\\epsilon}$" },
          { label: "Fattorizza: $Z_1=(Z_1^{1D})^3$" },
          { label: "Spin: $\\times(2s+1)$" },
        ],
      },
      {
        label: "Somma → integrale",
        children: [
          { label: "$\\Delta\\epsilon \\ll k_B T$" },
          { label: "Gaussiana: $\\int_0^\\infty e^{-\\beta C n^2}dn$" },
          { label: "$C=\\frac{h^2}{8mL^2}$" },
          { label: "$Z_1 \\simeq \\frac{V}{V_Q}$" },
        ],
      },
      {
        label: "Grandezze chiave",
        children: [
          {
            label: "$\\lambda_T$ termica",
            children: [
              { label: "$\\lambda_T=\\frac{h}{\\sqrt{2\\pi m k_B T}}$" },
              { label: "Incertezza posizione" },
            ],
          },
          {
            label: "Volume quantistico",
            children: [{ label: "$V_Q=\\lambda_T^3$" }],
          },
        ],
      },
      {
        label: "Regimi",
        children: [
          {
            label: "Classico ($V/N \\gg V_Q$)",
            children: [
              { label: "Onde non sovrapposte" },
              { label: "Maxwell-Boltzmann" },
            ],
          },
          {
            label: "Degenere ($V/N \\ll V_Q$)",
            children: [
              { label: "Onde sovrapposte" },
              { label: "Indistinguibilità" },
              { label: "Fermi-Dirac (fermioni)" },
              { label: "Bose-Einstein (bosoni)" },
            ],
          },
        ],
      },
      {
        label: "Esempio: elettroni metallo",
        children: [
          { label: "Sempre degenere a $T$ ambiente" },
          { label: "$V_Q \\approx 10^{-25}\\,\\mathrm{m}^3$" },
          { label: "$V/N \\approx 10^{-29}\\,\\mathrm{m}^3$" },
        ],
      },
    ],
  },
});
