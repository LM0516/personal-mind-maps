/* Generated from: Nascita degli operatori in MQ.md */
registerMindMap({
  id: "nascita-operatori-mq",
  title: "Nascita degli operatori in MQ",
  subject: "Meccanica Quantistica",
  description: "Come emergono gli operatori dal principio di corrispondenza: posizione, momento, quantizzazione, commutatore, hermiticità e hamiltoniana.",
  tags: ["operatori", "principio di corrispondenza", "commutatore", "hermiticità"],
  root: {
    label: "Operatori in MQ",
    children: [
      { label: "Origine", children: [
        { label: "Principio di corrispondenza" },
        { label: "Legame funzione d'onda ↔ limite classico" },
        { label: "Punto di partenza: misura della posizione" },
      ] },
      { label: "Operatore posizione", children: [
        { label: "Valore di aspettazione", children: [
          { label: "$\\langle x\\rangle = \\int \\Psi^* \\, x \\, \\Psi \\, dx$" },
          { label: "$P(x)=|\\Psi(x,t)|^2$" },
        ] },
        { label: "Spazio coordinate: $\\hat{x}=x$ (moltiplicazione)" },
      ] },
      { label: "Operatore momento", children: [
        { label: "Corrispondenza: $\\langle p\\rangle = m\\,d_t\\langle x\\rangle$" },
        { label: "Da Schrödinger + integrazione per parti" },
        { label: "$\\hat{p}_x = -i\\hbar\\,\\partial_x$" },
        { label: "Onda piana: $\\hat{p}_x e^{\\frac{i}{\\hbar}(px-Et)} = p\\,e^{\\frac{i}{\\hbar}(px-Et)}$" },
        { label: "Termine cinetico: $\\frac{1}{2m}\\hat{p}^2 = -\\frac{\\hbar^2}{2m}\\partial_x^2$" },
      ] },
      { label: "Regola di quantizzazione", children: [
        { label: "$A(x,p) \\longrightarrow \\hat{A}(\\hat{x},\\hat{p})$" },
        { label: "$\\hat{g}(\\hat{p}) = g(-i\\hbar\\partial_x)$" },
        { label: "Vale per ogni osservabile classica" },
      ] },
      { label: "Non unicità rappresentazione", children: [
        { label: "Spazio dei momenti $\\Phi(p,t)$ (Fourier)" },
        { label: "Plancherel-Parseval: $\\int|\\Phi|^2dp=\\int|\\Psi|^2dx=1$" },
        { label: "Ruoli invertiti: $\\hat{p}=p$, $\\hat{x}=i\\hbar\\,\\partial_p$" },
        { label: "Stesso contenuto informativo" },
      ] },
      { label: "Commutatore", children: [
        { label: "$[\\hat{A},\\hat{B}]=\\hat{A}\\hat{B}-\\hat{B}\\hat{A}$" },
        { label: "L'ordine è essenziale" },
        { label: "$[\\hat{x},\\hat{p}]=i\\hbar$" },
        { label: "Indipendente dalla rappresentazione" },
      ] },
      { label: "Hermiticità", children: [
        { label: "Auto-aggiunto: $\\hat{A}=\\hat{A}^\\dagger$" },
        { label: "$\\int\\Psi^*\\hat{A}\\Phi\\,dx = \\int(\\hat{A}^\\dagger\\Psi)^*\\Phi\\,dx$" },
        { label: "$\\hat{x}$ e $\\hat{p}$ hermitiani" },
        { label: "$\\langle p\\rangle$ reale" },
        { label: "⇒ autovalori reali (osservabili reali)" },
      ] },
      { label: "Operatore hamiltoniano", children: [
        { label: "$\\hat{H}=\\frac{\\hat{p}^2}{2m}+V(\\hat{x}) = -\\frac{\\hbar^2}{2m}\\nabla^2 + V(\\vec{x})$" },
        { label: "Hermitiano (lo sono $\\hat{p}$, $\\hat{x}$)" },
        { label: "Stati stazionari: $\\hat{H}\\phi=E\\phi$" },
        { label: "Seleziona autofunzioni $\\phi$ e spettro $E$" },
      ] },
    ],
  },
});
