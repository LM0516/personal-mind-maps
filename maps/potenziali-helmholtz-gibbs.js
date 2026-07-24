/* Generated from: Potenziali termodinamici - Energia libera di Helmholtz e Gibbs */
registerMindMap({
  id: "potenziali-helmholtz-gibbs",
  title: "Potenziali termodinamici — Helmholtz e Gibbs",
  subject: "Struttura della materia",
  description: "Energia libera di Helmholtz (F) e di Gibbs (G): definizioni, differenziali, condizioni di equilibrio.",
  tags: ["helmholtz", "gibbs", "potenziale termodinamico", "energia libera", "canonico"],
  root: {
    label: "Potenziali termodinamici",
    children: [
      {
        label: "Helmholtz $F$",
        children: [
          { label: "$F = E - TS$" },
          { label: "Variabili: $N, V, T$" },
          {
            label: "Differenziale",
            children: [
              { label: "$dF = -pdV + \\mu dN - SdT$" },
            ],
          },
          {
            label: "Equilibrio ($N,V,T$ cost.)",
            children: [
              { label: "Min $F$" },
            ],
          },
          {
            label: "Ensemble canonico",
            children: [
              { label: "$F = -k_B T \\log Z_{can}$" },
            ],
          },
        ],
      },
      {
        label: "Gibbs $G$",
        children: [
          { label: "$G = F + pV$" },
          { label: "Variabili: $N, p, T$" },
          {
            label: "Differenziale",
            children: [
              { label: "$dG = \\mu dN - SdT + Vdp$" },
            ],
          },
          {
            label: "Equilibrio ($N,p,T$ cost.)",
            children: [
              { label: "Min $G$" },
            ],
          },
        ],
      },
    ],
  },
});
