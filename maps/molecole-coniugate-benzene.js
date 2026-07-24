/* Generated from: Molecole coniugate e Benzene */
registerMindMap({
  id: "molecole-coniugate-benzene",
  title: "Molecole coniugate e Benzene",
  subject: "Struttura della Materia",
  description: "Delocalizzazione elettronica, metodo di Hückel e aromaticità nei sistemi π coniugati.",
  tags: ["coniugazione", "benzene", "Hückel", "aromaticità"],
  root: {
    label: "Molecole coniugate e Benzene",
    children: [
      { label: "Molecole coniugate", children: [
        { label: "Alternanza legami doppi/singoli", children: [
          { label: "Legami $\\pi$ separati da un $\\sigma$" },
        ] },
        { label: "Butadiene $C_4H_6$", children: [
          { label: "Planare, ibridazione $sp^2$" },
          { label: "Angoli di $120°$" },
        ] },
        { label: "Delocalizzazione parziale", children: [
          { label: "Elettroni $p_z$ lungo la catena" },
        ] },
      ] },
      { label: "Benzene", children: [
        { label: "Struttura", children: [
          { label: "Esagono regolare planare" },
          { label: "Carboni $sp^2$" },
        ] },
        { label: "Orbitali $\\pi$", children: [
          { label: "6 orbitali $p_z$ perpendicolari al piano" },
          { label: "Nube elettronica delocalizzata sull'anello" },
        ] },
        { label: "Risonanza", children: [
          { label: "Strutture di Kekulé non separate" },
          { label: "Forme risonanti di un'unica distribuzione simmetrica" },
        ] },
      ] },
      { label: "Metodo di Hückel", children: [
        { label: "Estende MO-LCAO a $N$ atomi" },
        { label: "Trascura overlap", children: [
          { label: "$S_{ij} = \\delta_{ij}$" },
        ] },
        { label: "Integrale Coulombiano $\\alpha$", children: [
          { label: "$H_{ii} = \\alpha$, costante" },
        ] },
        { label: "Integrale di risonanza $\\beta$", children: [
          { label: "$H_{ij} = \\beta$ solo primi vicini" },
          { label: "0 altrimenti" },
        ] },
        { label: "Molecola ciclica", children: [
          { label: "$E(m) = \\alpha + 2\\beta \\cos\\left(\\frac{2\\pi m}{N}\\right)$" },
        ] },
      ] },
      { label: "Livelli del benzene ($N=6$)", children: [
        { label: "$E_0 = \\alpha + 2\\beta$ (non degenere)" },
        { label: "$E_{\\pm 1} = \\alpha + \\beta$ (doppiamente degenere)" },
        { label: "$E_{\\pm 2} = \\alpha - \\beta$" },
        { label: "$E_3 = \\alpha - 2\\beta$" },
        { label: "6 elettroni $\\pi$ su $E_0$ ed $E_{\\pm 1}$", children: [
          { label: "$\\alpha, \\beta < 0$ → forte stabilizzazione" },
        ] },
      ] },
      { label: "Aromaticità", children: [
        { label: "Stabilità extra da delocalizzazione" },
        { label: "Regola di Hückel", children: [
          { label: "$N_\\pi = 4m + 2$, $m \\in \\mathbb{N}$" },
        ] },
        { label: "Benzene: $6\\,e^-\\pi$, $m=1$ → aromatico" },
        { label: "Ciclobutadiene: $N_\\pi = 4$ → non aromatico", children: [
          { label: "Instabile, tensione angolare ($90°$ vs $120°$)" },
        ] },
      ] },
    ],
  },
});
