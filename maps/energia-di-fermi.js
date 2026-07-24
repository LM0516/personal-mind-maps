/* Generated from: Energia di Fermi - calcolo e significato fisico */
registerMindMap({
  id: "energia-di-fermi",
  title: "Energia di Fermi — calcolo e significato",
  subject: "Struttura della materia",
  description:
    "Definizione, significato via Pauli, calcolo nel modello di Sommerfeld e degenerazione dei metalli.",
  tags: [
    "energia di fermi",
    "sommerfeld",
    "densità degli stati",
    "temperatura di fermi",
    "degenerazione",
  ],
  root: {
    label: "Energia di Fermi $\\epsilon_F$",
    children: [
      {
        label: "Definizione",
        children: [
          { label: "$\\epsilon_F = \\mu(T=0)$" },
          { label: "Livello più alto occupato" },
        ],
      },
      {
        label: "Significato",
        children: [
          { label: "Principio di Pauli" },
          { label: "No collasso nel fondamentale" },
          { label: "Riempimento dal basso" },
          { label: "$T=0$: gradino perfetto" },
          { label: "$f=1$ sotto, $f=0$ sopra $\\epsilon_F$" },
        ],
      },
      {
        label: "Calcolo (Sommerfeld)",
        children: [
          { label: "Gas elettroni liberi, spin $1/2$" },
          { label: "$g(\\epsilon)=\\frac{V(2m_e)^{3/2}}{2\\pi^2\\hbar^3}\\sqrt{\\epsilon}$" },
          { label: "$N=\\int_0^{\\epsilon_F} g(\\epsilon)\\,d\\epsilon$" },
          { label: "$\\int\\sqrt{\\epsilon}=\\frac{2}{3}\\epsilon^{3/2}$" },
          { label: "$\\epsilon_F = \\frac{\\hbar^2}{2m_e}(3\\pi^2\\rho)^{2/3}$" },
          { label: "$\\rho = N/V$" },
        ],
      },
      {
        label: "Degenerazione",
        children: [
          {
            label: "Metalli",
            children: [
              { label: "$\\rho \\approx 10^{29}\\,\\mathrm{m}^{-3}$" },
              { label: "$\\epsilon_F \\approx$ pochi eV (~3 eV)" },
            ],
          },
          {
            label: "Temperatura di Fermi",
            children: [
              { label: "$T_F = \\epsilon_F/k_B$" },
              { label: "$T_F \\sim 10^4$-$10^5$ K" },
            ],
          },
          {
            label: "A $T$ ambiente",
            children: [
              { label: "$T \\ll T_F$" },
              { label: "Fortemente degenere" },
              { label: "Quasi gradino" },
              { label: "Solo elettroni vicino a $\\epsilon_F$ eccitati" },
            ],
          },
        ],
      },
    ],
  },
});
