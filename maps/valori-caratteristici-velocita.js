/* Generated from: Valori caratteristici della velocità */
registerMindMap({
  id: "valori-caratteristici-velocita",
  title: "Valori caratteristici della velocità",
  subject: "Struttura della materia",
  description:
    "Le tre velocità tipiche di Maxwell-Boltzmann, l'ordine crescente e la velocità di gruppo nei cristalli.",
  tags: [
    "maxwell-boltzmann",
    "velocità tipiche",
    "v_rms",
    "equipartizione",
    "velocità di gruppo",
  ],
  root: {
    label: "Velocità caratteristiche",
    children: [
      {
        label: "Origine comune",
        children: [
          { label: "Da Maxwell-Boltzmann" },
          { label: "Dipendono da $T$ e $m$" },
          { label: "$\\propto \\sqrt{\\frac{k_B T}{m}}$" },
        ],
      },
      {
        label: "Più probabile $v_p$",
        children: [
          { label: "Massimo della curva" },
          { label: "$\\frac{df}{dv}=0$" },
          { label: "$v_p=\\sqrt{\\frac{2k_B T}{m}}$" },
        ],
      },
      {
        label: "Media $\\langle v\\rangle$",
        children: [
          { label: "Media aritmetica" },
          { label: "$\\langle v\\rangle=\\int_0^\\infty v f(v)\\,dv$" },
          { label: "$\\langle v\\rangle=\\sqrt{\\frac{8k_B T}{\\pi m}}$" },
          { label: "$=\\sqrt{\\frac{4}{\\pi}}\\,v_p$" },
        ],
      },
      {
        label: "Quadratica media $v_{rms}$",
        children: [
          { label: "$\\sqrt{\\langle v^2\\rangle}$" },
          { label: "$v_{rms}=\\sqrt{\\frac{3k_B T}{m}}$" },
          { label: "$\\langle E_{kin}\\rangle=\\frac{1}{2}m\\langle v^2\\rangle$" },
          { label: "$\\langle E_{kin}\\rangle=\\frac{3}{2}k_B T$" },
        ],
      },
      {
        label: "Confronto",
        children: [
          { label: "$v_p < \\langle v\\rangle < v_{rms}$" },
          { label: "Coda alte velocità" },
          { label: "Asimmetria della curva" },
          { label: "Ordine: $\\sim 10^2$ m/s a 300 K" },
        ],
      },
      {
        label: "Oltre il gas ideale",
        children: [
          { label: "Elettrone nel cristallo" },
          { label: "Velocità di gruppo" },
          { label: "$v_n(k)=\\frac{1}{\\hbar}\\frac{\\partial\\epsilon_n(k)}{\\partial k}$" },
          { label: "Bloch senza urti" },
        ],
      },
    ],
  },
});
