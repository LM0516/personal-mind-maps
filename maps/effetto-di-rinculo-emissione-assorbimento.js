/* Generated from: Effetto di rinculo nell'emissione-assorbimento */
registerMindMap({
  id: "effetto-di-rinculo-emissione-assorbimento",
  title: "Effetto di rinculo nell'emissione-assorbimento",
  subject: "Fisica III",
  description: "Correzione al modello di Bohr per la massa finita dell'atomo nello scambio di un fotone.",
  tags: ["atomo", "molecole", "radiazione", "rinculo", "bohr"],
  root: {
    label: "Effetto di rinculo",
    children: [
      {
        label: "Origine",
        children: [
          { label: "Correzione al modello di Bohr (nucleo non più infinitamente massiccio)" },
          { label: "Conservazione di energia e quantità di moto atomo-fotone" },
          { label: "Massa finita dell'atomo $M$" },
        ],
      },
      {
        label: "Momento del fotone",
        children: [
          { label: "Fotone: relativistico, massa nulla" },
          { label: "$p = \\dfrac{E}{c} = \\dfrac{h\\nu}{c} = \\dfrac{h}{\\lambda}$" },
        ],
      },
      {
        label: "Emissione",
        children: [
          { label: "Atomo inizialmente a riposo → momento totale nullo" },
          { label: "$|p_{atomo}| = |p_{fotone}| = h\\nu/c$" },
          { label: "$K_{rinculo} = \\dfrac{p_{atomo}^2}{2M}$" },
          { label: "Bilancio: $E_i = E_f + h\\nu + \\dfrac{(h\\nu/c)^2}{2M}$" },
          { label: "Fotone emesso leggermente meno energetico", children: [
            { label: "$h\\nu \\approx \\Delta E - \\dfrac{(\\Delta E)^2}{2Mc^2}$" },
          ] },
        ],
      },
      {
        label: "Assorbimento",
        children: [
          { label: "Fotone incidente cede tutto il momento all'atomo" },
          { label: "$p_{fotone} = p_{atomo} = h\\nu/c$" },
          { label: "Bilancio: $h\\nu + E_i = E_f + \\dfrac{p_{atomo}^2}{2M}$" },
          { label: "Fotone deve essere più energetico", children: [
            { label: "$h\\nu \\approx \\Delta E + \\dfrac{(\\Delta E)^2}{2Mc^2}$" },
          ] },
        ],
      },
      {
        label: "Conseguenze fisiche",
        children: [
          {
            label: "Spostamento energetico",
            children: [
              { label: "$\\Delta E_{spost} = \\dfrac{(\\Delta E)^2}{Mc^2}$" },
              { label: "Idrogeno: ~$10^{-7}$ eV, spesso trascurabile" },
            ],
          },
          {
            label: "Assorbimento risonante",
            children: [
              { label: "Il rinculo lo renderebbe impossibile in teoria" },
              { label: "Salvato dalla larghezza naturale della riga (Heisenberg)" },
            ],
          },
          {
            label: "Massa ridotta $\\mu$",
            children: [
              { label: "Corregge i livelli di Bohr per massa nucleare finita" },
              { label: "Spiega discrepanze spettrali tra isotopi e tra H ed He" },
            ],
          },
        ],
      },
    ],
  },
});
