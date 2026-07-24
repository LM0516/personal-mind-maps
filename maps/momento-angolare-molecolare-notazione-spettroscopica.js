/* Generated from: Momento angolare molecolare e notazione spettroscopica.md */
registerMindMap({
  id: "momento-angolare-molecolare-notazione-spettroscopica",
  title: "Momento angolare molecolare e notazione spettroscopica",
  subject: "Struttura della Materia",
  description: "Rottura della simmetria sferica nelle biatomiche, numero quantico Λ, simboli di termine e momento angolare rotazionale.",
  tags: ["molecole biatomiche", "momento angolare", "simboli di termine", "gerade-ungerade", "orto-para idrogeno"],
  root: {
    label: "Momento angolare molecolare",
    children: [
      {
        label: "Rottura simmetria sferica",
        children: [
          { label: "Asse internucleare (asse $z$)" },
          { label: "$\\mathbf{L}$ non è costante del moto" },
          { label: "$[\\hat{H}, L^2] \\neq 0$" },
          {
            label: "Simmetria cilindrica residua",
            children: [ { label: "Conserva $L_z$" } ],
          },
        ],
      },
      {
        label: "Numero quantico $\\Lambda$",
        children: [
          { label: "Proiezione $L_z = m\\hbar$" },
          { label: "$\\Lambda = |m|$" },
          { label: "Stati $\\pm m$ degeneri (riflessione)" },
          {
            label: "Orbitali (greche minuscole)",
            children: [
              { label: "$\\Lambda=0 \\Rightarrow \\sigma$ (es. $s$, $p_z$)" },
              { label: "$\\Lambda=1 \\Rightarrow \\pi$ (es. $p_x, p_y$)" },
              { label: "$\\Lambda=2 \\Rightarrow \\delta$" },
            ],
          },
        ],
      },
      {
        label: "Simbolo di termine",
        children: [
          { label: "$^{2S+1}\\Lambda_{g,u}^{+,-}$" },
          { label: "Molteplicità $2S+1$ (come atomi)" },
          {
            label: "$\\Lambda$ totale (greche maiuscole)",
            children: [
              { label: "$0 \\Rightarrow \\Sigma$" },
              { label: "$1 \\Rightarrow \\Pi$" },
              { label: "$2 \\Rightarrow \\Delta$" },
            ],
          },
          {
            label: "Parità $g, u$",
            children: [
              { label: "Solo omonucleari" },
              { label: "Inversione: gerade ($g$) / ungerade ($u$)" },
            ],
          },
          {
            label: "Riflessione $+, -$",
            children: [
              { label: "Piano contenente l'asse" },
              { label: "Invariata ($+$) / cambia segno ($-$)" },
              { label: "Rilevante per stati $\\Sigma$" },
            ],
          },
        ],
      },
      {
        label: "Stati fondamentali",
        children: [
          { label: "$H_2$: $(\\sigma_g 1s)^2 \\Rightarrow {}^1\\Sigma_g^+$" },
          { label: "$H_2^+$: $\\sigma_g 1s \\Rightarrow {}^2\\Sigma_g^+$" },
          { label: "$B_2$: $\\pi_u 2p$, Hund ($S=1$) $\\Rightarrow {}^3\\Sigma_g^-$" },
        ],
      },
      {
        label: "Rotazione dei nuclei",
        children: [
          { label: "Operatore $\\hat{K}^2$" },
          { label: "$E_{rot} = B\\,K(K+1)$" },
          { label: "Se $\\Lambda \\neq 0$: $M = K + L$" },
          { label: "$K = \\Lambda, \\Lambda+1, \\Lambda+2, \\dots$" },
          {
            label: "Spin nucleare ($H_2$)",
            children: [
              { label: "Ortoidrogeno (tripletto): $K$ dispari" },
              { label: "Paraidrogeno (singoletto): $K$ pari" },
            ],
          },
        ],
      },
    ],
  },
});
