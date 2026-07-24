/* Generated from: Hamiltoniana esatta degli atomi multi-elettronici.md */
registerMindMap({
  id: "hamiltoniana-esatta-atomi-multielettronici",
  title: "Hamiltoniana esatta degli atomi multi-elettronici",
  subject: "Struttura della Materia",
  description: "Struttura dell'Hamiltoniana atomica, termine di repulsione e-e e strategie di soluzione approssimata.",
  tags: ["atomo", "hamiltoniana", "repulsione elettronica", "hartree-fock", "born-oppenheimer"],
  root: {
    label: "Hamiltoniana esatta atomo Z elettroni",
    children: [
      {
        label: "Ipotesi",
        children: [
          { label: "Nucleo fisso in origine (Born-Oppenheimer)" },
          { label: "Unità atomiche" },
          { label: "Trascura struttura fine e correzioni relativistiche" },
        ],
      },
      {
        label: "Forma",
        children: [
          { label: "$\\hat{H} = \\sum_i \\left(-\\tfrac{1}{2}\\nabla_i^2 - \\tfrac{Z}{r_i}\\right) + \\sum_{i<j}\\tfrac{1}{r_{ij}}$" },
        ],
      },
      {
        label: "Tre contributi",
        children: [
          { label: "Cinetica elettroni: $-\\tfrac{1}{2}\\nabla_i^2$" },
          { label: "Attrazione nucleo-elettrone: $-\\tfrac{Z}{r_i}$" },
          {
            label: "Repulsione e-e: $\\sum_{i<j}\\tfrac{1}{r_{ij}}$",
            children: [
              { label: "$r_{ij}=|\\mathbf{r}_i-\\mathbf{r}_j|$" },
            ],
          },
        ],
      },
      {
        label: "Problema insolubile",
        children: [
          { label: "Colpa del termine $\\hat{V}_{e\\text{-}e}$" },
          { label: "Elettroni accoppiati" },
          { label: "No separazione in Z equazioni a 1 particella" },
          { label: "Diverso dall'idrogeno (1 solo elettrone)" },
        ],
      },
      {
        label: "Strategie di soluzione",
        children: [
          {
            label: "Potenziale centrale",
            children: [
              { label: "$U(r)$ efficace a simmetria sferica" },
              { label: "Media schermo altri elettroni" },
            ],
          },
          {
            label: "Hartree / Hartree-Fock",
            children: [
              { label: "Numerici autoconsistenti" },
              { label: "Potenziale efficace + orbitali" },
              { label: "HF: antisimmetrizzazione (Pauli)" },
            ],
          },
          {
            label: "Perturbazioni + variazionale",
            children: [
              { label: "Raffinano l'energia (es. elio)" },
              { label: "Correlazione elettronica e schermo" },
            ],
          },
        ],
      },
      {
        label: "Termini aggiuntivi",
        children: [
          { label: "Interazione spin-orbita $\\hat{H}_{so}$" },
          { label: "Effetti magnetici esterni (Zeeman)" },
        ],
      },
    ],
  },
});
