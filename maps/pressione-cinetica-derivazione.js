/* Generated from: Pressione cinetica - derivazione dalla quantità di moto */
registerMindMap({
  id: "pressione-cinetica-derivazione",
  title: "Pressione cinetica — derivazione",
  subject: "Fisica 3",
  description: "Dalla quantità di moto di un singolo urto alla pressione cinetica e alla temperatura.",
  tags: ["teoria cinetica", "pressione", "quantità di moto", "isotropia", "equipartizione"],
  root: {
    label: "Pressione cinetica",
    children: [
      {
        label: "Ipotesi del modello",
        children: [
          { label: "$N$ molecole identiche, massa $m$" },
          { label: "Urti elastici" },
          { label: "Volume proprio trascurabile" },
          { label: "Isotropia (moto casuale)" },
        ],
      },
      {
        label: "Singolo urto",
        children: [
          { label: "Cubo lato $l$, $V = l^3$" },
          { label: "Parete $\\perp x$, $A = l^2$" },
          { label: "$v_{xi} \\to -v_{xi}$" },
          { label: "$\\Delta p_{xi} = -2mv_{xi}$" },
          { label: "Impulso sulla parete $I_i = 2mv_{xi}$" },
        ],
      },
      {
        label: "Numero di urti",
        children: [
          { label: "Volume cilindrico $A\\,v_{xi}\\Delta t$" },
          { label: "Solo metà va verso la parete" },
          { label: "$N_{urti} = \\frac{1}{2}\\frac{N_i}{V}A v_{xi}\\Delta t$" },
        ],
      },
      {
        label: "Pressione totale",
        children: [
          { label: "$I_{tot,i} = \\frac{N_i m v_{xi}^2 A\\Delta t}{V}$" },
          { label: "$P_i = \\frac{N_i m v_{xi}^2}{V}$" },
          { label: "$P = \\frac{Nm\\langle v_x^2\\rangle}{V}$" },
          { label: "Isotropia: $\\langle v_x^2\\rangle = \\frac{1}{3}\\langle v^2\\rangle$" },
          { label: "$P = \\frac{Nm\\langle v^2\\rangle}{3V}$" },
        ],
      },
      {
        label: "Conseguenze",
        children: [
          { label: "$\\langle E_k\\rangle = \\frac{1}{2}m\\langle v^2\\rangle$" },
          { label: "$PV = \\frac{2}{3}N\\langle E_k\\rangle$" },
          { label: "Confronto $PV = NkT$" },
          { label: "$\\langle E_k\\rangle = \\frac{3}{2}kT$" },
          { label: "Equipartizione: $\\frac{1}{2}kT$ per gdl" },
        ],
      },
    ],
  },
});
