/* Generated from: Derivazione della formula di Compton.md */
registerMindMap({
  id: "derivazione-formula-compton",
  title: "Derivazione relativistica della formula di Compton",
  subject: "Fisica III",
  description:
    "Conservazione del momento vettoriale, dell'energia relativistica e passaggi algebrici per la formula di Compton.",
  tags: [
    "Compton",
    "derivazione",
    "cinematica relativistica",
    "conservazione energia",
    "conservazione momento",
  ],
  root: {
    label: "Derivazione della formula di Compton",
    children: [
      {
        label: "Cinematica dell'urto fotone-elettrone",
        children: [
          {
            label: "Stato iniziale",
            children: [
              { label: "Fotone incidente: $E = pc = \\frac{hc}{\\lambda}$, $\\vec{p} = (p, 0)$" },
              { label: "Elettrone a riposo: $\\vec{p}_e = 0$, $E_0 = m_0 c^2$" },
            ],
          },
          {
            label: "Stato finale",
            children: [
              { label: "Fotone diffuso: angolo $\\vartheta$, momento $p' = \\frac{h}{\\lambda'}$" },
              { label: "Elettrone di rinculo: angolo $\\psi$, momento $p_e$, energia $E_e$" },
            ],
          },
        ],
      },
      {
        label: "Conservazione della quantità di moto",
        children: [
          {
            label: "Proiezioni cartesiane",
            children: [
              { label: "Asse $x$: $p = p'\\cos\\vartheta + p_e\\cos\\psi$" },
              { label: "Asse $y$: $0 = p'\\sin\\vartheta - p_e\\sin\\psi$" },
            ],
          },
          {
            label: "Eliminazione dell'angolo $\\psi$",
            children: [
              { label: "Identità trigonometrica: $\\cos^2\\psi + \\sin^2\\psi = 1$" },
              { label: "Teorema di Carnot: $p_e^2 = p^2 + p'^2 - 2pp'\\cos\\vartheta$" },
            ],
          },
        ],
      },
      {
        label: "Conservazione dell'energia relativistica",
        children: [
          {
            label: "Bilancio energetico",
            children: [
              { label: "$pc + m_0 c^2 = p'c + E_e$" },
              { label: "Energia cinetica dell'elettrone: $K_e = c(p - p')$" },
            ],
          },
          {
            label: "Relazione energia-momento ($E_e^2 = p_e^2 c^2 + m_0^2 c^4$)",
            children: [
              { label: "$p_e^2 = \\frac{K_e^2}{c^2} + 2m_0 K_e$" },
              { label: "Forma in momenti: $p_e^2 = (p - p')^2 + 2m_0 c(p - p')$" },
            ],
          },
        ],
      },
      {
        label: "Passaggi algebrici e risultato",
        children: [
          {
            label: "Uguaglianza delle espressioni di $p_e^2$",
            children: [
              { label: "$p^2 + p'^2 - 2pp'\\cos\\vartheta = (p - p')^2 + 2m_0 c(p - p')$" },
              { label: "Semplificazione: $2pp'(1 - \\cos\\vartheta) = 2m_0 c(p - p')$" },
            ],
          },
          {
            label: "Forma a momenti inversi",
            children: [
              { label: "$\\frac{1}{p'} - \\frac{1}{p} = \\frac{1}{m_0 c}(1 - \\cos\\vartheta)$" },
            ],
          },
          {
            label: "Passaggio alle lunghezze d'onda ($p = h/\\lambda$)",
            children: [
              { label: "$\\Delta\\lambda = \\lambda' - \\lambda = \\frac{h}{m_0 c}(1 - \\cos\\vartheta)$" },
              { label: "Lunghezza d'onda Compton: $\\lambda_C = \\frac{h}{m_0 c} \\approx 0{,}024\\text{ \\AA}$" },
            ],
          },
        ],
      },
    ],
  },
});
