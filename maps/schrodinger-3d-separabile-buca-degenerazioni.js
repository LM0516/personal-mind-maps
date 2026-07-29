/* Generated from: Eq. di Schrödinger in 3D con potenziale separabile. Buca 3D. Commenti sulle degenerazioni */
registerMindMap({
  id: "schrodinger-3d-separabile-buca-degenerazioni",
  title: "Schrödinger 3D con potenziale separabile, buca 3D e degenerazioni",
  subject: "Meccanica quantistica",
  description:
    "Separazione di variabili in 3D, buca infinita tridimensionale e origine delle degenerazioni.",
  tags: [
    "potenziale separabile",
    "buca 3D",
    "numeri quantici",
    "degenerazione",
    "oscillatore 3D",
  ],
  root: {
    label: "Schrödinger 3D separabile",
    children: [
      {
        label: "Equazione stazionaria in 3D",
        children: [
          { label: "$-\\frac{\\hbar^2}{2m}\\nabla^2\\phi + V(x,y,z)\\,\\phi = E\\phi$" },
          { label: "Potenziale stazionario" },
        ],
      },
      {
        label: "Potenziale separabile",
        children: [
          { label: "Somma di contributi a una variabile" },
          { label: "$V(x,y,z) = W(x) + U(y) + S(z)$" },
          {
            label: "Soluzione a variabili separabili",
            children: [
              { label: "$\\phi(x,y,z) = X(x)Y(y)Z(z)$" },
              { label: "Si divide per $XYZ$" },
              { label: "Somma di funzioni di variabili diverse $=$ costante" },
              { label: "$\\Rightarrow$ ciascun addendo separatamente costante" },
            ],
          },
          {
            label: "Sistema di 3 problemi 1D",
            children: [
              { label: "$-\\frac{\\hbar^2}{2m}X'' + WX = E_1X$ (e analoghe)" },
              { label: "$E = E_1 + E_2 + E_3$" },
              { label: "3D $\\to$ tre problemi monodimensionali indipendenti" },
            ],
          },
        ],
      },
      {
        label: "Buca 3D infinita",
        children: [
          { label: "$V=0$ in $[0,a]\\times[0,b]\\times[0,c]$, $\\infty$ fuori" },
          {
            label: "Energia",
            children: [
              {
                label:
                  "$E_{n_1n_2n_3} = n_1^2\\frac{\\pi^2\\hbar^2}{2ma^2} + n_2^2\\frac{\\pi^2\\hbar^2}{2mb^2} + n_3^2\\frac{\\pi^2\\hbar^2}{2mc^2}$",
              },
              { label: "Dipende da tre indici (uno per problema 1D)" },
            ],
          },
          {
            label: "Funzione d'onda",
            children: [
              {
                label:
                  "$\\phi = \\sqrt{\\frac{8}{abc}}\\sin\\!\\left(\\frac{n_1\\pi x}{a}\\right)\\sin\\!\\left(\\frac{n_2\\pi y}{b}\\right)\\sin\\!\\left(\\frac{n_3\\pi z}{c}\\right)$",
              },
              { label: "Gli $n_i$ sono i numeri quantici" },
            ],
          },
        ],
      },
      {
        label: "Ruolo della simmetria dei lati",
        children: [
          {
            label: "Lati incommensurabili",
            children: [
              { label: "Rapporti irrazionali $\\Rightarrow$ nessuna simmetria" },
              { label: "Nessuna terna riproduce l'energia di un'altra" },
            ],
          },
          {
            label: "Lati commensurabili",
            children: [
              { label: "Il quadrato permette compensazioni" },
              { label: "Es. $b = 2a$ con $n_2 = 2n_1$" },
              { label: "Simmetrie $\\to$ leggi di conservazione" },
            ],
          },
          {
            label: "Simmetria massima $a=b=c$",
            children: [
              {
                label:
                  "$E_{n_1n_2n_3} = \\frac{\\pi^2\\hbar^2}{2ma^2}(n_1^2+n_2^2+n_3^2)$",
              },
              {
                label: "Stato fondamentale",
                children: [
                  { label: "$E_{111} = 3\\frac{\\pi^2\\hbar^2}{2ma^2}$" },
                  { label: "$\\phi_{111} = \\sqrt{\\frac{8}{a^3}}\\sin^3\\!\\left(\\frac{\\pi x}{a}\\right)$" },
                ],
              },
              {
                label: "Primo stato eccitato",
                children: [
                  { label: "Terne $112$, $121$, $211$" },
                  { label: "$E = 6\\,\\frac{\\pi^2\\hbar^2}{2ma^2}$" },
                  { label: "Tre volte degenere" },
                ],
              },
            ],
          },
        ],
      },
      {
        label: "Degenerazione: osservazioni",
        children: [
          {
            label: "Buca 1D infinita",
            children: [
              { label: "A ogni $E_n$ una sola $\\phi_n$" },
              { label: "Nessuna degenerazione" },
            ],
          },
          {
            label: "Definizione",
            children: [
              { label: "Stessa energia, autofunzioni diverse" },
              { label: "Naturale in 3D" },
            ],
          },
          {
            label: "Da simmetria (spettro discreto)",
            children: [
              { label: "Parametri commensurabili ($a,b,c$ o $\\omega_i$)" },
              { label: "Incommensurabili $\\Rightarrow$ degenerazione scompare" },
            ],
          },
          {
            label: "Nello spettro continuo",
            children: [
              { label: "Particella libera: $e^{ikx}$ ed $e^{-ikx}$" },
              { label: "Stessa $E = p^2/2m$" },
              { label: "Dovuta alla continuità dello spettro" },
            ],
          },
        ],
      },
      {
        label: "Oscillatore armonico 3D",
        children: [
          { label: "Altro potenziale separabile: $\\hat{H} = \\hat{H}_x + \\hat{H}_y + \\hat{H}_z$" },
          {
            label:
              "$E = \\hbar\\omega_1(n_1+\\tfrac12) + \\hbar\\omega_2(n_2+\\tfrac12) + \\hbar\\omega_3(n_3+\\tfrac12)$",
          },
          {
            label: "Caso isotropo $\\omega_1=\\omega_2=\\omega_3$",
            children: [
              { label: "Sfero-simmetrico: $V = \\tfrac12 m\\omega^2 r^2$" },
              { label: "$n_{\\text{deg}} = \\tfrac12(n+1)(n+2)$, con $n = n_1+n_2+n_3$" },
            ],
          },
          {
            label: "Conteggio esplicito",
            children: [
              { label: "$n=0$: $E=\\tfrac32\\hbar\\omega$, non degenere" },
              { label: "$n=1$: $E=\\tfrac52\\hbar\\omega$, 3 volte degenere" },
              { label: "$n=2$: 6 combinazioni, 6 gradi" },
            ],
          },
        ],
      },
    ],
  },
});
