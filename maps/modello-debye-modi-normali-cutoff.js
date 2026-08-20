/* Generated from: Modello di Debye - modi normali e frequenza di cut-off */
registerMindMap({
  id: "modello-debye-modi-normali-cutoff",
  title: "Modello di Debye — modi normali e frequenza di cut-off",
  subject: "Fisica III",
  description: "Solido come continuo elastico: densità dei modi, frequenza di Debye e calore specifico.",
  tags: ["Debye", "calore specifico", "solidi", "modi normali"],
  root: {
    label: "Modello di Debye (1912)",
    children: [
      { label: "Idea di base", children: [
        { label: "Vibrazioni atomiche correlate (vs Einstein: oscillatori indipendenti, stessa frequenza)" },
        { label: "Solido = continuo elastico" },
        { label: "Cubo di lato $L$: onde elastiche stazionarie (sonore)" },
        { label: "Valido se $\\lambda \\gg$ distanza interatomica" },
      ] },
      { label: "Modi normali", children: [
        { label: "Approccio alla Rayleigh-Jeans (corpo nero)" },
        { label: "Velocità media del suono", children: [
          { label: "$\\dfrac{1}{\\langle v_s\\rangle^3} = \\dfrac{1}{v_l^3} + \\dfrac{2}{v_t^3}$" },
          { label: "Fattore 2: due polarizzazioni trasversali" },
        ] },
        { label: "Densità dei modi", children: [
          { label: "$G(\\nu)\\,d\\nu = \\dfrac{4\\pi V}{\\langle v_s\\rangle^3}\\nu^2 d\\nu$" },
          { label: "Ipotesi lineare $\\omega = k v_s$" },
        ] },
      ] },
      { label: "Frequenza di cut-off", children: [
        { label: "Gradi di libertà finiti: $3N$ (vs infiniti modi del campo EM)" },
        { label: "Condizione: $\\int_0^{\\nu_D} G(\\nu)d\\nu = 3N$" },
        { label: "$\\nu_D^3 = \\dfrac{9N}{4\\pi V}\\langle v_s\\rangle^3 = \\dfrac{9n}{4\\pi}\\langle v_s\\rangle^3$" },
        { label: "$n = N/V$ densità di atomi" },
        { label: "Temperatura di Debye: $\\theta_D = \\dfrac{h\\nu_D}{k}$ (caratteristica del materiale)" },
      ] },
      { label: "Risultati", children: [
        { label: "$T \\gg \\theta_D$: Dulong-Petit, $c_V = 3R$" },
        { label: "$T \\ll \\theta_D$: $c_V \\propto T^3$" },
        { label: "Accordo sperimentale (smentisce il decadimento esponenziale di Einstein)" },
      ] },
      { label: "Limiti del modello", children: [
        { label: "Continuo elastico perfetto: idealizzazione" },
        { label: "$\\theta_D$ non rigorosamente costante: lieve dipendenza da $T$" },
        { label: "Densità dei modi non esattamente parabolica su tutto lo spettro" },
      ] },
    ],
  },
});
