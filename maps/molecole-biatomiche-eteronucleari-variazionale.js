/* Generated from: Molecole biatomiche eteronucleari - trattazione variazionale */
registerMindMap({
  id: "molecole-biatomiche-eteronucleari-variazionale",
  title: "Molecole biatomiche eteronucleari — trattazione variazionale",
  subject: "Struttura della Materia",
  description: "Generalizzazione MO-LCAO senza simmetria di inversione: equazione secolare, integrali e carattere ionico.",
  tags: ["MO-LCAO", "equazione secolare", "legame polare", "eteronucleari"],
  root: {
    label: "Eteronucleari variazionale",
    children: [
      { label: "Motivazione", children: [
        { label: "Generalizza MO-LCAO" },
        { label: "Persa simmetria di inversione" },
        { label: "AO a energie diverse → contributo asimmetrico" },
      ] },
      { label: "Funzione di prova", children: [
        { label: "$\\Phi = c_A \\Psi_A + c_B \\Psi_B$" },
        { label: "$c_A, c_B$: parametri variazionali" },
        { label: "Omonucleare: fissati a $\\pm 1$" },
      ] },
      { label: "Principio variazionale", children: [
        { label: "$E = \\dfrac{\\langle\\Phi|\\hat{h}|\\Phi\\rangle}{\\langle\\Phi|\\Phi\\rangle}$" },
        { label: "Stazionarietà $\\partial E/\\partial c_A = \\partial E/\\partial c_B = 0$" },
        { label: "→ Equazione secolare", children: [
          { label: "$\\begin{pmatrix}\\alpha_A - E & \\beta - SE\\\\ \\beta - SE & \\alpha_B - E\\end{pmatrix}\\begin{pmatrix}c_A\\\\ c_B\\end{pmatrix}=0$" },
          { label: "Determinante → eq. 2° grado in $E$" },
        ] },
      ] },
      { label: "Integrali fondamentali", children: [
        { label: "Coulombiano $\\alpha_i$", children: [
          { label: "$\\alpha_i = \\langle\\Psi_i|\\hat{h}|\\Psi_i\\rangle$" },
          { label: "Energia elettrone in AO isolato" },
        ] },
        { label: "Risonanza $\\beta$", children: [
          { label: "$\\beta = \\langle\\Psi_A|\\hat{h}|\\Psi_B\\rangle$" },
          { label: "Interazione fra i due centri" },
        ] },
        { label: "Sovrapposizione $S$", children: [
          { label: "$S = \\langle\\Psi_A|\\Psi_B\\rangle$" },
          { label: "Overlap spaziale" },
        ] },
      ] },
      { label: "Ruolo di $\\alpha_A - \\alpha_B$", children: [
        { label: "$\\alpha_A \\approx \\alpha_B$", children: [
          { label: "Massima interazione" },
          { label: "Leganti/antileganti ben definiti" },
        ] },
        { label: "Differenza moderata", children: [
          { label: "Legante vicino all'atomo più elettronegativo ($\\alpha$ minore)" },
          { label: "Carattere parzialmente ionico" },
        ] },
        { label: "$\\alpha_A \\gg \\alpha_B$", children: [
          { label: "Nessun legame efficace" },
          { label: "Elettroni localizzati" },
        ] },
      ] },
      { label: "Esempi", children: [
        { label: "LiH", children: [
          { label: "$2s$ Li + $1s$ H" },
          { label: "Dipolo verso H: $Li^{\\delta+}H^{\\delta-}$" },
        ] },
        { label: "HF", children: [
          { label: "Solo $2p_z$ F ha simmetria adatta con $1s$ H" },
          { label: "$2p_x, 2p_y$: orbitali di non legame" },
        ] },
        { label: "CO", children: [
          { label: "Isoelettronico con $N_2$" },
          { label: "Ordine di legame 3" },
        ] },
        { label: "NO", children: [
          { label: "Elettrone extra in antilegante" },
          { label: "Ordine di legame 2,5" },
        ] },
      ] },
    ],
  },
});
