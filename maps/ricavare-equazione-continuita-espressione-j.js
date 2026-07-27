/* Generated from: Ricavare l'equazione di continuità e l'espressione di j.md */
registerMindMap({
  id: "ricavare-equazione-continuita-espressione-j",
  title: "Ricavare l'equazione di continuità e l'espressione di J",
  subject: "Meccanica Quantistica",
  description: "Derivazione dell'equazione di continuità per |Ψ|² e della densità di corrente di probabilità.",
  tags: ["equazione di continuità", "corrente di probabilità", "normalizzazione", "Schrödinger"],
  root: {
    label: "Equazione di continuità e $\\vec{J}$",
    children: [
      { label: "Obiettivo", children: [
        { label: "Mostrare che $\\rho = |\\Psi|^2$ soddisfa una continuità" },
        { label: "Conservazione locale della probabilità" },
      ] },
      { label: "Punto di partenza", children: [
        { label: "$i\\hbar\\,\\partial_t\\Psi = -\\frac{\\hbar^2}{2m}\\nabla^2\\Psi + V\\Psi$" },
        { label: "Complessa coniugata: $-i\\hbar\\,\\partial_t\\Psi^* = -\\frac{\\hbar^2}{2m}\\nabla^2\\Psi^* + V\\Psi^*$" },
        { label: "$V$ reale (ipotesi essenziale)" },
      ] },
      { label: "Derivazione", children: [
        { label: "$\\partial_t|\\Psi|^2 = (\\partial_t\\Psi)\\Psi^* + \\Psi(\\partial_t\\Psi^*)$" },
        { label: "Termini $\\Psi^*V\\Psi$ e $\\Psi V\\Psi^*$ si cancellano" },
        { label: "Resta $\\partial_t|\\Psi|^2 = -\\frac{\\hbar}{2mi}[\\Psi^*\\nabla^2\\Psi - \\Psi\\nabla^2\\Psi^*]$" },
        { label: "Secondo membro = divergenza di un vettore" },
      ] },
      { label: "Corrente di probabilità", children: [
        { label: "$\\vec{J} = \\frac{\\hbar}{2mi}(\\Psi^*\\vec{\\nabla}\\Psi - \\Psi\\vec{\\nabla}\\Psi^*)$" },
        { label: "Gradienti incrociati si elidono nella divergenza" },
        { label: "$\\vec{\\nabla}\\cdot\\vec{J} = \\frac{\\hbar}{2mi}(\\Psi^*\\nabla^2\\Psi - \\Psi\\nabla^2\\Psi^*)$" },
        { label: "Quantità reale: $\\vec{J} = \\vec{J}^*$" },
      ] },
      { label: "Risultato", children: [
        { label: "$\\partial_t\\rho + \\vec{\\nabla}\\cdot\\vec{J} = 0$" },
        { label: "$\\rho = |\\Psi(\\vec{x},t)|^2$ densità di probabilità" },
        { label: "Formalmente identica alla continuità della carica" },
        { label: "Conservazione locale: flusso attraverso il bordo" },
      ] },
      { label: "Forma integrale", children: [
        { label: "Teorema della divergenza" },
        { label: "$\\partial_t\\int_\\Omega\\rho\\,d^3x = -\\int_{\\partial\\Omega}\\vec{J}\\cdot d\\vec{s}$" },
        { label: "Su tutto lo spazio: $\\vec{J}\\to 0$ all'infinito" },
        { label: "$\\int|\\Psi|^2 d^3x$ costante, pari a 1" },
      ] },
    ],
  },
});
