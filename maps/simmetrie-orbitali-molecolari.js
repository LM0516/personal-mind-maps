/* Generated from: Simmetrie degli orbitali molecolari (σ, π, gerade, ungerade) */
registerMindMap({
  id: "simmetrie-orbitali-molecolari",
  title: "Simmetrie degli orbitali molecolari",
  subject: "Struttura della Materia",
  description: "Classificazione degli orbitali molecolari per simmetria cilindrica, d'inversione e di riflessione.",
  tags: ["orbitali molecolari", "simmetria", "gerade/ungerade", "LCAO"],
  root: {
    label: "Simmetrie orbitali molecolari",
    children: [
      { label: "Origine", children: [
        { label: "Geometria molecola + Hamiltoniana elettronica" },
        { label: "Rottura simmetria sferica atomica" },
        { label: "Nuove simmetrie: cilindrica + inversione" },
      ] },
      { label: "Simmetria cilindrica ($\\sigma, \\pi$)", children: [
        { label: "Asse internucleare $z$ rompe conservazione di $L$" },
        { label: "Conserva $\\hat{L}_z$ (proiezione)" },
        { label: "$\\Lambda = |m|$", children: [
          { label: "$m\\hbar$ = autovalore di $\\hat{L}_z$" },
        ] },
        { label: "$\\sigma$: $\\Lambda=0$", children: [
          { label: "Sovrapposizione frontale" },
          { label: "Da $s$ o $p_z$ ($m=0$)" },
        ] },
        { label: "$\\pi$: $\\Lambda=1$", children: [
          { label: "Sovrapposizione laterale" },
          { label: "Da $p_x, p_y$ ($m=\\pm1$)" },
        ] },
        { label: "$\\delta$: $\\Lambda=2$" },
      ] },
      { label: "Simmetria d'inversione (g / u)", children: [
        { label: "Solo molecole omonucleari ($H_2, N_2, O_2$)" },
        { label: "H invariante per $r \\to -r$" },
        { label: "Gerade (g, pari)", children: [
          { label: "$\\Psi(r) = \\Psi(-r)$" },
        ] },
        { label: "Ungerade (u, dispari)", children: [
          { label: "$\\Psi(r) = -\\Psi(-r)$" },
        ] },
        { label: "Eteronucleari ($CO, HF$): g/u non usate" },
      ] },
      { label: "Costruzione LCAO", children: [
        { label: "Da $1s$", children: [
          { label: "$(\\Psi_A+\\Psi_B) \\to \\sigma_g 1s$ legante", children: [
            { label: "Aumenta densità tra i nuclei" },
          ] },
          { label: "$(\\Psi_A-\\Psi_B) \\to \\sigma_u 1s$ antilegante", children: [
            { label: "Piano nodale tra i nuclei" },
          ] },
        ] },
        { label: "Da $p_z$ ($m=0$)", children: [
          { label: "$(\\Psi_A-\\Psi_B) \\to \\sigma_g$ legante" },
          { label: "$(\\Psi_A+\\Psi_B) \\to \\sigma_u^*$ antilegante" },
          { label: "Ruoli invertiti: $p$ antisimmetrico sul nucleo" },
        ] },
        { label: "Da $p_x, p_y$ ($m=\\pm1$)", children: [
          { label: "$(\\Psi_A+\\Psi_B) \\to \\pi_u$ legante" },
          { label: "$(\\Psi_A-\\Psi_B) \\to \\pi_g^*$ antilegante" },
        ] },
      ] },
      { label: "Simmetria di riflessione ($+/-$)", children: [
        { label: "Piano contenente l'asse di legame" },
        { label: "Invariata $\\to (+)$; cambia segno $\\to (-)$" },
        { label: "Funzioni $s$: quasi solo $\\Sigma^+$" },
        { label: "Es. $B_2$: fondamentale $^3\\Sigma_g^-$" },
      ] },
    ],
  },
});
