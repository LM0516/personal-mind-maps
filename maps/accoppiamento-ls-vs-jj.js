/* Generated from: Accoppiamento L-S (Russell-Saunders) vs accoppiamento j-j */
registerMindMap({
  id: "accoppiamento-ls-vs-jj",
  title: "Accoppiamento L-S vs j-j",
  subject: "Struttura della Materia",
  description: "Due regimi perturbativi per combinare i momenti angolari negli atomi multi-elettronici.",
  tags: ["atomo", "momento angolare", "spin-orbita", "russell-saunders", "jj"],
  root: {
    label: "Accoppiamento L-S vs j-j",
    children: [
      {
        label: "Accoppiamento L-S (Russell-Saunders)",
        children: [
          { label: "Ipotesi: repulsione coulombiana ≫ spin-orbita" },
          { label: "Elementi leggeri, $Z \\lesssim 40$" },
          {
            label: "Procedura gerarchica",
            children: [
              { label: "1. $\\mathbf{L}=\\sum\\mathbf{l}_i$, $\\mathbf{S}=\\sum\\mathbf{s}_i$" },
              { label: "2. $\\hat{\\mathbf{J}}=\\hat{\\mathbf{L}}+\\hat{\\mathbf{S}}$" },
            ],
          },
          { label: "Regole di Hund: max $S$, poi $L$, poi $J$" },
          { label: "Simboli di termine $^{2S+1}L_J$" },
        ],
      },
      {
        label: "Accoppiamento j-j",
        children: [
          { label: "Ipotesi: spin-orbita ≫ repulsione inter-elettronica" },
          { label: "Atomi pesanti — spin-orbita scala come $Z^4$" },
          {
            label: "Procedura gerarchica",
            children: [
              { label: "1. $\\mathbf{j}_i=\\mathbf{l}_i+\\mathbf{s}_i$ per ogni elettrone" },
              { label: "2. Split in $j$ (es. $p$: $j=1/2$ < $j=3/2$)" },
              { label: "3. Accoppiamento dei $\\mathbf{j}_i$ → $J$ totale" },
            ],
          },
          {
            label: "Esempio: Stagno $Z=50$",
            children: [
              { label: "2 elettroni $5p$, livello $j=1/2$" },
              { label: "Pauli: $m_j=\\pm 1/2$ → $J=0$" },
              { label: "Notazione $(p_{1/2}^2)_0$" },
            ],
          },
        ],
      },
      {
        label: "Sintesi e differenze",
        children: [
          { label: "Stato fondamentale: $J$ spesso coincide (Sn: $^3P_0$ ↔ $J=0$)" },
          { label: "Stati eccitati: struttura e sequenza differiscono" },
          { label: "$Z$ intermedio: zona di transizione, entrambe le interazioni" },
        ],
      },
    ],
  },
});
