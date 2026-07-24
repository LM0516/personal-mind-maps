/* Generated from: Circuito RL - studio delle potenze */
registerMindMap({
  id: "circuito-rl-potenze",
  title: "Circuito RL — studio delle potenze",
  subject: "Fisica II",
  description: "Bilancio energetico nel circuito RL: generatore, Joule, energia magnetica.",
  tags: ["circuito RL", "potenza", "Joule", "induttore", "energia magnetica"],
  root: {
    label: "Potenze nel RL",
    children: [
      {
        label: "Bilancio",
        children: [
          { label: "$\\mathcal{E}I = RI^2 + LI\\frac{dI}{dt}$" },
        ],
      },
      {
        label: "Tre termini",
        children: [
          { label: "$\\mathcal{E}I$ — generatore" },
          { label: "$RI^2$ — Joule" },
          {
            label: "$LI\\frac{dI}{dt}$ — magnetica",
            children: [
              { label: "$= \\frac{d}{dt}(\\frac{1}{2}LI^2)$" },
              { label: "Accumulo o rilascio" },
            ],
          },
        ],
      },
      {
        label: "Tre regimi",
        children: [
          {
            label: "Transitorio (crescita)",
            children: [
              { label: "Parte della potenza → campo $B$" },
            ],
          },
          {
            label: "Stazionario",
            children: [
              { label: "$I$ costante, $L$ cortocircuito" },
              { label: "Tutta potenza → Joule" },
            ],
          },
          {
            label: "Scarica (no generatore)",
            children: [
              { label: "Energia $B$ → calore su $R$" },
            ],
          },
        ],
      },
    ],
  },
});
