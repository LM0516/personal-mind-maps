/* Generated from: Interferenza e diffrazione con onde EM-fotoni. La polarizzazione della luce.md */
registerMindMap({
  id: "interferenza-diffrazione-fotoni-polarizzazione",
  title: "Interferenza, diffrazione con fotoni e polarizzazione",
  subject: "Meccanica quantistica",
  description: "Doppia fenditura con fotoni singoli, ampiezza di probabilità e polarizzazione come decomposizione spettrale.",
  tags: ["doppia fenditura", "fotoni", "ampiezza di probabilità", "polarizzazione", "collasso"],
  root: {
    label: "Interferenza, diffrazione e polarizzazione",
    children: [
      { label: "Luce come onda", children: [
        { label: "Interferenza e diffrazione" },
        { label: "Doppia fenditura: picco centrale + picchi laterali" },
        { label: "Non spiegabile in modo corpuscolare" },
      ] },
      { label: "Trattazione ondulatoria", children: [
        { label: "Intensità", children: [
          { label: "$I = |\\vec{E}_1 + \\vec{E}_2|^2$" },
          { label: "$\\neq$ somma delle intensità singole" },
        ] },
        { label: "Differenza di cammino $d\\sin\\theta$", children: [
          { label: "$d$ = distanza tra fenditure" },
          { label: "raggi paralleli, schermo lontano" },
        ] },
        { label: "Interferenza distruttiva", children: [
          { label: "$d\\sin\\theta = n\\,\\lambda/2$, $n$ dispari" },
          { label: "primo minimo $\\theta \\approx \\tfrac{1}{2}n\\lambda/d$" },
        ] },
        { label: "Esempio: lampadina 100 W, 580 nm $\\to \\sim 10^{20}$ fotoni/s" },
      ] },
      { label: "Esperimento a fotone singolo", children: [
        { label: "1981, Hamamatsu Photonics" },
        { label: "Impatti puntiformi, energia $h\\nu$ tutta depositata" },
        { label: "Pochi eventi = casuale; molti = figura di interferenza" },
        { label: "Una fenditura chiusa $\\to$ interferenza scompare" },
        { label: "Misura disturba il sistema microscopico" },
        { label: "Cade il determinismo classico", children: [
          { label: "stesse condizioni iniziali, impatti diversi" },
        ] },
      ] },
      { label: "Interpretazione probabilistica", children: [
        { label: "Probabilità di impatto $\\propto I(x)$" },
        { label: "Radiazione EM = flusso di particelle" },
        { label: "Previsioni probabilistiche" },
        { label: "$\\vec{E}(\\vec{r},t)$ = ampiezza di probabilità", children: [
          { label: "densità $|\\vec{E}(\\vec{r},t)|^2$" },
          { label: "sorgente debole" },
        ] },
        { label: "Principio di sovrapposizione", children: [
          { label: "Maxwell lineari: $\\vec{E}=\\lambda_1\\vec{E}_1+\\lambda_2\\vec{E}_2$" },
          { label: "Dirac: ogni fotone interferisce con se stesso" },
        ] },
      ] },
      { label: "Polarizzazione — classica", children: [
        { label: "Setup: fascio lungo $z$, filtro in piano $xy$ con $\\vec{\\varepsilon}_p$" },
        { label: "Secondo filtro lungo $\\vec{e}_x$" },
        { label: "Legge di Malus: $I = I_0\\cos^2\\theta$" },
        { label: "Onda piana", children: [
          { label: "$\\vec{E} = E_0\\vec{\\varepsilon}_p e^{i(kz-\\omega t)}$" },
          { label: "$k=2\\pi/\\lambda$, $\\omega=2\\pi\\nu$, $\\lambda\\nu=c$" },
        ] },
        { label: "Trasversalità", children: [
          { label: "$\\vec{\\nabla}\\cdot\\vec{E}=0 \\Rightarrow \\vec{k}\\cdot\\vec{\\varepsilon}_p=0$" },
          { label: "$\\vec{\\varepsilon}_p \\perp$ propagazione" },
        ] },
        { label: "$I_0=|E_0|^2$, $E_0'=E_0\\cos\\theta$" },
      ] },
      { label: "Polarizzazione — fotone singolo", children: [
        { label: "Rivelazione tutto-o-niente (energia intera)" },
        { label: "$\\theta=0$ passa sempre; $\\theta=\\pi/2$ mai" },
        { label: "Probabilità $\\cos^2\\theta$", children: [
          { label: "$N_{ph}=N_0\\cos^2\\theta$" },
        ] },
        { label: "Stato del fotone", children: [
          { label: "$\\psi_p = \\psi_x\\cos\\theta + \\psi_y\\sin\\theta$" },
          { label: "$|\\cos\\theta|^2 + |\\sin\\theta|^2 = 1$" },
        ] },
        { label: "Principio di decomposizione spettrale", children: [
          { label: "proiezione su stati a comportamento noto" },
        ] },
        { label: "Collasso della funzione d'onda", children: [
          { label: "2° polarizzatore = misura vera" },
          { label: "3° polarizzatore lungo $x$ non blocca nulla" },
          { label: "$\\psi_p \\to \\psi_x$, disturbo irreversibile" },
        ] },
      ] },
    ],
  },
});
