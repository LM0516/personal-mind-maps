/* Generated from: Modello di Debye - calcolo del calore specifico e legge c_V propto T3 */
registerMindMap({
  id: "modello-debye-calore-specifico-t3",
  title: "Modello di Debye — calore specifico e legge $c_V \\propto T^3$",
  subject: "Fisica III",
  description: "Dall'energia interna dei modi di Debye ai due limiti: legge del cubo a basse T e Dulong-Petit ad alte T.",
  tags: ["Debye", "calore specifico", "legge T^3", "Dulong-Petit", "solidi"],
  root: {
    label: "Debye: calcolo di $c_V$",
    children: [
      { label: "Punto di partenza", children: [
        { label: "Solido = continuo elastico (vs oscillatori indipendenti di Einstein)" },
        { label: "Densità dei modi: $G(\\nu)d\\nu = \\dfrac{4\\pi V}{\\langle v_s\\rangle^3}\\nu^2 d\\nu$" },
        { label: "Velocità media: $\\dfrac{1}{\\langle v_s\\rangle^3} = \\dfrac{1}{v_l^3} + \\dfrac{2}{v_t^3}$" },
        { label: "Cut-off da $3N$ gradi di libertà: $\\nu_D^3 = \\dfrac{9N}{4\\pi V}\\langle v_s\\rangle^3$" },
        { label: "Temperatura di Debye: $\\theta_D = \\dfrac{h\\nu_D}{k}$" },
      ] },
      { label: "Energia interna", children: [
        { label: "Energia media di Planck per modo: $\\dfrac{h\\nu}{e^{h\\nu/kT}-1}$" },
        { label: "$U = \\int_0^{\\nu_D} G(\\nu)\\dfrac{h\\nu}{e^{h\\nu/kT}-1}d\\nu$" },
        { label: "Sostituzione $x = \\dfrac{h\\nu}{kT}$", children: [
          { label: "$U = 9N\\left(\\dfrac{T}{\\theta_D}\\right)^3 kT \\int_0^{\\theta_D/T} \\dfrac{x^3}{e^x-1}dx$" },
          { label: "Estremo superiore dipendente da $T$: $\\theta_D/T$" },
        ] },
        { label: "$c_V = \\dfrac{1}{n}\\left(\\dfrac{\\partial U}{\\partial T}\\right)_V$" },
      ] },
      { label: "Limite $T \\ll \\theta_D$ (quantistico)", children: [
        { label: "Estremo $\\theta_D/T \\to \\infty$" },
        { label: "$\\int_0^{\\infty}\\dfrac{x^3}{e^x-1}dx = \\dfrac{\\pi^4}{15}$ (costante)" },
        { label: "$U \\approx \\dfrac{3}{5}N\\pi^4 kT\\left(\\dfrac{T}{\\theta_D}\\right)^3 \\propto T^4$" },
        { label: "Legge del cubo: $c_V = \\dfrac{12\\pi^4 R}{5}\\left(\\dfrac{T}{\\theta_D}\\right)^3 \\propto T^3$" },
        { label: "Accordo con i dati; Einstein prevedeva decadimento esponenziale" },
      ] },
      { label: "Limite $T \\gg \\theta_D$ (classico)", children: [
        { label: "Tutti i gradi di libertà eccitati" },
        { label: "Taylor: $e^x - 1 \\approx x$" },
        { label: "Integrale $\\to \\dfrac{1}{3}\\left(\\dfrac{\\theta_D}{T}\\right)^3$" },
        { label: "$U \\approx 3NkT \\Rightarrow c_V \\to 3R$" },
        { label: "Recupero della legge di Dulong-Petit" },
      ] },
      { label: "Limiti del modello", children: [
        { label: "Solido trattato come continuo isotropo" },
        { label: "$\\theta_D$ varia leggermente con la temperatura" },
      ] },
    ],
  },
});
