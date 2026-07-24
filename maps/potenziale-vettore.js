/* Generated from: Potenziale vettore A e gauge di Coulomb */
registerMindMap({
  id: "potenziale-vettore-gauge-coulomb",
  title: "Potenziale vettore A e gauge di Coulomb",
  subject: "Fisica II",
  description: "Definizione di A, invarianza di gauge, equazioni accoppiate e gauge di Coulomb.",
  tags: ["potenziale vettore", "gauge", "coulomb", "maxwell", "poisson"],
  root: {
    label: "Potenziale $\\mathbf{A}$ e Gauge",
    children: [
      {
        label: "Motivazione",
        children: [
          { label: "$\\nabla \\cdot \\mathbf{B} = 0$ sempre" },
          { label: "$\\nabla \\cdot (\\nabla \\times \\mathbf{A}) \\equiv 0$" },
          { label: "$\\mathbf{B} = \\nabla \\times \\mathbf{A}$" },
        ],
      },
      {
        label: "Invarianza di gauge",
        children: [
          { label: "$\\mathbf{A}' = \\mathbf{A} + \\nabla \\lambda$" },
          { label: "$\\mathbf{B}$ invariato" },
          { label: "Libertà → condizioni aggiuntive" },
        ],
      },
      {
        label: "Campi dai potenziali",
        children: [
          { label: "$\\mathbf{B} = \\nabla \\times \\mathbf{A}$" },
          { label: "$\\mathbf{E} = -\\nabla \\phi - \\frac{\\partial \\mathbf{A}}{\\partial t}$" },
        ],
      },
      {
        label: "Eq. accoppiate (sorgenti)",
        children: [
          { label: "$\\nabla^2 \\phi + \\frac{\\partial}{\\partial t}(\\nabla \\cdot \\mathbf{A}) = -\\frac{\\rho}{\\epsilon_0}$" },
          { label: "$\\nabla^2 \\mathbf{A} - \\mu_0 \\epsilon_0 \\frac{\\partial^2 \\mathbf{A}}{\\partial t^2} - \\nabla(\\nabla \\cdot \\mathbf{A} + \\mu_0 \\epsilon_0 \\frac{\\partial \\phi}{\\partial t}) = -\\mu_0 \\mathbf{J}$" },
          { label: "Identità: $\\nabla \\times (\\nabla \\times \\mathbf{A}) = \\nabla(\\nabla \\cdot \\mathbf{A}) - \\nabla^2 \\mathbf{A}$" },
        ],
      },
      {
        label: "Gauge di Coulomb",
        children: [
          { label: "$\\nabla \\cdot \\mathbf{A} = 0$" },
          {
            label: "Eq. per $\\phi$ (Poisson)",
            children: [
              { label: "$\\nabla^2 \\phi = -\\rho/\\epsilon_0$" },
              { label: "$\\phi(\\mathbf{r},t) = \\frac{1}{4\\pi\\epsilon_0}\\int \\frac{\\rho(\\mathbf{r}',t)}{|\\mathbf{r}-\\mathbf{r}'|}\\,dV'$" },
              { label: "Soluzione istantanea" },
            ],
          },
          {
            label: "Eq. per $\\mathbf{A}$ (onda)",
            children: [
              { label: "$\\nabla^2 \\mathbf{A} - \\mu_0\\epsilon_0 \\frac{\\partial^2 \\mathbf{A}}{\\partial t^2} = -\\mu_0 \\mathbf{J} + \\nabla(\\mu_0\\epsilon_0 \\frac{\\partial \\phi}{\\partial t})$" },
              { label: "Causalità recuperata qui" },
            ],
          },
          {
            label: "Conseguenze",
            children: [
              { label: "$\\phi$ istantaneo ≠ violazione causalità" },
              { label: "Lontano da sorgenti: $\\phi = 0$" },
              { label: "$\\mathbf{A}$ trasversale → fotoni in QED" },
            ],
          },
        ],
      },
    ],
  },
});
