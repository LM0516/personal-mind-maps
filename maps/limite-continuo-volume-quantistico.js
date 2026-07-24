/* Generated from: Limite del continuo e Volume Quantistico */
registerMindMap({
  id: "limite-continuo-volume-quantistico",
  title: "Limite del continuo e Volume Quantistico",
  subject: "Struttura della materia",
  description:
    "Dall'approssimazione integrale di Z1 al volume quantistico e ai regimi classico/degenere.",
  tags: [
    "limite del continuo",
    "volume quantistico",
    "de broglie",
    "funzione di partizione",
    "degenerazione",
  ],
  root: {
    label: "Limite del continuo e $V_Q$",
    children: [
      {
        label: "Livelli in scatola",
        children: [
          { label: "Buca 3D infinita" },
          { label: "$C=\\frac{h^2}{8mL^2}$" },
          { label: "$L=1$ cm $\\Rightarrow C\\sim 10^{-19}$ eV" },
        ],
      },
      {
        label: "Limite del continuo",
        children: [
          { label: "$\\Delta\\epsilon / k_B T \\sim 10^{-15}$ a 1 K" },
          { label: "Livelli quasi continui" },
          { label: "Somma $\\to$ integrale" },
          { label: "$Z_1 = \\frac{V}{V_Q}$" },
        ],
      },
      {
        label: "Grandezze fondamentali",
        children: [
          {
            label: "$\\lambda_T$ termica",
            children: [
              { label: "$\\lambda_T=\\frac{h}{\\sqrt{2\\pi m k_B T}}$" },
              { label: "Incertezza posizione" },
              { label: "Estensione onda" },
            ],
          },
          {
            label: "Volume quantistico",
            children: [
              { label: "$V_Q=\\lambda_T^3$" },
              { label: "Volume della nube" },
            ],
          },
        ],
      },
      {
        label: "Regimi",
        children: [
          {
            label: "Classico ($V/N \\gg V_Q$)",
            children: [
              { label: "Nubi non sovrapposte" },
              { label: "Maxwell-Boltzmann" },
            ],
          },
          {
            label: "Degenere ($V/N \\ll V_Q$)",
            children: [
              { label: "Onde sovrapposte" },
              { label: "Indistinguibilità" },
              { label: "Fermi-Dirac / Bose-Einstein" },
            ],
          },
        ],
      },
      {
        label: "Esempio: elettroni metallo",
        children: [
          { label: "Sempre degenere" },
          { label: "$V_Q \\sim 10^4 \\times V/N$" },
          { label: "$V_Q \\approx 10^{-25}\\,\\mathrm{m}^3$" },
          { label: "$V/N \\approx 10^{-29}\\,\\mathrm{m}^3$" },
        ],
      },
    ],
  },
});
