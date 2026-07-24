/* Generated from: Mutua induttanza e autoinduzione */
registerMindMap({
  id: "mutua-induttanza-autoinduzione",
  title: "Mutua induttanza e autoinduzione",
  subject: "Fisica II",
  description: "Autoinduzione, mutua induttanza, formula di Neumann e simmetria M₂₁ = M₁₂.",
  tags: ["induttanza", "Faraday", "Neumann", "Lenz", "trasformatore"],
  root: {
    label: "Induttanza",
    children: [
      {
        label: "Autoinduzione ($L$)",
        children: [
          { label: "$\\Phi = LI$" },
          { label: "$\\mathcal{E}_L = -L \\frac{dI}{dt}$" },
          {
            label: "Proprietà",
            children: [
              { label: "Lenz — oppone variazione" },
              { label: "Dipende da geometria" },
              { label: "Unità: Henry (H)" },
            ],
          },
          { label: "Energia: $U_M = \\frac{1}{2}LI^2$" },
        ],
      },
      {
        label: "Mutua induttanza ($M$)",
        children: [
          {
            label: "Flusso concatenato",
            children: [
              { label: "$\\Phi_{21} = \\iint_{S_2} \\vec{B}_1 \\cdot d\\vec{A}_2$" },
              { label: "$\\Phi_{21,tot} = N_2 \\Phi_{21} = M_{21} I_1$" },
            ],
          },
          { label: "$\\mathcal{E}_2 = -M \\frac{dI_1}{dt}$" },
          { label: "Applicazione: trasformatore" },
        ],
      },
      {
        label: "Simmetria $M_{21} = M_{12}$",
        children: [
          {
            label: "Dimostrazione via $\\vec{A}$",
            children: [
              { label: "Stokes: $\\Phi_{21} = \\oint_{C_2} \\vec{A}_1 \\cdot d\\vec{\\ell}_2$" },
              { label: "$\\vec{A}_1 = \\frac{\\mu_0 I_1}{4\\pi} \\oint_{C_1} \\frac{d\\vec{\\ell}_1}{r_{12}}$" },
            ],
          },
          {
            label: "Neumann",
            children: [
              { label: "$M = \\frac{\\mu_0}{4\\pi} \\oint_{C_2} \\oint_{C_1} \\frac{d\\vec{\\ell}_1 \\cdot d\\vec{\\ell}_2}{r_{12}}$" },
              { label: "Simmetrica nello scambio 1↔2" },
            ],
          },
        ],
      },
    ],
  },
});
