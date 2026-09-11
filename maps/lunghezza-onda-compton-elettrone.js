/* Generated from: Lunghezza d'onda di Compton dell'elettrone.md */
registerMindMap({
  id: "lunghezza-onda-compton-elettrone",
  title: "Lunghezza d'onda di Compton dell'elettrone",
  subject: "Fisica III",
  description:
    "Definizione di $\\lambda_C$, significato geometrico a $90^\\circ$, confronto energetico e dipendenza dalla massa del bersaglio.",
  tags: ["Compton", "lunghezza d'onda Compton", "elettrone", "fotone", "scattering"],
  root: {
    label: "Lunghezza d'onda di Compton dell'elettrone ($\\lambda_C$)",
    children: [
      {
        label: "Definizione e grandezze fondamentali",
        children: [
          {
            label: "Espressione analitica",
            children: [
              { label: "$\\lambda_C = \\frac{h}{m_0 c}$" },
              { label: "Dipende solo da costanti fondamentali ($h, m_0, c$)" },
            ],
          },
          {
            label: "Valore numerico",
            children: [
              { label: "$\\lambda_C \\approx 0{,}0243\\text{ \\AA} = 2{,}43\\text{ pm}$" },
              { label: "Specifico per l'elettrone libero a riposo" },
            ],
          },
        ],
      },
      {
        label: "Significato fisico e proprietà",
        children: [
          {
            label: "Spostamento ortogonale ($90^\\circ$)",
            children: [
              { label: "Per $\\vartheta = 90^\\circ$: $\\cos 90^\\circ = 0$" },
              { label: "$\\Delta\\lambda = \\lambda_C(1 - 0) = \\lambda_C$" },
              { label: "$\\lambda_C$ rappresenta lo shift esatto a $90^\\circ$" },
            ],
          },
          {
            label: "Caso notevole di raddoppio",
            children: [
              { label: "Se $\\lambda' = 2\\lambda$ a $90^\\circ \\implies \\Delta\\lambda = \\lambda$" },
              { label: "Condizione iniziale richiesta: $\\lambda = \\lambda_C$" },
            ],
          },
          {
            label: "Equivalente energetico",
            children: [
              { label: "Fotone con $\\lambda = \\lambda_C$: $E = \\frac{hc}{\\lambda_C} = m_0 c^2$" },
              { label: "$E \\approx 511\\text{ keV}$ (energia a riposo dell'elettrone)" },
            ],
          },
        ],
      },
      {
        label: "Confronto spettrale e visibilità",
        children: [
          {
            label: "Raggi X e gamma",
            children: [
              { label: "$\\lambda_0 \\sim 0{,}1\\text{--}1\\text{ \\AA}$" },
              { label: "Variazione relativa $\\frac{\\Delta\\lambda}{\\lambda_0} \\sim 10\\% - 50\\%$ (rilevante)" },
            ],
          },
          {
            label: "Luce visibile",
            children: [
              { label: "$\\lambda_0 \\sim 4000\\text{--}7000\\text{ \\AA}$" },
              { label: "Variazione relativa $\\frac{\\Delta\\lambda}{\\lambda_0} \\sim 10^{-5}$ (inapprezzabile)" },
            ],
          },
        ],
      },
      {
        label: "Ruolo della massa del bersaglio",
        children: [
          {
            label: "Scalamento generale",
            children: [{ label: "$\\lambda_C(M) = \\frac{h}{Mc} \\propto \\frac{1}{M}$" }],
          },
          {
            label: "Elettroni quasi liberi",
            children: [
              { label: "Massa $m_0$ ridotta $\\implies$ rinculo vistoso" },
              { label: "Origine del picco spostato (modificato)" },
            ],
          },
          {
            label: "Elettroni interni legati",
            children: [
              { label: "Urto con l'intero atomo ($M_{\\text{atomo}} \\gg m_0$)" },
              { label: "$\\lambda_C(\\text{atomo}) \\approx 0 \\implies$ rinculo nullo" },
              { label: "Origine del picco non spostato a $\\lambda_0$" },
            ],
          },
        ],
      },
    ],
  },
});
