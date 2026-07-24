/* Generated from: Calcolo dell'energia di stato fondamentale di H2 */
registerMindMap({
  id: "energia-stato-fondamentale-h2",
  title: "Energia di stato fondamentale di H2",
  subject: "Struttura della Materia",
  description: "Metodi MO-LCAO e Heitler-London per l'energia dello stato fondamentale della molecola H2.",
  tags: ["molecola H2", "MO-LCAO", "Heitler-London", "legame di valenza", "variazionale"],
  root: {
    label: "Energia fondamentale H2",
    children: [
      {
        label: "Impostazione",
        children: [
          { label: "Problema a 2 elettroni" },
          { label: "Approssimazione di Born-Oppenheimer" },
          { label: "Metodi variazionali" },
          {
            label: "Hamiltoniana (u.a.)",
            children: [
              { label: "$\\hat{H} = \\hat{h}(1) + \\hat{h}(2) - \\frac{1}{R} + \\hat{V}_{e\\text{-}e}$" },
              { label: "$\\hat{h}(i)$ = Hamiltoniana di $H_2^+$ per e- $i$" },
              { label: "$1/R$ = repulsione tra i nuclei" },
              { label: "$\\hat{V}_{e\\text{-}e} = 1/r_{12}$ → no soluzione esatta" },
            ],
          },
        ],
      },
      {
        label: "Metodo MO-LCAO",
        children: [
          { label: "Prodotto di orbitali molecolari (come He)" },
          { label: "Entrambi gli e- nell'orbitale legante $\\Phi_g$" },
          { label: "Spaziale simmetrica, spin singoletto (Pauli)" },
          { label: "$\\Phi_{MO} = \\chi_{0,0}\\,\\Phi_g(1)\\Phi_g(2)$" },
          { label: "$E_g = 2E_g(H_2^+) - \\frac{1}{R} + \\iint \\frac{|\\Phi_g(1)|^2|\\Phi_g(2)|^2}{|r_1-r_2|}$" },
          {
            label: "Risultati",
            children: [
              { label: "$R_0 \\approx 1.5$ a.u. ($\\approx 0.8$ Å)" },
              { label: "$E_{diss} = 2.68$ eV vs $4.75$ eV sperim." },
              { label: "Fallisce: peso uguale covalente/ionico" },
            ],
          },
        ],
      },
      {
        label: "Heitler-London (VB)",
        children: [
          { label: "Parte da $R \\to \\infty$: 2 atomi H neutri" },
          { label: "Combinazione simmetrica di $1s$ (singoletto)" },
          { label: "$\\Phi_{HL} = \\frac{\\chi_{0,0}}{\\sqrt{2(1+I^2)}}[\\psi(r_{A1})\\psi(r_{B2}) + \\psi(r_{A2})\\psi(r_{B1})]$" },
          { label: "$E - 2E_{1s} = \\frac{1}{R} + \\frac{J+K}{1+I^2}$" },
          { label: "$K$ (scambio) negativo → minimo stabilizzante" },
          { label: "$E_{diss} = 3.14$ eV (meglio di MO)" },
        ],
      },
      {
        label: "Affinamento variazionale",
        children: [
          { label: "$\\Phi_T = \\Phi_{cov} + \\lambda\\,\\Phi_{ion}$" },
          { label: "Minimizza E rispetto a $\\lambda$" },
          { label: "Ionica $\\approx 20\\%$ ($\\lambda \\approx 0.2$)" },
          { label: "$E_{legame} \\approx 4.0$ eV" },
        ],
      },
      {
        label: "Sintesi fisica",
        children: [
          { label: "Densità di carica tra i nuclei (singoletto)" },
          { label: "Scherma la repulsione protonica" },
          { label: "Simbolo di termine: $^1\\Sigma_g^+$" },
        ],
      },
    ],
  },
});
