/* Generated from: Legge di Stefan-Boltzmann - enunciato */
registerMindMap({
  id: "legge-stefan-boltzmann-enunciato",
  title: "Legge di Stefan-Boltzmann — enunciato",
  subject: "Fisica III",
  description: "Radianza del corpo nero proporzionale a T^4: enunciato, corpi reali, giustificazione di Boltzmann, applicazioni.",
  tags: ["corpo nero", "radiazione", "termodinamica", "radianza"],
  root: {
    label: "Legge di Stefan-Boltzmann",
    children: [
      { label: "Enunciato", children: [
        { label: "Radianza del corpo nero $\\propto T^4$" },
        { label: "$R_{BB} = \\sigma T^4$" },
        { label: "Corpo nero = assorbitore/radiatore perfetto" },
      ] },
      { label: "Grandezze", children: [
        { label: "$R_{BB}$: radianza", children: [
          { label: "Potenza per unità di superficie $[\\mathrm{W/m^2}]$" },
          { label: "Integrata su tutto lo spettro" },
        ] },
        { label: "$\\sigma$: costante universale", children: [
          { label: "$5{,}67\\cdot10^{-8}\\ \\mathrm{W/(m^2 K^4)}$" },
        ] },
        { label: "$T$: temperatura assoluta (K)" },
      ] },
      { label: "Corpi reali", children: [
        { label: "$R = a\\,\\sigma T^4$" },
        { label: "$a$: coeff. assorbimento (emissività $\\epsilon$)" },
        { label: "$0 \\le a \\le 1$" },
        { label: "Corpo opaco: $a<1 \\Rightarrow R < R_{BB}$" },
      ] },
      { label: "Origine", children: [
        { label: "Stefan: via empirica (dati sperimentali)" },
        { label: "Boltzmann: giustificazione termodinamica", children: [
          { label: "Pressione di radiazione $P = U/3$" },
          { label: "Entropia e differenziali esatti $\\Rightarrow U \\propto T^4$" },
          { label: "$R = cU/4 \\Rightarrow R \\propto T^4$" },
        ] },
      ] },
      { label: "Applicazioni", children: [
        { label: "Effetto stalla", children: [
          { label: "Corpo umano $\\approx$ corpo nero, $S \\approx 2\\ \\mathrm{m^2}$" },
          { label: "303 K vs ambiente 293 K" },
          { label: "Potenza netta $\\approx 100\\ \\mathrm{W}$ (lampadina)" },
        ] },
        { label: "Temperatura del Sole", children: [
          { label: "Costante solare $\\approx 1400\\ \\mathrm{W/m^2}$" },
          { label: "Riscalare potenza sulla superficie solare" },
          { label: "Formula inversa $\\Rightarrow T \\approx 5803\\ \\mathrm{K}$" },
        ] },
      ] },
    ],
  },
});
