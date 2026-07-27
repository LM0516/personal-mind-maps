/* Generated from: Perché l'eq. di Schrodinger è del I ordine nel tempo e II nello spazio? Conseguenze */
registerMindMap({
  id: "ordini-derivazione-schrodinger",
  title: "Ordini di derivazione dell'eq. di Schrödinger",
  subject: "Meccanica Quantistica",
  description:
    "Perché Schrödinger è del I ordine nel tempo e del II nello spazio, e quali conseguenze ne discendono.",
  tags: [
    "equazione di Schrödinger",
    "relazione di dispersione",
    "operatore di evoluzione",
  ],
  root: {
    label: "I ordine nel tempo, II nello spazio",
    children: [
      {
        label: "Origine: relazione di dispersione",
        children: [
          { label: "Particella libera non relativistica" },
          { label: "$E = \\dfrac{p^2}{2m}$" },
          { label: "$E$ lineare, $p$ al quadrato" },
          { label: "Onde piane $e^{\\frac{i}{\\hbar}(px - Et)}$" },
        ],
      },
      {
        label: "Corrispondenza derivate ↔ grandezze",
        children: [
          { label: "Un fattore $E$ → una derivata temporale: $i\\hbar\\partial_t$" },
          {
            label:
              "Un fattore $p^2$ → due derivate spaziali: $-\\dfrac{\\hbar^2}{2m}\\partial_x^2$",
          },
          {
            label: "$i\\hbar\\partial_t\\Psi = -\\dfrac{\\hbar^2}{2m}\\partial_x^2\\Psi$",
          },
        ],
      },
      {
        label: "Conseguenze strutturali",
        children: [
          {
            label: "Non relativistica",
            children: [
              { label: "Tempo e spazio con ordini diversi" },
              { label: "Non covariante" },
            ],
          },
          {
            label: "Lineare in $\\Psi$",
            children: [{ label: "Principio di sovrapposizione" }],
          },
          {
            label: "Compare $i$",
            children: [
              { label: "Diversa da trasporto, onde, calore, Laplace (reali)" },
            ],
          },
        ],
      },
      {
        label: "Conseguenze sull'evoluzione",
        children: [
          {
            label: "Basta una sola condizione iniziale $|\\psi(t_0)\\rangle$",
            children: [
              { label: "II ordine richiederebbe anche $\\partial_t\\psi(t_0)$" },
            ],
          },
          {
            label: "Operatore di evoluzione $\\hat{U}(t,t_0)$",
            children: [
              { label: "$|\\psi(t)\\rangle = \\hat{U}(t,t_0)|\\psi(t_0)\\rangle$" },
              { label: "$i\\hbar\\partial_t|\\psi(t)\\rangle = \\hat{H}(t)|\\psi(t)\\rangle$" },
              { label: "Postulabile grazie a I ordine + linearità" },
            ],
          },
          { label: "Evoluzione completamente determinata" },
        ],
      },
    ],
  },
});
