/* Generated from: Ortoelio e Paraelio - interpretazione fisica.md */
registerMindMap({
  id: "ortoelio-paraelio",
  title: "Ortoelio e Paraelio — interpretazione fisica",
  subject: "Struttura della Materia",
  description: "Simmetria di scambio, buca di Fermi, integrale di scambio e spettri disgiunti dell'elio.",
  tags: ["elio", "pauli", "spin", "integrale di scambio", "spettroscopia"],
  root: {
    label: "Ortoelio e Paraelio",
    children: [
      {
        label: "Origine quantistica",
        children: [
          { label: "2 elettroni = fermioni" },
          { label: "$\\Psi$ totale antisimmetrica (scambio)" },
          { label: "$\\Psi$ = spaziale $\\times$ spin" },
          { label: "Principio di Pauli + indistinguibilità" },
        ],
      },
      {
        label: "Paraelio",
        children: [
          { label: "Singoletto $S=0$" },
          { label: "Spin antisimmetrico $\\Rightarrow$ spaziale simmetrica" },
          { label: "Stato fondamentale $1s^2$ (solo Paraelio)" },
        ],
      },
      {
        label: "Ortoelio",
        children: [
          { label: "Tripletto $S=1$" },
          { label: "Spin simmetrico $\\Rightarrow$ spaziale antisimmetrica" },
        ],
      },
      {
        label: "Energia (stati eccitati)",
        children: [
          { label: "Ortoelio < Paraelio" },
          {
            label: "Perché?",
            children: [
              { label: "$\\Psi$ antisimmetrica si annulla per $r_1 \\approx r_2$" },
              { label: "Buca di Fermi (elettroni distanti)" },
              { label: "Minore repulsione coulombiana $\\Rightarrow$ E minore" },
            ],
          },
          {
            label: "$E = E^{(0)} + J \\pm K$",
            children: [
              { label: "$+$ Paraelio, $-$ Ortoelio" },
              { label: "$K$ = integrale di scambio (quantistico)" },
              { label: "Dipende da spin via simmetria di Pauli" },
            ],
          },
        ],
      },
      {
        label: "Spettroscopia",
        children: [
          { label: "Regola di selezione $\\Delta S = 0$ (transizioni proibite)" },
          { label: "Spettri disgiunti $\\Rightarrow$ \"due gas\"" },
          { label: "Gap ~20 eV (fondamentale→eccitato, UV estremo)" },
        ],
      },
    ],
  },
});
