/* Generated from: Proprietà delle soluzioni dell'eq. di Schrödinger in 1D */
registerMindMap({
  id: "proprieta-soluzioni-schrodinger-1d",
  title: "Proprietà delle soluzioni dell'eq. di Schrödinger in 1D",
  subject: "Meccanica Quantistica",
  description: "Carattere qualitativo delle soluzioni stazionarie 1D, natura dello spettro e struttura delle autofunzioni",
  tags: ["Schrödinger", "spettro discreto", "spettro continuo", "nodi", "quadrato-integrabilità"],
  root: {
    label: "Soluzioni Schrödinger 1D",
    children: [
      { label: "Forma compatta", children: [
        { label: "$\\frac{d^2\\psi}{dx^2} + \\frac{2m}{\\hbar^2}[E-V(x)]\\psi = 0$" },
        { label: "$\\alpha^2 \\equiv \\frac{2m}{\\hbar^2}[E-V(x)]$" },
        { label: "$\\psi'' + \\alpha^2\\psi = 0$" },
        { label: "$\\alpha$ ≈ costante intorno a $x_0$ (escluso caso delta)" },
        { label: "segno di $\\alpha^2$ = segno di $E-V$ → tutte le proprietà generali" },
      ] },
      { label: "Regione classicamente permessa", children: [
        { label: "$\\alpha^2 > 0$, cioè $E > V$" },
        { label: "oscillatoria: $\\psi \\sim c_1\\sin(\\alpha x)+c_2\\cos(\\alpha x)$" },
        { label: "pulsazione varia con $x$, forma resta sinusoidale" },
        { label: "oscillazioni più fitte se $K = E-V$ grande" },
        { label: "concavità verso l'asse ($\\psi''=-\\alpha^2\\psi$)" },
      ] },
      { label: "Regione classicamente proibita", children: [
        { label: "$\\alpha^2 = -\\beta^2 < 0$, cioè $E < V$" },
        { label: "esponenziale: $\\psi \\sim c_1e^{\\beta x}+c_2e^{-\\beta x}$" },
        { label: "si allontana dall'asse ($\\psi''=\\beta^2\\psi$)" },
        { label: "K formalmente negativa: vietata al classico, non al quantistico" },
      ] },
      { label: "Selezione delle soluzioni fisiche", children: [
        { label: "Quadrato-integrabilità", children: [
          { label: "$x \\to -\\infty$: escluso $e^{-\\beta x}$" },
          { label: "$x \\to +\\infty$: escluso $e^{\\beta x}$" },
        ] },
        { label: "Condizioni di raccordo", children: [
          { label: "continuità di $\\psi$" },
          { label: "continuità di $\\psi'$" },
        ] },
      ] },
      { label: "Punti classici di inversione → spettro", children: [
        { label: "definizione: intersezioni di $V(x)$ con $E$" },
        { label: "Due punti → spettro discreto", children: [
          { label: "tre regioni: proibita–permessa–proibita" },
          { label: "raccordo in $A$ e $B$ con esponenziali decrescenti" },
          { label: "solo alcune $E$ lo consentono → livelli quantizzati" },
          { label: "esempio: buca convessa (parabolica), $E>0$" },
        ] },
        { label: "Uno o zero punti → spettro continuo", children: [
          { label: "gradino: $E$ sotto → 1 punto; $E$ sopra → 0 punti" },
          { label: "qualunque energia permessa" },
          { label: "onde piane non quadrato-integrabili" },
          { label: "base ortonormale completa (Fourier) → pacchetti d'onda" },
        ] },
        { label: "coesistenza discreto/continuo nello stesso potenziale" },
      ] },
      { label: "Struttura delle autofunzioni (spettro discreto)", children: [
        { label: "Stato fondamentale", children: [
          { label: "energia minima permessa" },
          { label: "una sola ansa, nessun nodo" },
        ] },
        { label: "livello $n$: $n+1$ anse, $n$ nodi" },
        { label: "$E$ cresce → $\\alpha^2$ cresce → più oscillazioni" },
        { label: "Potenziale pari", children: [
          { label: "soluzioni alternate pari/dispari" },
          { label: "$|\\psi|^2$ sempre pari (porta il significato fisico)" },
        ] },
        { label: "nodi: punti mai occupati, impossibile in classica" },
      ] },
      { label: "Teorema $E > V_{\\min}$", children: [
        { label: "moltiplica per $\\phi^*$, integra per parti" },
        { label: "$E = \\frac{\\hbar^2}{2m}\\int|\\phi'|^2 dx + \\int V|\\phi|^2 dx$" },
        { label: "termine cinetico positivo + normalizzazione $\\int|\\phi|^2 dx = 1$" },
        { label: "$\\Rightarrow E > V_{\\min}$" },
      ] },
    ],
  },
});
