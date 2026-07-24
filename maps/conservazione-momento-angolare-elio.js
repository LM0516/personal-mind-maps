/* Generated from: Conservazione del momento angolare nell'elio.md */
registerMindMap({
  id: "conservazione-momento-angolare-elio",
  title: "Conservazione del momento angolare nell'elio",
  subject: "Struttura della Materia",
  description: "Perché nell'elio si conserva solo il momento angolare totale e le conseguenze sul calcolo dei livelli.",
  tags: ["elio", "momento angolare", "atomi multielettronici", "perturbazioni"],
  root: {
    label: "Momento angolare nell'elio",
    children: [
      {
        label: "Rottura per il singolo elettrone",
        children: [
          { label: "Causa: repulsione $\\hat{V}_{e-e}$" },
          { label: "Dipende da $|\\mathbf{r}_1-\\mathbf{r}_2|$" },
          { label: "$[\\hat{L}_{z1}, V] \\neq 0$" },
          { label: "$\\hat{L}$ singolo non costante nel tempo" },
        ],
      },
      {
        label: "Conservazione del totale",
        children: [
          { label: "$\\hat{\\mathbf{L}} = \\hat{\\mathbf{L}}_1 + \\hat{\\mathbf{L}}_2$" },
          { label: "$[\\hat{L}_{z1}+\\hat{L}_{z2}, V] = 0$" },
          { label: "Repulsione centrale: solo distanza" },
        ],
      },
      {
        label: "Conseguenze pratiche",
        children: [
          {
            label: "Scelta della base",
            children: [
              { label: "Autofunzioni di $\\hat{L}^2$ e $\\hat{L}_z$" },
              { label: "Costanti del moto → perturbazioni" },
            ],
          },
          {
            label: "Stati $1s\\,nl$",
            children: [
              { label: "Un elettrone in $1s$ ($l_1=0$)" },
              { label: "$l_2, m_2 \\to L, M_L$" },
              { label: "Evita Clebsch-Gordan" },
            ],
          },
        ],
      },
      {
        label: "Atomi a $N$ elettroni",
        children: [
          { label: "Si conserva solo il totale" },
          { label: "Tre componenti spaziali di $\\hat{\\mathbf{L}}$" },
          { label: "Non i singoli momenti" },
        ],
      },
    ],
  },
});
