/* Generated from: Oscillatore armonico in 3D. Discussione soluzioni e degenerazioni */
registerMindMap({
  id: "oscillatore-armonico-3d-degenerazioni",
  title: "Oscillatore armonico in 3D: soluzioni e degenerazioni",
  subject: "Meccanica quantistica",
  description:
    "Separabilità dell'oscillatore 3D, additività dell'energia e conteggio delle degenerazioni nel caso isotropo e commensurabile.",
  tags: [
    "oscillatore armonico 3D",
    "separabilità",
    "degenerazione",
    "isotropia",
    "operatori di creazione",
  ],
  root: {
    label: "Oscillatore armonico 3D",
    children: [
      {
        label: "Hamiltoniana",
        children: [
          {
            label:
              "$\\hat H = \\frac{\\hat p^2}{2m} + \\tfrac12 m(\\omega_1^2x^2+\\omega_2^2y^2+\\omega_3^2z^2)$",
          },
          {
            label:
              "Coordinate: $-\\frac{\\hbar^2}{2m}\\nabla^2 + \\tfrac12 m(\\omega_1^2x^2+\\omega_2^2y^2+\\omega_3^2z^2)$",
          },
        ],
      },
      {
        label: "Separabilità",
        children: [
          { label: "Potenziale = somma di termini a una variabile" },
          { label: "$\\hat H = \\hat H_x + \\hat H_y + \\hat H_z$" },
          { label: "$\\hat H_i = -\\frac{\\hbar^2}{2m}\\partial_{x_i}^2 + \\tfrac12 m\\omega_i^2x_i^2$" },
          { label: "$\\Rightarrow$ tre problemi 1D indipendenti (già noti)" },
        ],
      },
      {
        label: "Soluzioni",
        children: [
          {
            label: "Rappresentazione coordinate",
            children: [
              {
                label:
                  "$\\phi(x,y,z) = \\phi^{\\omega_1}_{n_1}(x)\\,\\phi^{\\omega_2}_{n_2}(y)\\,\\phi^{\\omega_3}_{n_3}(z)$",
              },
              { label: "Prodotto di autofunzioni monodimensionali" },
            ],
          },
          {
            label: "Rappresentazione $|n\\rangle$",
            children: [
              { label: "Prodotto tensoriale dei tre spazi" },
              {
                label:
                  "$|n_1n_2n_3\\rangle = \\frac{(\\hat a_1^\\dagger)^{n_1}(\\hat a_2^\\dagger)^{n_2}(\\hat a_3^\\dagger)^{n_3}}{\\sqrt{n_1!\\,n_2!\\,n_3!}}|000\\rangle$",
              },
              { label: "Tre creatori indipendenti dal vuoto" },
            ],
          },
        ],
      },
      {
        label: "Energia additiva",
        children: [
          {
            label:
              "$E_{n_1n_2n_3} = \\hbar\\omega_1(n_1+\\tfrac12)+\\hbar\\omega_2(n_2+\\tfrac12)+\\hbar\\omega_3(n_3+\\tfrac12)$",
          },
          { label: "$n_1,n_2,n_3 \\in \\mathbb{N}_0$" },
          { label: "L'additività è ciò che rende possibile la degenerazione" },
        ],
      },
      {
        label: "Quando c'è degenerazione",
        children: [
          {
            label: "$\\omega_i$ incommensurabili",
            children: [
              { label: "Nessuna terna riproduce la somma di un'altra" },
              { label: "Spettro non degenere" },
            ],
          },
          { label: "$\\omega_i$ commensurabili" },
          { label: "Aumento di simmetria" },
        ],
      },
      {
        label: "Simmetria massima (isotropo)",
        children: [
          { label: "$\\omega_1=\\omega_2=\\omega_3\\equiv\\omega$" },
          { label: "$V = \\tfrac12 m\\omega^2 r^2 = V(r)$: sfero-simmetrico" },
          { label: "$\\vec L$ e la sua proiezione conservati (classico e quantistico)" },
          { label: "$E = \\hbar\\omega(n_1+n_2+n_3+\\tfrac32)$: dipende solo dalla somma" },
        ],
      },
      {
        label: "Conteggio delle degenerazioni",
        children: [
          { label: "$n=0$: $E=\\tfrac32\\hbar\\omega$, stato unico" },
          { label: "$n=1$: $E=\\tfrac52\\hbar\\omega$, 3 volte degenere" },
          { label: "$n=2$: 6 combinazioni" },
          { label: "$n_{\\text{deg}} = \\tfrac12(n+1)(n+2)$, $n=n_1+n_2+n_3$" },
        ],
      },
      {
        label: "Generalizzazione a $k$ dimensioni",
        children: [
          { label: "$n_{\\text{deg}} = \\binom{n+k-1}{k-1} = \\frac{(n+k-1)!}{n!\\,(k-1)!}$" },
          {
            label: "Combinatoria",
            children: [
              { label: "$n$ oggetti identici in $k$ contenitori" },
              { label: "$k-1$ divisori $\\Rightarrow$ $(n+k-1)!$ disposizioni" },
              { label: "Si dividono gli scambi fra identici e fra divisori" },
            ],
          },
          {
            label: "$k=2$: oscillatore isotropo 2D",
            children: [
              { label: "$E_n = (n+1)\\hbar\\omega$, $n = n_x+n_y$" },
              { label: "$d_n = n+1$" },
            ],
          },
        ],
      },
      {
        label: "Esempio: anisotropo commensurabile",
        children: [
          { label: "Mettere in evidenza il rapporto: $E = \\hbar\\omega(c_0+a\\,n_x+b\\,n_y+c\\,n_z)$" },
          { label: "Es. $\\omega_z = 2\\omega$: $E = \\hbar\\omega(2+n_x+n_y+2n_z)$" },
          { label: "Per ogni $N$ crescente contare le terne $\\ge 0$ che lo realizzano" },
          {
            label: "Stato generale a energia fissata",
            children: [
              { label: "$|\\psi\\rangle = \\sum_i c_i|n_x^{(i)}n_y^{(i)}n_z^{(i)}\\rangle$, $\\sum_i|c_i|^2=1$" },
              { label: "$\\langle x^2\\rangle = \\frac{\\hbar}{m\\omega_x}(n_x+\\tfrac12)$ su ogni componente" },
              { label: "Somma pesata con $|c_i|^2$: termini incrociati nulli se l'operatore è diagonale" },
            ],
          },
        ],
      },
    ],
  },
});
