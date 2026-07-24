/* Generated from: Frazione di particelle nel ground state (BEC) */
registerMindMap({
  id: "bec-frazione-ground-state",
  title: "Frazione di particelle nel ground state (BEC)",
  subject: "Struttura della materia",
  description:
    "Separazione N0 + N_exc, legge T^3/2 della frazione condensata e andamento con la temperatura.",
  tags: [
    "condensazione bose-einstein",
    "frazione condensata",
    "ground state",
    "temperatura critica",
  ],
  root: {
    label: "Frazione nel ground state",
    children: [
      {
        label: "Perché serve",
        children: [
          { label: "$g(\\epsilon)\\propto\\sqrt{\\epsilon}$, $g(0)=0$" },
          { label: "Integrale ignora $\\epsilon_0$" },
          { label: "$N = N_0(T) + N_{exc}(T)$" },
        ],
      },
      {
        label: "Legge della frazione",
        children: [
          { label: "$\\mu \\approx 0$ sotto $T_c$" },
          { label: "$\\frac{N_0}{N}=1-(T/T_c)^{3/2}$" },
        ],
      },
      {
        label: "Andamento con $T$",
        children: [
          { label: "$T=0$: $N_0=N$ (frazione 1)" },
          { label: "$0<T<T_c$: cala come $T^{3/2}$" },
          { label: "$T=T_c$: $N_0=0$" },
          { label: "Sopra $T_c$: gas standard" },
        ],
      },
      {
        label: "Origine di $T_c$",
        children: [
          { label: "Stati eccitati saturano" },
          { label: "$k_B T_c \\simeq 6.6\\,\\frac{\\hbar^2}{2m}n^{2/3}$" },
          { label: "Dipende da $n$ e $m$" },
        ],
      },
    ],
  },
});
