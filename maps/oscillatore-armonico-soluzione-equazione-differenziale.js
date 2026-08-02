/* Generated from: OA - ricerca della soluzione dell'eq. differenziale.md */
registerMindMap({
  id: "oscillatore-armonico-soluzione-equazione-differenziale",
  title: "Oscillatore armonico — soluzione dell'equazione differenziale",
  subject: "Meccanica Quantistica",
  description:
    "Dall'hamiltoniana dell'oscillatore armonico alla quantizzazione dell'energia: adimensionalizzazione, comportamento asintotico, soluzione in serie, troncamento e polinomi di Hermite.",
  tags: [
    "oscillatore armonico",
    "quantizzazione energia",
    "polinomi di Hermite",
    "energia di punto zero",
    "parità",
  ],
  root: {
    label: "Oscillatore armonico: soluzione dell'eq. differenziale",
    children: [
      {
        label: "Hamiltoniana e importanza",
        children: [
          { label: "$H = \\dfrac{p^2}{2m} + \\dfrac12 m\\omega^2 x^2$, $\\; m\\omega^2 \\equiv k$" },
          {
            label: "Prima approssimazione attorno a un minimo",
            children: [
              { label: "Taylor: termine lineare $V'(x_0)$ si annulla" },
              { label: "$V(x) \\simeq V(x_0) + \\frac12 V''(x_0)(x-x_0)^2$" },
            ],
          },
          {
            label: "Applicazioni",
            children: [
              { label: "Vibrazioni atomiche in molecole" },
              { label: "Reticolo cristallino → fonone" },
              { label: "Campo e.m. quantizzato → fotone (QED)" },
            ],
          },
          { label: "Classicamente: $x(t) = x_M\\cos(\\omega t + \\varphi)$" },
        ],
      },
      {
        label: "Proprietà note prima di risolvere",
        children: [
          {
            label: "Spettro discreto",
            children: [{ label: "Parabola → due punti di inversione" }],
          },
          {
            label: "Parità conservata",
            children: [
              { label: "$V(x)$ funzione pari" },
              { label: "Autofunzioni pari o dispari" },
            ],
          },
          { label: "Due vie: eq. differenziale · metodo algebrico (Dirac)" },
        ],
      },
      {
        label: "Adimensionalizzazione",
        children: [
          { label: "Moltiplicare per $\\frac{2}{\\hbar\\omega}$ (anche $\\hbar\\omega$ è un'energia)" },
          { label: "$\\varepsilon \\equiv \\dfrac{2E}{\\hbar\\omega}$" },
          { label: "$y^2 = \\dfrac{m\\omega}{\\hbar}x^2 \\Rightarrow d_x^2 = \\frac{m\\omega}{\\hbar}d_y^2$" },
          { label: "Forma compatta: $d_y^2\\varphi + (\\varepsilon - y^2)\\varphi = 0$" },
        ],
      },
      {
        label: "Comportamento all'infinito",
        children: [
          { label: "$y\\to\\infty$: $\\varepsilon$ trascurabile → $\\varphi'' - y^2\\varphi \\sim 0$" },
          { label: "Ansatz $\\varphi \\propto e^{-a y^2}$" },
          { label: "$[-2a + (4a^2-1)y^2]e^{-ay^2}\\sim 0 \\Rightarrow a = \\pm\\frac12$" },
          { label: "Solo $a = +\\frac12$ accettabile" },
          {
            label: "Fattorizzazione $\\varphi(y) = e^{-\\frac12 y^2}h(y)$",
            children: [
              { label: "$d_y^2 h - 2y\\,d_y h + (\\varepsilon-1)h = 0$" },
            ],
          },
        ],
      },
      {
        label: "Comportamento al finito: serie di potenze",
        children: [
          { label: "$h(y) = \\sum_{m\\ge 0} a_m y^m$" },
          { label: "Ricorrenza: $(m+1)(m+2)a_{m+2} = (2m-\\varepsilon+1)a_m$" },
          {
            label: "Due serie indipendenti",
            children: [
              { label: "$a_0$ → soli termini pari" },
              { label: "$a_1$ → soli termini dispari" },
              { label: "Coerente con la parità attesa" },
            ],
          },
        ],
      },
      {
        label: "Perché la serie va troncata",
        children: [
          { label: "$m\\to\\infty$: $a_{m+2} \\sim \\frac{2}{m}a_m$" },
          { label: "Coda della serie riproduce $e^{y^2}$" },
          { label: "$\\varphi \\sim y^2 e^{+\\frac12 y^2}$ → diverge" },
          { label: "La serie cresce più di quanto l'esponenziale decresca" },
          { label: "Rimedio: annullare i coefficienti oltre un indice" },
        ],
      },
      {
        label: "Quantizzazione dell'energia",
        children: [
          { label: "Condizione: $2n - \\varepsilon + 1 = 0 \\Rightarrow \\varepsilon = 2n+1$" },
          { label: "$E_n = \\hbar\\omega\\left(n + \\frac12\\right)$, $n \\in \\mathbb{N}\\cup\\{0\\}$" },
          { label: "Energia quantizzata in unità di $\\hbar\\omega$" },
          {
            label: "Energia di punto zero",
            children: [
              { label: "$E_0 = \\dfrac{\\hbar\\omega}{2} \\neq 0$" },
              { label: "In accordo col principio di Heisenberg" },
            ],
          },
          { label: "Polinomio al finito · esponenziale decrescente all'infinito" },
        ],
      },
      {
        label: "Polinomi di Hermite e autofunzioni",
        children: [
          { label: "$d_y^2 h - 2y\\,d_y h + 2n\\,h = 0$ (eq. di Hermite)" },
          { label: "Variabile: $\\xi \\equiv \\sqrt{\\frac{m\\omega}{\\hbar}}\\,x$" },
          {
            label: "$\\varphi_n(\\xi) = \\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{1/4}\\frac{H_n(\\xi)}{\\sqrt{2^n n!}}e^{-\\xi^2/2}$",
          },
          { label: "Formula di Rodrigues: $H_n(\\xi) = (-1)^n e^{\\xi^2}d_\\xi^n e^{-\\xi^2}$" },
          {
            label: "Primi polinomi",
            children: [
              { label: "$H_0 = 1$, $\\; H_1 = 2\\xi$" },
              { label: "$H_2 = 4\\xi^2 - 2$, $\\; H_3 = 8\\xi^3 - 12\\xi$" },
            ],
          },
          { label: "Parità: $\\varphi_n(-x) = (-1)^n\\varphi_n(x)$" },
        ],
      },
    ],
  },
});
