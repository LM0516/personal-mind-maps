/* Generated from: Buca finita - quantizzazione grafica, stati pari-dispari, numero di stati legati */
registerMindMap({
  id: "buca-finita-quantizzazione-grafica",
  title: "Buca finita: quantizzazione grafica e numero di stati legati",
  subject: "Meccanica Quantistica",
  description: "Separazione pari/dispari dalla condizione CD=0, soluzione grafica con il parametro lambda, esistenza del fondamentale e soglia del primo stato dispari, limite di buca infinita.",
  tags: ["buca finita", "stati legati", "parità", "equazioni trascendenti", "buca infinita"],
  root: {
    label: "Buca finita: quantizzazione grafica",
    children: [
      {
        label: "Impostazione",
        children: [
          { label: "profondità $-V_0$ tra $-a$ e $a$" },
          { label: "regime stati legati: $-V_0 < E < 0$" },
          { label: "raccordi $\\to$ condizione $CD = 0$" },
          { label: "due classi <b>mutuamente esclusive</b>" },
        ],
      },
      {
        label: "Stati pari ($D = 0$)",
        children: [
          { label: "sopravvive $\\cos(qx)$" },
          { label: "$k = q\\tan(qa)$" },
          { label: "$\\tan y = \\frac{1}{y}\\sqrt{\\lambda - y^2} > 0$" },
          { label: "intersezioni sui rami da $y = 0, \\pi, 2\\pi, \\dots$" },
          { label: "cioè attorno a $\\frac{\\pi}{2}, \\frac{3}{2}\\pi, \\frac{5}{2}\\pi$" },
          { label: "<b>sempre</b> almeno una intersezione" },
        ],
      },
      {
        label: "Stati dispari ($C = 0$)",
        children: [
          { label: "sopravvive $\\sin(qx)$" },
          { label: "$k = -q/\\tan(qa)$" },
          { label: "$\\frac{\\sqrt{\\lambda-y^2}}{y} = -\\frac{1}{\\tan y}$" },
          { label: "per $\\sqrt{\\lambda}$ piccolo: nessuna soluzione" },
        ],
      },
      {
        label: "Parametro di controllo $\\lambda$",
        children: [
          { label: "connesso alla profondità $V_0$" },
          { label: "adimensionalizzazione $y = qa$" },
          { label: "$y^2 = \\lambda - k^2a^2$, con $\\lambda = \\frac{2ma^2}{\\hbar^2}V_0$" },
          { label: "$ka = \\sqrt{\\lambda - y^2} > 0$" },
          {
            label: "Lettura grafica",
            children: [
              { label: "vincolo $ka>0 \\implies y < \\sqrt{\\lambda}$" },
              { label: "quarto di circonferenza di raggio $\\sqrt{\\lambda}$" },
              { label: "raggio $\\to$ n° incontri con i rami della tangente" },
              { label: "n° stati legati = n° totale intersezioni" },
            ],
          },
        ],
      },
      {
        label: "Esistenza dei livelli",
        children: [
          { label: "fondamentale (pari) esiste <b>sempre</b>" },
          { label: "buca poco profonda lega comunque una particella" },
          {
            label: "Soglia del primo eccitato (dispari)",
            children: [
              { label: "assente se $\\sqrt{\\lambda} < \\frac{\\pi}{2}$" },
              { label: "$V_0 < \\frac{\\hbar^2}{2ma^2}\\left(\\frac{\\pi}{2}\\right)^2$" },
              { label: "il livello successivo al fondamentale può mancare" },
            ],
          },
          { label: "$\\sqrt{\\lambda}$ cresce $\\to$ più soluzioni in entrambe le classi" },
          {
            label: "Alternanza dello spettro",
            children: [
              { label: "livelli discreti pari / dispari alternati" },
              { label: "parità = numero quantico conservato nel tempo" },
            ],
          },
        ],
      },
      {
        label: "Limite $\\lambda \\to \\infty$: buca infinita",
        children: [
          { label: "pari $\\to y = (n+\\tfrac{1}{2})\\pi$, $n \\in \\mathbb{N}\\cup\\{0\\}$" },
          { label: "dispari $\\to y = n\\pi$, $n \\in \\mathbb{N}\\setminus\\{0\\}$" },
          { label: "unione: multipli di $\\pi/2$" },
          { label: "livelli infiniti, coerente con $\\lambda \\to \\infty$" },
          { label: "sostituire in $ka$ rimuovendo l'infinito di $\\lambda$" },
          { label: "attenzione: qui buca centrata $-a<x<a$, non $0<x<a$" },
        ],
      },
      {
        label: "Esempio: atomo di idrogeno",
        children: [
          { label: "stesse equazioni, ma condizione $\\phi(0) = 0$" },
          { label: "valgono le soluzioni <b>dispari</b> per $x > 0$" },
          { label: "manca il corrispettivo dello stato pari sempre presente" },
        ],
      },
    ],
  },
});
