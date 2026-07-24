/* Generated from: Molecola H2+ - impostazione del problema.md */
registerMindMap({
  id: "molecola-h2-piu-impostazione",
  title: "Molecola H2+ — impostazione del problema",
  subject: "Struttura della Materia",
  description: "Sistema più semplice della fisica molecolare: Hamiltoniana, geometria e simmetrie di H2+.",
  tags: ["molecole", "idrogeno", "hamiltoniana", "simmetrie", "MO-LCAO"],
  root: {
    label: "$H_2^+$",
    children: [
      {
        label: "Sistema",
        children: [
          { label: "Più semplice della fisica molecolare" },
          { label: "2 nuclei identici (protoni)" },
          { label: "1 solo elettrone" },
        ],
      },
      {
        label: "Nuclei fissi",
        children: [
          { label: "Massa nucleare ≫ elettronica" },
          { label: "$R$ = parametro fisso" },
          { label: "Repulsione nucleo-nucleo = costante" },
        ],
      },
      {
        label: "Geometria",
        children: [
          { label: "Origine nel punto medio dei nuclei" },
          { label: "Nucleo $A$ in $\\mathbf{R}/2$, $B$ in $-\\mathbf{R}/2$" },
          { label: "$r_A = |\\mathbf{r} - \\mathbf{R}/2|$" },
          { label: "$r_B = |\\mathbf{r} + \\mathbf{R}/2|$" },
        ],
      },
      {
        label: "Hamiltoniana (u.a.)",
        children: [
          { label: "$\\hat{H} = -\\tfrac{1}{2}\\nabla^2 - \\tfrac{1}{r_A} - \\tfrac{1}{r_B} + \\tfrac{1}{R}$" },
          { label: "$-\\tfrac{1}{2}\\nabla^2$: energia cinetica $e^-$" },
          { label: "$-1/r_A,\\,-1/r_B$: attrazione $e^-$–nuclei" },
          { label: "$1/R$: repulsione protoni (costante)" },
        ],
      },
      {
        label: "Simmetrie",
        children: [
          {
            label: "Inversione (parità)",
            children: [
              { label: "Molecola omonucleare" },
              { label: "Stati Gerade / Ungerade" },
            ],
          },
          {
            label: "Cilindrica (asse $z$)",
            children: [
              { label: "$[\\hat{H}, \\hat{L}_z] = 0$" },
              { label: "$\\Lambda = |m|$ costante del moto" },
              { label: "$\\Lambda = 0 \\Rightarrow$ orbitali $\\sigma$" },
            ],
          },
        ],
      },
      {
        label: "Esito",
        children: [
          { label: "Schrödinger a singola particella" },
          { label: "Due centri attrattivi fissi" },
          { label: "Test esatto per MO-LCAO" },
        ],
      },
    ],
  },
});
