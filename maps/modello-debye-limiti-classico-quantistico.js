/* Generated from: Modello di Debye - limiti classico e quantistico.md */
registerMindMap({
  id: "modello-debye-limiti-classico-quantistico",
  title: "Modello di Debye: limiti classico e quantistico",
  subject: "Fisica III",
  description: "Comportamento asintotico del calore specifico nel modello di Debye: Dulong-Petit ad alte T, legge del cubo a basse T e limiti del continuo elastico.",
  tags: ["calore specifico", "solidi", "temperatura di Debye", "Dulong-Petit", "legge del cubo"],
  root: {
    label: "Modello di Debye",
    children: [
      { label: "Impianto del modello", children: [
        { label: "1912: evoluzione del modello di Einstein" },
        { label: "Solido = continuo elastico", children: [
          { label: "Vibrazioni atomiche correlate" },
          { label: "Non oscillatori indipendenti (Einstein)" },
        ] },
        { label: "Gradi di libertà finiti: $3N$", children: [
          { label: "Differenza con la radiazione EM (infiniti modi)" },
          { label: "$\\Rightarrow$ esiste una frequenza massima $\\nu_D$" },
        ] },
      ] },
      { label: "Temperatura di Debye", children: [
        { label: "$\\theta_D = \\frac{h \\nu_D}{k}$" },
        { label: "Parametro caratteristico del materiale" },
        { label: "Confine tra regime classico e quantistico" },
      ] },
      { label: "Limite classico ($T \\gg \\theta_D$)", children: [
        { label: "Tutti i modi di vibrazione eccitati" },
        { label: "Approssimazione", children: [
          { label: "$x = h\\nu / kT \\ll 1$" },
          { label: "Taylor: $e^x - 1 \\approx x$" },
        ] },
        { label: "Energia interna: $U = 3NkT$" },
        { label: "Risultato: $c_V \\approx 3R$" },
        { label: "Significato", children: [
          { label: "Recupero della legge di Dulong-Petit" },
          { label: "Equipartizione classica" },
          { label: "Discretizzazione dell'energia non percepibile" },
        ] },
      ] },
      { label: "Limite quantistico ($T \\to 0$)", children: [
        { label: "Estremo dell'integrale $\\theta_D / T \\to \\infty$" },
        { label: "Solo modi a bassa frequenza attivi", children: [
          { label: "Onde sonore a grande lunghezza d'onda" },
        ] },
        { label: "Integrale converge a $\\pi^4/15$" },
        { label: "Energia interna: $U \\propto T^4$" },
        { label: "Legge del cubo di Debye: $c_V \\propto T^3$" },
        { label: "Significato", children: [
          { label: "Accordo con i dati sperimentali" },
          { label: "Corregge Einstein: decadimento esponenziale troppo rapido" },
        ] },
      ] },
      { label: "Limiti del modello", children: [
        { label: "Ipotesi: continuo elastico isotropo" },
        { label: "$\\theta_D$ non rigorosamente costante", children: [
          { label: "Lieve dipendenza dalla temperatura di misura" },
        ] },
        { label: "Densità dei modi parabolica $\\propto \\nu^2$ solo approssimata" },
      ] },
    ],
  },
});
