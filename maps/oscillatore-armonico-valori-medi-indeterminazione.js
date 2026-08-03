/* Generated from: Oscillatore armonico — valori medi, deviazioni standard e relazione di indeterminazione */
registerMindMap({
  id: "oscillatore-armonico-valori-medi-indeterminazione",
  title: "Oscillatore armonico — valori medi, deviazioni standard e indeterminazione",
  subject: "Meccanica Quantistica",
  description: "Relazione di indeterminazione generale e suo calcolo esatto sugli autostati dell'oscillatore armonico.",
  tags: ["indeterminazione", "oscillatore armonico", "operatori di creazione e distruzione", "teorema del viriale"],
  root: {
    label: "Indeterminazione sull'oscillatore armonico",
    children: [
      { label: "Relazione generale", children: [
        { label: "Costruzione", children: [
          { label: "$\\lvert\\alpha\\rangle=\\Delta\\hat A\\lvert\\psi\\rangle$, $\\lvert\\beta\\rangle=\\Delta\\hat B\\lvert\\psi\\rangle$" },
          { label: "Disuguaglianza di Schwarz" },
          { label: "$\\langle(\\Delta\\hat A)^2\\rangle\\langle(\\Delta\\hat B)^2\\rangle\\ge|\\langle\\Delta\\hat A\\,\\Delta\\hat B\\rangle|^2$" },
        ] },
        { label: "Commutatore + anticommutatore", children: [
          { label: "Commutatore: anti-hermitiano → valor medio immaginario" },
          { label: "Anticommutatore: hermitiano → valor medio reale" },
        ] },
        { label: "Risultato: $\\langle(\\Delta\\hat A)^2\\rangle\\langle(\\Delta\\hat B)^2\\rangle\\ge\\frac14|\\langle[\\hat A,\\hat B]\\rangle|^2$" },
        { label: "Caso $x,p$", children: [
          { label: "$[\\hat x,\\hat p]=i\\hbar$" },
          { label: "$\\Delta x\\,\\Delta p\\ge\\hbar/2$ (Heisenberg)" },
          { label: "Valore effettivo dipende dallo stato" },
        ] },
      ] },
      { label: "Valori medi sugli stati $\\lvert n\\rangle$", children: [
        { label: "Dispersione: $\\langle(\\Delta\\hat A)^2\\rangle=\\langle\\hat A^2\\rangle-\\langle\\hat A\\rangle^2$" },
        { label: "$\\langle n\\rvert\\hat x\\lvert n\\rangle=\\langle n\\rvert\\hat p\\lvert n\\rangle=0$", children: [
          { label: "Matrici di $\\hat x,\\hat p$ fuori diagonale" },
          { label: "Simmetria della funzione d'onda" },
        ] },
        { label: "Restano i valori quadratici medi" },
      ] },
      { label: "Calcolo con $\\hat a,\\hat a^\\dagger$", children: [
        { label: "$\\hat x^2=\\frac{\\hbar}{2m\\omega}(\\hat a^\\dagger+\\hat a)^2$" },
        { label: "$\\hat p^2=-\\frac{m\\hbar\\omega}{2}(\\hat a^\\dagger-\\hat a)^2$" },
        { label: "Semplificazioni", children: [
          { label: "$\\hat a\\hat a^\\dagger+\\hat a^\\dagger\\hat a=2\\hat N+1$" },
          { label: "$\\hat a^2,(\\hat a^\\dagger)^2\\to0$: connettono a $\\lvert n\\mp2\\rangle$ ortogonali" },
          { label: "$\\langle n\\rvert(2\\hat N+1)\\lvert n\\rangle=2n+1$" },
        ] },
      ] },
      { label: "Risultati", children: [
        { label: "$\\langle(\\Delta\\hat x)^2\\rangle=\\frac{\\hbar}{m\\omega}(n+\\tfrac12)$" },
        { label: "$\\langle(\\Delta\\hat p)^2\\rangle=m\\hbar\\omega(n+\\tfrac12)$" },
        { label: "Prodotto: $\\Delta x\\,\\Delta p=(n+\\tfrac12)\\hbar\\ge\\hbar/2$" },
        { label: "Crescita lineare con $n$" },
        { label: "Uguaglianza solo per $n=0$" },
      ] },
      { label: "Legami e avvertenze", children: [
        { label: "Con lo spettro $E_n=\\hbar\\omega(n+\\tfrac12)$", children: [
          { label: "$\\Delta x\\,\\Delta p=E_n/\\omega$" },
          { label: "$\\langle x^2\\rangle_n=E_n/(m\\omega^2)$, $\\langle p^2\\rangle_n=mE_n$" },
        ] },
        { label: "Teorema del viriale: $\\langle T\\rangle_n=\\langle V\\rangle_n=\\tfrac12E_n$" },
        { label: "Non sono incertezze sperimentali", children: [
          { label: "Scarti quadratici medi statistici su misure ripetute" },
          { label: "Le incertezze di misura si aggiungono" },
        ] },
      ] },
    ],
  },
});
