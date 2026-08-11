/* Generated from: Effetto tunnel - dipendenza esponenziale di T dallo spessore della barriera */
registerMindMap({
  id: "effetto-tunnel-dipendenza-esponenziale-spessore",
  title: "Effetto tunnel: dipendenza esponenziale di $T$ dallo spessore",
  subject: "Meccanica Quantistica",
  description: "Origine qualitativa del tunneling, onda evanescente, barriera finita e decrescita esponenziale di T con lo spessore.",
  tags: ["effetto tunnel", "onda evanescente", "barriera di potenziale", "risonanza", "applicazioni"],
  root: {
    label: "Effetto tunnel e spessore della barriera",
    children: [
      {
        label: "Origine qualitativa (1D)",
        children: [
          { label: "potenziale sinusoidale $\\to$ onda quadra, $E <$ massimo di $V$" },
          {
            label: "regione con $E - V < 0$",
            children: [
              { label: "soluzione esponenziale reale" },
              { label: "presenti <b>entrambi</b> i termini $e^{\\pm\\beta x}$" },
              { label: "code asintotiche: uno scartato per quadrato-integrabilità" },
            ],
          },
          { label: "fuori: sinusoide pura" },
          { label: "probabilità non nulla dentro e oltre la barriera" },
          { label: "oltre la barriera $\\psi$ minore dell'incidente, ma non nulla" },
        ],
      },
      {
        label: "Barriera semi-infinita (gradino, $V_0 > E > 0$)",
        children: [
          { label: "$q^2 = -\\rho^2 < 0 \\implies q = i\\rho$" },
          { label: "$\\phi'' - \\rho^2\\phi = 0$, $\\phi_{II} = Ee^{-\\rho x}$" },
          {
            label: "Onda evanescente",
            children: [
              { label: "decadimento esponenziale con larghezza $1/\\rho$" },
            ],
          },
          {
            label: "Nessuna trasmissione",
            children: [
              { label: "$R = \\left|\\frac{k-i\\rho}{k+i\\rho}\\right|^2 = 1$" },
              { label: "$J_{II} = 0$ perché $\\phi_{II}$ è reale" },
              { label: "ma probabilità $\\neq 0$ nella regione proibita" },
              { label: "tempo $\\tau$ trascorso dentro la barriera" },
            ],
          },
          { label: "spessore finito $\\to$ coda si raccorda a onda propagante" },
        ],
      },
      {
        label: "Barriera finita di larghezza $l$, $E < V_0$",
        children: [
          {
            label: "Soluzioni per regione",
            children: [
              { label: "I e III: sinusoidi, stessa frequenza" },
              { label: "III: ampiezza minore della I" },
              { label: "II: $\\phi_{II}(x) = Ce^{-\\rho x} + De^{\\rho x}$" },
              { label: "combinazione di $\\cosh$ e $\\sinh$" },
            ],
          },
          {
            label: "Coefficienti (raccordo ai due salti)",
            children: [
              { label: "$T = \\frac{4k^2\\rho^2}{4k^2\\rho^2 + (k^2+\\rho^2)^2\\sinh^2(\\rho l)}$" },
              { label: "$R = 1 - T$" },
              { label: "$k^2 = 2mE/\\hbar^2$" },
            ],
          },
          { label: "effetto tunnel: passaggio senza energia sufficiente" },
        ],
      },
      {
        label: "Dipendenza da $l$: il termine $\\sinh^2(\\rho l)$",
        children: [
          { label: "$T \\propto$ reciproco di $\\sinh^2$, cioè di un esponenziale" },
          {
            label: "Limite $\\rho l \\gg 1$",
            children: [
              { label: "$T = \\frac{16E(V_0-E)}{V_0^2}e^{-2\\rho l}$" },
              { label: "$\\rho = \\sqrt{2m(V_0-E)}/\\hbar$" },
              { label: "$T = \\frac{16E(V_0-E)}{V_0^2}e^{-\\frac{2l}{\\hbar}\\sqrt{2m(V_0-E)}}$" },
            ],
          },
          {
            label: "Tre dipendenze nell'esponente",
            children: [
              { label: "spessore $l$" },
              { label: "massa $m$" },
              { label: "profondità sotto barriera $V_0 - E$" },
            ],
          },
          { label: "prefattore $16E(V_0-E)/V_0^2$: solo polinomiale" },
          { label: "raddoppiare $l$ non dimezza $T$: la eleva al quadrato" },
        ],
      },
      {
        label: "Confronto con $E > V_0$",
        children: [
          { label: "compare $q$ reale e $\\sin^2(ql)$ al posto di $\\sinh^2(\\rho l)$" },
          {
            label: "Sopra barriera",
            children: [
              { label: "dipendenza da $l$ oscillante" },
              { label: "$\\sin(ql)=0 \\implies ql = n\\pi$: $R=0$, $T=1$" },
              { label: "scattering in risonanza (Ramsauer-Townsend)" },
            ],
          },
          {
            label: "Sotto barriera",
            children: [
              { label: "sostituzione $q \\to i\\rho$: circolare $\\to$ iperbolica" },
              { label: "decrescita monotona di $T$ con $l$" },
              { label: "nessun massimo di trasmissione perfetta" },
            ],
          },
        ],
      },
      {
        label: "Applicazioni (tre premi Nobel)",
        children: [
          { label: "microscopio a effetto tunnel (Binnig)" },
          { label: "maser ad ammoniaca (laser a microonde)" },
          { label: "diodo a effetto tunnel" },
          { label: "sfruttano la sensibilità esponenziale allo spessore" },
        ],
      },
    ],
  },
});
