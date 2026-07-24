/* Generated from: Schema dei livelli e degenerazione negli atomi.md */
registerMindMap({
  id: "schema-livelli-degenerazione-atomi",
  title: "Schema dei livelli e degenerazione negli atomi",
  subject: "Struttura della Materia",
  description: "Evoluzione dei livelli energetici e della degenerazione: dall'atomo idrogenoide agli atomi multielettronici, spin-orbita e Zeeman.",
  tags: ["atomi", "degenerazione", "livelli energetici", "spin-orbita", "elio"],
  root: {
    label: "Livelli e degenerazione",
    children: [
      {
        label: "Idrogenoide (1 elettrone)",
        children: [
          { label: "Energia dipende solo da $n$" },
          { label: "$E_n \\propto -Z^2/n^2$" },
          { label: "Degenerazione totale: $2n^2$" },
          { label: "$2s$ e $2p$ isoenergetici (degeneri in $l$)" },
        ],
      },
      {
        label: "Elio ($Z=2$) — repulsione $e$-$e$",
        children: [
          {
            label: "Fondamentale $1s^2$",
            children: [
              { label: "Non degenere" },
              { label: "Singoletto $S=0$, spin antiparalleli" },
              { label: "Paraelio $^1S_0$" },
            ],
          },
          {
            label: "Eccitato $1s2s$",
            children: [
              { label: "Senza interazione: degenerazione 16" },
              { label: "Ortoelio: tripletto $S=1$, energia minore" },
              { label: "Buca di Fermi → meno repulsione" },
              { label: "Paraelio: singoletto $S=0$, energia maggiore" },
            ],
          },
        ],
      },
      {
        label: "Atomi $Z>2$ — potenziale centrale (Hartree)",
        children: [
          { label: "Campo medio: nucleo + altri elettroni" },
          { label: "Energia dipende da $n$ e $l$: $\\epsilon_{n,l}$" },
          { label: "$l$ minore (penetrante) → energia più bassa" },
          { label: "$1s<2s<2p<3s<3p<4s<3d$" },
          { label: "Degenerazione sottoshell: $2(2l+1)$" },
        ],
      },
      {
        label: "Termini spettroscopici $^{2S+1}L_J$",
        children: [
          { label: "Accoppiamento $L$-$S$ (Russell-Saunders), $Z\\lesssim40$" },
          { label: "Spin-orbita $\\mathbf{L}\\cdot\\mathbf{S}$ → fine structure in $J$" },
          { label: "Accoppiamento $j$-$j$ per atomi pesanti" },
        ],
      },
      {
        label: "Campo magnetico esterno (Zeeman)",
        children: [
          { label: "Rimuove degenerazione in $M_J$" },
          { label: "$J \\to 2J+1$ sottolivelli equispaziati" },
          { label: "Campo forte: Zeeman normale" },
        ],
      },
    ],
  },
});
