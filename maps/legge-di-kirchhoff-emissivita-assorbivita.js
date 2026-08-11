/* Generated from: Legge di Kirchhoff - emissività e assorbività */
registerMindMap({
  id: "legge-di-kirchhoff-emissivita-assorbivita",
  title: "Legge di Kirchhoff - emissività e assorbività",
  subject: "Fisica III",
  description: "Relazione tra emissione e assorbimento di corpi opachi all'equilibrio termico e legame col corpo nero.",
  tags: ["Kirchhoff", "corpo nero", "emissività", "radiazione termica"],
  root: {
    label: "Legge di Kirchhoff",
    children: [
      { label: "Ipotesi", children: [
        { label: "Equilibrio termico", children: [
          { label: "Velocità di emissione = velocità di assorbimento" },
        ] },
        { label: "Corpi opachi", children: [
          { label: "Nessuna trasmissione: $t = 0$" },
        ] },
        { label: "Radiazione incidente di intensità $I$" },
      ] },
      { label: "Grandezze", children: [
        { label: "Radianza $R$", children: [
          { label: "Potenza irraggiata per unità di superficie" },
        ] },
        { label: "Assorbanza $a$", children: [
          { label: "$a = E_{ass}/E_{inc}$" },
          { label: "$a \\le 1$, corpo nero $a = 1$" },
        ] },
        { label: "Emissività $\\epsilon$", children: [
          { label: "Capacità di irraggiare" },
        ] },
      ] },
      { label: "Enunciato", children: [
        { label: "$R/a$ costante a $T$ fissata" },
        { label: "$\\frac{R_1}{a_1} = \\frac{R_2}{a_2} = \\dots = \\frac{R_n}{a_n} = R_{BB}$" },
        { label: "Costante = radianza del corpo nero alla stessa $T$" },
      ] },
      { label: "Conseguenze", children: [
        { label: "Limite superiore di emissione", children: [
          { label: "$R = a\\,R_{BB} \\le R_{BB}$" },
          { label: "Nessun corpo emette più del corpo nero" },
        ] },
        { label: "Buon assorbitore = buon emettitore", children: [
          { label: "Alla stessa temperatura" },
        ] },
        { label: "$\\epsilon = a$ all'equilibrio termico" },
      ] },
      { label: "Stefan-Boltzmann per corpi grigi", children: [
        { label: "$R = a\\,\\sigma T^4$" },
        { label: "Corpo nero: $R_{BB} = \\sigma T^4$" },
        { label: "$a$ ($=\\epsilon$) come fattore di scala" },
      ] },
      { label: "Cavità isoterma", children: [
        { label: "Radiazione isotropa" },
        { label: "Raggiunge sempre $R_{BB}$" },
        { label: "Indipendente da forma e materiale" },
        { label: "Spettro del corpo nero universale: solo $T$" },
      ] },
    ],
  },
});
