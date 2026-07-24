/* Generated from: Metodo LCAO (Linear Combination of Atomic Orbitals).md */
registerMindMap({
  id: "metodo-lcao",
  title: "Metodo LCAO (Linear Combination of Atomic Orbitals)",
  subject: "Struttura della Materia",
  description: "Costruzione degli orbitali molecolari come combinazione lineare di orbitali atomici, dai casi omonucleari alle estensioni ai solidi.",
  tags: ["lcao", "orbitali molecolari", "ibridizzazione", "tight binding", "huckel"],
  root: {
    label: "Metodo LCAO",
    children: [
      {
        label: "Idea centrale",
        children: [
          { label: "Orbitali molecolari da orbitali atomici" },
          { label: "Vicino a un nucleo → orbitale atomico isolato" },
        ],
      },
      {
        label: "Molecola omonucleare ($H_2^+$)",
        children: [
          { label: "$\\Phi = \\frac{1}{\\sqrt{2}}[\\psi_{1s}(r_A) \\pm \\psi_{1s}(r_B)]$" },
          {
            label: "Simmetria di inversione → 2 stati",
            children: [
              {
                label: "Gerade $\\Phi_g$ (segno +)",
                children: [
                  { label: "Densità costruttiva tra i nuclei" },
                  { label: "Legante $\\sigma_g 1s$ → stabile" },
                ],
              },
              {
                label: "Ungerade $\\Phi_u$ (segno −)",
                children: [
                  { label: "Piano nodale tra i nuclei" },
                  { label: "Antilegante $\\sigma^*_u 1s$ → instabile" },
                ],
              },
            ],
          },
          {
            label: "Integrale di overlap $I(R)$",
            children: [
              { label: "Sovrapposizione funzioni d'onda atomiche" },
              { label: "$I(R) = e^{-R}(1 + R + R^2/3)$" },
            ],
          },
        ],
      },
      {
        label: "Molecole eteronucleari ($LiH$, $HF$)",
        children: [
          { label: "Coefficienti diversi: $\\Phi = c_A\\Psi_A + c_B\\Psi_B$" },
          {
            label: "Equazione secolare",
            children: [
              { label: "Coulombiano $\\alpha$" },
              { label: "Risonanza $\\beta$" },
              { label: "Sovrapposizione $S$" },
            ],
          },
          { label: "Legame efficace: energie simili + simmetria compatibile" },
        ],
      },
      {
        label: "Ibridizzazione (es. $CH_4$)",
        children: [
          { label: "$sp^3$: tetraedro $109^\\circ$ — legami singoli" },
          { label: "$sp^2$: planare $120^\\circ$ — doppi legami (etilene)" },
          { label: "$sp$: lineare $180^\\circ$ — tripli legami (acetilene)" },
        ],
      },
      {
        label: "Estensioni",
        children: [
          {
            label: "Teoria di Hückel",
            children: [
              { label: "Molecole coniugate (benzene)" },
              { label: "Elettroni $\\pi$ delocalizzati → aromaticità" },
            ],
          },
          {
            label: "Tight Binding (solidi)",
            children: [
              { label: "Teorema di Bloch, fase $e^{ik \\cdot R}$" },
              { label: "Bande di energia dai livelli atomici" },
            ],
          },
        ],
      },
    ],
  },
});
