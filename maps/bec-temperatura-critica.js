/* Generated from: Temperatura critica della condensazione di Bose-Einstein */
registerMindMap({
  id: "bec-temperatura-critica",
  title: "Temperatura critica della BEC",
  subject: "Struttura della materia",
  description:
    "Derivazione di T_c, frazione condensata N_0(T), esempio elio-4 e natura quantistica del fenomeno.",
  tags: [
    "condensazione bose-einstein",
    "temperatura critica",
    "elio-4",
    "superfluidità",
    "degenerazione",
  ],
  root: {
    label: "Temperatura critica $T_c$",
    children: [
      {
        label: "Significato",
        children: [
          { label: "Soglia della condensazione" },
          { label: "Frazione macroscopica in $\\epsilon_0=0$" },
          { label: "Continuo fallisce sotto $T_c$" },
        ],
      },
      {
        label: "Derivazione",
        children: [
          { label: "Impone $\\mu = 0$" },
          { label: "$N=\\int_0^\\infty g(\\epsilon)\\frac{1}{e^{\\beta_c\\epsilon}-1}d\\epsilon$" },
          { label: "Integrale $\\to \\zeta(3/2)$" },
          { label: "$k_B T_c \\simeq 6.6\\,\\frac{\\hbar^2}{2m}n^{2/3}$" },
        ],
      },
      {
        label: "Dipendenze",
        children: [
          { label: "$\\propto n^{2/3}$ (densità)" },
          { label: "$\\propto 1/m$ (masse leggere)" },
        ],
      },
      {
        label: "Frazione condensata",
        children: [
          { label: "$\\mu \\approx 0^-$ sotto $T_c$" },
          { label: "$N_0(T)=N[1-(T/T_c)^{3/2}]$" },
          { label: "$T=0$: $N_0=N$" },
          { label: "$T\\to T_c$: $N_0\\to 0$" },
        ],
      },
      {
        label: "Esempio: elio-4",
        children: [
          { label: "Bosone spin nullo" },
          { label: "Teorico $T_c\\simeq 3.1$ K" },
          { label: "Sperimentale $T_\\lambda = 2.17$ K" },
          { label: "Scarto: interazioni interatomiche" },
        ],
      },
      {
        label: "Natura quantistica",
        children: [
          { label: "Effetto di degenerazione" },
          { label: "Boltzmann: collasso a ~$10^{-10}$ K" },
          { label: "BEC a ordine Kelvin" },
          { label: "Onde sovrapposte macroscopicamente" },
        ],
      },
    ],
  },
});
