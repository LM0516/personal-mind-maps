/* Generated from: 10_Wiki/Simboli di termine atomici.md */
registerMindMap({
  id: "simboli-di-termine-atomici",
  title: "Simboli di termine atomici",
  subject: "Struttura della Materia",
  description: "Notazione dei momenti angolari totali di un atomo, accoppiamento L-S e regole di Hund.",
  tags: ["struttura-materia", "momenti-angolari", "russell-saunders", "regole-di-hund"],
  root: {
    label: "Simboli di termine",
    children: [
      {
        label: "Notazione",
        children: [
          { label: "$^{2S+1}L_J$" },
          { label: "Identifica stati elettronici" },
        ],
      },
      {
        label: "Accoppiamento L-S",
        children: [
          { label: "Russell-Saunders" },
          { label: "Atomi leggeri $Z \\lesssim 40$" },
          { label: "Elettrostatica > spin-orbita" },
        ],
      },
      {
        label: "Numeri quantici",
        children: [
          { label: "$S$ — spin totale" },
          { label: "$2S+1$ — molteplicità (singol./doppl./tripl.)" },
          {
            label: "$L$ — orbitale totale",
            children: [
              { label: "S=0, P=1, D=2, F=3" },
            ],
          },
          {
            label: "$J$ — totale $\\hat{J}=\\hat{L}+\\hat{S}$",
            children: [
              { label: "$|L-S| \\to L+S$ (passo 1)" },
            ],
          },
        ],
      },
      {
        label: "Criteri di calcolo",
        children: [
          { label: "Shell chiuse: contributo nullo ($L=S=J=0$)" },
          { label: "Solo elettroni di valenza" },
          { label: "Pauli: elimina termini vietati (es. $2p^2 \\to {}^1D,{}^3P,{}^1S$)" },
        ],
      },
      {
        label: "Regole di Hund (fondamentale)",
        children: [
          { label: "1ª: massimizza $S$ (energia di scambio)" },
          { label: "2ª: a max $S$, massimizza $L$" },
          { label: "3ª: <½ pieno → $J=|L-S|$; >½ → $J=L+S$" },
        ],
      },
      {
        label: "Esempi",
        children: [
          { label: "H $1s^1 \\to {}^2S_{1/2}$" },
          { label: "He $1s^2 \\to {}^1S_0$" },
          { label: "B $2p^1 \\to {}^2P_{1/2}$" },
          { label: "C $2p^2 \\to {}^3P_0$" },
          { label: "N $2p^3 \\to {}^4S_{3/2}$" },
          { label: "O $2p^4 \\to {}^3P_2$" },
        ],
      },
      {
        label: "Applicazione",
        children: [
          { label: "Effetto Zeeman: splitting livelli" },
          { label: "Fattore di Landé $\\propto L,S,J$" },
        ],
      },
    ],
  },
});
