/* Generated from: L'equazione secolare e i criteri per la formazione del legame */
registerMindMap({
  id: "equazione-secolare-criteri-legame",
  title: "Equazione secolare e criteri di formazione del legame",
  subject: "Struttura della Materia",
  description: "Metodo variazionale MO-LCAO per eteronucleari: equazione secolare, integrali e criteri fisici del legame.",
  tags: ["MO-LCAO", "equazione secolare", "criteri di legame", "eteronucleari"],
  root: {
    label: "Equazione secolare & legame",
    children: [
      { label: "Ruolo", children: [
        { label: "Strumento del metodo MO-LCAO" },
        { label: "Energie e coefficienti degli MO" },
        { label: "Utile quando la simmetria non fissa gli MO" },
      ] },
      { label: "Funzione di prova", children: [
        { label: "$\\Phi = c_A \\Psi_A + c_B \\Psi_B$" },
        { label: "$\\Psi_A, \\Psi_B$: AO a energie diverse" },
        { label: "$c_A, c_B$: parametri variazionali" },
      ] },
      { label: "Principio variazionale", children: [
        { label: "$E = \\dfrac{\\langle\\Phi|\\hat{h}|\\Phi\\rangle}{\\langle\\Phi|\\Phi\\rangle}$" },
        { label: "$\\partial E/\\partial c_i = 0$ → sistema lineare omogeneo" },
        { label: "Forma matriciale = equazione secolare", children: [
          { label: "$\\begin{pmatrix}\\alpha_A - E & \\beta - SE\\\\ \\beta - SE & \\alpha_B - E\\end{pmatrix}\\begin{pmatrix}c_A\\\\ c_B\\end{pmatrix}=0$" },
        ] },
      ] },
      { label: "Integrali", children: [
        { label: "Coulombiano $\\alpha_A, \\alpha_B$", children: [
          { label: "Energia elettrone in AO isolato" },
        ] },
        { label: "Risonanza (scambio) $\\beta$", children: [
          { label: "Interazione fra i due centri" },
        ] },
        { label: "Sovrapposizione $S$", children: [
          { label: "$S = \\langle\\Psi_A|\\Psi_B\\rangle$" },
          { label: "Overlap spaziale delle AO" },
        ] },
      ] },
      { label: "Soluzioni", children: [
        { label: "Det = 0 → soluzioni non banali" },
        { label: "$E^2(1-S^2) - E(\\alpha_A+\\alpha_B-2\\beta S) + (\\alpha_A\\alpha_B-\\beta^2)=0$" },
        { label: "Legante: $E$ minore" },
        { label: "Antilegante: $E$ maggiore" },
      ] },
      { label: "Criteri del legame", children: [
        { label: "Similitudine energetica", children: [
          { label: "Max legame se $\\alpha_A \\approx \\alpha_B$" },
          { label: "Differenza moderata → carattere ionico (HF, LiH)" },
          { label: "$\\alpha_A \\gg \\alpha_B$ → nessun legame, elettroni localizzati" },
        ] },
        { label: "Simmetria compatibile", children: [
          { label: "Stessa simmetria rispetto all'asse internucleare" },
          { label: "HF: $1s$ H con $2p_z$ F ($\\sigma$)" },
          { label: "$2p_x, 2p_y$ F: non legame" },
        ] },
        { label: "Sovrapposizione", children: [
          { label: "$S \\neq 0$" },
          { label: "AO vicine → $\\beta$ significativo" },
        ] },
      ] },
    ],
  },
});
