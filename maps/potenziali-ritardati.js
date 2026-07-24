/* Generated from: Espressione dei potenziali ritardati (caso variabile) */
registerMindMap({
  id: "potenziali-ritardati",
  title: "Espressione dei potenziali ritardati (caso variabile)",
  subject: "Fisica II",
  description: "Derivazione dei potenziali ritardati dall'equazione d'onda non omogenea.",
  tags: ["potenziali ritardati", "equazione d'onda", "gauge di Lorentz", "elettrodinamica"],
  root: {
    label: "Potenziali ritardati",
    children: [
      {
        label: "Limite statico",
        children: [
          { label: "Eq. di Poisson" },
          { label: "$\\phi = \\frac{1}{4\\pi\\epsilon_0}\\int \\frac{\\rho}{|\\mathbf{r}-\\mathbf{r}'|}\\,dV'$" },
          { label: "$\\mathbf{A} = \\frac{\\mu_0}{4\\pi}\\int \\frac{\\mathbf{J}}{|\\mathbf{r}-\\mathbf{r}'|}\\,dV'$" },
        ],
      },
      {
        label: "Eq. d'onda dinamica",
        children: [
          { label: "$\\nabla^2\\psi - \\frac{1}{c^2}\\ddot{\\psi} = -s(t)$" },
          { label: "Sorgente localizzata" },
          { label: "Simmetria sferica" },
        ],
      },
      {
        label: "Soluzione $r > 0$",
        children: [
          { label: "Onda sferica uscente" },
          { label: "$\\psi = \\frac{f(t - r/c)}{r}$" },
        ],
      },
      {
        label: "Intorno dell'origine",
        children: [
          { label: "Ritardo trascurabile" },
          { label: "$|\\nabla^2\\psi| \\gg |\\ddot{\\psi}/c^2|$" },
          { label: "Riduzione a Poisson" },
          { label: "$\\psi = \\frac{S(t)}{4\\pi r}$" },
        ],
      },
      {
        label: "Raccordo globale",
        children: [
          { label: "$\\psi = \\frac{S(t - r/c)}{4\\pi r}$" },
          { label: "Estensione a volume generico" },
        ],
      },
      {
        label: "Formule finali",
        children: [
          { label: "$\\phi = \\frac{1}{4\\pi\\epsilon_0}\\int \\frac{\\rho(\\mathbf{r}',t_r)}{|\\mathbf{r}-\\mathbf{r}'|}\\,dV'$" },
          { label: "$\\mathbf{A} = \\frac{\\mu_0}{4\\pi}\\int \\frac{\\mathbf{J}(\\mathbf{r}',t_r)}{|\\mathbf{r}-\\mathbf{r}'|}\\,dV'$" },
          { label: "$t_r = t - |\\mathbf{r}-\\mathbf{r}'|/c$" },
        ],
      },
      {
        label: "Interpretazione",
        children: [
          { label: "Stato all'emissione" },
          { label: "Lontananza → passato remoto" },
        ],
      },
    ],
  },
});
