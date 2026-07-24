/* Generated from: Discussione qualitativa dell'eq. di Schrödinger ed effetti previsti */
registerMindMap({
  id: "discussione-qualitativa-schrodinger",
  title: "Discussione qualitativa dell'eq. di Schrödinger",
  subject: "Meccanica Quantistica",
  description: "Analisi qualitativa degli stati stazionari 1D e effetti non classici previsti",
  tags: ["Schrödinger", "spettro", "confinamento", "effetto tunnel"],
  root: {
    label: "Schrödinger stazionaria 1D",
    children: [
      { label: "Equazione di partenza", children: [
        { label: "$\\psi'' + \\alpha^2\\psi = 0$" },
        { label: "$\\alpha^2 \\equiv \\frac{2m}{\\hbar^2}[E - V(x)]$" },
        { label: "segno di $\\alpha^2$ = segno di $E-V$ → carattere soluzione" },
      ] },
      { label: "Regione permessa", children: [
        { label: "$\\alpha^2 > 0$ ($E > V$)" },
        { label: "Soluzione oscillatoria", children: [
          { label: "$\\psi \\sim c_1\\sin(\\alpha x) + c_2\\cos(\\alpha x)$" },
        ] },
        { label: "densità oscillazioni ∝ $K = E-V$" },
        { label: "concavità verso l'asse ($\\psi'' = -\\alpha^2\\psi$)" },
      ] },
      { label: "Regione proibita", children: [
        { label: "$\\alpha^2 = -\\beta^2 < 0$ ($E < V$)" },
        { label: "Soluzione esponenziale", children: [
          { label: "$\\psi \\sim c_1 e^{\\beta x} + c_2 e^{-\\beta x}$" },
        ] },
        { label: "convessità, si allontana dall'asse" },
        { label: "K classica negativa; particella quantistica entra, prob. decade esp." },
      ] },
      { label: "Due punti di inversione → spettro discreto", children: [
        { label: "buca: proibita–permessa–proibita" },
        { label: "punti classici di inversione $A$, $B$" },
        { label: "escludi esponenziali divergenti (quadrato-integrabilità)" },
        { label: "raccordo continuo (valore e derivata) in A e B" },
        { label: "solo certe E consentono il raccordo → livelli quantizzati" },
        { label: "Stato fondamentale (n=0)", children: [
          { label: "una ansa, nessun nodo" },
          { label: "livello n: $n+1$ anse, $n$ nodi" },
          { label: "soluzioni alterne pari/dispari, ma $|\\psi|^2$ pari" },
        ] },
      ] },
      { label: "Zero/uno punto di inversione → spettro continuo", children: [
        { label: "gradino: $E$ < gradino → 1 punto; $E$ > gradino → 0 punti" },
        { label: "qualunque energia permessa" },
        { label: "onde piane non quadrato-integrabili" },
        { label: "base ortonormale completa (Fourier) → pacchetti d'onda" },
      ] },
      { label: "Confinamento ed energia di punto zero", children: [
        { label: "fondamentale classico E=0 impossibile (indeterminazione)" },
        { label: "$\\Delta p \\sim \\hbar/a$" },
        { label: "$K \\approx \\frac{\\hbar^2}{8ma^2} \\propto 1/a^2$" },
        { label: "reazione al confinamento: energia cresce riducendo la regione" },
        { label: "elettrone non cade sul nucleo", children: [
          { label: "potenziale $\\propto 1/r$ vs confinamento $\\propto 1/r^2$" },
        ] },
      ] },
      { label: "Conseguenze non classiche", children: [
        { label: "presenza in regioni a K classica negativa" },
        { label: "nodi: punti mai occupati (impossibile classicamente)" },
        { label: "Teorema $E > V_{\\min}$", children: [
          { label: "$E = \\frac{\\hbar^2}{2m}\\int|\\phi'|^2 dx + \\int V|\\phi|^2 dx > V_{\\min}$" },
        ] },
      ] },
      { label: "Effetto tunnel", children: [
        { label: "barriera con $E < V_{max}$" },
        { label: "dentro: entrambi $e^{\\pm\\beta x}$; fuori: sinusoide" },
        { label: "oltre la barriera ampiezza ridotta ma non nulla" },
        { label: "Applicazioni (3 Nobel)", children: [
          { label: "microscopio a effetto tunnel" },
          { label: "maser ad ammoniaca" },
          { label: "diodo a effetto tunnel" },
        ] },
      ] },
    ],
  },
});
