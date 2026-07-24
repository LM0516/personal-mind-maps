/* Generated from: Calcolo dell'integrale di overlap.md */
registerMindMap({
  id: "calcolo-integrale-overlap",
  title: "Calcolo dell'integrale di overlap",
  subject: "Struttura della Materia",
  description: "Integrale di overlap I(R) per H2+ nel metodo MO-LCAO.",
  tags: ["molecole", "h2+", "mo-lcao", "overlap", "orbitali"],
  root: {
    label: "Integrale di overlap $I(R)$",
    children: [
      {
        label: "Significato",
        children: [
          { label: "Sovrapposizione dei due $1s$ (nuclei A, B)" },
          { label: "Distanza internucleare $R$" },
          { label: "Serve a normalizzare le autofunzioni MO" },
          { label: "$I(R)=\\int \\psi_{1s}(\\mathbf{r}_A)\\psi_{1s}(\\mathbf{r}_B)\\,d\\mathbf{r}$" },
        ],
      },
      {
        label: "Limiti",
        children: [
          { label: "$R\\to\\infty \\Rightarrow I\\to 0$ (nessun overlap)" },
          { label: "$R\\to 0 \\Rightarrow I\\to 1$ (orbitali normalizzati)" },
        ],
      },
      {
        label: "Passaggi di calcolo",
        children: [
          { label: "Orbitale $1s$: $\\psi_{1s}(r)=\\frac{1}{\\sqrt{\\pi a_0^3}}e^{-r/a_0}$" },
          { label: "Origine su nucleo A, asse $z$ lungo $\\mathbf{R}$" },
          { label: "Coseno: $|\\mathbf{r}-\\mathbf{R}|=\\sqrt{r^2+R^2-2rR\\cos\\theta}$" },
          {
            label: "Integrazione",
            children: [
              { label: "Azimutale $\\to$ fattore $2\\pi$" },
              { label: "Angolare $d\\theta$ per sostituzione" },
              { label: "Radiale spezzata: $r<R$ e $r>R$ (valore assoluto)" },
            ],
          },
        ],
      },
      {
        label: "Risultato analitico",
        children: [
          { label: "$I(R)=e^{-R/a_0}\\left[1+\\frac{R}{a_0}+\\frac{1}{3}\\left(\\frac{R}{a_0}\\right)^2\\right]$" },
          { label: "Unita' atomiche: $I(R)=e^{-R}\\left(1+R+\\frac{R^2}{3}\\right)$" },
        ],
      },
      {
        label: "Ruolo fisico",
        children: [
          { label: "Normalizzazione: $\\tilde{\\Phi}_{g,u}=\\frac{1}{\\sqrt{2(1\\pm I(R))}}[\\psi_{1s}(r_A)\\pm\\psi_{1s}(r_B)]$" },
          { label: "Gerade: $I>0$ aumenta densita' tra i nuclei" },
          { label: "Scherma repulsione protoni $\\Rightarrow$ stabilizza" },
        ],
      },
    ],
  },
});
