/* Generated from: Potenziali indipendenti dal tempo. Stati stazionari */
registerMindMap({
  id: "potenziali-indipendenti-dal-tempo-stati-stazionari",
  title: "Potenziali indipendenti dal tempo. Stati stazionari",
  subject: "Meccanica Quantistica",
  description:
    "Separazione delle variabili nell'equazione di Schrödinger con V(x) statico: stati stazionari, equazione agli autovalori dell'hamiltoniana e soluzione generale.",
  tags: [
    "stati stazionari",
    "separazione variabili",
    "hamiltoniana",
    "autofunzioni",
    "completezza",
  ],
  root: {
    label: "Stati stazionari",
    children: [
      {
        label: "Ipotesi di partenza",
        children: [
          { label: "$V(\\vec{x},t) = V(\\vec{x})$ (statico)" },
          { label: "Non implica $\\Psi$ indipendente dal tempo" },
          { label: "Dipendenza temporale solo come fase $\\Rightarrow |\\Psi|$ costante" },
        ],
      },
      {
        label: "Separazione delle variabili",
        children: [
          { label: "Ansatz: $\\Psi(\\vec{x},t) = \\phi(\\vec{x})\\,T(t)$" },
          {
            label: "Dividendo per $\\phi T$",
            children: [
              {
                label:
                  "$i\\hbar\\frac{1}{T}\\frac{dT}{dt} = \\frac{1}{\\phi}\\left(-\\frac{\\hbar^2}{2m}\\nabla^2\\phi + V\\phi\\right) = E$",
              },
              { label: "Membri di variabili indipendenti $\\Rightarrow$ costante $E$" },
            ],
          },
        ],
      },
      {
        label: "Parte temporale",
        children: [
          { label: "$i\\hbar\\,\\frac{dT}{T} = E\\,dt$" },
          { label: "$T(t) = T(0)\\,e^{-iEt/\\hbar}$" },
          { label: "Puro fattore di fase" },
          {
            label: "Interpretazione di $E$",
            children: [
              { label: "Analogia onda piana $e^{-i\\omega t}$, $\\hbar\\omega = E$" },
              { label: "Energia totale del sistema, costante" },
              { label: "Come in meccanica classica con $V$ statico" },
            ],
          },
        ],
      },
      {
        label: "Definizione di stato stazionario",
        children: [
          { label: "$\\Psi(\\vec{x},t) = \\phi(\\vec{x})e^{-iEt/\\hbar}$" },
          { label: "$|\\Psi(\\vec{x},t)| = |\\phi(\\vec{x})|$" },
          { label: "Densità di probabilità indipendente dal tempo" },
        ],
      },
      {
        label: "Parte spaziale",
        children: [
          {
            label: "Eq. di Schrödinger stazionaria",
            children: [
              {
                label:
                  "$-\\frac{\\hbar^2}{2m}\\nabla^2\\phi + V(\\vec{x})\\phi = E\\phi$",
              },
              { label: "Analogo classico $\\frac{p^2}{2m} + V = E$" },
            ],
          },
          {
            label: "Operatore hamiltoniano",
            children: [
              {
                label:
                  "$\\hat{H} = \\frac{\\hat{p}^2}{2m} + V(\\hat{x}) = -\\frac{\\hbar^2}{2m}\\nabla^2 + V$",
              },
              { label: "Hermitiano (lo sono $\\hat{p}$ e $\\hat{x}$)" },
              { label: "Forma compatta: $\\hat{H}\\phi = E\\phi$" },
            ],
          },
          {
            label: "Equazione agli autovalori",
            children: [
              { label: "Forma generale $\\hat{A}f = af$" },
              { label: "Autofunzioni $\\phi$" },
              { label: "Autovalori $E$" },
              { label: "Spettro = insieme degli autovalori" },
            ],
          },
        ],
      },
      {
        label: "Regolarità di $\\phi$",
        children: [
          { label: "1D: $\\frac{d^2\\phi}{dx^2} = \\frac{2m}{\\hbar^2}(V-E)\\phi$" },
          { label: "$\\phi''$ ha la continuità di $V$" },
          {
            label: "Salto finito di $V$ in $x_0$",
            children: [
              { label: "Integrale su $[x_0-\\varepsilon, x_0+\\varepsilon] \\to 0$" },
              { label: "$\\phi'$ continua, $\\phi \\in C^1$" },
            ],
          },
          {
            label: "Potenziale a delta $V_0\\delta(x-x_0)$",
            children: [
              {
                label:
                  "$\\phi'(x_0^+) - \\phi'(x_0^-) = \\frac{2m}{\\hbar^2}V_0\\,\\phi(x_0)$",
              },
              { label: "Cuspide in $\\phi$ (che resta continua)" },
              { label: "Eccezione: $\\phi(x_0) = 0$" },
            ],
          },
        ],
      },
      {
        label: "Soluzione generale",
        children: [
          {
            label: "Base completa",
            children: [
              { label: "$\\phi_n$ sistema ortonormale completo" },
              { label: "$\\int \\phi_m^*\\phi_n\\,dx = \\delta_{mn}$" },
              {
                label:
                  "$\\psi(x,0) = \\sum_n c_n\\phi_n(x)$, $c_n = \\int \\phi_n^* f\\,dx$",
              },
            ],
          },
          {
            label: "Evoluzione per linearità",
            children: [
              { label: "$\\psi(x,t) = \\sum_n c_n\\phi_n(x)e^{-iE_n t/\\hbar}$" },
              { label: "Non è stazionaria: fasi diverse $\\Rightarrow |\\psi|$ varia" },
              { label: "Vale per ogni $V$ indipendente dal tempo" },
            ],
          },
        ],
      },
      {
        label: "Esempio: buca infinita $[0,a]$",
        children: [
          { label: "$\\phi_n(x) = \\sqrt{\\frac{2}{a}}\\sin\\left(\\frac{n\\pi}{a}x\\right)$" },
          { label: "Livelli $E_n \\propto n^2$" },
          { label: "Reali, ortonormali, non degeneri" },
          { label: "Base di Fourier con $f(0)=f(a)=0$" },
        ],
      },
    ],
  },
});
