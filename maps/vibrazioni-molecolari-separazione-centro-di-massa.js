/* Generated from: Vibrazioni molecolari - separazione dal moto del centro di massa */
registerMindMap({
  id: "vibrazioni-molecolari-separazione-centro-di-massa",
  title: "Vibrazioni molecolari: separazione del moto del CM",
  subject: "Struttura della Materia",
  description: "Separazione del moto del centro di massa dai moti interni di una molecola biatomica",
  tags: ["vibrazioni molecolari", "centro di massa", "massa ridotta", "rotore rigido", "oscillatore armonico"],
  root: {
    label: "Separazione moto CM",
    children: [
      { label: "Obiettivo", children: [
        { label: "Separare CM dai moti interni" },
        { label: "Semplificare l'Hamiltoniana" },
        { label: "Dinamica relativa dei nuclei" },
      ] },
      { label: "Sistema (approx. adiabatica)", children: [
        { label: "Biatomica: nuclei A, B" },
        { label: "Potenziale efficace $V(R)$" },
        { label: "Dipende solo da $R = |\\mathbf{R}_B - \\mathbf{R}_A|$" },
        { label: "H nel lab", children: [
          { label: "$\\hat{H} = -\\frac{\\hbar^2}{2M_A}\\nabla^2_{R_A} - \\frac{\\hbar^2}{2M_B}\\nabla^2_{R_B} + V(R)$" },
        ] },
      ] },
      { label: "Nuove coordinate", children: [
        { label: "Centro di massa $\\mathbf{X}_{CM}$", children: [
          { label: "$\\mathbf{X}_{CM} = \\frac{M_A\\mathbf{R}_A + M_B\\mathbf{R}_B}{M}$" },
          { label: "$M = M_A + M_B$" },
        ] },
        { label: "Relativa $\\mathbf{R}$", children: [
          { label: "$\\mathbf{R} = \\mathbf{R}_A - \\mathbf{R}_B$" },
        ] },
        { label: "Elettroni trascurati", children: [
          { label: "$m_e \\ll M$" },
        ] },
      ] },
      { label: "Massa ridotta", children: [
        { label: "$\\mu = \\frac{M_A M_B}{M_A + M_B}$" },
      ] },
      { label: "Hamiltoniana separata", children: [
        { label: "$\\hat{H} = \\frac{\\hat{P}_{CM}^2}{2M} + \\hat{H}_{int}$" },
        { label: "Traslazionale", children: [
          { label: "Particella libera massa $M$" },
          { label: "Scorrelato dalla struttura interna" },
          { label: "Calore specifico $\\frac{3}{2}Nk_B$" },
        ] },
        { label: "Interna $\\hat{H}_{int}$", children: [
          { label: "$\\hat{H}_{int} = \\frac{\\hat{p}^2}{2\\mu} + V(R)$" },
        ] },
      ] },
      { label: "Moti interni (coord. sferiche)", children: [
        { label: "Rotazionale", children: [
          { label: "Momento angolare $\\hat{K}^2$" },
          { label: "Rotore rigido a $R_0$" },
          { label: "$E_K = \\frac{\\hbar^2}{2I} K(K+1)$" },
        ] },
        { label: "Vibrazionale", children: [
          { label: "Parte radiale" },
          { label: "Approx. armonica: Taylor di $V(R)$ attorno a $R_0$" },
          { label: "Oscillatore armonico $\\omega = \\sqrt{\\tilde{K}/\\mu}$" },
        ] },
      ] },
      { label: "Energia totale", children: [
        { label: "$E \\approx E_{trasl} + E_{rot} + E_{vib}$" },
      ] },
    ],
  },
});
