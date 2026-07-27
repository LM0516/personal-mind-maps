/* Generated from: Interpretazione di Born di psi2 - condizioni su psi (continuità, normalizzabilità).md */
registerMindMap({
  id: "interpretazione-born-condizioni-psi",
  title: "Interpretazione di Born di |ψ|² e condizioni su ψ",
  subject: "Meccanica Quantistica",
  description: "Densità di probabilità, normalizzazione e condizioni di regolarità (continuità, cuspidi) sulla funzione d'onda.",
  tags: ["interpretazione di Born", "normalizzazione", "continuità", "quadrato-integrabilità"],
  root: {
    label: "Born: $|\\psi|^2$ e condizioni su $\\psi$",
    children: [
      { label: "Interpretazione probabilistica", children: [
        { label: "Particella 1D = campo scalare complesso $f(x)$" },
        { label: "1D: $dP = |f(x)|^2\\,dx$" },
        { label: "3D: $dP = |\\Psi(\\vec{x},t)|^2\\,d^3x$" },
        { label: "$|\\psi|^2$ = densità di probabilità" },
        { label: "$\\psi$ = ampiezza di probabilità", children: [
          { label: "poi: funzione d'onda / di stato, soluzione di Schrödinger" },
        ] },
        { label: "Nota: la fonte non cita Born esplicitamente" },
      ] },
      { label: "Normalizzazione", children: [
        { label: "$\\int_{\\mathbb{R}} |f(x)|^2\\,dx = 1$" },
        { label: "$\\int_V |\\Psi(\\vec{x},t)|^2\\,d^3x = 1\\ \\ \\forall t$" },
        { label: "Coerenza non relativistica", children: [
          { label: "materia non si trasforma in energia" },
          { label: "numero di particelle conservato" },
        ] },
        { label: "Garanzia: equazione di continuità", children: [
          { label: "$\\partial_t\\rho + \\vec{\\nabla}\\cdot\\vec{J} = 0$" },
          { label: "purché $\\vec{J} \\to 0$ all'infinito" },
        ] },
      ] },
      { label: "Condizione 1: quadrato-integrabilità", children: [
        { label: "$\\int |\\psi|^2$ finito ⇒ $\\psi \\to 0$ all'infinito" },
        { label: "Conseguenza nelle regioni proibite", children: [
          { label: "si scartano gli esponenziali divergenti" },
          { label: "$e^{-\\beta x}$ per $x \\to -\\infty$; $e^{\\beta x}$ per $x \\to +\\infty$" },
          { label: "renderebbero $\\psi$ non normalizzabile" },
        ] },
      ] },
      { label: "Condizione 2: continuità (dipende da $V$)", children: [
        { label: "Equazione stati stazionari", children: [
          { label: "$\\dfrac{d^2\\phi}{dx^2} = \\dfrac{2m}{\\hbar^2}(V-E)\\phi$" },
          { label: "$\\phi''$ ha la classe di continuità di $V(x)$" },
        ] },
        { label: "Metodo: integrare su $[x_0-\\varepsilon,\\,x_0+\\varepsilon]$", children: [
          { label: "$\\phi'(x_0+\\varepsilon)-\\phi'(x_0-\\varepsilon) = \\frac{2m}{\\hbar^2}\\int (V-E)\\phi\\,dx$" },
        ] },
        { label: "$V$ continuo", children: [
          { label: "integrale $\\to 0$ ⇒ $\\phi'$ continua" },
        ] },
        { label: "$V$ con salto finito", children: [
          { label: "integrale $\\to 0$ ⇒ $\\phi \\in C^1$" },
          { label: "$\\psi$ senza salti anche se $V$ ne ha" },
        ] },
        { label: "$V = V_0\\,\\delta(x-x_0)$", children: [
          { label: "$\\phi'(x_0^+)-\\phi'(x_0^-) = \\frac{2m}{\\hbar^2}V_0\\,\\phi(x_0)$" },
          { label: "salto di $\\phi'$ ⇒ cuspide (salvo $\\phi(x_0)=0$)" },
          { label: "$\\phi$ resta continua" },
        ] },
        { label: "$V \\to \\infty$", children: [
          { label: "solo $\\phi \\equiv 0$" },
          { label: "$\\phi'$ può essere discontinua ai bordi" },
          { label: "$\\phi$ continua, si raccorda a zero" },
        ] },
      ] },
      { label: "Sintesi: requisiti su $\\psi$", children: [
        { label: "normalizzabile (nulla all'infinito)" },
        { label: "continua ovunque" },
        { label: "$\\psi'$ continua dove $V$ è finito" },
        { label: "al più cuspidi sulle delta di $V$" },
      ] },
    ],
  },
});
