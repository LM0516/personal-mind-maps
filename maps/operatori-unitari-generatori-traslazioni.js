/* Generated from: Operatori unitari e i generatori delle traslazioni spaziali */
registerMindMap({
  id: "operatori-unitari-generatori-traslazioni",
  title: "Operatori unitari e generatori delle traslazioni spaziali",
  subject: "Meccanica Quantistica",
  description:
    "Unitarietà, teorema di Wigner, generatori hermitiani e traslazioni spaziali; simmetrie e leggi di conservazione.",
  tags: [
    "operatori unitari",
    "generatori",
    "traslazioni",
    "simmetrie",
    "teorema di Wigner",
  ],
  root: {
    label: "Operatori unitari e generatori",
    children: [
      {
        label: "Definizione",
        children: [
          { label: "$\\hat U^\\dagger=\\hat U^{-1}$" },
          { label: "$\\hat U\\hat U^\\dagger=\\hat U^\\dagger\\hat U=\\mathbb{I}$" },
          {
            label: "Conserva prodotto scalare",
            children: [
              { label: "$\\langle\\psi'|\\phi'\\rangle=\\langle\\psi|\\phi\\rangle$" },
              { label: "e quindi la norma" },
            ],
          },
          { label: "Generalizza gli ortogonali (rotazioni, riflessioni) a spazi complessi" },
        ],
      },
      {
        label: "Motivo fisico",
        children: [
          { label: "Esperimento traslato/ruotato: fisica invariata" },
          { label: "Prodotti scalari = ampiezze di probabilità" },
          { label: "Invarianza $\\Rightarrow$ $\\hat U^\\dagger\\hat U=\\mathbb{I}$" },
        ],
      },
      {
        label: "Teorema di Wigner",
        children: [
          { label: "Basta $|\\langle\\psi'|\\phi'\\rangle|=|\\langle\\psi|\\phi\\rangle|$" },
          { label: "Caso unitario: $\\langle\\psi'|\\phi'\\rangle=\\langle\\psi|\\phi\\rangle$" },
          {
            label: "Caso anti-unitario",
            children: [
              { label: "$\\langle\\psi'|\\phi'\\rangle=\\langle\\psi|\\phi\\rangle^*$" },
              { label: "Antilineare: $\\hat{\\tilde U}(c|\\psi\\rangle)=c^*\\hat{\\tilde U}|\\psi\\rangle$" },
              { label: "Time reversal" },
              { label: "Simmetria CPT (non CP, CT, PT)" },
            ],
          },
        ],
      },
      {
        label: "Proprietà algebriche",
        children: [
          { label: "$\\hat F$ hermitiano $\\Rightarrow$ $\\hat U=e^{i\\hat F}$ unitario" },
          { label: "Viceversa $\\hat U=e^{i\\alpha\\hat A}$, $\\hat A$ hermitiano = generatore" },
          { label: "Prodotto di unitari è unitario" },
          { label: "Autovalori $u=e^{i\\chi}$, modulo 1" },
          { label: "Autovettori di autovalori diversi ortogonali" },
          { label: "C.N.S.: manda basi ortonormali in basi ortonormali" },
          { label: "Cambi di base: $A'=S^\\dagger A S$" },
        ],
      },
      {
        label: "Trasformazione degli operatori",
        children: [
          { label: "$\\tilde A=\\hat U\\hat A\\hat U^\\dagger$" },
          { label: "Autovettori trasformati, autovalori invariati" },
          { label: "Hermiticità conservata" },
          { label: "$\\widetilde{f(A)}=f(\\tilde A)$" },
        ],
      },
      {
        label: "Unitario infinitesimo",
        children: [
          { label: "$\\hat U(\\varepsilon)=\\mathbb{I}+\\varepsilon\\hat G+\\dots$" },
          { label: "Unitarietà al I ordine: $\\hat G+\\hat G^\\dagger=0$ (anti-hermitiano)" },
          { label: "$\\hat G=i\\hat F$: $\\hat U(\\varepsilon)=\\mathbb{I}+i\\varepsilon\\hat F$, $\\hat F$ hermitiano" },
          { label: "$\\delta\\hat A=i\\varepsilon[\\hat F,\\hat A]$" },
        ],
      },
      {
        label: "Traslazioni spaziali",
        children: [
          { label: "Ipotesi: $[\\hat Q,\\hat P]=i\\hbar$ (coniugate)" },
          {
            label: "$\\hat S(\\lambda)=e^{-i\\lambda\\hat P/\\hbar}$",
            children: [
              { label: "Unitario: $\\hat S^\\dagger(\\lambda)=\\hat S(-\\lambda)$" },
              { label: "$[\\hat Q,\\hat S]=\\lambda\\hat S$" },
              { label: "$\\hat Q\\hat S(\\lambda)=\\hat S(\\lambda)(\\hat Q+\\lambda)$" },
              { label: "Composizione: $\\hat S(\\lambda)\\hat S(\\mu)=\\hat S(\\lambda+\\mu)$" },
            ],
          },
          {
            label: "Spettro di $\\hat Q$",
            children: [
              { label: "$\\hat S(\\lambda)|q\\rangle=|q+\\lambda\\rangle$" },
              { label: "Continuo su tutto l'asse reale" },
              { label: "Degenerazione uguale per ogni autovalore" },
            ],
          },
          {
            label: "Rappresentazione $\\{|q\\rangle\\}$",
            children: [
              { label: "$\\langle q|\\hat S(\\lambda)|\\psi\\rangle=\\psi(q-\\lambda)$" },
              { label: "Traslazione della funzione d'onda di $\\lambda$" },
              { label: "$\\langle q|\\hat P|\\psi\\rangle=\\frac{\\hbar}{i}\\frac{d}{dq}\\psi(q)$" },
            ],
          },
          {
            label: "Simmetria $\\hat P\\leftrightarrow\\hat Q$",
            children: [
              { label: "$\\hat T(\\mu)=e^{i\\mu\\hat Q/\\hbar}$" },
              { label: "In $\\{|p\\rangle\\}$: $\\hat Q\\to i\\hbar\\,d/dp$" },
              { label: "Fourier: $\\langle q|p\\rangle=(2\\pi\\hbar)^{-1/2}e^{ipq/\\hbar}$" },
            ],
          },
        ],
      },
      {
        label: "Altri generatori",
        children: [
          {
            label: "Rotazioni",
            children: [
              { label: "$\\hat U_x(\\varepsilon)=\\mathbb{I}-\\frac{i}{\\hbar}\\varepsilon\\hat J_x$" },
              { label: "Finita: $\\hat U_x(\\theta)=e^{-i\\theta\\hat J_x/\\hbar}$" },
              { label: "$\\hat J_x$: momento angolare" },
            ],
          },
          {
            label: "Evoluzione temporale",
            children: [
              { label: "$\\hat U(t+dt,t)=\\mathbb{I}-\\frac{i}{\\hbar}\\hat H\\,dt$" },
              { label: "$\\hat H$ costante: $\\hat U=e^{-i\\hat H(t-t_0)/\\hbar}$" },
              { label: "$\\hat H$ genera traslazioni temporali" },
            ],
          },
          { label: "Schema: $\\hat P$, $\\hat J$, $\\hat H$ $\\to$ traslazioni, rotazioni, tempo" },
        ],
      },
      {
        label: "Simmetrie e conservazione",
        children: [
          { label: "Simmetria: $[\\hat Q,\\hat U(t)]=0$" },
          { label: "$\\Rightarrow$ $[\\hat Q,\\hat H]=0$" },
          { label: "$\\hat Q|\\psi_1\\rangle=e^{i\\delta}|\\psi_1\\rangle$ mantenuta nell'evoluzione" },
          { label: "Quantità che commutano con $\\hat H$ sono conservate" },
        ],
      },
    ],
  },
});
