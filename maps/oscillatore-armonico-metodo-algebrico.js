/* Generated from: OA - ricerca della soluzione in modo algebrico.md */
registerMindMap({
  id: "oscillatore-armonico-metodo-algebrico",
  title: "Oscillatore armonico — soluzione con il metodo algebrico",
  subject: "Meccanica Quantistica",
  description:
    "Metodo di Dirac: adimensionalizzazione, fattorizzazione dell'hamiltoniana in operatori di creazione e distruzione, spettro dell'operatore numero e costruzione degli stati.",
  tags: [
    "oscillatore armonico",
    "operatori di creazione e distruzione",
    "operatore numero",
    "notazione di Dirac",
    "spazio di Fock",
  ],
  root: {
    label: "Oscillatore armonico: metodo algebrico (Dirac)",
    children: [
      {
        label: "Punto di partenza",
        children: [
          { label: "$\\hat H = \\dfrac{\\hat p^2}{2m} + \\frac12 m\\omega^2\\hat x^2$" },
          { label: "$[\\hat x,\\hat p] = i\\hbar$" },
          { label: "Stati stazionari: $\\hat H|\\varphi\\rangle = E|\\varphi\\rangle$" },
          { label: "Scopo: spettro senza eq. differenziali non banali" },
        ],
      },
      {
        label: "Adimensionalizzazione",
        children: [
          { label: "$\\hat{\\tilde x} = \\sqrt{\\frac{m\\omega}{\\hbar}}\\,\\hat x$" },
          { label: "$\\hat{\\tilde p} = \\frac{1}{\\sqrt{m\\hbar\\omega}}\\,\\hat p$" },
          { label: "$[\\hat{\\tilde x},\\hat{\\tilde p}] = i$" },
          { label: "$\\hat H = \\hbar\\omega\\hat{\\tilde H}$, $\\; \\hat{\\tilde H} = \\frac12(\\hat{\\tilde x}^2 + \\hat{\\tilde p}^2)$" },
        ],
      },
      {
        label: "Fattorizzazione dell'hamiltoniana",
        children: [
          { label: "$\\hat{\\tilde H} = \\frac{\\hat{\\tilde x}+i\\hat{\\tilde p}}{\\sqrt2}\\frac{\\hat{\\tilde x}-i\\hat{\\tilde p}}{\\sqrt2} - \\frac12$" },
          { label: "Il $-\\frac12$ nasce dal non commutare degli operatori" },
        ],
      },
      {
        label: "Operatori di distruzione e creazione",
        children: [
          { label: "Distruttore: $\\hat a = \\dfrac{\\hat{\\tilde x}+i\\hat{\\tilde p}}{\\sqrt2}$" },
          { label: "Creatore: $\\hat a^\\dagger = \\dfrac{\\hat{\\tilde x}-i\\hat{\\tilde p}}{\\sqrt2}$" },
          { label: "Non auto-aggiunti" },
          {
            label: "Relazioni inverse",
            children: [
              { label: "$\\hat{\\tilde x} = \\dfrac{\\hat a + \\hat a^\\dagger}{\\sqrt2}$" },
              { label: "$\\hat{\\tilde p} = i\\dfrac{\\hat a^\\dagger - \\hat a}{\\sqrt2}$" },
            ],
          },
          { label: "Commutatore fondamentale: $[\\hat a,\\hat a^\\dagger] = 1$" },
          { label: "$\\hat{\\tilde H} = \\hat a\\hat a^\\dagger - \\frac12 = \\hat a^\\dagger\\hat a + \\frac12$" },
        ],
      },
      {
        label: "Operatore numero",
        children: [
          { label: "$\\hat N \\equiv \\hat a^\\dagger\\hat a$" },
          { label: "Auto-aggiunto: $\\hat N^\\dagger = \\hat N$" },
          { label: "$\\hat{\\tilde H} = \\hat N + \\frac12$ → autovalori di $\\hat H$ ≡ autovalori di $\\hat N$" },
          {
            label: "Commutatori",
            children: [
              { label: "Identità: $[\\hat a^\\dagger\\hat a,\\hat b] = \\hat a^\\dagger[\\hat a,\\hat b] + [\\hat a^\\dagger,\\hat b]\\hat a$" },
              { label: "$[\\hat N,\\hat a] = -\\hat a$" },
              { label: "$[\\hat N,\\hat a^\\dagger] = \\hat a^\\dagger$" },
            ],
          },
        ],
      },
      {
        label: "Spettro di $\\hat N$",
        children: [
          { label: "$\\hat N|\\nu\\rangle = \\nu|\\nu\\rangle$, $\\;\\langle\\nu|\\nu\\rangle = 1$" },
          {
            label: "Azione su un autostato",
            children: [
              { label: "$\\hat N(\\hat a|\\nu\\rangle) = (\\nu-1)\\hat a|\\nu\\rangle$" },
              { label: "$\\hat N(\\hat a^\\dagger|\\nu\\rangle) = (\\nu+1)\\hat a^\\dagger|\\nu\\rangle$" },
              { label: "Origine dei nomi: $\\hat a^\\dagger$ aggiunge, $\\hat a$ toglie" },
            ],
          },
          {
            label: "Non negatività",
            children: [
              { label: "$0 \\le \\||\\hat a|\\nu\\rangle\\|^2 = \\langle\\nu|\\hat a^\\dagger\\hat a|\\nu\\rangle = \\nu$" },
              { label: "Norma nulla ⟺ vettore nullo" },
            ],
          },
          {
            label: "Conseguenze",
            children: [
              { label: "Autovalore minimo $\\nu = 0$ → stato fondamentale $|0\\rangle$" },
              { label: "$\\hat a|0\\rangle = \\vec 0$ (ma $|0\\rangle \\neq \\vec 0$)" },
              { label: "Se $\\nu \\notin \\mathbb{N}$: scendendo con $\\hat a$ si avrebbero autovalori negativi" },
              { label: "Quindi $\\nu \\in \\mathbb{N}$" },
            ],
          },
        ],
      },
      {
        label: "Spettro dell'energia",
        children: [
          { label: "$E_n = \\hbar\\omega\\left(n + \\frac12\\right)$, $\\; n \\in \\mathbb{N}_0$" },
          { label: "Quanti di energia scambiati in pacchetti $\\hbar\\omega$" },
        ],
      },
      {
        label: "Costruzione degli stati",
        children: [
          { label: "Ansatz: $\\hat a^\\dagger|n\\rangle = c_n|n+1\\rangle$" },
          { label: "Confronto delle norme: $\\langle n|\\hat a\\hat a^\\dagger|n\\rangle = n+1 \\Rightarrow c_n = \\sqrt{n+1}$" },
          {
            label: "Relazioni di scala",
            children: [
              { label: "$\\hat a^\\dagger|n\\rangle = \\sqrt{n+1}\\,|n+1\\rangle$" },
              { label: "$\\hat a|n\\rangle = \\sqrt{n}\\,|n-1\\rangle$" },
            ],
          },
          { label: "Torre di stati: $|n\\rangle = \\dfrac{(\\hat a^\\dagger)^n}{\\sqrt{n!}}|0\\rangle$" },
        ],
      },
      {
        label: "Rappresentazione nelle coordinate",
        children: [
          {
            label: "Stato fondamentale da $\\hat a|0\\rangle = \\vec 0$",
            children: [
              { label: "$\\langle x|\\hat p = -i\\hbar\\,d_x\\langle x|$, $\\; \\varphi_0(x) \\equiv \\langle x|0\\rangle$" },
              { label: "Eq. del primo ordine: $\\frac{m\\omega}{\\hbar}x\\varphi_0 + d_x\\varphi_0 = 0$" },
              { label: "Gaussiana: $\\varphi_0 = N e^{-\\frac{m\\omega}{2\\hbar}x^2}$" },
              { label: "Normalizzazione: $\\varphi_0(x) = \\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{1/4}e^{-\\frac{m\\omega}{2\\hbar}x^2}$" },
            ],
          },
          {
            label: "Stati eccitati",
            children: [
              { label: "$\\varphi_n = \\frac{1}{\\sqrt{n!\\,2^n}}\\left(\\sqrt{\\frac{m\\omega}{\\hbar}}x - \\sqrt{\\frac{\\hbar}{m\\omega}}d_x\\right)^n\\varphi_0$" },
              { label: "Nessuna eq. differenziale non banale da risolvere" },
            ],
          },
          {
            label: "Coincide col metodo differenziale",
            children: [
              { label: "$\\xi \\equiv \\sqrt{m\\omega/\\hbar}\\,x$" },
              { label: "$\\varphi_n(\\xi) = \\left(\\frac{m\\omega}{\\pi\\hbar}\\right)^{1/4}\\frac{H_n(\\xi)}{\\sqrt{2^n n!}}e^{-\\xi^2/2}$" },
              { label: "$H_n(\\xi) = (-1)^n e^{\\xi^2}d_\\xi^n e^{-\\xi^2}$" },
              { label: "$H_0 = 1$, $H_1 = 2\\xi$, $H_2 = 4\\xi^2-2$, $H_3 = 8\\xi^3-12\\xi$" },
            ],
          },
        ],
      },
      {
        label: "Portata del formalismo",
        children: [
          { label: "Teoria dei campi: particelle create dal vuoto di Fock" },
          { label: "Approccio astratto di Dirac → momento angolare" },
          { label: "→ spettro dell'atomo di idrogeno" },
        ],
      },
    ],
  },
});
