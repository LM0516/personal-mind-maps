/* Generated from: Rappresentazioni matriciali degli operatori. Operatori hermitiani. Diagonalizzazione di matrice.md */
registerMindMap({
  id: "rappresentazioni-matriciali-operatori-hermitiani",
  title: "Rappresentazioni matriciali degli operatori — operatori hermitiani e diagonalizzazione",
  subject: "Meccanica Quantistica",
  description:
    "Dagli operatori lineari alla loro matrice su una base, aggiunzione e hermiticità, teoremi su autovalori/autovettori e teorema spettrale, fino alla diagonalizzazione in dimensione finita.",
  tags: ["operatori lineari", "rappresentazione matriciale", "aggiunto", "operatori hermitiani", "teorema spettrale", "diagonalizzazione"],
  root: {
    label: "Operatori: matrici, hermiticità, diagonalizzazione",
    children: [
      {
        label: "Operatore lineare",
        children: [
          { label: "$\\hat{A}:\\mathcal{H}\\to\\mathcal{H}$" },
          { label: "$\\hat{A}(\\lambda_1|\\psi_1\\rangle+\\lambda_2|\\psi_2\\rangle)=\\lambda_1\\hat{A}|\\psi_1\\rangle+\\lambda_2\\hat{A}|\\psi_2\\rangle$" },
          {
            label: "Esempi in $L^2(\\mathbb{R})$",
            children: [
              { label: "$\\hat{x}:\\psi\\mapsto x\\psi$" },
              { label: "$\\hat{p}:\\psi\\mapsto -i\\hbar\\partial_x\\psi$" },
              { label: "$\\hat{H}:\\psi\\mapsto -\\frac{\\hbar^2}{2m}\\nabla^2\\psi+V\\psi$" },
            ],
          },
          { label: "Prodotto = applicazione successiva" },
          { label: "Elemento di matrice $\\langle\\varphi|\\hat{A}|\\psi\\rangle$: lineare in ket, anti-lineare in bra" },
        ],
      },
      {
        label: "Rappresentazione matriciale",
        children: [
          { label: "Doppia relazione di completezza $\\sum_n|n\\rangle\\langle n|$" },
          { label: "$\\hat{A}=\\sum_{n,m}\\langle n|\\hat{A}|m\\rangle\\,|n\\rangle\\langle m|$" },
          { label: "$\\hat{A}\\doteq (A_{nm})=\\langle n|\\hat{A}|m\\rangle$" },
          { label: "$\\doteq$: vale solo scelta una base (Sakurai)" },
          {
            label: "Ket, bra, prodotti",
            children: [
              { label: "Ket → colonna $\\langle n|\\varphi\\rangle$" },
              { label: "Bra → riga $\\langle n|\\psi\\rangle^*$" },
              { label: "Il ket non è il vettore colonna" },
              { label: "$\\langle\\psi|\\varphi\\rangle$ = righe per colonne" },
              { label: "$\\langle m|\\psi\\rangle=\\sum_n A_{mn}\\varphi_n$" },
            ],
          },
        ],
      },
      {
        label: "Operazioni sugli operatori",
        children: [
          { label: "Somma e prodotto definiti puntualmente" },
          {
            label: "Funzioni di operatori",
            children: [
              { label: "Solo via serie di Taylor" },
              { label: "Sì $e^{\\hat{A}}$, no $\\sqrt{\\hat{A}}$" },
            ],
          },
          {
            label: "Commutatore",
            children: [
              { label: "$[\\hat{A},\\hat{B}]=\\hat{A}\\hat{B}-\\hat{B}\\hat{A}$" },
              { label: "$[\\hat{x},\\hat{p}]=i\\hbar$" },
              { label: "$[AC,B]=A[C,B]+[A,B]C$" },
              { label: "$[\\hat{x}^n,\\hat{p}]=i\\hbar\\,n\\,\\hat{x}^{n-1}$" },
              { label: "$[f(\\hat{x}),\\hat{p}]=i\\hbar f'(\\hat{x})$" },
            ],
          },
        ],
      },
      {
        label: "Aggiunzione",
        children: [
          { label: "$|\\psi'\\rangle=\\hat{A}|\\psi\\rangle \\Rightarrow \\langle\\psi'|=\\langle\\psi|\\hat{A}^\\dagger$" },
          { label: "$\\langle\\psi|\\hat{A}^\\dagger|\\varphi\\rangle=\\langle\\varphi|\\hat{A}|\\psi\\rangle^*$" },
          {
            label: "Proprietà",
            children: [
              { label: "$(\\hat{A}^\\dagger)^\\dagger=\\hat{A}$" },
              { label: "$(\\lambda\\hat{A})^\\dagger=\\lambda^*\\hat{A}^\\dagger$" },
              { label: "$(\\hat{A}\\hat{B})^\\dagger=\\hat{B}^\\dagger\\hat{A}^\\dagger$" },
            ],
          },
          { label: "In matrice: trasposta coniugata $\\hat{A}^\\dagger\\doteq (A^\\top)^*$" },
        ],
      },
      {
        label: "Operatori auto-aggiunti (hermitiani)",
        children: [
          { label: "$\\hat{A}^\\dagger=\\hat{A}$, cioè $\\langle\\psi|\\hat{A}|\\varphi\\rangle=\\langle\\varphi|\\hat{A}|\\psi\\rangle^*$" },
          { label: "Matrice: $A_{nm}=A^*_{mn}$" },
          { label: "Diagonale reale $A_{nn}=A^*_{nn}$" },
          { label: "Triangolo sup. = coniugato del riflesso inferiore" },
          {
            label: "Esempi",
            children: [
              { label: "$\\hat{x}$: $\\int\\varphi^* x\\psi\\,dx=\\int(x\\varphi)^*\\psi\\,dx$" },
              { label: "$\\hat{p}$: integrazione per parti" },
            ],
          },
        ],
      },
      {
        label: "Teorema: autovalori e autovettori",
        children: [
          { label: "Autovalori reali" },
          { label: "Autovettori con autovalori diversi ortogonali" },
          {
            label: "Dimostrazione",
            children: [
              { label: "$\\hat{A}|a'\\rangle=a'|a'\\rangle$ e $\\langle a''|\\hat{A}=(a'')^*\\langle a''|$" },
              { label: "$0=[a'-(a'')^*]\\langle a''|a'\\rangle$" },
              { label: "$a'=a''$ → realtà" },
              { label: "$a'\\neq a''$ → ortogonalità" },
              { label: "Normalizzazione: $\\langle a''|a'\\rangle=\\delta_{a'',a'}$" },
            ],
          },
        ],
      },
      {
        label: "Teorema spettrale",
        children: [
          { label: "Gli autovettori formano una base di $\\mathcal{H}$" },
          {
            label: "Spettro discreto",
            children: [
              { label: "$|\\varphi_n\\rangle\\in\\mathcal{H}$, $\\langle\\varphi_n|\\varphi_m\\rangle=\\delta_{nm}$" },
            ],
          },
          {
            label: "Spettro continuo",
            children: [
              { label: "$|\\varphi_a\\rangle\\notin\\mathcal{H}$, $\\langle\\varphi_a|\\varphi_{a'}\\rangle=\\delta(a-a')$" },
              { label: "$\\langle\\varphi_a|\\varphi_n\\rangle=0$" },
            ],
          },
          { label: "$|\\psi\\rangle=\\sum_n c_n|\\varphi_n\\rangle+\\int c(a)|\\varphi_a\\rangle da$" },
          { label: "Si scrive solo la somma, sottinteso l'integrale" },
        ],
      },
      {
        label: "Perché le osservabili sono hermitiane",
        children: [
          { label: "Misure = numeri reali" },
          { label: "Autofunzioni = base" },
          { label: "$1=\\langle\\psi|\\psi\\rangle=\\sum_n|c_n|^2$" },
          { label: "$|c_n|^2$ = probabilità" },
          { label: "Indeterminazione: si conosce solo la probabilità" },
        ],
      },
      {
        label: "Diagonalizzazione (dim. finita)",
        children: [
          { label: "Base degli autovettori incognita → usare base nota $|j\\rangle$" },
          { label: "$\\sum_i\\langle j|\\hat{A}|i\\rangle\\langle i|a\\rangle=a\\langle j|a\\rangle$" },
          { label: "$(A_M-a\\mathbb{I})v=0$, $v_i=\\langle i|a\\rangle$" },
          { label: "Equazione secolare $\\det(A_M-a\\mathbb{I})=0$" },
          { label: "$n$ autovalori (non tutti distinti) e $n$ autovettori" },
        ],
      },
    ],
  },
});
