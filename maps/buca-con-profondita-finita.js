/* Generated from: Buca con profondità finita */
registerMindMap({
  id: "buca-con-profondita-finita",
  title: "Buca con profondità finita",
  subject: "Meccanica Quantistica",
  description: "Stati legati in una buca di profondità finita: soluzioni pari e dispari, equazioni trascendenti, limite di buca infinita.",
  tags: ["buca finita", "stati legati", "parità", "equazione trascendente"],
  root: {
    label: "Buca di profondità finita",
    children: [
      {
        label: "Impostazione",
        children: [
          { label: "$V=-V_0$ per $-a<x<a$" },
          { label: "$E>0$: come barriera finita" },
          { label: "Interesse: stati legati $-V_0<E<0$" },
          { label: "Attesa qualitativa", children: [
            { label: "dentro: sinusoide" },
            { label: "fuori: esponenziali reali decrescenti" },
            { label: "livelli eccitati possono mancare (buca poco profonda)" },
          ] },
        ],
      },
      {
        label: "Equazione e parametri",
        children: [
          { label: "$\\varphi''+\\frac{2m}{\\hbar^2}[E-V]\\varphi=0$" },
          { label: "Fuori: $-k^2=\\frac{2mE}{\\hbar^2}<0$, $k^2>0$" },
          { label: "Dentro: $q^2=\\frac{2m}{\\hbar^2}(V_0-|E|)>0$" },
          { label: "segni opposti ⇐ energia negativa" },
        ],
      },
      {
        label: "Tre regioni",
        children: [
          { label: "$\\varphi_I=Ae^{-kx}+Be^{kx}$" },
          { label: "$\\varphi_{II}=C\\cos(qx)+D\\sin(qx)$" },
          { label: "$\\varphi_{III}=Ee^{-kx}+Fe^{kx}$" },
          { label: "$\\varphi\\in L^2(\\mathbb{R})\\Rightarrow A=F=0$" },
        ],
      },
      {
        label: "Raccordo in $x=\\pm a$",
        children: [
          { label: "$\\varphi$ e $\\varphi'$ continue" },
          { label: "5 incognite, 4 equazioni" },
          { label: "incognita anche $E$ (dentro $k$ e $q$)" },
          { label: "$k=q\\frac{C\\sin(qa)+D\\cos(qa)}{C\\cos(qa)-D\\sin(qa)}$" },
          { label: "$k=-q\\frac{-C\\sin(qa)+D\\cos(qa)}{C\\cos(qa)+D\\sin(qa)}$" },
          { label: "Uguagliando: $CD=0$" },
        ],
      },
      {
        label: "Due casi esclusivi (parità)",
        children: [
          { label: "$D=0$: $\\cos(qx)$, soluzioni pari", children: [
            { label: "$k=q\\tan(qa)$" },
          ] },
          { label: "$C=0$: $\\sin(qx)$, soluzioni dispari", children: [
            { label: "$k=-\\frac{q}{\\tan(qa)}$" },
          ] },
        ],
      },
      {
        label: "Adimensionalizzazione",
        children: [
          { label: "$y=qa$, $\\lambda=\\frac{2ma^2}{\\hbar^2}V_0$" },
          { label: "$y^2=\\lambda-k^2a^2$" },
          { label: "$ka=\\sqrt{\\lambda-y^2}>0$" },
        ],
      },
      {
        label: "Soluzioni pari",
        children: [
          { label: "$\\tan y=\\frac{1}{y}\\sqrt{\\lambda-y^2}>0$" },
          { label: "risoluzione numerica / grafica" },
          { label: "sempre almeno un'intersezione", children: [
            { label: "stato fondamentale esiste sempre" },
            { label: "anche per buca pochissimo profonda" },
          ] },
          { label: "$\\lambda$ cresce → più soluzioni" },
          { label: "$\\lambda\\to\\infty$: $y=(n+\\tfrac{1}{2})\\pi$, $n\\in\\mathbb{N}\\cup\\{0\\}$" },
          { label: "limite: buca infinita", children: [
            { label: "rimuovere l'infinito portato da $\\lambda$" },
            { label: "attenzione: scatola $0<x<a$ vs buca centrata $-a<x<a$" },
          ] },
        ],
      },
      {
        label: "Soluzioni dispari",
        children: [
          { label: "$\\frac{\\sqrt{\\lambda-y^2}}{y}=-\\frac{1}{\\tan y}=\\tan\\left(\\frac{\\pi}{2}+y\\right)$" },
          { label: "nessuna soluzione se $\\sqrt{\\lambda}<\\frac{\\pi}{2}$", children: [
            { label: "$V_0<\\frac{\\hbar^2}{2ma^2}\\left(\\frac{\\pi}{2}\\right)^2$" },
          ] },
          { label: "$\\lambda\\to\\infty$: $y=n\\pi$, $n\\in\\mathbb{N}\\setminus\\{0\\}$" },
        ],
      },
      {
        label: "Conclusioni",
        children: [
          { label: "costanti $C,D,E$ in funzione di $B$" },
          { label: "$B$ da normalizzazione" },
          { label: "spettro discreto" },
          { label: "livelli alternati pari / dispari" },
          { label: "Parità", children: [
            { label: "numero quantico delle autofunzioni" },
            { label: "si conserva nel tempo" },
          ] },
        ],
      },
      {
        label: "Analogia atomo di idrogeno",
        children: [
          { label: "stesse equazioni" },
          { label: "condizione extra $\\varphi(0)=0$" },
          { label: "soluzioni dispari per $x>0$" },
        ],
      },
    ],
  },
});
