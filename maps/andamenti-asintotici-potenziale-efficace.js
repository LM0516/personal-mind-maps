/* Generated from: Andamenti asintotici del potenziale efficace.md */
registerMindMap({
  id: "andamenti-asintotici-potenziale-efficace",
  title: "Andamenti asintotici del potenziale efficace",
  subject: "Struttura della Materia",
  description: "Comportamento ai limiti di V_c(r): dallo schermo nullo a carica piena +Ze fino a carica netta +e, e conseguenze sulla struttura atomica.",
  tags: ["atomo", "potenziale efficace", "schermo", "penetrazione", "degenerazione", "potenziale centrifugo"],
  root: {
    label: "Andamenti asintotici di $V_c(r)$",
    children: [
      {
        label: "Contesto",
        children: [
          { label: "Approssimazione di potenziale centrale" },
          { label: "Schermo della carica nucleare dagli elettroni" },
          { label: "Forma esatta complessa (metodo di Hartree)" },
          { label: "Limiti fissati da argomenti fisici intuitivi" },
        ],
      },
      {
        label: "Limite vicino al nucleo",
        children: [
          { label: "$r \\to 0$: schermo trascurabile" },
          { label: "L'elettrone vede carica piena $+Ze$" },
          { label: "$V_c(r) \\simeq -\\frac{Ze^2}{4\\pi\\epsilon_0 r}$ (idrogenoide)" },
          { label: "Limite inferiore: massima attrazione" },
        ],
      },
      {
        label: "Limite lontano dal nucleo",
        children: [
          { label: "$r \\to \\infty$: attraversa gli $Z-1$ elettroni" },
          { label: "Carica netta $[Z-(Z-1)]e = +e$" },
          { label: "$V_c(r) \\simeq -\\frac{e^2}{4\\pi\\epsilon_0 r}$ (idrogeno neutro)" },
          { label: "Limite superiore: minima attrazione" },
        ],
      },
      {
        label: "Andamento complessivo",
        children: [
          { label: "Curva tra le due iperboli limite" },
          { label: "Deviazione dalla forma coulombiana $1/r$" },
        ],
      },
      {
        label: "Conseguenze sulla struttura atomica",
        children: [
          {
            label: "Rimozione degenerazione in $l$",
            children: [
              { label: "$E = \\epsilon_{n,l}$ (dipende da $n$ e $l$)" },
            ],
          },
          {
            label: "Potenziale centrifugo",
            children: [
              { label: "$+\\frac{\\hbar^2 l(l+1)}{2mr^2}$ (repulsivo)" },
              { label: "$l$ alto: spinto lontano, più schermo, meno legato" },
            ],
          },
          {
            label: "Effetto di penetrazione",
            children: [
              { label: "$l$ basso (orbitali $s$) penetra vicino al nucleo" },
              { label: "Risente del limite $+Ze$: più stabile di $p$, $d$" },
            ],
          },
        ],
      },
    ],
  },
});
