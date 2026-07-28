/* Generated from: Commutatore [x,p] - derivazione e significato fisico.md */
registerMindMap({
  id: "commutatore-x-p",
  title: "Commutatore $[\\hat{x},\\hat{p}] = i\\hbar$ — derivazione e significato fisico",
  subject: "Meccanica Quantistica",
  description:
    "Definizione di commutatore, derivazione di $[\\hat{x},\\hat{p}]=i\\hbar$ nelle due rappresentazioni, proprietà algebriche e legame con l'incompatibilità di posizione e momento.",
  tags: ["commutatore", "osservabili incompatibili", "indeterminazione", "rappresentazioni"],
  root: {
    label: "$[\\hat{x},\\hat{p}] = i\\hbar$",
    children: [
      {
        label: "Definizione",
        children: [
          { label: "$[\\hat{A},\\hat{B}] = \\hat{A}\\hat{B} - \\hat{B}\\hat{A}$" },
          { label: "È esso stesso un operatore" },
          { label: "L'ordine degli operatori conta" },
          { label: "Non-commutatività: MQ vs classica" },
        ],
      },
      {
        label: "Derivazione (spazio coordinate)",
        children: [
          { label: "$\\hat{p} = -i\\hbar\\partial_x$, $\\hat{x}$ moltiplicativo" },
          { label: "Agire su $\\Psi(x)$" },
          { label: "Derivata del prodotto $x\\Psi$" },
          { label: "$[\\hat{x},\\hat{p}]\\Psi = i\\hbar\\Psi$" },
          { label: "Valido $\\forall \\Psi$ → identità tra operatori" },
        ],
      },
      {
        label: "Indipendenza dalla rappresentazione",
        children: [
          { label: "Spazio momenti: $\\hat{x} = i\\hbar\\partial_p$, $\\hat{p} = p$" },
          { label: "$i\\hbar\\partial_p(p\\Phi) - p\\,i\\hbar\\partial_p\\Phi = i\\hbar\\Phi$" },
          { label: "Stesso valore in entrambe" },
          { label: "Proprietà intrinseca degli operatori" },
        ],
      },
      {
        label: "Proprietà algebriche",
        children: [
          { label: "$[AC,B] = A[C,B] + [A,B]C$" },
          { label: "$[A,BC] = [A,B]C + B[A,C]$" },
          { label: "$[\\hat{x}^2,\\hat{p}] = 2i\\hbar\\hat{x}$" },
          { label: "$[\\hat{x}^n,\\hat{p}] = i\\hbar\\,n\\,\\hat{x}^{n-1}$" },
          { label: "$[f(\\hat{x}),\\hat{p}] = i\\hbar f'(\\hat{x})$" },
          { label: "Agisce come una derivata" },
        ],
      },
      {
        label: "Significato fisico",
        children: [
          { label: "Commutatore $\\neq 0$ → osservabili incompatibili" },
          {
            label: "Teorema",
            children: [
              { label: "Hermitiani: base comune $\\iff$ commutano" },
              { label: "$\\hat{x},\\hat{p}$: nessuna base comune" },
            ],
          },
          { label: "Nessuno stato autostato di posizione e momento" },
          { label: "Non determinabili entrambi con precisione arbitraria" },
        ],
      },
      {
        label: "Conseguenza sulle misure",
        children: [
          { label: "L'ordine delle misure conta" },
          { label: "1ª misura proietta su suo autostato" },
          { label: "2ª misura ridistribuisce sui propri autostati" },
          { label: "$P(b_k) = |\\langle e'_k|e_i\\rangle|^2$" },
          { label: "Ripetere la 1ª non ridà il risultato certo" },
          { label: "Controparte formale del principio di indeterminazione" },
        ],
      },
    ],
  },
});
