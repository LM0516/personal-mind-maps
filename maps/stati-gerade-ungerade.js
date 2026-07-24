/* Generated from: Stati Gerade e Ungerade.md */
registerMindMap({
  id: "stati-gerade-ungerade",
  title: "Stati Gerade e Ungerade",
  subject: "Struttura della Materia",
  description: "Simmetria di parità degli orbitali molecolari nelle biatomiche omonucleari.",
  tags: ["orbitali molecolari", "parità", "LCAO", "legame chimico"],
  root: {
    label: "Gerade / Ungerade",
    children: [
      {
        label: "Origine della simmetria",
        children: [
          { label: "Biatomiche omonucleari (nuclei identici)" },
          { label: "$H_2^+,\\ H_2,\\ N_2$" },
          { label: "Nuclei simmetrici rispetto all'origine" },
          { label: "Hamiltoniana invariante per inversione $\\vec{r} \\to -\\vec{r}$" },
        ],
      },
      {
        label: "Parità definita",
        children: [
          {
            label: "Gerade (pari, $g$)",
            children: [ { label: "$\\Psi(\\vec{r}) = \\Psi(-\\vec{r})$" } ],
          },
          {
            label: "Ungerade (dispari, $u$)",
            children: [ { label: "$\\Psi(\\vec{r}) = -\\Psi(-\\vec{r})$" } ],
          },
        ],
      },
      {
        label: "LCAO su $H_2^+$ (1s)",
        children: [
          {
            label: "$\\Phi_g$ — simmetrica",
            children: [
              { label: "$\\frac{1}{\\sqrt{2}}[\\psi_{1s}(r_A)+\\psi_{1s}(r_B)]$" },
              { label: "Ampiezze costruttive tra i nuclei" },
            ],
          },
          {
            label: "$\\Phi_u$ — antisimmetrica",
            children: [
              { label: "$\\frac{1}{\\sqrt{2}}[\\psi_{1s}(r_A)-\\psi_{1s}(r_B)]$" },
              { label: "Piano nodale per l'origine" },
            ],
          },
        ],
      },
      {
        label: "Legante vs antilegante",
        children: [
          {
            label: "Legante $\\sigma_g 1s$",
            children: [
              { label: "Carica accumulata tra i nuclei" },
              { label: "Scherma la repulsione → minimo di energia" },
              { label: "Molecola stabile" },
            ],
          },
          {
            label: "Antilegante $\\sigma_u^* 1s$",
            children: [
              { label: "Densità nulla tra i nuclei" },
              { label: "Energia puramente repulsiva → instabile" },
            ],
          },
        ],
      },
      {
        label: "Dipendenza dagli orbitali $p$",
        children: [
          {
            label: "$p_z$ ($m=0$)",
            children: [
              { label: "$\\Psi_A - \\Psi_B$: gerade e legante ($\\sigma_g$)" },
              { label: "$\\Psi_A + \\Psi_B$: ungerade antilegante ($\\sigma_u^*$)" },
            ],
          },
          {
            label: "$p_x, p_y$ ($m=\\pm 1$) → tipo $\\pi$",
            children: [
              { label: "$\\Psi_A + \\Psi_B$: ungerade e legante ($\\pi_u$)" },
              { label: "$\\Psi_A - \\Psi_B$: gerade antilegante ($\\pi_g^*$)" },
            ],
          },
        ],
      },
      {
        label: "Stato fondamentale $H_2$",
        children: [
          { label: "Due elettroni nell'orbitale più basso" },
          { label: "Stato gerade $\\sigma_g 1s$" },
        ],
      },
    ],
  },
});
