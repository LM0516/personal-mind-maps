/* Generated from: Molecola H2 - costruzione della funzione d'onda.md */
registerMindMap({
  id: "molecola-h2-costruzione-funzione-donda",
  title: "Molecola H2 — costruzione della funzione d'onda",
  subject: "Struttura della Materia",
  description: "Problema a due elettroni: metodi MO-LCAO, Heitler-London, variazionale e termine di stato fondamentale.",
  tags: ["molecole", "H2", "MO-LCAO", "heitler-london", "legame-covalente"],
  root: {
    label: "H2 — funzione d'onda",
    children: [
      {
        label: "Metodo MO-LCAO",
        children: [
          { label: "Estende H2+: 2 e⁻ nell'orbitale a energia minore" },
          {
            label: "Parte spaziale simmetrica",
            children: [
              { label: "$\\Phi_{sp}(1,2)=\\Phi_g(1)\\,\\Phi_g(2)$" },
              { label: "$\\Phi_g=\\frac{1}{\\sqrt{2(1+I)}}[\\psi_{1s}(r_A)+\\psi_{1s}(r_B)]$" },
            ],
          },
          {
            label: "Spin antisimmetrico (Pauli)",
            children: [
              { label: "Singoletto $\\chi_{0,0}=\\frac{1}{\\sqrt2}[\\alpha(1)\\beta(2)-\\alpha(2)\\beta(1)]$" },
              { label: "Totale: $\\Phi_{MO}=\\chi_{0,0}\\,\\Phi_g(1)\\Phi_g(2)$" },
            ],
          },
          {
            label: "Limite fisico",
            children: [
              { label: "Peso uguale covalente / ionico" },
              { label: "Errato per $R\\to\\infty$ (sovrastima ionica)" },
            ],
          },
        ],
      },
      {
        label: "Metodo Heitler-London",
        children: [
          { label: "Parte da 2 atomi H neutri isolati" },
          { label: "$R\\to\\infty$: e⁻1 su A, e⁻2 su B (o viceversa)" },
          {
            label: "Parte spaziale covalente",
            children: [
              { label: "$\\Phi_{HL}=\\chi_{0,0}\\frac{1}{\\sqrt{2(1+I^2)}}[\\psi(r_{A1})\\psi(r_{B2})+\\psi(r_{A2})\\psi(r_{B1})]$" },
            ],
          },
          { label: "Migliore all'equilibrio: evita termini ionici sovrastimati" },
        ],
      },
      {
        label: "Metodo variazionale",
        children: [
          { label: "Mescola covalente + ionico" },
          { label: "$\\Phi_T=\\Phi_{cov}+\\lambda\\,\\Phi_{ion}$" },
          { label: "Ionico ~20% ($\\lambda\\approx0.2$)" },
          { label: "$E_{legame}\\approx4.0$ eV (sperim. $4.75$ eV)" },
        ],
      },
      {
        label: "Stato fondamentale: $^1\\Sigma_g^+$",
        children: [
          { label: "1 → singoletto ($S=0$)" },
          { label: "$\\Sigma$ → $\\Lambda=0$ (proiezione L nulla)" },
          { label: "g → parità gerade (pari)" },
          { label: "+ → invariante a riflessione sul piano di legame" },
        ],
      },
    ],
  },
});
