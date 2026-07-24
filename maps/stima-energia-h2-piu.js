/* Generated from: Stima dell'energia dello stato fondamentale di H2+ */
registerMindMap({
  id: "stima-energia-h2-piu",
  title: "Stima dell'energia dello stato fondamentale di H2+",
  subject: "Struttura della Materia",
  description: "Principio variazionale su trial functions MO-LCAO per stimare energia e stabilità di H2+.",
  tags: ["h2+", "mo-lcao", "principio variazionale", "legame chimico"],
  root: {
    label: "Energia fondamentale H2+",
    children: [
      {
        label: "Metodo",
        children: [
          { label: "Principio variazionale" },
          { label: "Trial functions MO-LCAO" },
          { label: "Verifica stabilità e parametri strutturali" },
        ],
      },
      {
        label: "Funzioni d'onda",
        children: [
          { label: "$\\tilde{\\Phi}_{g,u} = \\frac{1}{\\sqrt{2(1 \\pm I(R))}}[\\psi_{1s}(r_A) \\pm \\psi_{1s}(r_B)]$" },
          { label: "Gerade (+): energia minore" },
          { label: "Ungerade (−)" },
          { label: "$I(R)$ = integrale di overlap" },
        ],
      },
      {
        label: "Energia gerade",
        children: [
          { label: "$E_g = \\frac{H_{AA}+H_{AB}}{1+I(R)}$" },
          {
            label: "Coulomb $H_{AA}$",
            children: [
              { label: "Elettrone in 1s di A + interazione con B" },
              { label: "$H_{AA} = E_{1s} + \\frac{e^{-2R}(1+R)}{R}$" },
            ],
          },
          {
            label: "Risonanza/scambio $H_{AB}$",
            children: [
              { label: "Overlap + salto e⁻ tra i nuclei" },
              { label: "$H_{AB} = I(R)(E_{1s}+\\frac{1}{R}) - e^{-R}(1+R)$" },
            ],
          },
        ],
      },
      {
        label: "Andamenti $E - E_{1s}$",
        children: [
          {
            label: "Gerade",
            children: [
              { label: "Minimo globale" },
              { label: "$R \\approx 2.49\\,a_0 \\approx 1.32$ Å" },
              { label: "$E_{min} \\approx -1.77$ eV" },
            ],
          },
          {
            label: "Ungerade",
            children: [
              { label: "Puramente repulsivo" },
              { label: "Nessun minimo, $E \\to 0$" },
            ],
          },
        ],
      },
      {
        label: "Stabilità e legame",
        children: [
          { label: "Minimo negativo → H2+ stabile" },
          { label: "Aumento densità e⁻ tra i nuclei" },
          { label: "Scherma repulsione protoni" },
        ],
      },
      {
        label: "Limiti del modello LCAO",
        children: [
          { label: "Sottostima il legame" },
          { label: "Sperimentale: $2.79$ eV, $R$ ~30% minore" },
          { label: "$R \\to 0$: manca carica nucleare efficace (elioide)" },
          { label: "$R \\to \\infty$: manca dipolo indotto (Van der Waals)" },
        ],
      },
    ],
  },
});
