/* Generated from: Riempimento degli orbitali e conseguenze.md */
registerMindMap({
  id: "riempimento-orbitali-conseguenze",
  title: "Riempimento degli orbitali e conseguenze",
  subject: "Struttura della Materia",
  description: "Principi di riempimento degli orbitali (Pauli, Aufbau, Hund) e loro conseguenze: tavola periodica, magnetismo, legami e bande.",
  tags: ["atomi", "pauli", "aufbau", "hund", "tavola periodica", "bande"],
  root: {
    label: "Riempimento orbitali",
    children: [
      {
        label: "Principi di riempimento",
        children: [
          {
            label: "Esclusione di Pauli",
            children: [
              { label: "Orbitale = $n, l, m_l, m_s$" },
              { label: "Max 2 elettroni, spin opposti" },
            ],
          },
          {
            label: "Aufbau (energia minima)",
            children: [
              { label: "$1s \\to 2s \\to 2p \\to 3s \\to 3p \\to 4s \\to 3d$" },
            ],
          },
        ],
      },
      {
        label: "Energia negli atomi multielettronici",
        children: [
          { label: "Dipende da $n$ e $l$: $E=\\epsilon_{n,l}$" },
          { label: "(idrogeno: solo $n$)" },
          {
            label: "Potenziale centrifugo $l(l+1)$",
            children: [
              { label: "$l$ maggiore → spinto lontano dal nucleo" },
              { label: "Più schermato → meno legato (E maggiore)" },
            ],
          },
          {
            label: "$4s$ prima di $3d$",
            children: [
              { label: "Maggiore penetrazione verso il nucleo" },
              { label: "Favorevole nonostante $n$ maggiore" },
            ],
          },
        ],
      },
      {
        label: "Regole di Hund (orbitali degeneri)",
        children: [
          {
            label: "1ª: massimizza spin $S$",
            children: [
              { label: "Spin paralleli in orbitali diversi" },
              { label: "Energia di scambio → meno repulsione" },
            ],
          },
          { label: "2ª: a $S$ max, massimizza $L$" },
          { label: "3ª: $J$ min se sottoshell <½, max se >½" },
        ],
      },
      {
        label: "Conseguenze",
        children: [
          {
            label: "Tavola periodica",
            children: [
              {
                label: "Ionizzazione a dente di sega",
                children: [
                  { label: "Max: gas nobili ($1s^2$, $np^6$) stabili" },
                  { label: "Crollo: metalli alcalini (nuovo guscio, schermato)" },
                ],
              },
            ],
          },
          {
            label: "Magnetismo",
            children: [
              { label: "Sottoshell parzialmente piene → paramagnetismo" },
              { label: "Es. $O_2$: 2 spin paralleli in $\\pi^*$" },
            ],
          },
          {
            label: "Orbitali molecolari",
            children: [
              { label: "$\\sigma_g$ leganti, $\\sigma_u^*$ antileganti" },
              { label: "Ordine di legame $B.O.$" },
              { label: "$B.O. \\leq 0$ → instabile (es. $He_2$)" },
            ],
          },
          {
            label: "Bande di energia",
            children: [
              { label: "Parzialmente piena → metallo" },
              { label: "Piene/vuote + gap $E_g$ → isolante/semiconduttore" },
            ],
          },
        ],
      },
    ],
  },
});
