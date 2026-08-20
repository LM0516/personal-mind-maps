/* Generated from: Legge di Dulong-Petit - enunciato e limiti */
registerMindMap({
  id: "legge-dulong-petit",
  title: "Legge di Dulong-Petit",
  subject: "Fisica III",
  description: "Calore specifico classico dei solidi: enunciato, base microscopica e limiti.",
  tags: ["calore specifico", "equipartizione", "solidi", "crisi fisica classica"],
  root: {
    label: "Legge di Dulong-Petit",
    children: [
      { label: "Enunciato (1819)", children: [
        { label: "$c_V \\approx 3R$" },
        { label: "$\\approx 24{,}94\\ \\mathrm{J/(mol\\cdot K)}$" },
        { label: "Costante universale per quasi tutti i solidi" },
      ] },
      { label: "Interpretazione microscopica", children: [
        { label: "Teorema di equipartizione", children: [
          { label: "$\\tfrac{1}{2}kT$ per termine quadratico" },
        ] },
        { label: "Atomi = oscillatori armonici 3D" },
        { label: "6 gradi di libertà", children: [
          { label: "3 cinetici traslazionali" },
          { label: "3 potenziali vibrazionali (molle del reticolo)" },
        ] },
        { label: "Energia per atomo: $6\\cdot\\tfrac{1}{2}kT = 3kT$" },
        { label: "Per mole: $U = 3N_A kT = 3RT$" },
        { label: "$c_V = \\dfrac{\\partial U}{\\partial T} = 3R$" },
      ] },
      { label: "Limiti", children: [
        { label: "Dipendenza da T", children: [
          { label: "$3R$ solo limite di alta $T$" },
          { label: "$c_V \\to 0$ per $T \\to 0$" },
          { label: "Andamento $\\propto T^3$" },
        ] },
        { label: "Eccezioni a temperatura ambiente", children: [
          { label: "Diamante" },
          { label: "Berillio" },
          { label: "$c_V \\ll 3R$" },
        ] },
        { label: "Incapacità della fisica classica", children: [
          { label: "Gradi di libertà \"congelati\" a bassa $T$" },
          { label: "Si \"attivano\" con l'energia termica" },
        ] },
      ] },
      { label: "Superamento quantistico", children: [
        { label: "Quantizzazione di Planck" },
        { label: "Modello di Einstein" },
        { label: "Modello di Debye" },
        { label: "Crisi della fisica classica" },
      ] },
    ],
  },
});
