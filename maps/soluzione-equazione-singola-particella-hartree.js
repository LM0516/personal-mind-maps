/* Generated from: Soluzione dell'equazione di singola particella in Hartree.md */
registerMindMap({
  id: "soluzione-equazione-singola-particella-hartree",
  title: "Soluzione dell'equazione di singola particella in Hartree",
  subject: "Fisica II",
  description: "Dal problema a molti corpi alle particelle indipendenti nel campo medio di Hartree.",
  tags: ["hartree", "atomo", "potenziale-centrale", "scf", "struttura-materia"],
  root: {
    label: "Singola particella (Hartree)",
    children: [
      {
        label: "Equazione agli autovalori",
        children: [
          { label: "$\\hat{h} f = \\epsilon f$" },
          { label: "$\\hat{h} = -\\frac{\\hbar^2}{2m}\\nabla^2 + V_c(r)$" },
          {
            label: "$V_c(r)$ potenziale efficace",
            children: [
              { label: "Attrazione nucleare" },
              { label: "Repulsione media altri elettroni" },
            ],
          },
        ],
      },
      {
        label: "Fattorizzazione della funzione d'onda",
        children: [
          { label: "$f = \\psi(r,\\theta,\\phi)\\,\\chi_{m_s}$" },
          { label: "$\\hat{h}$ non agisce sullo spin" },
          { label: "Orbitale: $(n, l, m_l, m_s)$" },
        ],
      },
      {
        label: "Separazione delle variabili",
        children: [
          { label: "Simmetria sferica di $V_c(r)$" },
          { label: "Angolare: armoniche sferiche $Y_l^{m_l}$" },
          { label: "Radiale ridotta: $\\chi(r) = r R(r)$" },
          {
            label: "Equazione radiale 1D",
            children: [
              { label: "$-\\frac{\\hbar^2}{2m}\\frac{d^2\\chi}{dr^2} + V_{eff}\\,\\chi = \\epsilon\\,\\chi$" },
              { label: "Centrifugo: $\\frac{\\hbar^2 l(l+1)}{2mr^2}$" },
              { label: "Repulsivo, cresce con $l$: allontana e alza energia" },
            ],
          },
        ],
      },
      {
        label: "Differenze dal modello idrogenoide",
        children: [
          {
            label: "Rimozione degenerazione in $l$",
            children: [ { label: "$\\epsilon_{n,l}$ dipende da $n$ e $l$" } ],
          },
          {
            label: "Energia cresce con $l$",
            children: [
              { label: "Maggiore schermo nucleare" },
              { label: "Es. $4s$ prima di $3d$" },
            ],
          },
        ],
      },
      {
        label: "Metodo SCF (autoconsistente)",
        children: [
          { label: "$V_c$ dipende dalle altre funzioni d'onda" },
          { label: "1. Funzioni di prova" },
          { label: "2. Potenziale di Hartree dalla densità" },
          { label: "3. Risolvi Schrödinger → nuove funzioni" },
          { label: "4. Itera fino a convergenza" },
        ],
      },
      {
        label: "Energia totale",
        children: [
          { label: "$\\neq \\sum \\epsilon_{n,l}$" },
          { label: "Double counting interazione e-e" },
          { label: "Richiede correzione sottrattiva" },
        ],
      },
    ],
  },
});
