/* Generated from: Giustificazione fisica e scale temporali di Born-Oppenheimer.md */
registerMindMap({
  id: "giustificazione-scale-temporali-born-oppenheimer",
  title: "Giustificazione fisica e scale temporali di Born-Oppenheimer",
  subject: "Struttura della Materia",
  description: "Perché separare moto elettronico e nucleare: masse, scale temporali e gap energetico.",
  tags: ["born-oppenheimer", "approssimazione-adiabatica", "molecole", "scale-temporali"],
  root: {
    label: "Born-Oppenheimer (adiabatica)",
    children: [
      {
        label: "Idea di base",
        children: [
          { label: "Separa dinamica elettroni / nuclei" },
          { label: "Da differenze di massa e scale temporali" },
        ],
      },
      {
        label: "Differenza di massa",
        children: [
          { label: "$M / m_e \\sim 10^3 - 10^5$" },
          { label: "Forze coulombiane comparabili" },
          { label: "Nuclei più pesanti → più lenti" },
        ],
      },
      {
        label: "Modello armonico classico",
        children: [
          { label: "$\\omega_n = \\sqrt{k/M}$ (nuclei)" },
          { label: "$\\omega_e = \\sqrt{k/m_e}$ (elettroni)" },
          { label: "$T_e / T_n \\sim \\sqrt{m_e/M}$" },
        ],
      },
      {
        label: "Scale temporali",
        children: [
          { label: "Elettroni: femtosecondi ($10^{-15}$ s)" },
          { label: "Nuclei: picosecondi ($10^{-12}$ s)" },
          { label: "Elettroni si adattano istantaneamente" },
          { label: "Seguono adiabaticamente i nuclei" },
        ],
      },
      {
        label: "Gap energetico",
        children: [
          { label: "Eccitazione elettronica $\\sim 1$ eV" },
          { label: "Servirebbe $T \\sim 10^4$ K" },
          { label: "Sistema resta nello stato fondamentale" },
          { label: "Energia elettronica = potenziale statico efficace" },
        ],
      },
      {
        label: "Soluzione in due fasi",
        children: [
          { label: "1. Problema elettronico a nuclei fissi → $V_0(R)$" },
          { label: "2. $V_0(R)$ come potenziale per dinamica nucleare" },
          { label: "Dinamica nucleare = vibrazioni + rotazioni" },
        ],
      },
    ],
  },
});
