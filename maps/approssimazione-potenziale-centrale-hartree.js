/* Generated from: Approssimazione di potenziale centrale - metodo di Hartree.md */
registerMindMap({
  id: "approssimazione-potenziale-centrale-hartree",
  title: "Approssimazione di potenziale centrale - metodo di Hartree",
  subject: "Struttura della Materia",
  description: "Dal problema a molti corpi a problemi a singola particella: potenziale centrale efficace e ciclo SCF di Hartree.",
  tags: ["atomo", "potenziale centrale", "hartree", "hartree-fock", "SCF", "schermo"],
  root: {
    label: "Potenziale centrale e metodo di Hartree",
    children: [
      {
        label: "Problema di partenza",
        children: [
          { label: "Atomo con $Z$ elettroni: molti corpi" },
          {
            label: "Repulsione e-e $\\sum_{i<j} 1/r_{ij}$",
            children: [
              { label: "Accoppia tutti gli elettroni" },
              { label: "Impedisce di separare Schrödinger" },
            ],
          },
        ],
      },
      {
        label: "Hamiltoniana centrale $\\hat{H}_c$",
        children: [
          {
            label: "Separabilità",
            children: [
              { label: "$\\hat{H}_c = \\sum_{i=1}^{Z} \\hat{h}_c(i)$" },
              { label: "Singole particelle indipendenti" },
            ],
          },
          {
            label: "Simmetria sferica",
            children: [
              { label: "Potenziale efficace $V_c(r)$" },
              { label: "Media: attrazione nucleo + schermo" },
            ],
          },
        ],
      },
      {
        label: "Limiti di $V_c(r)$",
        children: [
          { label: "$r \\to 0$: vede $+Ze$ (idrogenoide)" },
          { label: "$r \\to \\infty$: vede $+1e$ (schermato da $Z-1$)" },
        ],
      },
      {
        label: "Effetti sulla struttura energetica",
        children: [
          { label: "Rimozione degenerazione in $l$: $E = \\epsilon_{n,l}$" },
          {
            label: "Potenziale centrifugo",
            children: [
              { label: "$\\frac{\\hbar^2 l(l+1)}{2mr^2}$" },
              { label: "$l$ alto: più schermo, meno legato" },
            ],
          },
          { label: "Ordine riempimento: $4s$ sotto $3d$" },
        ],
      },
      {
        label: "Metodo di Hartree (SCF)",
        children: [
          { label: "Guess iniziale (orbitali idrogenoidi)" },
          { label: "Calcolo $V_H(r_i)$ da carica media altri e-" },
          { label: "Risolve Schrödinger a 1 particella" },
          { label: "Itera fino a convergenza (autoconsistenza)" },
        ],
      },
      {
        label: "Limiti e correzioni",
        children: [
          {
            label: "Double counting",
            children: [
              { label: "$E_{tot} \\neq \\sum_i \\epsilon_i$" },
              { label: "Coppie contate due volte: sottrarre eccesso" },
            ],
          },
          {
            label: "Hartree-Fock",
            children: [
              { label: "Antisimmetria: determinanti di Slater" },
              { label: "Termini di scambio (abbassano energia)" },
            ],
          },
        ],
      },
    ],
  },
});
