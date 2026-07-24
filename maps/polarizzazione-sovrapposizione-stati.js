/* Generated from: Come la polarizzazione motiva il principio di sovrapposizione e i vettori di stato.md */
registerMindMap({
  id: "polarizzazione-sovrapposizione-stati",
  title: "Polarizzazione → sovrapposizione e vettori di stato",
  subject: "Meccanica Quantistica",
  description: "La polarizzazione della luce come contesto minimo per introdurre stati quantistici, misura e principio di sovrapposizione.",
  tags: ["polarizzazione", "sovrapposizione", "misura", "decomposizione spettrale"],
  root: {
    label: "Polarizzazione → stati quantistici",
    children: [
      { label: "Setup sperimentale", children: [
        { label: "Fascio lungo $+z$, filtri nel piano $xy$" },
        { label: "1° filtro: polarizza lungo $\\vec{\\varepsilon}_p$, intensità $I_0$" },
        { label: "2° filtro lungo $\\vec{e}_x$, angolo $\\theta$" },
        { label: "$I = I_0 \\cos^2\\theta$" },
      ] },
      { label: "Interpretazione classica", children: [
        { label: "Onda piana $\\vec{E} = E_0 \\vec{\\varepsilon}_p e^{i(kz-\\omega t)}$" },
        { label: "Trasversalità", children: [
          { label: "$\\vec{\\nabla}\\cdot\\vec{E}=0 \\Rightarrow \\vec{k}\\cdot\\vec{\\varepsilon}_p=0$" },
          { label: "$\\vec{\\varepsilon}_p$ ⟂ direzione di propagazione" },
        ] },
        { label: "Intensità $I_0 = |E_0|^2$" },
        { label: "Proiezione ampiezza: $E_0' = E_0\\cos\\theta$" },
      ] },
      { label: "Un fotone alla volta", children: [
        { label: "Il fotone non si divide: passa o non passa" },
        { label: "Rivelato ⇒ energia intera" },
        { label: "$\\theta$ fissa la probabilità, non l'ampiezza" },
        { label: "Casi limite", children: [
          { label: "$\\theta = 0$ → passa sempre" },
          { label: "$\\theta = \\pi/2$ → non passa mai" },
          { label: "generico → $P = \\cos^2\\theta$" },
        ] },
        { label: "Limite classico: $N_{ph} = N_0\\cos^2\\theta$" },
      ] },
      { label: "Fotone come sovrapposizione", children: [
        { label: "Stati di riferimento", children: [
          { label: "$\\psi_x$: passa con probabilità 1" },
          { label: "$\\psi_y$: non passa" },
        ] },
        { label: "$\\psi_p = \\psi_x\\cos\\theta + \\psi_y\\sin\\theta$" },
        { label: "Modulo quadro = probabilità", children: [
          { label: "$|\\cos\\theta|^2 = \\cos^2\\theta$" },
          { label: "$|\\sin\\theta|^2 = \\sin^2\\theta$" },
          { label: "Normalizzazione: $\\cos^2\\theta+\\sin^2\\theta=1$" },
        ] },
        { label: "Principio di decomposizione spettrale", children: [
          { label: "Proiezione su stati a comportamento noto" },
        ] },
      ] },
      { label: "Misura e collasso", children: [
        { label: "Il 2° polarizzatore è una misura (seleziona)" },
        { label: "Collasso $\\psi_p \\to \\psi_x$" },
        { label: "Disturbo irreversibile" },
        { label: "3° filtro lungo $x$ non blocca nulla" },
      ] },
      { label: "Origine del principio di sovrapposizione", children: [
        { label: "Sorgente debole", children: [
          { label: "$\\vec{E}$ = ampiezza di probabilità" },
          { label: "$|\\vec{E}|^2$ = densità di probabilità" },
        ] },
        { label: "Linearità di Maxwell", children: [
          { label: "$\\vec{E} = \\lambda_1\\vec{E}_1 + \\lambda_2\\vec{E}_2$ è soluzione" },
          { label: "Spiega la figura di interferenza" },
        ] },
        { label: "Dirac: ogni fotone interferisce con se stesso" },
      ] },
      { label: "Schema essenziale", children: [
        { label: "Base di stati noti $\\psi_x,\\psi_y$" },
        { label: "Stato generico = combinazione lineare" },
        { label: "Coefficienti² = probabilità" },
        { label: "Misura = proiezione sulla base" },
      ] },
    ],
  },
});
