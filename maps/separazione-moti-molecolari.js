/* Generated from: Separazione dei moti molecolari (traslazione, vibrazione, rotazione).md */
registerMindMap({
  id: "separazione-moti-molecolari",
  title: "Separazione dei moti molecolari",
  subject: "Struttura della Materia",
  description: "Scomposizione dell'energia molecolare in traslazione, rotazione e vibrazione.",
  tags: ["born-oppenheimer", "rotore rigido", "oscillatore armonico", "molecole"],
  root: {
    label: "Separazione dei moti molecolari",
    children: [
      {
        label: "Base concettuale",
        children: [
          { label: "Approssimazione adiabatica di Born-Oppenheimer" },
          { label: "Separa elettroni da nuclei" },
          {
            label: "Energia totale",
            children: [
              { label: "$\\mathcal{E}_{tot} = \\mathcal{E}_{el} + \\mathcal{E}_{vib} + \\mathcal{E}_{rot}$" },
            ],
          },
        ],
      },
      {
        label: "Moto globale",
        children: [
          {
            label: "Coordinate",
            children: [
              { label: "Centro di massa $\\mathbf{X}_{CM}$" },
              { label: "Relativa $\\mathbf{R} = \\mathbf{R}_A - \\mathbf{R}_B$" },
            ],
          },
          {
            label: "Traslazione",
            children: [
              { label: "Particella libera, massa $M = M_A + M_B$" },
              { label: "$\\hat{T}_{CM} = \\frac{\\hat{\\mathbf{P}}_{CM}^2}{2M}$" },
            ],
          },
        ],
      },
      {
        label: "Hamiltoniana interna $\\hat{H}_{int}$",
        children: [
          { label: "Massa ridotta $\\mu = \\frac{M_A M_B}{M_A + M_B}$" },
          { label: "In coordinate sferiche: angolare + radiale" },
          {
            label: "Rotazione",
            children: [
              { label: "Rotore rigido ($R \\approx R_0$)" },
              { label: "$E_{rot} = B\\,K(K+1)$" },
              { label: "Costante rotazionale $B = \\frac{\\hbar^2}{2\\mu R_0^2}$" },
            ],
          },
          {
            label: "Vibrazione",
            children: [
              { label: "Approssimazione armonica (Taylor su $V(R)$)" },
              { label: "$E_{vib} = \\hbar\\omega(v + \\tfrac{1}{2})$" },
              { label: "$\\omega$ dalla curvatura del minimo" },
            ],
          },
        ],
      },
      {
        label: "Scale energetiche",
        children: [
          { label: "Elettronica $\\sim 1$ eV (visibile/UV)" },
          { label: "Vibrazionale $\\sim 10^{-2}$ eV (IR)" },
          { label: "Rotazionale $\\sim 10^{-3}$ eV (microonde)" },
        ],
      },
      {
        label: "Correzioni (moti non indipendenti)",
        children: [
          { label: "Accoppiamento vibro-rotazionale: $B$ cala con $v$ (anarmonicità)" },
          { label: "Distorsione centrifuga: rotazione allontana i nuclei (correzione negativa)" },
        ],
      },
    ],
  },
});
