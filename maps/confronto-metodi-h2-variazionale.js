/* Generated from: Confronto metodi per H2 e approccio variazionale.md */
registerMindMap({
  id: "confronto-metodi-h2-variazionale",
  title: "Confronto metodi per H2 e approccio variazionale",
  subject: "Struttura della Materia",
  description: "MO-LCAO, Heitler-London e approccio variazionale per la molecola H2.",
  tags: ["molecole", "H2", "MO-LCAO", "heitler-london", "variazionale"],
  root: {
    label: "Metodi per $H_2$",
    children: [
      {
        label: "MO-LCAO",
        children: [
          { label: "Estende $H_2^+$: prodotto di orbitali molecolari" },
          {
            label: "Entrambi gli e⁻ in $\\Phi_g$",
            children: [
              { label: "Parte spaziale $\\Phi_g(1)\\Phi_g(2)$ simmetrica" },
              { label: "Pauli → singoletto di spin antisimmetrico" },
            ],
          },
          {
            label: "Peso covalente = ionico",
            children: [
              { label: "Ionica: $H^- H^+$ (2 e⁻ su un nucleo)" },
              { label: "Errato nel limite $R \\to \\infty$" },
            ],
          },
          { label: "$D_e \\approx 2{,}68$ eV" },
        ],
      },
      {
        label: "Heitler-London (legame di valenza)",
        children: [
          { label: "Parte da 2 atomi H neutri isolati ($R \\to \\infty$)" },
          { label: "Simmetrizza orbitali atomici $1s$" },
          { label: "$\\frac{1}{\\sqrt{2(1+I^2)}}[\\psi(r_{A1})\\psi(r_{B2}) + \\psi(r_{A2})\\psi(r_{B1})]$" },
          { label: "Legame puramente covalente (peso ionico $q=0$)" },
          { label: "$D_e = 3{,}14$ eV" },
        ],
      },
      {
        label: "Approccio variazionale",
        children: [
          { label: "Combina i due modelli" },
          {
            label: "Mescola stati: $\\Phi_T = \\Phi_A + \\lambda\\Phi_B$",
            children: [
              { label: "Fondamentale $\\Phi_g\\Phi_g$ + eccitato $\\Phi_u\\Phi_u$" },
              { label: "$\\Phi_T = (1+\\lambda)\\Phi_{ion} + (1-\\lambda)\\Phi_{cov}$" },
            ],
          },
          { label: "Ottimizzazione: peso ionico $\\approx 20\\%$ ($\\lambda \\approx 0{,}2$)" },
          { label: "$D_e \\approx 4{,}0$ eV" },
        ],
      },
      {
        label: "Sintesi $D_e$",
        children: [
          { label: "MO-LCAO: 2,68 eV (q=1)" },
          { label: "Heitler-London: 3,14 eV (q=0)" },
          { label: "Variazionale: ~4,0 eV (q=0,2)" },
          { label: "Sperimentale: 4,75 eV" },
        ],
      },
      {
        label: "Limiti e stato fondamentale",
        children: [
          { label: "Trascurano forze di Van der Waals" },
          { label: "Dipolo-dipolo indotto (grandi distanze)" },
          { label: "Stato fondamentale $H_2$: $^1\\Sigma_g^+$" },
        ],
      },
    ],
  },
});
