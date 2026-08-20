/* Generated from: Autovalori e autovettori del momento angolare.md */
registerMindMap({
  id: "autovalori-autovettori-momento-angolare",
  title: "Autovalori e autovettori del momento angolare",
  subject: "Meccanica Quantistica",
  description: "Trattazione algebrica del momento angolare: algebra dei commutatori, operatori scaletta, spettro di j e m, rappresentazioni matriciali e caso orbitale.",
  tags: ["momento angolare", "operatori scaletta", "armoniche sferiche", "multipletto"],
  root: {
    label: "Momento angolare: autovalori e autovettori",
    children: [
      { label: "Definizione algebrica", children: [
        { label: "$[\\hat J_j,\\hat J_k]=i\\hbar\\,\\varepsilon_{jkh}\\hat J_h$" },
        { label: "Unica relazione di partenza: mai la forma esplicita" },
        { label: "$\\hat J^2=\\hat J_x^2+\\hat J_y^2+\\hat J_z^2$" },
        { label: "$[\\hat J^2,\\hat J_j]=0$" },
        { label: "Caso orbitale come realizzazione", children: [
          { label: "$\\hat{\\vec L}=\\hat{\\vec x}\\times(-i\\hbar\\vec\\nabla)$" },
          { label: "Da $[\\hat x_j,\\hat p_k]=i\\hbar\\delta_{jk}$ segue la stessa algebra" },
          { label: "$[\\hat L_x,\\hat L_y]=i\\hbar\\hat L_z$" },
        ] },
      ] },
      { label: "Scelta della base", children: [
        { label: "Le tre componenti non commutano: non diagonalizzabili insieme" },
        { label: "Si sceglie una sola componente: $\\hat J_z$" },
        { label: "Motivo: rotazione attorno a $z$ dipende solo da $\\varphi$" },
        { label: "$[\\hat J^2,\\hat J_z]=0\\Rightarrow$ base comune $\\lvert j,m\\rangle$" },
        { label: "$\\hat J^2\\lvert j,m\\rangle=\\hbar^2 j(j+1)\\lvert j,m\\rangle$" },
        { label: "$\\hat J_z\\lvert j,m\\rangle=\\hbar m\\lvert j,m\\rangle$" },
      ] },
      { label: "Perché $j\\ge0$", children: [
        { label: "$\\hat J^2$ definito non negativo" },
        { label: "$\\langle\\psi\\rvert\\hat J^2\\lvert\\psi\\rangle=\\lVert\\hat J_x\\lvert\\psi\\rangle\\rVert^2+\\lVert\\hat J_y\\lvert\\psi\\rangle\\rVert^2+\\lVert\\hat J_z\\lvert\\psi\\rangle\\rVert^2\\ge0$" },
        { label: "$\\lambda=j(j+1)\\ge0$: unica radice non negativa" },
      ] },
      { label: "Operatori scaletta", children: [
        { label: "$\\hat J_\\pm=\\hat J_x\\pm i\\hat J_y$" },
        { label: "Analogia con creazione/distruzione dell'oscillatore" },
        { label: "Non hermitiani: $\\hat J_+^\\dagger=\\hat J_-$" },
        { label: "Commutatori", children: [
          { label: "$[\\hat J_z,\\hat J_\\pm]=\\pm\\hbar\\hat J_\\pm$" },
          { label: "$[\\hat J_+,\\hat J_-]=2\\hbar\\hat J_z$" },
        ] },
        { label: "Prodotti", children: [
          { label: "$\\hat J_+\\hat J_-=\\hat J^2-\\hat J_z^2+\\hbar\\hat J_z$" },
          { label: "$\\hat J_-\\hat J_+=\\hat J^2-\\hat J_z^2-\\hbar\\hat J_z$" },
          { label: "$\\hat J^2=\\tfrac12(\\hat J_+\\hat J_-+\\hat J_-\\hat J_+)+\\hat J_z^2$" },
        ] },
        { label: "Inversione", children: [
          { label: "$\\hat J_x=\\tfrac12(\\hat J_++\\hat J_-)$" },
          { label: "$\\hat J_y=\\tfrac{1}{2i}(\\hat J_+-\\hat J_-)$" },
        ] },
      ] },
      { label: "I tre lemmi", children: [
        { label: "1° lemma: limite su $m$", children: [
          { label: "$\\lVert\\hat J_+\\lvert j,m\\rangle\\rVert^2=\\hbar^2(j-m)(j+m+1)\\ge0$" },
          { label: "$\\lVert\\hat J_-\\lvert j,m\\rangle\\rVert^2=\\hbar^2(j-m+1)(j+m)\\ge0$" },
          { label: "$-j\\le m\\le j$" },
          { label: "Senso fisico: $\\lvert J_z\\rvert$ non supera il modulo totale" },
        ] },
        { label: "2° lemma: azione di $\\hat J_-$", children: [
          { label: "$j$ invariato, $m\\to m-1$" },
          { label: "$\\hat J_-\\lvert j,-j\\rangle=\\vec0$ (scala chiusa in basso)" },
          { label: "Viceversa: $\\hat J_-\\lvert j,m\\rangle=0\\Rightarrow m=-j$" },
        ] },
        { label: "3° lemma: azione di $\\hat J_+$", children: [
          { label: "$j$ invariato, $m\\to m+1$" },
          { label: "$\\hat J_+\\lvert j,j\\rangle=\\vec0$" },
          { label: "Viceversa: $\\hat J_+\\lvert j,m\\rangle=0\\Rightarrow m=j$" },
        ] },
      ] },
      { label: "Spettro e multipletto", children: [
        { label: "$m+j=n_1\\in\\mathbb N_0$ e $j-m=n_2\\in\\mathbb N_0$" },
        { label: "$2j=n\\Rightarrow j=n/2$" },
        { label: "$j$ intero o semi-intero" },
        { label: "$m=-j,-j+1,\\dots,j-1,j$" },
        { label: "$2j+1$ stati: il multipletto" },
        { label: "Momento angolare quantizzato" },
      ] },
      { label: "Coefficienti normalizzati", children: [
        { label: "Da ortonormalità $\\langle j,m\\vert j',m'\\rangle=\\delta_{jj'}\\delta_{mm'}$" },
        { label: "$\\hat J_\\pm\\lvert j,m\\rangle=\\hbar\\sqrt{j(j+1)-m(m\\pm1)}\\,\\lvert j,m\\pm1\\rangle$" },
        { label: "$=\\hbar\\sqrt{(j\\mp m)(j\\pm m+1)}$" },
        { label: "Si annulla per $m=\\pm j$: chiude la scala" },
      ] },
      { label: "Rappresentazione matriciale", children: [
        { label: "Ket $\\to$ colonne, bra $\\to$ righe" },
        { label: "$\\langle j,m\\rvert\\hat J_z\\lvert j',m'\\rangle=\\hbar m\\,\\delta_{jj'}\\delta_{mm'}$" },
        { label: "$\\langle j,m\\rvert\\hat J_\\pm\\lvert j',m'\\rangle=\\hbar\\sqrt{j(j+1)-m'(m'\\pm1)}\\,\\delta_{jj'}\\delta_{m,m'\\pm1}$" },
        { label: "$j=0$: solo $\\lvert0,0\\rangle$, matrici nulle" },
        { label: "$j=1/2$: matrici $2\\times2$", children: [
          { label: "$\\hat J_z=\\frac{\\hbar}{2}\\begin{pmatrix}1&0\\\\0&-1\\end{pmatrix}$" },
          { label: "$\\hat J_x=\\frac{\\hbar}{2}\\begin{pmatrix}0&1\\\\1&0\\end{pmatrix}$" },
          { label: "$\\hat J_y=\\frac{\\hbar}{2}\\begin{pmatrix}0&-i\\\\i&0\\end{pmatrix}$" },
          { label: "$\\hat J^2=\\frac34\\hbar^2\\mathbb 1$" },
          { label: "$\\lvert\\tfrac12,\\tfrac12\\rangle\\doteq\\binom{1}{0}$, $\\lvert\\tfrac12,-\\tfrac12\\rangle\\doteq\\binom{0}{1}$" },
        ] },
        { label: "$j=1$: matrici $3\\times3$", children: [
          { label: "$\\hat J_z=\\hbar\\,\\mathrm{diag}(1,0,-1)$" },
          { label: "$\\hat J_x=\\frac{\\hbar}{\\sqrt2}\\begin{pmatrix}0&1&0\\\\1&0&1\\\\0&1&0\\end{pmatrix}$" },
          { label: "$\\hat J^2=2\\hbar^2\\mathbb 1$" },
        ] },
        { label: "$\\hat J_\\pm$ non hermitiane; $\\hat J_x,\\hat J_y$ hermitiane ma non diagonali" },
      ] },
      { label: "Indeterminazione su $x$ e $y$", children: [
        { label: "$\\langle j,m\\rvert\\hat J_x\\lvert j,m\\rangle=\\langle j,m\\rvert\\hat J_y\\lvert j,m\\rangle=0$" },
        { label: "$\\langle\\hat J_x^2\\rangle=\\langle\\hat J_y^2\\rangle=\\frac{\\hbar^2}{2}[j(j+1)-m^2]$" },
        { label: "$\\Delta J_x=\\Delta J_y=\\hbar\\sqrt{\\tfrac12[j(j+1)-m^2]}$" },
        { label: "Niente proiezione simultanea su tutti gli assi" },
      ] },
      { label: "Caso orbitale", children: [
        { label: "Solo $\\ell=0,1,2,\\dots$ interi" },
        { label: "Univocità di $\\psi$ in $\\varphi$ esclude i semi-interi" },
        { label: "Semi-interi solo per lo spin (grado di libertà interno)" },
        { label: "Armoniche sferiche $Y_\\ell^m(\\theta,\\varphi)=\\langle\\theta,\\varphi\\vert\\ell,m\\rangle$", children: [
          { label: "$\\hat L^2Y_\\ell^m=\\hbar^2\\ell(\\ell+1)Y_\\ell^m$" },
          { label: "$\\hat L_zY_\\ell^m=\\hbar m\\,Y_\\ell^m$" },
          { label: "Ortonormali e complete sulla sfera" },
          { label: "Parità $(-1)^\\ell$" },
        ] },
        { label: "Forma in coordinate sferiche", children: [
          { label: "$\\hat L_z=-i\\hbar\\frac{\\partial}{\\partial\\varphi}$" },
          { label: "$\\hat L_\\pm=\\hbar e^{\\pm i\\varphi}\\left(\\pm\\frac{\\partial}{\\partial\\vartheta}+i\\cot\\vartheta\\frac{\\partial}{\\partial\\varphi}\\right)$" },
          { label: "$\\hat L^2=-\\hbar^2\\left[\\frac{1}{\\sin\\vartheta}\\frac{\\partial}{\\partial\\vartheta}\\left(\\sin\\vartheta\\frac{\\partial}{\\partial\\vartheta}\\right)+\\frac{1}{\\sin^2\\vartheta}\\frac{\\partial^2}{\\partial\\varphi^2}\\right]$" },
        ] },
      ] },
    ],
  },
});
