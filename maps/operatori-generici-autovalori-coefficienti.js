/* Generated from: Operatori generici, eq. agli autovalori, interpretazione dei coefficienti dell'espansione della psi, valori misurati.md */
registerMindMap({
  id: "operatori-generici-autovalori-coefficienti",
  title:
    "Operatori generici, equazione agli autovalori e interpretazione dei coefficienti",
  subject: "Meccanica Quantistica",
  description:
    "Dalla promozione delle osservabili classiche a operatori auto-aggiunti fino all'equazione agli autovalori, al collasso della funzione d'onda e ai postulati della MQ.",
  tags: [
    "osservabili",
    "simmetrizzazione",
    "equazione agli autovalori",
    "collasso",
    "postulati",
  ],
  root: {
    label: "Osservabili, autovalori e misura",
    children: [
      {
        label: "Promozione a operatore",
        children: [
          { label: "$A(\\vec{x},\\vec{p}) \\to \\hat{A}(\\hat{x},\\hat{p})$" },
          { label: "Problema: $[\\hat{x},\\hat{p}] = i\\hbar \\neq 0$" },
          {
            label: "Ordine dei fattori conta",
            children: [
              { label: "$(\\hat{x}\\hat{p})^\\dagger = \\hat{p}\\hat{x} \\neq \\hat{x}\\hat{p}$" },
              { label: "$\\hat{x}\\hat{p}$ non hermitiano → inaccettabile" },
            ],
          },
          {
            label: "Simmetrizzazione",
            children: [
              { label: "$xp \\to \\frac{\\hat{x}\\hat{p} + \\hat{p}\\hat{x}}{2}$" },
              { label: "Auto-aggiunta" },
              { label: "Coincide con $xp$ nel limite classico" },
            ],
          },
          { label: "Esempio: $\\hat{H} = \\frac{\\hat{p}^2}{2m} + V(\\hat{x})$" },
        ],
      },
      {
        label: "Misura e dispersione",
        children: [
          { label: "Stato descritto da $\\psi(\\vec{x})$ (e da $\\tilde\\psi(\\vec{p})$)" },
          {
            label: "Molti sistemi nello stesso stato",
            children: [
              { label: "Non si ottiene lo stesso valore" },
              { label: "Dispersione $\\gg$ errori sperimentali" },
            ],
          },
          {
            label: "Valore di aspettazione",
            children: [
              { label: "$\\langle \\hat{A}\\rangle = \\int \\psi^*\\,\\hat{A}\\,\\psi\\,dx$" },
              { label: "$\\frac{1}{N}\\sum_n a_n \\sim \\langle\\hat{A}\\rangle$" },
            ],
          },
          {
            label: "Varianza",
            children: [
              { label: "$\\Delta\\hat{A} = \\hat{A} - \\langle\\hat{A}\\rangle$" },
              { label: "$\\mathrm{SQM} = \\int \\psi^*(\\hat{A}-\\langle\\hat{A}\\rangle)^2\\psi\\,dx$" },
            ],
          },
        ],
      },
      {
        label: "Equazione agli autovalori",
        children: [
          { label: "Domanda: stati con misura sempre uguale? $\\mathrm{SQM}=0$" },
          {
            label: "Derivazione",
            children: [
              { label: "$\\hat{A}$ hermitiano → $\\int |(\\hat{A}-\\langle\\hat{A}\\rangle)\\psi|^2 dx$" },
              { label: "Annullarlo impone $(\\hat{A}-\\langle\\hat{A}\\rangle)\\psi = 0$" },
              { label: "$\\hat{A}\\psi_a = a\\,\\psi_a$, con $a = \\langle\\hat{A}\\rangle$" },
            ],
          },
          { label: "Non ancora provato che gli $a$ siano gli unici valori" },
          { label: "Esempio: $\\hat{H}\\varphi_E = E\\varphi_E$ (V indip. da t)" },
        ],
      },
      {
        label: "Riproducibilità e collasso",
        children: [
          {
            label: "Due misure a $t$ e $t+\\Delta t$",
            children: [
              { label: "Stesso risultato $a_j$: nessun tempo per evolvere" },
              { label: "Riproducibilità in piccolo" },
            ],
          },
          {
            label: "Proiezione sull'autostato",
            children: [
              { label: "Dopo la misura lo stato è $\\psi_{a_j}$" },
              { label: "Istantanea (relatività non considerata)" },
            ],
          },
          {
            label: "Conclusione",
            children: [
              { label: "Soli risultati possibili = autovalori" },
              { label: "Se $\\psi = \\psi_{a_j}$: risultato certo" },
              { label: "Altrimenti precipita su un $\\psi_{a_j}$ imprevedibile" },
            ],
          },
        ],
      },
      {
        label: "Coefficienti dell'espansione",
        children: [
          { label: "Prevedibile solo la probabilità dell'autovalore" },
          { label: "$\\psi = \\sum_n c_n\\,\\psi_{a_n}$ (sovrapposizione ampiezze)" },
          {
            label: "Normalizzazione",
            children: [
              { label: "$\\int\\psi^*\\psi\\,dx = \\sum_i |c_i|^2 = 1$" },
              { label: "Usa ortogonalità: $\\delta_{a_i a_j}$" },
            ],
          },
          { label: "$|c_i|^2$ = probabilità di ottenere $a_i$" },
          { label: "$c_j = \\int \\psi_{a_j}^*\\,\\psi\\,dx$ (proiezione)" },
          {
            label: "Requisiti di coerenza",
            children: [
              { label: "Autovalori $a_i$ reali" },
              { label: "Autovettori ortogonali" },
              { label: "→ operatori auto-aggiunti in spazi di Hilbert" },
            ],
          },
        ],
      },
      {
        label: "I postulati",
        children: [
          { label: "1° — stato = ket $|\\psi\\rangle$ in spazio di Hilbert" },
          { label: "2° — a ogni $A$ un operatore auto-aggiunto (osservabile)" },
          { label: "3° — risultati possibili = autovalori di $\\hat{A}$" },
          {
            label: "4° — probabilità (spettro discreto non degenere)",
            children: [
              { label: "$P(a_n) = |\\langle \\psi_{a_n}|\\psi\\rangle|^2$" },
              { label: "$|\\psi_{a_n}\\rangle$ normalizzato" },
            ],
          },
          { label: "5° — dopo misura $a_n$ lo stato è $|\\psi_{a_n}\\rangle$" },
          { label: "6° — $i\\hbar\\,\\partial_t|\\psi(t)\\rangle = \\hat{H}(t)|\\psi(t)\\rangle$" },
        ],
      },
    ],
  },
});
