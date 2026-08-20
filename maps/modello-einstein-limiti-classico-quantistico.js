/* Generated from: Modello di Einstein - limite classico e limite quantistico.md */
registerMindMap({
  id: "modello-einstein-limiti-classico-quantistico",
  title: "Modello di Einstein: limite classico e limite quantistico",
  subject: "Fisica III",
  description: "Analisi asintotica del calore specifico di Einstein: Dulong-Petit ad alte T, crollo esponenziale a basse T e limiti del modello.",
  tags: ["calore specifico", "solidi", "Dulong-Petit", "temperatura di Einstein", "modello di Debye"],
  root: {
    label: "Modello di Einstein",
    children: [
      { label: "Impianto del modello", children: [
        { label: "1907: prima applicazione dei quanti di Planck alla materia" },
        { label: "Solido di $N$ atomi $\\to$ $3N$ oscillatori armonici indipendenti" },
        { label: "Tutti alla stessa frequenza $\\nu$" },
      ] },
      { label: "Grandezze e formula", children: [
        { label: "Temperatura caratteristica", children: [
          { label: "$\\theta_E = \\frac{h\\nu}{k}$" },
          { label: "$h$ costante di Planck, $k$ costante di Boltzmann" },
        ] },
        { label: "Calore specifico molare a $V$ costante", children: [
          { label: "$c_V = 3R \\left( \\frac{\\theta_E}{T} \\right)^2 \\frac{e^{\\theta_E/T}}{(e^{\\theta_E/T} - 1)^2}$" },
        ] },
      ] },
      { label: "Limite classico (alte $T$)", children: [
        { label: "Condizione: $kT \\gg h\\nu$, cioè $\\theta_E/T \\ll 1$" },
        { label: "Approssimazione", children: [
          { label: "Taylor: $e^x \\approx 1 + x$" },
          { label: "$(e^{\\theta_E/T} - 1)^2 \\approx \\left(\\frac{\\theta_E}{T}\\right)^2$" },
          { label: "Numeratore: $e^{\\theta_E/T} \\to 1$" },
        ] },
        { label: "Risultato: $c_V \\approx 3R$" },
        { label: "Significato", children: [
          { label: "Recupero della legge di Dulong-Petit" },
          { label: "Equipartizione classica dell'energia" },
          { label: "Effetti quantistici non percepibili" },
        ] },
      ] },
      { label: "Limite quantistico (basse $T$)", children: [
        { label: "Condizione: $T \\to 0$, $e^{\\theta_E/T}$ molto grande" },
        { label: "Approssimazione: $(e^{\\theta_E/T} - 1)^2 \\approx e^{2\\theta_E/T}$" },
        { label: "Risultato: $c_V \\approx 3R \\left( \\frac{\\theta_E}{T} \\right)^2 e^{-\\theta_E/T}$" },
        { label: "Significato", children: [
          { label: "$c_V$ non è costante: cala con $T$" },
          { label: "$c_V \\to 0$ per $T \\to 0$" },
        ] },
      ] },
      { label: "Limiti del modello", children: [
        { label: "Previsione: decadimento esponenziale $e^{-\\theta_E/T}$" },
        { label: "Esperimento: decrescita più lenta, $c_V \\propto T^3$" },
        { label: "Causa: unica frequenza di vibrazione per tutti gli atomi" },
        { label: "Superamento: modello di Debye", children: [
          { label: "Spettro completo di frequenze" },
          { label: "Onde elastiche stazionarie nel solido" },
        ] },
      ] },
    ],
  },
});
