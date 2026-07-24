/* Generated from: Costruzione delle autofunzioni per H2+ */
registerMindMap({
  id: "autofunzioni-h2-piu",
  title: "Costruzione delle autofunzioni per H2+",
  subject: "Struttura della Materia",
  description: "Metodo MO-LCAO per lo ione molecolare H2+: Born-Oppenheimer, parità e orbitali legante/antilegante.",
  tags: ["H2+", "MO-LCAO", "orbitali molecolari", "parità", "born-oppenheimer"],
  root: {
    label: "Autofunzioni di $H_2^+$",
    children: [
      {
        label: "Born-Oppenheimer",
        children: [
          { label: "Nuclei bloccati ($M \\gg m_e$)" },
          { label: "$R$ = parametro fisso" },
          {
            label: "Hamiltoniana elettronica",
            children: [
              { label: "$-\\frac{\\hbar^2}{2m_e}\\nabla^2$ (cinetica)" },
              { label: "$-\\frac{e^2}{4\\pi\\epsilon_0 r_A} - \\frac{e^2}{4\\pi\\epsilon_0 r_B}$ (attrazioni)" },
              { label: "$+\\frac{e^2}{4\\pi\\epsilon_0 R}$ (repulsione nuclei)" },
            ],
          },
        ],
      },
      {
        label: "Simmetria e parità",
        children: [
          { label: "Molecola omonucleare" },
          { label: "$\\hat{H}$ invariante per $\\mathbf{r}\\to-\\mathbf{r}$" },
          { label: "$[\\hat{P},\\hat{H}]=0$ → autostati comuni" },
          {
            label: "Due tipi di soluzione",
            children: [
              { label: "Gerade: $\\Psi(\\mathbf{r})=\\Psi(-\\mathbf{r})$" },
              { label: "Ungerade: $\\Psi(\\mathbf{r})=-\\Psi(-\\mathbf{r})$" },
            ],
          },
        ],
      },
      {
        label: "Metodo LCAO",
        children: [
          { label: "Vicino a un nucleo → orbitale atomico isolato" },
          { label: "$R\\to\\infty$: H + protone isolato" },
          { label: "$\\Phi = \\frac{1}{\\sqrt{2}}[\\psi_{1s}(r_A) \\pm \\psi_{1s}(r_B)]$" },
        ],
      },
      {
        label: "Orbitali molecolari",
        children: [
          {
            label: "Gerade $\\Phi_g$ (segno +)",
            children: [
              { label: "Overlap costruttivo al centro" },
              { label: "Legante $\\sigma_g 1s$" },
              { label: "Scherma repulsione → stabile" },
            ],
          },
          {
            label: "Ungerade $\\Phi_u$ (segno −)",
            children: [
              { label: "Piano nodale all'origine" },
              { label: "Antilegante $\\sigma_u^* 1s$" },
              { label: "Densità nulla al centro → instabile" },
            ],
          },
        ],
      },
      {
        label: "Normalizzazione",
        children: [
          { label: "Orbitali atomici non ortogonali ($R$ finito)" },
          { label: "Overlap: $I(R)=\\int \\psi_{1s}(r_A)\\psi_{1s}(r_B)\\,d\\mathbf{r}$" },
          { label: "$I(R)=e^{-R}(1 + R + R^2/3)$ (unità atomiche)" },
          { label: "$\\tilde{\\Phi}_{g,u}=\\frac{1}{\\sqrt{2(1 \\pm I(R))}}[\\psi_{1s}(r_A)\\pm\\psi_{1s}(r_B)]$" },
        ],
      },
      {
        label: "Livelli energetici",
        children: [
          { label: "$\\sigma_g 1s$ sotto gli orbitali atomici" },
          { label: "$\\sigma_u^* 1s$ sopra" },
          { label: "Stato fondamentale: elettrone in $\\sigma_g 1s$" },
        ],
      },
    ],
  },
});
