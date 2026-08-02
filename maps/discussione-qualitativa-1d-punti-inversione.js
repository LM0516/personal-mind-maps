/* Generated from: Discussione qualitativa in 1D secondo il numero di punti di inversione (2, 1, 0) */
registerMindMap({
  id: "discussione-qualitativa-1d-punti-inversione",
  title: "Discussione qualitativa in 1D: punti di inversione (2, 1, 0)",
  subject: "Meccanica Quantistica",
  description:
    "Analisi qualitativa dell'equazione stazionaria 1D: segno di E-V, raccordi e natura dello spettro secondo il numero di punti classici di inversione.",
  tags: ["Schrödinger 1D", "punti di inversione", "spettro discreto", "spettro continuo", "energia di punto zero"],
  root: {
    label: "Discussione qualitativa in 1D",
    children: [
      {
        label: "Equazione stazionaria",
        children: [
          { label: "$\\dfrac{d^2\\psi}{dx^2} + \\dfrac{2m}{\\hbar^2}\\left[E - V(x)\\right]\\psi = 0$" },
          { label: "$\\alpha^2 \\equiv \\dfrac{2m}{\\hbar^2}\\left[E - V(x)\\right]$, cioè $\\psi'' + \\alpha^2\\psi = 0$" },
          { label: "$\\alpha \\approx$ cost. in un intorno piccolo (escluso il caso delta)" },
          { label: "Tutto dipende dal segno di $E - V$" },
        ],
      },
      {
        label: "Regione permessa ($\\alpha^2 > 0$)",
        children: [
          { label: "Soluzione oscillatoria: $\\psi \\sim c_1\\sin(\\alpha x) + c_2\\cos(\\alpha x)$" },
          { label: "Pulsazione variabile con la posizione" },
          { label: "Frequenza data da $E - V(x) = K$ (energia cinetica classica)" },
          { label: "Concavità: $\\psi'' = -\\alpha^2\\psi$ → curva verso l'asse" },
        ],
      },
      {
        label: "Regione proibita ($\\alpha^2 = -\\beta^2 < 0$)",
        children: [
          { label: "$\\psi \\sim c_1 e^{\\beta x} + c_2 e^{-\\beta x}$" },
          { label: "Convessità: $\\psi'' = \\beta^2\\psi$ → si allontana dall'asse" },
          { label: "Energia cinetica negativa: vietata al classico, accessibile al quantistico" },
        ],
      },
      {
        label: "Punti di inversione",
        children: [
          { label: "Intersezioni di $V(x)$ con $E$" },
          { label: "Il loro numero determina la natura dello spettro" },
        ],
      },
      {
        label: "Due punti di inversione → spettro discreto",
        children: [
          { label: "Potenziale convesso (parabola), tre regioni" },
          { label: "$x < A$: niente $e^{-\\beta x}$ (diverge a $-\\infty$)" },
          { label: "$x > B$: niente $e^{\\beta x}$" },
          { label: "Quadrato-integrabilità: $\\psi \\to 0$ agli estremi" },
          { label: "Regione centrale oscillatoria, raccordo $C^1$ in $A$ e $B$" },
          { label: "Doppio raccordo → solo certi $E$ permessi: quantizzazione" },
          {
            label: "Struttura dei livelli (potenziale pari)",
            children: [
              { label: "Fondamentale: una sola ansa, nessun nodo, $E$ minima" },
              { label: "Livello $n$: $n+1$ anse, $n$ nodi" },
              { label: "Parità alternata: pari, dispari, pari, ..." },
              { label: "$|\\psi|^2$ sempre pari" },
            ],
          },
        ],
      },
      {
        label: "Un punto di inversione → spettro continuo",
        children: [
          { label: "Gradino continuo con $E$ minore del gradino" },
          { label: "Regione proibita: esponenziale senza $e^{\\beta x}$" },
          { label: "Regione permessa: oscillatoria" },
          { label: "Un solo raccordo → ogni $E$ è permessa" },
        ],
      },
      {
        label: "Zero punti di inversione → spettro continuo",
        children: [
          { label: "$E$ maggiore del gradino" },
          { label: "Solo sinusoidi, nessun raccordo da imporre" },
        ],
      },
      {
        label: "Stati non normalizzabili",
        children: [
          { label: "Casi 1 e 0 punti: $\\psi$ non quadrato-integrabile" },
          { label: "Onde piane = base di Fourier ortonormale completa" },
          { label: "Combinazioni lineari → pacchetti d'onda (particelle)" },
          { label: "Un potenziale generico può avere regioni discrete e continue" },
        ],
      },
      {
        label: "Energia di punto zero",
        children: [
          { label: "Classico: fondamentale a energia nulla in fondo alla buca" },
          { label: "Quantistico: vietato da raccordo + indeterminazione" },
          { label: "Buca di larghezza $a$: $\\Delta p \\sim \\hbar/a$" },
          { label: "$K \\approx \\dfrac{(\\Delta p)^2}{8m} = \\dfrac{\\hbar^2}{8ma^2} \\propto \\dfrac{1}{a^2}$" },
          { label: "Reazione al confinamento: confinare costa energia" },
          { label: "Elettrone non cade sul nucleo: $V \\sim 1/r$ contro $K \\sim 1/r^2$" },
        ],
      },
    ],
  },
});
