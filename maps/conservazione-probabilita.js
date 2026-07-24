/* Generated from: La conservazione della probabilità.md */
registerMindMap({
  id: "conservazione-probabilita",
  title: "La conservazione della probabilità",
  subject: "Meccanica Quantistica",
  description: "Equazione di continuità per |Ψ|² e conservazione locale della probabilità.",
  tags: ["probabilità", "equazione di continuità", "corrente di probabilità", "normalizzazione"],
  root: {
    label: "Conservazione della probabilità",
    children: [
      { label: "Problema", children: [
        { label: "Schrödinger a un istante non garantisce normalizzazione dopo" },
        { label: "Serve conservazione locale, non solo globale" },
      ] },
      { label: "Punto di partenza", children: [
        { label: "Schrödinger: $i\\hbar\\,\\partial_t\\Psi = -\\frac{\\hbar^2}{2m}\\nabla^2\\Psi + V\\Psi$" },
        { label: "Complesso coniugato" },
        { label: "$V$ reale → termini in $V$ si cancellano" },
      ] },
      { label: "Derivazione", children: [
        { label: "$|\\Psi|^2 = \\Psi\\Psi^*$, deriva in $t$" },
        { label: "$\\partial_t|\\Psi|^2 = -\\frac{\\hbar}{2mi}[\\Psi^*\\nabla^2\\Psi - \\Psi\\nabla^2\\Psi^*]$" },
      ] },
      { label: "Corrente di probabilità", children: [
        { label: "$\\vec{J} = \\frac{\\hbar}{2mi}(\\Psi^*\\vec{\\nabla}\\Psi - \\Psi\\vec{\\nabla}\\Psi^*)$" },
        { label: "$\\vec{\\nabla}\\cdot\\vec{J} = \\frac{\\hbar}{2mi}(\\Psi^*\\nabla^2\\Psi - \\Psi\\nabla^2\\Psi^*)$" },
        { label: "Reale: $\\vec{J} = \\vec{J}^*$" },
      ] },
      { label: "Equazione di continuità", children: [
        { label: "$\\partial_t\\rho + \\vec{\\nabla}\\cdot\\vec{J} = 0$" },
        { label: "$\\rho = |\\Psi(\\vec{x},t)|^2$ densità di probabilità" },
        { label: "Analoga alla continuità della carica elettrica" },
        { label: "Conservazione locale: le cose fluiscono, nulla scompare" },
      ] },
      { label: "Conservazione globale", children: [
        { label: "Teorema divergenza: $\\partial_t\\int_\\Omega\\rho\\,d^3x = -\\int_{\\partial\\Omega}\\vec{J}\\cdot d\\vec{s}$" },
        { label: "Su tutto lo spazio: $\\vec{J}\\to 0$ all'infinito" },
        { label: "Integrale costante nel tempo, pari a 1" },
        { label: "Garantisce interpretazione di $|\\Psi|^2$ come densità di probabilità" },
      ] },
    ],
  },
});
