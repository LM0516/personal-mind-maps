/* Generated from: Approssimazione adiabatica di Born-Oppenheimer.md */
registerMindMap({
  id: "approssimazione-born-oppenheimer",
  title: "Approssimazione adiabatica di Born-Oppenheimer",
  subject: "Struttura della Materia",
  description: "Separazione del moto elettronico da quello nucleare in molecole e solidi.",
  tags: ["born-oppenheimer", "adiabatica", "molecole", "hamiltoniana"],
  root: {
    label: "Born-Oppenheimer",
    children: [
      {
        label: "Obiettivo",
        children: [
          { label: "Separa moto elettroni ↔ nuclei" },
          { label: "$\\Phi(r,R)$ altrimenti insolubile" },
        ],
      },
      {
        label: "Hamiltoniana esatta",
        children: [
          { label: "$T_{el}$, $T_n$ cinetiche" },
          { label: "$V_{e-n}$ attrattivo" },
          { label: "$V_{e-e}$, $V_{n-n}$ repulsivi" },
        ],
      },
      {
        label: "$\\hat{H}_{el}$ (nuclei fissi)",
        children: [
          { label: "$T_n = 0$" },
          { label: "$V_{n-n}$ = costante" },
          { label: "Sviluppo su autofunzioni elettroniche" },
        ],
      },
      {
        label: "Due assunzioni",
        children: [
          { label: "Troncamento: solo stato fondamentale ($i=0$)" },
          { label: "Ipotesi adiabatica: elettroni seguono i nuclei" },
        ],
      },
      {
        label: "Soluzione in 2 step",
        children: [
          { label: "Problema elettronico → $V_0(R)$" },
          {
            label: "Problema nucleare",
            children: [
              { label: "$V_0(R)$ = potenziale efficace (PES)" },
              { label: "Livelli vibrazionali e rotazionali" },
            ],
          },
        ],
      },
      {
        label: "Giustificazione",
        children: [
          { label: "$M/m_e \\approx 10^3$–$10^5$" },
          { label: "Nuclei molto più lenti" },
          { label: "Elettroni: $\\sim 10^{-15}$ s (fs)" },
          { label: "Nuclei: $\\sim 10^{-12}$ s (ps)" },
          { label: "$E_{ecc} \\sim 1$ eV $\\gg$ termica" },
        ],
      },
    ],
  },
});
