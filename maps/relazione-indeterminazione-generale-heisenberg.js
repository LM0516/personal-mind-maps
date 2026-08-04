/* Generated from: Relazione di indeterminazione per operatori generici e relazione di Heisenberg.md */
registerMindMap({
  id: "relazione-indeterminazione-generale-heisenberg",
  title: "Relazione di indeterminazione per operatori generici e relazione di Heisenberg",
  subject: "Meccanica Quantistica",
  description:
    "Operatore scarto e dispersione, lemmi (Schwarz, operatori anti-hermitiani), derivazione di $\\Delta A\\,\\Delta B \\ge \\frac{1}{2}|\\langle[\\hat{A},\\hat{B}]\\rangle|$, caso $\\hat{x},\\hat{p}$ e relazione energia-tempo.",
  tags: ["indeterminazione", "Heisenberg", "commutatore", "dispersione", "energia-tempo"],
  root: {
    label: "$\\Delta A\\,\\Delta B \\ge \\frac{1}{2}\\left|\\langle[\\hat{A},\\hat{B}]\\rangle\\right|$",
    children: [
      {
        label: "Punto di partenza",
        children: [
          { label: "Operatore scarto: $\\hat{\\Delta}A \\equiv \\hat{A} - \\langle\\hat{A}\\rangle$" },
          { label: "$(\\hat{\\Delta}A)^2 = \\hat{A}^2 - 2\\langle\\hat{A}\\rangle\\hat{A} + \\langle\\hat{A}\\rangle^2$" },
          { label: "Dispersione = scarto quadratico medio" },
          { label: "$(\\Delta A)^2 = \\langle\\hat{A}^2\\rangle - \\langle\\hat{A}\\rangle^2$" },
        ],
      },
      {
        label: "Lemma 1: disuguaglianza di Schwarz",
        children: [
          { label: "$\\langle\\alpha|\\alpha\\rangle\\langle\\beta|\\beta\\rangle \\ge |\\langle\\alpha|\\beta\\rangle|^2$" },
          { label: "Vale in ogni spazio con prodotto scalare" },
          { label: "Norma di $|\\alpha\\rangle + \\lambda|\\beta\\rangle \\ge 0$, $\\forall\\lambda\\in\\mathbb{C}$" },
          { label: "Scelta $\\lambda = -\\langle\\beta|\\alpha\\rangle/\\langle\\beta|\\beta\\rangle$" },
        ],
      },
      {
        label: "Lemma 2: operatori anti-hermitiani",
        children: [
          { label: "Anti-hermitiano: $C^\\dagger = -C$" },
          { label: "$\\langle C\\rangle = -\\langle C\\rangle^*$ → $x = 0$" },
          { label: "Valore di aspettazione puramente immaginario" },
          { label: "Controparte: hermitiano → $\\langle A\\rangle$ reale" },
        ],
      },
      {
        label: "Derivazione",
        children: [
          { label: "$\\hat{A},\\hat{B}$ hermitiani, $|\\psi\\rangle$ generico" },
          { label: "$|\\alpha\\rangle = \\hat{\\Delta}A|\\psi\\rangle$, $|\\beta\\rangle = \\hat{\\Delta}B|\\psi\\rangle$" },
          {
            label: "Decomposizione del prodotto",
            children: [
              { label: "$\\hat{\\Delta}A\\,\\hat{\\Delta}B = \\frac{1}{2}[\\hat{\\Delta}A,\\hat{\\Delta}B] + \\frac{1}{2}\\{\\hat{\\Delta}A,\\hat{\\Delta}B\\}$" },
              { label: "$[\\hat{\\Delta}A,\\hat{\\Delta}B] = [\\hat{A},\\hat{B}]$ (medie = numeri)" },
              { label: "Commutatore di hermitiani → anti-hermitiano" },
              { label: "Anticommutatore → hermitiano" },
            ],
          },
          { label: "Modulo quadro: parte immaginaria + parte reale" },
          { label: "Si trascura il termine con l'anticommutatore ($\\ge 0$)" },
          { label: "$\\langle(\\hat{\\Delta}A)^2\\rangle\\langle(\\hat{\\Delta}B)^2\\rangle \\ge \\frac{1}{4}|\\langle[\\hat{A},\\hat{B}]\\rangle|^2$" },
        ],
      },
      {
        label: "Interpretazione",
        children: [
          { label: "Vale per ogni stato, ma il valore dipende dallo stato" },
          { label: "$\\langle[\\hat{A},\\hat{B}]\\rangle \\neq 0$ → dispersioni non nulle" },
          { label: "Basta $\\langle[\\hat{A},\\hat{B}]\\rangle = 0$ perché il bound sia 0" },
          { label: "Bound nullo ≠ esistenza di stati con dispersione nulla" },
          { label: "Il commutatore può essere un operatore" },
        ],
      },
      {
        label: "Esempio: momenti angolari",
        children: [
          { label: "$[\\hat{J}_x,\\hat{J}_y] = i\\hbar\\hat{J}_z$" },
          { label: "$\\Delta J_x\\,\\Delta J_y \\ge \\frac{\\hbar}{2}|\\langle\\hat{J}_z\\rangle|$" },
          { label: "Stato con $\\hat{J}^2 = 0$ → $\\langle\\hat{J}_z\\rangle = 0$, vale l'uguale" },
        ],
      },
      {
        label: "Relazione di Heisenberg",
        children: [
          { label: "Da $[\\hat{x},\\hat{p}] = i\\hbar$" },
          { label: "$\\Delta x\\,\\Delta p \\ge \\frac{\\hbar}{2}$" },
          {
            label: "Non sono le $\\Delta$ dell'ottica ondulatoria",
            children: [
              { label: "Non precisione strumentale (singola fenditura)" },
              { label: "Scarti quadratici medi su misure ideali ripetute" },
              { label: "Dipendono da $|\\psi\\rangle$, non dal metodo di misura" },
              { label: "Incertezze sperimentali si aggiungono dopo" },
            ],
          },
          {
            label: "Saturazione dell'uguaglianza",
            children: [
              { label: "Pacchetti gaussiani" },
              { label: "Stato fondamentale osc. armonico e stati coerenti" },
              { label: "$\\langle X\\rangle = \\langle P\\rangle = 0$ negli stati $|n\\rangle$" },
              { label: "$\\langle X^2\\rangle = \\frac{\\hbar}{m\\omega}(n+\\frac{1}{2})$, $\\langle P^2\\rangle = m\\hbar\\omega(n+\\frac{1}{2})$" },
              { label: "$\\Delta X\\,\\Delta P = (n+\\frac{1}{2})\\hbar$; $n=0$ → $\\hbar/2$" },
            ],
          },
        ],
      },
      {
        label: "Indeterminazione energia-tempo",
        children: [
          { label: "Il tempo è un parametro, non un'osservabile" },
          { label: "Nessun operatore tempo" },
          { label: "$\\frac{d}{dt}\\langle\\hat{A}\\rangle = \\frac{1}{i\\hbar}\\langle[\\hat{A},\\hat{H}]\\rangle$" },
          { label: "$\\langle(\\hat{\\Delta}H)^2\\rangle = (\\Delta E)^2$" },
          { label: "$\\Delta t_A \\equiv \\Delta A / |\\frac{d}{dt}\\langle\\hat{A}\\rangle|$" },
          { label: "$\\Delta t_A\\,\\Delta E \\ge \\frac{\\hbar}{2}$" },
          {
            label: "Significato di $\\Delta t_A$",
            children: [
              { label: "Tempo perché $\\langle\\hat{A}\\rangle$ si sposti di $\\Delta A$" },
              { label: "Tempo caratteristico di cambiamento della distribuzione" },
              { label: "$\\Delta t$ del sistema = il più breve tra le osservabili" },
              { label: "Stato stazionario: $\\Delta t \\to \\infty$, $\\Delta E \\to 0$" },
            ],
          },
        ],
      },
    ],
  },
});
