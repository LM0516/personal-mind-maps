/* Generated from: Particelle libere. Flusso. Barriere varie */
registerMindMap({
  id: "particelle-libere-flusso-barriere",
  title: "Particelle libere. Flusso. Barriere varie",
  subject: "Meccanica Quantistica",
  description: "Particella libera, corrente di probabilità, gradini e barriere di potenziale, effetto tunnel.",
  tags: ["particella libera", "flusso di probabilità", "barriera di potenziale", "effetto tunnel"],
  root: {
    label: "Particelle libere, flusso e barriere",
    children: [
      {
        label: "Particella libera",
        children: [
          { label: "$V(x)=0$", children: [
            { label: "$-\\frac{\\hbar^2}{2m}\\varphi''=E\\varphi$" },
            { label: "nessuna soluzione per $E<0$" },
            { label: "$\\varphi''+k^2\\varphi=0,\\ k^2=\\frac{2mE}{\\hbar^2}$" },
          ] },
          { label: "Soluzioni: onde piane", children: [
            { label: "$\\varphi_p=Ae^{ikx}+Be^{-ikx}$" },
            { label: "$p=\\hbar k,\\ E=p^2/2m$" },
            { label: "autofunzioni di $\\hat p$: $\\hat p\\varphi_{p+}=p\\varphi_{p+}$" },
          ] },
          { label: "Spettro continuo", children: [
            { label: "nessun punto di inversione → $E$ non vincolata" },
            { label: "degenerazione: due onde ($\\pm$) stessa $E$" },
          ] },
          { label: "Non normalizzabilità", children: [
            { label: "$\\int|\\varphi_{p+}|^2dx\\to\\infty$" },
            { label: "esistono solo combinazioni lineari (pacchetti)" },
          ] },
          { label: "Base del continuo", children: [
            { label: "$u_p=\\frac{1}{\\sqrt{2\\pi\\hbar}}e^{ipx/\\hbar}$" },
            { label: "$\\int u^*_{p'}u_p\\,dx=\\delta(p-p')$" },
            { label: "base di $L^2(\\mathbb{R})$: $\\Psi(x)=\\int\\Phi(p)u_p\\,dp$" },
            { label: "$\\Phi(p)$: quanto momento $p$ c'è in $\\Psi$" },
          ] },
        ],
      },
      {
        label: "Flusso di probabilità",
        children: [
          { label: "Stati stazionari", children: [
            { label: "$\\partial_t|\\varphi|^2=0=-\\partial_xJ_x$" },
            { label: "$J_x=\\text{cost}$" },
          ] },
          { label: "$J_x=\\frac{\\hbar}{2mi}[\\varphi^*\\partial_x\\varphi-(\\partial_x\\varphi^*)\\varphi]$" },
          { label: "Onda singola $A\\varphi_{p+}$", children: [
            { label: "$\\rho=|A|^2$" },
            { label: "$J=\\frac{p}{m}|A|^2=v\\rho$" },
            { label: "analogia fluido / cariche" },
          ] },
          { label: "Interpretazione", children: [
            { label: "insieme di particelle, non una singola" },
            { label: "cilindro $v\\Delta t$ attraversa l'area" },
            { label: "due flussi: destra e sinistra" },
          ] },
        ],
      },
      {
        label: "Barriera infinita (buca)",
        children: [
          { label: "$V=0$ in $0<x<a$, $\\infty$ altrove" },
          { label: "Raccordo", children: [
            { label: "$\\varphi\\equiv0$ dove $V=\\infty$" },
            { label: "$\\varphi$ continua, $\\varphi'$ discontinua" },
            { label: "$\\varphi(0)=\\varphi(a)=0$" },
          ] },
          { label: "Soluzione", children: [
            { label: "$\\varphi=A\\sin(kx)$, $B=0$" },
            { label: "$\\sin(ka)=0\\Rightarrow k=n\\pi/a$" },
          ] },
          { label: "Quantizzazione", children: [
            { label: "$E_n=n^2\\frac{\\pi^2\\hbar^2}{2ma^2}$" },
            { label: "energia minima $>0$" },
            { label: "$E\\propto1/a^2$" },
          ] },
        ],
      },
      {
        label: "Gradino di potenziale",
        children: [
          { label: "Impostazione", children: [
            { label: "$\\varphi''+\\frac{2m}{\\hbar^2}[E-V]\\varphi=0$" },
            { label: "$k^2=\\frac{2mE}{\\hbar^2},\\ q^2=\\frac{2m(E-V_0)}{\\hbar^2}$" },
            { label: "raccordo finito: $\\varphi$ e $\\varphi'$ continue" },
            { label: "$D=0$: nessuna corrente da $+\\infty$" },
          ] },
          { label: "Caso $E>V_0$", children: [
            { label: "$B=\\frac{k-q}{k+q}A,\\ C=\\frac{2k}{k+q}A$" },
            { label: "$T=\\frac{4kq}{(k+q)^2}$" },
            { label: "$R=\\frac{(k-q)^2}{(k+q)^2}$, $T+R=1$" },
            { label: "riflessione senza analogo classico" },
            { label: "limite $E\\gg V_0$: $k\\approx q$, $R=0$" },
            { label: "analogia: campo E tra dielettrici" },
          ] },
          { label: "Caso $V_0>E>0$", children: [
            { label: "$q=i\\rho$, $\\varphi_{II}=Ee^{-\\rho x}$" },
            { label: "$\\varphi_{II}$ reale → $J_{II}=0$" },
            { label: "$R=1$: riflessione totale" },
            { label: "onda evanescente, larghezza $1/\\rho$" },
            { label: "penetrazione per un tempo $\\tau$" },
            { label: "$B/A$ complesso, modulo 1 (sfasamento)" },
            { label: "analogia ottica: riflessione totale" },
          ] },
        ],
      },
      {
        label: "Barriera di spessore finito $l$",
        children: [
          { label: "tre regioni, $F=0$" },
          { label: "Caso $E>V_0$", children: [
            { label: "$T=\\frac{4k^2q^2}{4k^2q^2+(k^2-q^2)^2\\sin^2(ql)}$" },
            { label: "$R=1-T$" },
            { label: "risonanza: $\\sin(ql)=0\\Rightarrow ql=n\\pi$" },
            { label: "$R=0,\\ T=1$: misura di $l$ nota $E$" },
            { label: "esperimento Ramsauer–Townsend" },
            { label: "vale anche per buca finita $-V_0$" },
          ] },
          { label: "Pacchetto gaussiano", children: [
            { label: "riflessioni multiple ai due salti" },
            { label: "flusso continuo, non singola particella" },
            { label: "riflessione nulla per interferenza distruttiva" },
          ] },
        ],
      },
      {
        label: "Effetto tunnel ($E<V_0$)",
        children: [
          { label: "$\\rho^2=-q^2$, $\\varphi_{II}=Ce^{-\\rho x}+De^{\\rho x}$" },
          { label: "sinusoide → esponenziale → sinusoide di ampiezza minore" },
          { label: "$T=\\frac{4k^2\\rho^2}{4k^2\\rho^2+(k^2+\\rho^2)^2\\sinh^2(\\rho l)}$" },
          { label: "Limite $\\rho l\\gg1$", children: [
            { label: "$T=\\frac{16E(V_0-E)}{V_0^2}e^{-\\frac{2l}{\\hbar}\\sqrt{2m(V_0-E)}}$" },
            { label: "decrescita esponenziale" },
          ] },
          { label: "Caso generale", children: [
            { label: "$E-V<0$: esponenziali reali $e^{\\pm\\beta x}$" },
            { label: "fuori: sinusoide pura" },
            { label: "oltre la barriera $\\varphi$ minore ma non nulla" },
          ] },
          { label: "Applicazioni (3 Nobel)", children: [
            { label: "microscopio a effetto tunnel (Binnig)" },
            { label: "maser ad ammoniaca" },
            { label: "diodo a effetto tunnel" },
          ] },
        ],
      },
    ],
  },
});
