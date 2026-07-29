/* Generated from: Perché uno stato stazionario ha psi2 indipendente dal tempo?.md */
registerMindMap({
  id: "stato-stazionario-modulo-indipendente-tempo",
  title: "Perché uno stato stazionario ha |ψ|² indipendente dal tempo?",
  subject: "Meccanica Quantistica",
  description: "Separazione delle variabili, fase globale e stazionarietà di |Ψ|² e delle osservabili.",
  tags: ["stati stazionari", "separazione variabili", "fase globale", "equazione di continuità", "operatore di evoluzione"],
  root: {
    label: "Stato stazionario: $|\\Psi|^2$ costante nel tempo",
    children: [
      { label: "Ipotesi di partenza", children: [
        { label: "$V(\\vec{x},t) = V(\\vec{x})$, potenziale indipendente da $t$" },
        { label: "Non implica $\\Psi$ indipendente da $t$" },
        { label: "Se $t$ entra solo come fase → $|\\Psi|$ costante" },
      ] },
      { label: "Separazione delle variabili", children: [
        { label: "$\\Psi(\\vec{x},t) = \\phi(\\vec{x})T(t)$" },
        { label: "$\\frac{i\\hbar}{T}\\partial_t T = \\frac{1}{\\phi}\\left(-\\frac{\\hbar^2}{2m}\\nabla^2\\phi + V\\phi\\right) = E$" },
        { label: "Membri con variabili diverse → costante di separazione $E$" },
        { label: "Parte temporale: $T(t) = T(0)e^{-iEt/\\hbar}$" },
        { label: "Solo un fattore di fase" },
      ] },
      { label: "Significato di $E$", children: [
        { label: "Onda piana $e^{-i\\omega t}$ per $V=0$, con $\\hbar\\omega = E$" },
        { label: "Energia totale del sistema, costante" },
        { label: "Analogo classico: $V$ costante → energia conservata" },
      ] },
      { label: "Risposta diretta", children: [
        { label: "$\\Psi(\\vec{x},t) = \\phi(\\vec{x})e^{-iEt/\\hbar} \\implies |\\Psi| = |\\phi|$" },
        { label: "$|e^{-iEt/\\hbar}| = 1$: si cancella col coniugato" },
        { label: "Dipendenza temporale tutta nella fase globale" },
        { label: "Fase globale non osservabile → nome \"stazionari\"" },
      ] },
      { label: "La fase deve essere globale", children: [
        { label: "Stato generico: $\\psi(x,0) = \\sum_n c_n\\phi_n(x)$" },
        { label: "$\\psi(x,t) = \\sum_n c_n\\phi_n(x)e^{-iE_n t/\\hbar}$" },
        { label: "Fasi diverse per ogni $E_n$" },
        { label: "Termini di interferenza non si cancellano → non stazionario" },
        { label: "Un solo autovalore → fase globale, $|\\psi|^2$ congelato" },
      ] },
      { label: "Conferma: equazione di continuità", children: [
        { label: "$\\partial_t|\\psi|^2 + \\vec{\\nabla}\\cdot\\vec{J} = 0$" },
        { label: "$\\partial_t|\\psi|^2 = \\partial_t|\\phi|^2 = 0$" },
        { label: "In 1D: $\\partial_x J_x = 0$ → corrente costante" },
        { label: "$J_x = \\frac{\\hbar}{2mi}\\left[\\phi^*\\partial_x\\phi - (\\partial_x\\phi^*)\\phi\\right]$" },
        { label: "Nessun accumulo netto: flusso uguale ovunque" },
      ] },
      { label: "Stazionarietà delle osservabili", children: [
        { label: "$\\Delta t_A \\Delta E \\geq \\hbar/2$" },
        { label: "$\\Delta t_A \\equiv \\Delta A / \\partial_t\\langle\\hat{A}\\rangle$" },
        { label: "$\\partial_t\\langle\\hat{A}\\rangle = 0 \\implies \\Delta t \\to \\infty$" },
        { label: "Tempi caratteristici infiniti, sistema immutato" },
        { label: "$\\Delta E \\to 0$: energia definita" },
      ] },
      { label: "Operatore di evoluzione", children: [
        { label: "$\\hat{U}(t,t_0) = e^{-\\frac{i}{\\hbar}\\hat{H}(t-t_0)}$" },
        { label: "$\\hat{H}|E,t_0\\rangle = E|E,t_0\\rangle \\implies \\hat{H}^n|E,t_0\\rangle = E^n|E,t_0\\rangle$" },
        { label: "$|E,t\\rangle = e^{-\\frac{i}{\\hbar}E(t-t_0)}|E,t_0\\rangle$" },
        { label: "Su autostati di $\\hat{H}$: solo un numero di modulo uno" },
      ] },
    ],
  },
});
