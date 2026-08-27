/* Generated from: Applicazione W-S - particella nella scatola.md */
registerMindMap({
  id: "applicazione-ws-particella-nella-scatola",
  title: "Applicazione W-S - particella nella scatola",
  subject: "Fisica III",
  description: "Quantizzazione di momento ed energia di una particella confinata, ottenuta applicando le regole di Wilson-Sommerfeld al caso 1D e 3D.",
  tags: ["vecchia teoria dei quanti", "particella in una scatola", "quantizzazione", "degenerazione", "funzione di partizione"],
  root: {
    label: "W-S applicata alla particella in una scatola",
    children: [
      { label: "Significato", children: [
        { label: "Il confinamento genera quantizzazione" },
        { label: "Livelli di energia discreti" },
        { label: "Natura discreta della materia a livello atomico" },
      ] },
      { label: "Sistema 1D", children: [
        { label: "Massa $m$ vincolata all'asse $x$" },
        { label: "Regione $0 \\le x \\le L$" },
        { label: "Moto periodico: avanti e indietro tra le pareti" },
        { label: "Inversione del verso in $x = 0$ e $x = L$" },
        { label: "Coordinata generalizzata $x$, momento coniugato $p_x$" },
      ] },
      { label: "Integrale d'azione", children: [
        { label: "Regola generale: $\\oint p_q \\, dq = n_q h$" },
        { label: "Periodo completo = andata + ritorno" },
        { label: "$\\oint p_x \\, dx = \\int_0^L p_x \\, dx + \\int_L^0 (-p_x) \\, dx$" },
        { label: "I due contributi si sommano: $= 2 \\int_0^L p_x \\, dx = 2Lp_x$" },
      ] },
      { label: "Quantizzazione 1D", children: [
        { label: "Condizione: $2Lp_x = nh$" },
        { label: "Momento: $p_x = \\frac{nh}{2L}$" },
        { label: "Energia puramente cinetica: $E = \\frac{p_x^2}{2m}$" },
        { label: "Livelli: $E_n = \\frac{n^2 h^2}{8mL^2}$" },
        { label: "$E_n \\propto n^2$ e $E_n \\propto 1/L^2$" },
      ] },
      { label: "Caso 3D", children: [
        { label: "Parallelepipedo di lati $L_x, L_y, L_z$" },
        { label: "W-S applicata separatamente per $i = x, y, z$" },
        { label: "$\\oint p_i \\, di = n_i h \\Rightarrow p_i = \\frac{n_i h}{2L_i}$" },
        { label: "$E = \\frac{h^2}{8m}\\left( \\frac{n_x^2}{L_x^2} + \\frac{n_y^2}{L_y^2} + \\frac{n_z^2}{L_z^2} \\right)$" },
        { label: "Scatola cubica: $E = \\frac{h^2}{8mL^2}(n_x^2 + n_y^2 + n_z^2)$" },
      ] },
      { label: "Conseguenze statistiche", children: [
        { label: "Degenerazione dei livelli" },
        { label: "Terne $(n_x, n_y, n_z)$ con stessa energia" },
        { label: "Peso statistico nella funzione di partizione" },
      ] },
    ],
  },
});
