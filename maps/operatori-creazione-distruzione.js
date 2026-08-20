/* Generated from: Operatori di creazione-distruzione.md */
registerMindMap({
  id: "operatori-creazione-distruzione",
  title: "Operatori di creazione-distruzione",
  subject: "Meccanica Quantistica",
  description: "Fattorizzazione algebrica dell'oscillatore armonico: operatori a, a†, operatore numero e spettro.",
  tags: ["oscillatore armonico", "operatore numero", "seconda quantizzazione"],
  root: {
    label: "Operatori di creazione-distruzione",
    children: [
      { label: "Punto di partenza", children: [
        { label: "$\\hat H=\\frac{\\hat p^2}{2m}+\\frac12 m\\omega^2\\hat x^2$" },
        { label: "$[\\hat x,\\hat p]=i\\hbar$" },
        { label: "Variabili adimensionali", children: [
          { label: "$\\hat{\\tilde x}=\\sqrt{m\\omega/\\hbar}\\,\\hat x$" },
          { label: "$\\hat{\\tilde p}=\\hat p/\\sqrt{m\\hbar\\omega}$" },
          { label: "$[\\hat{\\tilde x},\\hat{\\tilde p}]=i$" },
        ] },
        { label: "$\\hat H=\\hbar\\omega\\hat{\\tilde H}$, $\\hat{\\tilde H}=\\frac12(\\hat{\\tilde x}^2+\\hat{\\tilde p}^2)$" },
      ] },
      { label: "Definizione operatori", children: [
        { label: "Distruttore $\\hat a=\\frac{\\hat{\\tilde x}+i\\hat{\\tilde p}}{\\sqrt2}$" },
        { label: "Creatore $\\hat a^\\dagger=\\frac{\\hat{\\tilde x}-i\\hat{\\tilde p}}{\\sqrt2}$" },
        { label: "Non auto-aggiunti" },
        { label: "Forma dimensionale $a=\\sqrt{\\frac{m\\omega}{2\\hbar}}\\left(x+\\frac{ip}{m\\omega}\\right)$" },
        { label: "Inversione", children: [
          { label: "$x=\\sqrt{\\frac{\\hbar}{2m\\omega}}(a+a^\\dagger)$" },
          { label: "$p=i\\sqrt{\\frac{m\\hbar\\omega}{2}}(a^\\dagger-a)$" },
        ] },
      ] },
      { label: "Fattorizzazione di $\\hat{\\tilde H}$", children: [
        { label: "$\\hat{\\tilde H}=\\hat a\\hat a^\\dagger-\\frac12$" },
        { label: "Il $-\\frac12$ nasce dalla non commutatività" },
        { label: "$[\\hat a,\\hat a^\\dagger]=1$ (relazione fondamentale)" },
        { label: "$\\hat a\\hat a^\\dagger=\\hat a^\\dagger\\hat a+1$" },
        { label: "Doppia scrittura $\\hat{\\tilde H}=\\hat a^\\dagger\\hat a+\\frac12$" },
      ] },
      { label: "Operatore numero", children: [
        { label: "$\\hat N\\equiv\\hat a^\\dagger\\hat a$" },
        { label: "Auto-aggiunto: $\\hat N^\\dagger=\\hat N$" },
        { label: "$\\hat H=\\hbar\\omega\\left(\\hat N+\\frac12\\right)$" },
        { label: "Autovalori di $\\hat H$ $\\Leftrightarrow$ autovalori di $\\hat N$" },
        { label: "Commutatori", children: [
          { label: "$[\\hat N,\\hat a]=-\\hat a$" },
          { label: "$[\\hat N,\\hat a^\\dagger]=\\hat a^\\dagger$" },
          { label: "Da $[\\hat a^\\dagger\\hat a,\\hat b]=\\hat a^\\dagger[\\hat a,\\hat b]+[\\hat a^\\dagger,\\hat b]\\hat a$" },
        ] },
      ] },
      { label: "Azione sugli autostati", children: [
        { label: "$\\hat N\\lvert\\nu\\rangle=\\nu\\lvert\\nu\\rangle$" },
        { label: "$\\hat a\\lvert\\nu\\rangle$ autostato con $\\nu-1$" },
        { label: "$\\hat a^\\dagger\\lvert\\nu\\rangle$ autostato con $\\nu+1$" },
        { label: "Origine dei nomi: toglie / aggiunge un quanto" },
      ] },
      { label: "Spettro", children: [
        { label: "Norma $\\ge 0$: $\\langle\\nu\\rvert\\hat a^\\dagger\\hat a\\lvert\\nu\\rangle=\\nu\\ge0$" },
        { label: "Stato fondamentale", children: [
          { label: "$\\nu=0$ autovalore minimo" },
          { label: "$\\hat a\\lvert0\\rangle=\\vec0$" },
          { label: "$\\lvert0\\rangle$ non è il vettore nullo" },
        ] },
        { label: "Interezza", children: [
          { label: "$\\nu$ non intero $\\Rightarrow$ discesa a autovalori negativi" },
          { label: "Quindi $\\nu\\in\\mathbb N$" },
        ] },
        { label: "$E_n=\\hbar\\omega\\left(n+\\frac12\\right)$" },
        { label: "$n$ = numero di quanti da $\\hbar\\omega$" },
      ] },
      { label: "Relazioni di scala", children: [
        { label: "$\\hat a\\lvert n\\rangle=\\sqrt n\\,\\lvert n-1\\rangle$" },
        { label: "$\\hat a^\\dagger\\lvert n\\rangle=\\sqrt{n+1}\\,\\lvert n+1\\rangle$" },
        { label: "Coefficienti dal confronto delle norme" },
        { label: "Torre di stati $\\lvert n\\rangle=\\frac{(\\hat a^\\dagger)^n}{\\sqrt{n!}}\\lvert0\\rangle$" },
      ] },
      { label: "Esempio: $\\langle n\\rvert\\hat x^2\\lvert n\\rangle$", children: [
        { label: "$\\hat x^2=\\frac{\\hbar}{2m\\omega}\\left[(\\hat a^\\dagger)^2+\\hat a^\\dagger\\hat a+\\hat a\\hat a^\\dagger+\\hat a^2\\right]$" },
        { label: "$\\hat a^2$, $(\\hat a^\\dagger)^2$ danno zero (ortogonalità con $\\lvert n\\mp2\\rangle$)" },
        { label: "$\\hat a\\hat a^\\dagger+\\hat a^\\dagger\\hat a=2\\hat N+1\\Rightarrow 2n+1$" },
      ] },
      { label: "Portata", children: [
        { label: "Teoria dei campi" },
        { label: "Particelle create dal vuoto di Fock" },
      ] },
    ],
  },
});
