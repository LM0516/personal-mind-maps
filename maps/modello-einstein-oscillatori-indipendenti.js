/* Generated from: Modello di Einstein - oscillatori indipendenti e temperatura caratteristica */
registerMindMap({
  id: "modello-einstein-oscillatori-indipendenti",
  title: "Modello di Einstein: oscillatori indipendenti e temperatura caratteristica",
  subject: "Fisica III",
  description: "Prima applicazione della quantizzazione di Planck alla materia: calore specifico dei solidi.",
  tags: ["solidi", "calore specifico", "quantizzazione", "Dulong-Petit", "Debye"],
  root: {
    label: "Modello di Einstein",
    children: [
      { label: "Motivazione", children: [
        { label: "Legge classica di Dulong-Petit", children: [
          { label: "$c_V = 3R$ costante" },
          { label: "Non confermata a basse $T$" },
        ] },
        { label: "Quantizzazione di Planck estesa alla materia" },
      ] },
      { label: "Ipotesi", children: [
        { label: "Solido = $N$ atomi su reticolo cristallino" },
        { label: "Moto armonico", children: [
          { label: "Potenziale vibrazionale parabolico" },
          { label: "Vibrazioni per agitazione termica" },
        ] },
        { label: "Oscillatori indipendenti", children: [
          { label: "$3N$ oscillatori armonici 1D" },
          { label: "Indipendenti fra atomi e fra le 3 direzioni" },
        ] },
        { label: "Frequenza unica", children: [
          { label: "Stessa costante elastica $b$" },
          { label: "$\\nu = \\frac{1}{2\\pi}\\sqrt{\\frac{b}{m}}$" },
        ] },
      ] },
      { label: "Derivazione", children: [
        { label: "Energia media per oscillatore", children: [
          { label: "$\\langle E \\rangle = \\frac{h\\nu}{e^{h\\nu/kT}-1}$" },
        ] },
        { label: "Energia interna", children: [
          { label: "$U = \\frac{3Nh\\nu}{e^{h\\nu/kT}-1}$" },
          { label: "$3N$ gradi di libertà" },
        ] },
        { label: "Calore specifico $c_V = \\frac{\\partial U}{\\partial T}$", children: [
          { label: "$c_V = 3R\\left(\\frac{h\\nu}{kT}\\right)^2\\frac{e^{h\\nu/kT}}{(e^{h\\nu/kT}-1)^2}$" },
        ] },
      ] },
      { label: "Temperatura caratteristica $\\theta_E$", children: [
        { label: "$\\theta_E = \\frac{h\\nu}{k}$" },
        { label: "Dipende dalla frequenza propria del materiale" },
        { label: "$c_V = 3R\\left(\\frac{\\theta_E}{T}\\right)^2\\frac{e^{\\theta_E/T}}{(e^{\\theta_E/T}-1)^2}$" },
      ] },
      { label: "Limiti asintotici", children: [
        { label: "Classico: $T \\gg \\theta_E$", children: [
          { label: "$c_V \\to 3R$" },
          { label: "Ritrova Dulong-Petit" },
        ] },
        { label: "Quantistico: $T \\ll \\theta_E$", children: [
          { label: "$c_V \\to 0$ per $T \\to 0$" },
          { label: "Accordo qualitativo con gli esperimenti" },
        ] },
      ] },
      { label: "Limiti del modello", children: [
        { label: "Previsto: decadimento $c_V \\propto e^{-\\theta_E/T}$" },
        { label: "Sperimentale: decadimento $\\propto T^3$" },
        { label: "Causa: unica frequenza di vibrazione" },
        { label: "Superato dal modello di Debye", children: [
          { label: "Spettro di frequenze vibrazionali" },
        ] },
      ] },
    ],
  },
});
