/* Generated from: Teoria di Hückel - metodo variazionale per sistemi a N atomi */
registerMindMap({
  id: "teoria-huckel-metodo-variazionale",
  title: "Teoria di Hückel",
  subject: "Struttura della Materia",
  description: "Metodo variazionale MO-LCAO per i sistemi π di molecole planari coniugate e aromatiche.",
  tags: ["Hückel", "MO-LCAO", "aromaticità", "sistema secolare"],
  root: {
    label: "Teoria di Hückel",
    children: [
      { label: "Scopo", children: [
        { label: "Estensione MO-LCAO variazionale" },
        { label: "Sistemi elettronici $\\pi$" },
        { label: "Molecole planari coniugate / aromatiche" },
      ] },
      { label: "Impostazione", children: [
        { label: "Base: $N$ orbitali atomici", children: [
          { label: "Orbitali $p_z$ dei carboni" },
        ] },
        { label: "$\\Psi = \\sum_{i=1}^{N} c_i \\Psi_i$" },
        { label: "Minimizzare $E$", children: [
          { label: "$E = \\frac{\\langle\\Psi|\\hat h|\\Psi\\rangle}{\\langle\\Psi|\\Psi\\rangle}$" },
          { label: "Stazionarietà $\\partial E/\\partial c_i = 0$" },
        ] },
        { label: "Sistema secolare", children: [
          { label: "$N$ equazioni lineari omogenee" },
        ] },
      ] },
      { label: "Approssimazioni", children: [
        { label: "Overlap trascurato", children: [
          { label: "$S_{ij} = \\delta_{ij}$" },
        ] },
        { label: "Coulombiani costanti", children: [
          { label: "$H_{ii} = \\alpha$ (uguale per tutti)" },
        ] },
        { label: "Risonanza limitata", children: [
          { label: "$H_{ki} = \\beta$ solo primi vicini" },
          { label: "$0$ altrimenti" },
        ] },
      ] },
      { label: "Molecola ciclica", children: [
        { label: "Matrice di Toeplitz periodica" },
        { label: "$E(m) = \\alpha + 2\\beta\\cos\\!\\left(\\frac{2\\pi m}{N}\\right)$" },
        { label: "$m$ = indice degli MO" },
      ] },
      { label: "Esempio: benzene", children: [
        { label: "$\\alpha,\\beta$ negativi" },
        { label: "$E_0 = \\alpha + 2\\beta$ (fondamentale)" },
        { label: "$E_{\\pm1} = \\alpha + \\beta$ (2× degenere)" },
        { label: "$E_{\\pm2} = \\alpha - \\beta$, $E_3 = \\alpha - 2\\beta$ (antileganti)" },
        { label: "6 elettroni $\\pi$ sotto $\\alpha$" },
        { label: "Aromaticità = stabilità eccezionale" },
      ] },
      { label: "Regola di Hückel", children: [
        { label: "Aromatica se $N_\\pi = 4m + 2$" },
        { label: "Benzene $N_\\pi = 6$ ($m=1$) → stabile" },
        { label: "Ciclobutadiene $N_\\pi = 4$ → instabile" },
      ] },
    ],
  },
});
