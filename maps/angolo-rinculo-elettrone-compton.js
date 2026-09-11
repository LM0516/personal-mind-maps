/* Generated from: Angolo di rinculo dell'elettrone nell'effetto Compton.md */
registerMindMap({
  id: "angolo-rinculo-elettrone-compton",
  title: "Angolo di rinculo dell'elettrone nell'effetto Compton",
  subject: "Fisica III",
  description:
    "Derivazione analitica, uso delle formule di bisezione e dipendenza energetica dell'angolo di rinculo $\\psi$ dell'elettrone.",
  tags: [
    "Compton",
    "angolo di rinculo",
    "elettrone",
    "trigonometria",
    "cinematica relativistica",
  ],
  root: {
    label: "Angolo di rinculo dell'elettrone (Compton, $\\psi$)",
    children: [
      {
        label: "Conservazione della quantità di moto",
        children: [
          {
            label: "Proiezioni cartesiane",
            children: [
              { label: "Asse $x$ (direzione incidente): $p_e\\cos\\psi = p_0 - p_1\\cos\\vartheta$" },
              { label: "Asse $y$ (trasversale): $p_e\\sin\\psi = p_1\\sin\\vartheta$" },
            ],
          },
          {
            label: "Rapporto per la cotangente",
            children: [
              { label: "$\\cot\\psi = \\frac{p_0 - p_1\\cos\\vartheta}{p_1\\sin\\vartheta}$" },
              { label: "$\\cot\\psi = \\frac{\\nu_0}{\\nu'}\\frac{1}{\\sin\\vartheta} - \\cot\\vartheta$" },
            ],
          },
        ],
      },
      {
        label: "Relazione tra le frequenze",
        children: [
          {
            label: "Dalla legge di Compton",
            children: [
              { label: "$\\frac{1}{\\nu'} - \\frac{1}{\\nu_0} = \\frac{h}{mc^2}(1 - \\cos\\vartheta)$" },
            ],
          },
          {
            label: "Rapporto $\\nu_0 / \\nu'$",
            children: [
              { label: "$\\frac{\\nu_0}{\\nu'} = 1 + \\frac{h\\nu_0}{mc^2}(1 - \\cos\\vartheta)$" },
              { label: "Sostituzione nell'espressione della cotangente" },
            ],
          },
        ],
      },
      {
        label: "Semplificazione trigonometrica",
        children: [
          {
            label: "Raggruppamento algebrico",
            children: [
              { label: "$\\cot\\psi = \\frac{1 - \\cos\\vartheta}{\\sin\\vartheta}\\left(1 + \\frac{h\\nu_0}{mc^2}\\right)$" },
            ],
          },
          {
            label: "Formula di bisezione",
            children: [
              { label: "Identità: $\\frac{1 - \\cos\\vartheta}{\\sin\\vartheta} = \\tan\\frac{\\vartheta}{2}$" },
            ],
          },
          {
            label: "Formula finale",
            children: [
              { label: "$\\cot\\psi = \\tan\\frac{\\vartheta}{2}\\left(1 + \\frac{h\\nu_0}{mc^2}\\right)$" },
            ],
          },
        ],
      },
      {
        label: "Proprietà fisiche e andamento",
        children: [
          {
            label: "Parametro adimensionale",
            children: [
              { label: "$\\frac{h\\nu_0}{mc^2}$: energia incidente rispetto all'energia a riposo" },
            ],
          },
          {
            label: "Limite ad alte energie ($h\\nu_0 \\gg mc^2$)",
            children: [
              { label: "$\\cot\\psi \\to \\infty \\implies \\psi \\to 0^\\circ$" },
              { label: "Elettrone scagliato in avanti lungo l'asse incidente" },
            ],
          },
          {
            label: "Limite a basse energie ($h\\nu_0 \\ll mc^2$)",
            children: [
              { label: "$\\cot\\psi \\approx \\tan(\\vartheta/2) \\implies \\psi \\approx 90^\\circ - \\vartheta/2$" },
              { label: "Relazione elastica classica: $\\vartheta + 2\\psi \\approx 180^\\circ$" },
            ],
          },
          {
            label: "Esempio notevole ($h\\nu_0 = mc^2$, $\\vartheta = 90^\\circ$)",
            children: [
              { label: "$\\cot\\psi = \\tan(45^\\circ)(1 + 1) = 2$" },
              { label: "$\\psi = \\arctan(0{,}5) \\approx 26{,}56^\\circ$" },
            ],
          },
        ],
      },
    ],
  },
});
