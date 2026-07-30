/* Generated from: Rappresentazioni nella base delle coordinate e dei momenti.md */
registerMindMap({
  id: "rappresentazioni-coordinate-momenti",
  title: "Rappresentazioni nella base delle coordinate e dei momenti",
  subject: "Meccanica Quantistica",
  description:
    "Descrizioni equivalenti dello stesso stato: operatori in coordinate e in momenti, trasformata di Fourier come ponte, Plancherel-Parseval, base continua delle onde piane e invarianza del commutatore.",
  tags: ["rappresentazioni", "trasformata di Fourier", "operatori", "base continua", "commutatore"],
  root: {
    label: "Coordinate ↔ Momenti",
    children: [
      {
        label: "Idea di fondo",
        children: [
          { label: "Stesso stato, basi diverse" },
          { label: "Stesso contenuto informativo" },
          { label: "Cambia solo la comodità di calcolo" },
        ],
      },
      {
        label: "Rappresentazione coordinate",
        children: [
          { label: "Stato: $\\Psi(x,t)$" },
          { label: "$\\hat{x} = x$ (moltiplicativo)" },
          { label: "$\\langle x\\rangle = \\int \\Psi^* x \\Psi\\,dx$" },
          {
            label: "Nascita di $\\hat{p}$",
            children: [
              { label: "Corrispondenza classica $\\langle p\\rangle = m\\,d_t\\langle x\\rangle$" },
              { label: "Schrödinger per $\\partial_t\\Psi$ + parti (bordi nulli)" },
              { label: "$\\hat{p}_x = -i\\hbar\\partial_x$, $\\hat{\\vec{p}} = -i\\hbar\\vec{\\nabla}$" },
            ],
          },
          { label: "$K = \\hat{p}^2/2m = -\\frac{\\hbar^2}{2m}\\partial_x^2$" },
          { label: "$\\langle g(p)\\rangle = \\int \\Psi^* g(-i\\hbar\\partial_x)\\Psi\\,dx$" },
        ],
      },
      {
        label: "Rappresentazione momenti",
        children: [
          {
            label: "Ponte: trasformata di Fourier",
            children: [
              { label: "$\\Psi(x,t) = \\frac{1}{\\sqrt{2\\pi\\hbar}}\\int \\Phi(p,t)e^{\\frac{i}{\\hbar}px}dp$" },
              { label: "$\\Phi(p,t) = \\frac{1}{\\sqrt{2\\pi\\hbar}}\\int \\Psi(x,t)e^{-\\frac{i}{\\hbar}px}dx$" },
              { label: "Inverse l'una dell'altra" },
              { label: "$\\int e^{ikx}dk = 2\\pi\\delta(x)$ chiude il conto" },
            ],
          },
          {
            label: "Ruoli scambiati",
            children: [
              { label: "$\\hat{p} = p$ (moltiplicativo)" },
              { label: "$\\hat{x} = i\\hbar\\partial_p$" },
              { label: "Da $\\langle x\\rangle$ + parti in $p$ + delta" },
            ],
          },
        ],
      },
      {
        label: "Conservazione della norma",
        children: [
          { label: "Teorema di Plancherel-Parseval" },
          { label: "$\\int \\tilde{\\phi}^*\\tilde{\\xi}\\,dp = \\int \\phi^*\\xi\\,dx$" },
          { label: "$\\int|\\Phi|^2dp = \\int|\\Psi|^2dx = 1$" },
          { label: "$\\Psi$ normalizzata → $\\Phi$ normalizzata" },
        ],
      },
      {
        label: "Interpretazione probabilistica",
        children: [
          { label: "$\\langle p\\rangle = \\int p\\,|\\Phi(p)|^2dp$" },
          { label: "Stessa struttura di $x$ con $\\Psi$" },
          { label: "$|\\Phi(p,t)|^2$ densità di probabilità" },
          { label: "$|\\Phi|^2dp$: momento tra $p$ e $p+dp$" },
        ],
      },
      {
        label: "Base dei momenti",
        children: [
          { label: "Onde piane autofunzioni: $\\hat{p}e^{ikx} = \\hbar k\\,e^{ikx}$" },
          {
            label: "Spettro continuo",
            children: [
              { label: "Non normalizzabili: $\\int|\\varphi_p|^2dx \\to \\infty$" },
              { label: "Fisiche solo le combinazioni lineari" },
            ],
          },
          { label: "$u_p(x) = \\frac{1}{\\sqrt{2\\pi\\hbar}}e^{i\\frac{p}{\\hbar}x}$" },
          {
            label: "Ortonormalità nel continuo",
            children: [
              { label: "$\\int u_{p'}^* u_p\\,dx = \\delta(p-p')$" },
              { label: "Delta di Dirac al posto di Kronecker" },
            ],
          },
          { label: "Sviluppo su $u_p$ = trasformata di Fourier" },
          { label: "$\\Phi(p)$: quanto momento $p$ c'è in $\\Psi(x)$" },
          {
            label: "Notazione di Dirac",
            children: [
              { label: "$\\langle p'|p\\rangle = \\delta(p-p')$" },
              { label: "$\\int |\\vec{x}\\rangle\\langle\\vec{x}|\\,d^3x = I$" },
            ],
          },
        ],
      },
      {
        label: "Invarianti di rappresentazione",
        children: [
          { label: "$[\\hat{A},\\hat{B}] = \\hat{A}\\hat{B}-\\hat{B}\\hat{A}$" },
          { label: "$[\\hat{x},\\hat{p}] = i\\hbar$" },
          { label: "Stesso valore in coordinate e momenti" },
          { label: "Descrizioni equivalenti legate da Fourier" },
        ],
      },
    ],
  },
});
