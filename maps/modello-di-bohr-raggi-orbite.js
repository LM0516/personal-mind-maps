/* Generated from: Modello di Bohr - raggi delle orbite consentite */
registerMindMap({
  id: "modello-di-bohr-raggi-orbite",
  title: "Modello di Bohr - raggi delle orbite consentite",
  subject: "Fisica III",
  description: "Derivazione del raggio delle orbite permesse nel modello di Bohr combinando equilibrio meccanico e quantizzazione del momento angolare.",
  tags: ["bohr", "atomo", "raggio di bohr", "quantizzazione"],
  root: {
    label: "Raggi delle orbite consentite (Bohr, 1913)",
    children: [
      {
        label: "Due condizioni combinate",
        children: [
          {
            label: "Postulato 1 - Equilibrio meccanico",
            children: [
              { label: "Coulomb (attrazione nucleo-elettrone) = forza centripeta" },
              { label: "$\\frac{1}{4\\pi\\epsilon_0} \\frac{Ze^2}{r^2} = m \\frac{v^2}{r}$" },
            ],
          },
          {
            label: "Postulato 2 - Quantizzazione del momento angolare",
            children: [
              { label: "Solo orbite con $L$ multiplo intero di $\\hbar$" },
              { label: "$L = mvr = n\\hbar$, $n = 1, 2, 3, ...$" },
            ],
          },
          { label: "Eliminando $v$ tra le due equazioni si ottiene $r_n$" },
        ],
      },
      {
        label: "Formula generale",
        children: [
          { label: "$r_n = \\dfrac{4\\pi\\epsilon_0\\hbar^2}{me^2} \\dfrac{n^2}{Z}$" },
          { label: "Quantizzazione: raggi discreti, non continui" },
          { label: "Proporzionale a $n^2$ (crescita rapida: $n=2 \\to 4a_0$, $n=3 \\to 9a_0$)" },
          { label: "Inversamente proporzionale a $Z$ (nucleo più carico → orbite più strette)" },
        ],
      },
      {
        label: "Raggio di Bohr $a_0$",
        children: [
          { label: "$a_0 = \\dfrac{4\\pi\\epsilon_0\\hbar^2}{me^2}$" },
          { label: "$a_0 \\approx 0{,}529$ Å ($0{,}0529$ nm)" },
          { label: "Composto solo da costanti universali (massa/carica elettrone, $\\hbar$, $\\epsilon_0$)" },
          { label: "Significato: raggio dell'orbita dell'idrogeno ($Z=1$) nello stato fondamentale ($n=1$)" },
        ],
      },
      {
        label: "Caso idrogeno ($Z=1$)",
        children: [
          { label: "$r_n = n^2 a_0$" },
        ],
      },
      {
        label: "Significato fisico",
        children: [
          { label: "Atomo con struttura \"vuota\", livelli spaziali ben definiti" },
          { label: "Elettrone orbita stabilmente senza irraggiare (contro l'elettromagnetismo classico)" },
        ],
      },
    ],
  },
});
