/* Generated from: Trasformata di Fourier - legame tra rappresentazione delle posizioni e dei momenti */
registerMindMap({
  id: "trasformata-fourier-posizioni-momenti",
  title: "Trasformata di Fourier: posizioni ↔ momenti",
  subject: "Meccanica Quantistica",
  description: "Ponte di Fourier tra spazio delle posizioni e dei momenti: normalizzazione, interpretazione probabilistica e rappresentazione dei momenti.",
  tags: ["trasformata di Fourier", "spazio dei momenti", "Plancherel-Parseval", "operatori"],
  root: {
    label: "Fourier: posizioni ↔ momenti",
    children: [
      { label: "Coppia di trasformate", children: [
        { label: "$\\Psi(x,t)=\\frac{1}{\\sqrt{2\\pi\\hbar}}\\int \\Phi(p,t)\\,e^{\\frac{i}{\\hbar}px}\\,dp$" },
        { label: "$\\Phi(p,t)=\\frac{1}{\\sqrt{2\\pi\\hbar}}\\int \\Psi(x,t)\\,e^{-\\frac{i}{\\hbar}px}\\,dx$" },
        { label: "Stessa informazione", children: [
          { label: "ciascuna si ricava dall'altra" },
        ] },
        { label: "Verifica di consistenza", children: [
          { label: "sostituzione una nell'altra" },
          { label: "variabile $k=p/\\hbar$" },
          { label: "$\\int_{\\mathbb{R}} e^{ikx}\\,dk = 2\\pi\\delta(x)$" },
          { label: "delta riproduce $\\Psi(x,t)$ → trasformate inverse" },
        ] },
      ] },
      { label: "Conservazione della norma", children: [
        { label: "Teorema di Plancherel-Parseval", children: [
          { label: "prodotto scalare invariante" },
          { label: "$\\int \\tilde{\\phi}^*(p)\\tilde{\\xi}(p)\\,dp = \\int \\phi^*(x)\\xi(x)\\,dx$" },
        ] },
        { label: "Caso $\\xi=\\phi$", children: [
          { label: "$\\int|\\tilde{\\phi}(p)|^2 dp = \\int|\\phi(x)|^2 dx$" },
        ] },
        { label: "Per la funzione d'onda", children: [
          { label: "$\\int |\\Phi(p,t)|^2 dp = \\int |\\Psi(x,t)|^2 dx \\equiv 1$" },
          { label: "$\\Psi$ normalizzata ⟹ $\\Phi$ normalizzata" },
        ] },
      ] },
      { label: "Interpretazione probabilistica nei momenti", children: [
        { label: "Prova: valor medio di $p$", children: [
          { label: "parte da $\\langle p\\rangle=\\int\\Psi^*(-i\\hbar\\partial_x)\\Psi\\,dx$" },
          { label: "derivata fa scendere un fattore $p$" },
          { label: "$\\langle p\\rangle = \\int p\\,|\\Phi(p)|^2\\,dp$" },
          { label: "stessa struttura di $x$ con $\\Psi$" },
        ] },
        { label: "Conseguenza", children: [
          { label: "$|\\Phi(p,t)|^2$ = densità di probabilità" },
          { label: "$|\\Phi|^2 dp$: momento tra $p$ e $p+dp$" },
        ] },
      ] },
      { label: "Non unicità della rappresentazione", children: [
        { label: "Stesso contenuto informativo", children: [
          { label: "cambia solo la comodità di calcolo" },
        ] },
        { label: "Rappresentazione dei momenti", children: [
          { label: "ruoli degli operatori scambiati" },
          { label: "$\\hat{p} = p$ (moltiplicazione)" },
          { label: "$\\hat{x} = i\\hbar\\,\\partial_p$" },
        ] },
        { label: "Derivazione di $\\hat{x}$", children: [
          { label: "$\\langle x\\rangle$ tramite trasformate" },
          { label: "integrazione per parti in $p$ (bordi nulli)" },
          { label: "uso della delta di Dirac" },
        ] },
        { label: "Descrizioni equivalenti dello stesso stato" },
      ] },
    ],
  },
});
