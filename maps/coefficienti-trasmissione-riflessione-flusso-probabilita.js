/* Generated from: Coefficienti di trasmissione-riflessione; definizione del flusso di probabilità */
registerMindMap({
  id: "coefficienti-trasmissione-riflessione-flusso-probabilita",
  title: "Coefficienti di trasmissione-riflessione; flusso di probabilità",
  subject: "Meccanica Quantistica",
  description: "Equazione di continuità, corrente di probabilità e coefficienti T, R per gradino, barriera e tunnel.",
  tags: ["continuità", "corrente di probabilità", "scattering 1D", "effetto tunnel", "risonanza"],
  root: {
    label: "Flusso di probabilità e coefficienti T, R",
    children: [
      {
        label: "Conservazione locale della probabilità",
        children: [
          { label: "Problema: normalizzazione non garantita a $t$ successivo" },
          {
            label: "Da Schrödinger + coniugata",
            children: [
              { label: "$i\\hbar\\,\\partial_t\\Psi = -\\frac{\\hbar^2}{2m}\\nabla^2\\Psi + V\\Psi$" },
              { label: "$V$ reale → termini di potenziale si cancellano" },
              { label: "$\\partial_t|\\Psi|^2 = -\\frac{\\hbar}{2mi}\\left[\\Psi^*\\nabla^2\\Psi - \\Psi\\nabla^2\\Psi^*\\right]$" },
            ],
          },
          {
            label: "Corrente di probabilità $\\vec{J}$",
            children: [
              { label: "$\\vec{J} = \\frac{\\hbar}{2mi}\\left(\\Psi^*\\vec{\\nabla}\\Psi - \\Psi\\vec{\\nabla}\\Psi^*\\right)$" },
              { label: "reale: $\\vec{J} = \\vec{J}^*$" },
              { label: "$\\vec{\\nabla}\\cdot\\vec{J} = \\frac{\\hbar}{2mi}(\\Psi^*\\nabla^2\\Psi - \\Psi\\nabla^2\\Psi^*)$" },
            ],
          },
          {
            label: "Equazione di continuità",
            children: [
              { label: "$\\partial_t\\rho + \\vec{\\nabla}\\cdot\\vec{J} = 0$, con $\\rho = |\\Psi|^2$" },
              { label: "analoga alla carica elettrica: locale, non globale" },
              { label: "$\\partial_t\\int_\\Omega \\rho\\,d^3x = -\\int_{\\partial\\Omega}\\vec{J}\\cdot d\\vec{s}$" },
              { label: "$\\vec{J}\\to 0$ all'infinito → norma costante $=1$" },
              { label: "giustifica $|\\Psi|^2$ come densità di probabilità" },
            ],
          },
        ],
      },
      {
        label: "Gradino di potenziale",
        children: [
          { label: "$V=0$ per $x<0$, $V=V_0>0$ per $x>0$" },
          { label: "$k^2 = \\frac{2mE}{\\hbar^2}$, $q^2 = \\frac{2m(E-V_0)}{\\hbar^2}$" },
          {
            label: "Caso $E > V_0$",
            children: [
              { label: "$\\phi_I = Ae^{ikx}+Be^{-ikx}$, $\\phi_{II} = Ce^{iqx}+De^{-iqx}$" },
              { label: "onde non normalizzabili → si studia il flusso" },
              { label: "$J_I = \\frac{\\hbar k}{m}(|A|^2-|B|^2)$" },
              { label: "$D=0$: nessuna corrente da $+\\infty$" },
              {
                label: "Condizioni di raccordo",
                children: [
                  { label: "$\\phi$ e $\\phi'$ continue (gradino finito)" },
                  { label: "$A+B=C$, $ik(A-B)=iqC$" },
                  { label: "$B = \\frac{k-q}{k+q}A$, $C = \\frac{2k}{k+q}A$" },
                  { label: "manca la terza condizione (normalizzazione)" },
                ],
              },
            ],
          },
          {
            label: "Caso $0 < E < V_0$",
            children: [
              { label: "$q = i\\rho$, $\\phi_{II} = Ee^{-\\rho x}$" },
              { label: "$J_{II}=0$ perché $\\phi_{II}$ è reale" },
              { label: "$R = \\left|\\frac{k-i\\rho}{k+i\\rho}\\right|^2 = 1$: riflessione totale" },
              { label: "onda evanescente, larghezza $1/\\rho$" },
              { label: "$B/A$ complesso, modulo unitario" },
              { label: "analogo: riflessione totale in ottica" },
            ],
          },
        ],
      },
      {
        label: "Coefficienti $T$ e $R$",
        children: [
          { label: "$T \\equiv J_{\\text{trasm}}/J_{\\text{inc}}$, $R \\equiv J_{\\text{rifl}}/J_{\\text{inc}}$" },
          { label: "rapporti di flussi → finiti anche senza normalizzazione" },
          { label: "gradino: $T = \\frac{4kq}{(k+q)^2}$, $R = \\frac{(k-q)^2}{(k+q)^2}$" },
          { label: "$T+R=1$ solo grazie al rapporto di velocità $q/k$" },
          { label: "onda riflessa anche per $E>V_0$: nessun analogo classico" },
          { label: "limite $E \\gg V_0$: $k \\approx q$, $R \\to 0$" },
          { label: "coefficienti complessi → ritardi tra onda riflessa e trasmessa" },
        ],
      },
      {
        label: "Barriera finita di larghezza $l$",
        children: [
          {
            label: "Caso $E > V_0$",
            children: [
              { label: "tre regioni, $F=0$ (nessuna onda da $+\\infty$)" },
              { label: "$T = \\frac{4k^2q^2}{4k^2q^2 + (k^2-q^2)^2\\sin^2(ql)}$" },
              { label: "$R = 1 - T$" },
              { label: "vale anche per buca finita a energia $-V_0$" },
            ],
          },
          {
            label: "Scattering in risonanza",
            children: [
              { label: "$\\sin(ql)=0 \\implies ql = n\\pi$" },
              { label: "$R=0$, $T=1$" },
              { label: "misura di $l$ noto $q$" },
              { label: "esperimento di Ramsauer-Townsend" },
              { label: "interferenza distruttiva dei contributi riflessi" },
            ],
          },
          {
            label: "Effetto tunnel ($E < V_0$)",
            children: [
              { label: "$\\rho^2 = -q^2$, $\\phi_{II} = Ce^{-\\rho x}+De^{\\rho x}$" },
              { label: "$T = \\frac{4k^2\\rho^2}{4k^2\\rho^2 + (k^2+\\rho^2)^2\\sinh^2(\\rho l)}$" },
              { label: "passaggio con $E$ insufficiente" },
              { label: "$\\rho l \\gg 1$: $T = \\frac{16E(V_0-E)}{V_0^2}e^{-\\frac{2l}{\\hbar}\\sqrt{2m(V_0-E)}}$" },
            ],
          },
        ],
      },
    ],
  },
});
