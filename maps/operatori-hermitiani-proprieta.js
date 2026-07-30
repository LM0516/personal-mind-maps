/* Generated from: Operatori hermitiani. Proprietà.md */
registerMindMap({
  id: "operatori-hermitiani-proprieta",
  title: "Operatori hermitiani — proprietà",
  subject: "Meccanica Quantistica",
  description:
    "Aggiunzione, definizione di operatore auto-aggiunto, proprietà della matrice rappresentativa, autovalori reali e autovettori ortogonali, teorema spettrale, commutazione e ruolo delle osservabili.",
  tags: ["aggiunto", "hermitiano", "teorema spettrale", "osservabili", "quantizzazione"],
  root: {
    label: "Operatori hermitiani",
    children: [
      {
        label: "Aggiunzione",
        children: [
          { label: "$|\\psi'\\rangle = \\hat{A}|\\psi\\rangle \\Rightarrow \\langle\\psi'| = \\langle\\psi|\\hat{A}^\\dagger$" },
          { label: "$\\langle\\psi|\\hat{A}^\\dagger|\\varphi\\rangle = \\langle\\varphi|\\hat{A}|\\psi\\rangle^*$" },
          { label: "Forma integrale: $\\int\\Psi^*\\hat{A}\\Phi\\,dx = \\int(\\hat{A}^\\dagger\\Psi)^*\\Phi\\,dx$" },
        ],
      },
      {
        label: "Proprietà algebriche",
        children: [
          { label: "$(\\hat{A}^\\dagger)^\\dagger = \\hat{A}$" },
          { label: "$(\\lambda\\hat{A})^\\dagger = \\lambda^*\\hat{A}^\\dagger$" },
          { label: "$(\\hat{A}\\hat{B})^\\dagger = \\hat{B}^\\dagger\\hat{A}^\\dagger$ (ordine invertito)" },
          {
            label: "In rappresentazione matriciale",
            children: [
              { label: "$A^\\dagger_{mn} = A^*_{nm}$" },
              { label: "Trasposta coniugata: $\\hat{A}^\\dagger \\doteq (A^\\top)^*$" },
            ],
          },
        ],
      },
      {
        label: "Auto-aggiunto (hermitiano)",
        children: [
          { label: "$\\hat{A}^\\dagger = \\hat{A}$" },
          { label: "$\\langle\\psi|\\hat{A}|\\varphi\\rangle = \\langle\\varphi|\\hat{A}|\\psi\\rangle^*$" },
          {
            label: "Matrice rappresentativa",
            children: [
              { label: "$A_{nm} = A^*_{mn}$" },
              { label: "Diagonale reale" },
              { label: "Triangolo sup. = coniugato del riflesso inferiore" },
            ],
          },
        ],
      },
      {
        label: "Esempi",
        children: [
          { label: "$\\hat{x}^\\dagger = \\hat{x}$ (moltiplicativo reale)" },
          { label: "$\\hat{p}^\\dagger = \\hat{p}$ (integrazione per parti)" },
          { label: "$\\langle p\\rangle$ reale: $\\int\\partial_x(\\Psi^*\\Psi)dx = 0$" },
          { label: "$\\hat{H} = \\frac{\\hat{p}^2}{2m} + V(\\hat{x})$ hermitiano" },
        ],
      },
      {
        label: "Teorema autovalori/autovettori",
        children: [
          { label: "Autovalori reali" },
          { label: "Autovettori di autovalori diversi ortogonali" },
          {
            label: "Dimostrazione",
            children: [
              { label: "$\\hat{A}|a'\\rangle = a'|a'\\rangle$" },
              { label: "$\\langle a''|\\hat{A} = (a'')^*\\langle a''|$" },
              { label: "$0 = [a' - (a'')^*]\\langle a''|a'\\rangle$" },
              { label: "$a'=a''$ → realtà; $a'\\neq a''$ → ortogonalità" },
              { label: "Normalizzazione: $\\langle a''|a'\\rangle = \\delta_{a'',a'}$" },
            ],
          },
        ],
      },
      {
        label: "Teorema spettrale",
        children: [
          { label: "Autovettori = base di $\\mathcal{H}$" },
          {
            label: "Spettro discreto",
            children: [
              { label: "$\\hat{A}|\\varphi_n\\rangle = a_n|\\varphi_n\\rangle$, $|\\varphi_n\\rangle\\in\\mathcal{H}$" },
              { label: "$\\langle\\varphi_n|\\varphi_m\\rangle = \\delta_{nm}$" },
            ],
          },
          {
            label: "Spettro continuo",
            children: [
              { label: "$|\\varphi_a\\rangle \\notin \\mathcal{H}$, $a\\in\\mathbb{R}$" },
              { label: "$\\langle\\varphi_a|\\varphi_{a'}\\rangle = \\delta(a-a')$" },
              { label: "$\\langle\\varphi_a|\\varphi_n\\rangle = 0$" },
            ],
          },
          { label: "$|\\psi\\rangle = \\sum_n c_n|\\varphi_n\\rangle + \\int c(a)|\\varphi_a\\rangle da$" },
          { label: "$c_n = \\langle\\varphi_n|\\psi\\rangle$, $c(a) = \\langle\\varphi_a|\\psi\\rangle$" },
        ],
      },
      {
        label: "Commutazione e basi comuni",
        children: [
          { label: "Commutano $\\iff$ base di autostati comune" },
          { label: "$[\\hat{x},\\hat{p}] = i\\hbar \\neq 0$ → nessun autostato comune" },
          { label: "Controparte formale dell'indeterminazione" },
          { label: "$\\hat{H}$ commuta con $\\hat{A},\\hat{B}$ non commutanti → spettro degenere" },
        ],
      },
      {
        label: "Perché le osservabili sono hermitiane",
        children: [
          { label: "Autovalori reali = valori misurati" },
          { label: "Completezza: $1 = \\sum_n |c_n|^2$" },
          { label: "$|c_n|^2$ = probabilità dell'autovalore $a_n$" },
          { label: "Secondo postulato: $A \\to \\hat{A}$ auto-aggiunto (osservabile)" },
        ],
      },
      {
        label: "Quantizzazione",
        children: [
          { label: "$(\\hat{x}\\hat{p})^\\dagger = \\hat{p}\\hat{x} \\neq \\hat{x}\\hat{p}$" },
          { label: "Simmetrizzazione: $xp \\to \\frac{\\hat{x}\\hat{p}+\\hat{p}\\hat{x}}{2}$" },
          { label: "Auto-aggiunta e corretto limite classico" },
        ],
      },
      {
        label: "Stati a misura certa",
        children: [
          { label: "Scarto quadratico medio nullo" },
          { label: "Hermiticità → $\\int|(\\hat{A}-\\langle\\hat{A}\\rangle)\\psi|^2 dx$" },
          { label: "Annullarlo impone $(\\hat{A}-\\langle\\hat{A}\\rangle)\\psi = 0$" },
          { label: "Equazione agli autovalori $\\hat{A}\\psi_a = a\\,\\psi_a$" },
        ],
      },
    ],
  },
});
