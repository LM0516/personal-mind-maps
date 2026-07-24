/* Generated from: Condensazione di Bose-Einstein - il problema dello stato fondamentale */
registerMindMap({
  id: "bec-problema-stato-fondamentale",
  title: "BEC — il problema dello stato fondamentale",
  subject: "Struttura della materia",
  description:
    "Perché l'integrale nel continuo ignora epsilon_0, fallimento sotto T_c e separazione di N_0.",
  tags: [
    "condensazione bose-einstein",
    "stato fondamentale",
    "densità degli stati",
    "temperatura critica",
    "potenziale chimico",
  ],
  root: {
    label: "BEC: stato fondamentale",
    children: [
      {
        label: "Origine fisica",
        children: [
          { label: "Bosoni: no Pauli" },
          { label: "$T\\to 0$: minimizza energia" },
          { label: "Frazione macroscopica in $\\epsilon_0=0$" },
        ],
      },
      {
        label: "Approssimazione continua",
        children: [
          { label: "Somma $\\to$ integrale" },
          { label: "$N=\\int_0^\\infty g(\\epsilon)f^{BE}\\,d\\epsilon$" },
          { label: "$g(\\epsilon)\\propto\\sqrt{\\epsilon}$" },
          { label: "$g(0)=0$" },
          { label: "$\\epsilon_0$ ignorato" },
        ],
      },
      {
        label: "Regimi",
        children: [
          {
            label: "Alte $T$",
            children: [
              { label: "Molti stati eccitati" },
              { label: "Errore trascurabile" },
            ],
          },
          {
            label: "Basse $T$ ($T<T_c$)",
            children: [
              { label: "Integrale satura" },
              { label: "$< N$ particelle" },
              { label: "Continuo fallisce" },
            ],
          },
        ],
      },
      {
        label: "Soluzione",
        children: [
          { label: "Separare $N_0$" },
          { label: "$N = N_0 + \\int_0^\\infty g(\\epsilon)f^{BE}\\,d\\epsilon$" },
          { label: "$N_0$ = condensato" },
          { label: "Macroscopico se $\\mu\\approx 0^-$" },
          { label: "$T_c$ = soglia condensazione" },
        ],
      },
    ],
  },
});
