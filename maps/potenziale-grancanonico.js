/* Generated from: Potenziale grancanonico */
registerMindMap({
  id: "potenziale-grancanonico",
  title: "Potenziale grancanonico",
  subject: "Struttura della materia",
  description:
    "Definizione, forma differenziale, legame con Z_gr, osservabili e gas ideale.",
  tags: [
    "potenziale grancanonico",
    "trasformata di legendre",
    "potenziale chimico",
    "gas ideale",
  ],
  root: {
    label: "Potenziale grancanonico $\\Omega$",
    children: [
      {
        label: "Definizione",
        children: [
          { label: "Variabili $\\mu,V,T$" },
          { label: "Legendre di $F$" },
          { label: "$\\Omega = F - \\mu N$" },
        ],
      },
      {
        label: "Forma differenziale",
        children: [
          { label: "$d\\Omega = -S\\,dT - p\\,dV - N\\,d\\mu$" },
          { label: "Variabili naturali $T,V,\\mu$" },
          { label: "Minimo all'equilibrio" },
        ],
      },
      {
        label: "Ponte micro-macro",
        children: [{ label: "$\\Omega = -k_B T \\log Z_{gr}$" }],
      },
      {
        label: "Osservabili",
        children: [
          { label: "$\\langle N\\rangle = -(\\partial_\\mu \\Omega)_{V,T}$" },
          { label: "$p = -(\\partial_V \\Omega)_{\\mu,T}$" },
          { label: "$S = -(\\partial_T \\Omega)_{V,\\mu}$" },
        ],
      },
      {
        label: "Gas ideale",
        children: [
          { label: "$Z_{gr}=\\exp(e^{\\beta\\mu}V/V_Q)$" },
          { label: "$\\Omega = -k_B T\\langle N\\rangle$" },
          { label: "$\\Omega = -pV$" },
          { label: "$pV = \\langle N\\rangle k_B T$" },
        ],
      },
    ],
  },
});
