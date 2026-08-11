/* Generated from: Isotropia della radiazione in cavità */
registerMindMap({
  id: "isotropia-radiazione-cavita",
  title: "Isotropia della radiazione in cavità",
  subject: "Fisica III",
  description: "Dimostrazione che la radianza in una cavità in equilibrio vale $R_{BB}$ in ogni punto e direzione.",
  tags: ["corpo nero", "radiazione termica", "legge di Kirchhoff"],
  root: {
    label: "Isotropia della radiazione in cavità",
    children: [
      { label: "Enunciato", children: [
        { label: "Intensità uniforme in ogni direzione" },
        { label: "Sistema in equilibrio termico a $T$" },
        { label: "Cavità = modello ideale di corpo nero" },
      ] },
      { label: "Cavità isoterma", children: [
        { label: "Oggetto cavo a $T$ costante" },
        { label: "Pareti emettono e assorbono su tutto lo spettro" },
        { label: "Piccolo foro", children: [
          { label: "Riflessioni multiple intrappolano la radiazione" },
          { label: "Assorbimento quasi totale $\\Rightarrow$ corpo nero" },
        ] },
      ] },
      { label: "Dimostrazione", children: [
        { label: "Scambio tra le pareti $M_1$ e $M_2$" },
        { label: "Emissione e riflessione", children: [
          { label: "Radiazione propria $R_1, R_2$" },
          { label: "Coefficienti di riflessione $r_1, r_2$" },
        ] },
        { label: "Somma dei contributi", children: [
          { label: "Radianza verso destra $R_D$" },
          { label: "Emissione diretta + infinite riflessioni" },
        ] },
        { label: "Convergenza matematica", children: [
          { label: "Serie geometrica di ragione $r_1 r_2$" },
          { label: "Legge di Kirchhoff: $R = a\\,R_{BB}$" },
          { label: "$R_D \\to R_{BB}$" },
        ] },
      ] },
      { label: "Conseguenze", children: [
        { label: "Valida per ogni direzione" },
        { label: "Indipendente da forma e materiale" },
        { label: "Radianza universale $R_{BB}$ ovunque" },
        { label: "Radiazione dal foro = corpo nero ideale a $T$" },
        { label: "Spettro dipendente solo da $T$" },
      ] },
    ],
  },
});
