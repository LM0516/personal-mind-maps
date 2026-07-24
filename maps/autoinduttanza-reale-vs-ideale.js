/* Generated from: Autoinduttanza per solenoide reale vs ideale */
registerMindMap({
  id: "autoinduttanza-reale-vs-ideale",
  title: "Autoinduttanza — solenoide reale vs ideale",
  subject: "Fisica II",
  description: "Perché L reale < L ideale: effetti di bordo e fuga di flusso.",
  tags: ["autoinduttanza", "solenoide", "effetti di bordo"],
  root: {
    label: "$L$ reale vs ideale",
    children: [
      {
        label: "Ideale ($l \\gg r$)",
        children: [
          { label: "$B$ uniforme interno, nullo fuori" },
          { label: "$\\Phi_{tot} = \\mu_0 n^2 l A I$" },
          { label: "$L_{id} = \\mu_0 n^2 l A$" },
        ],
      },
      {
        label: "Reale ($l$ finita)",
        children: [
          {
            label: "Effetti di bordo",
            children: [
              { label: "$B$ si curva e indebolisce" },
              { label: "$B_z = \\frac{\\mu_0 n I}{2}(\\cos\\theta_1 - \\cos\\theta_2)$" },
              { label: "Alle aperture: $B \\approx B_{centro}/2$" },
            ],
          },
          {
            label: "Fuga di flusso",
            children: [
              { label: "Linee non concatenano tutte le spire" },
              { label: "$\\Phi_{tot}$ minore" },
            ],
          },
        ],
      },
      { label: "$L_{reale} < L_{ideale}$" },
    ],
  },
});
