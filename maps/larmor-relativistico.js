/* Generated from: Caso relativistico della potenza di Larmor - approccio con SDR comovente */
registerMindMap({
  id: "larmor-relativistico",
  title: "Larmor relativistico — SDR comovente",
  subject: "Fisica II",
  description: "Derivazione della formula di Lienard tramite SDR comovente e trasformazione delle accelerazioni.",
  tags: ["Larmor", "Lienard", "relativistico", "SDR comovente", "gamma"],
  root: {
    label: "Larmor relativistico",
    children: [
      {
        label: "Strategia: SDR $S'$",
        children: [
          { label: "Comovente: $v' = 0$" },
          { label: "Larmor applicabile in $S'$" },
          { label: "$P' = \\frac{2}{3}\\frac{q^2 a'^2}{4\\pi\\varepsilon_0 c^3}$" },
        ],
      },
      {
        label: "$P$ invariante",
        children: [
          { label: "$P = \\frac{dW}{dt} = \\frac{\\gamma\\, dW'}{\\gamma\\, dt'} = P'$" },
          { label: "$\\gamma$ si cancella" },
        ],
      },
      {
        label: "Trasformazione di $a$",
        children: [
          { label: "$a'_\\parallel = \\gamma^3 a_\\parallel$" },
          { label: "$a'_\\perp = \\gamma^2 a_\\perp$" },
        ],
      },
      {
        label: "Lienard",
        children: [
          { label: "$P = \\frac{2}{3}\\frac{q^2}{4\\pi\\epsilon_0 c^3}(\\gamma^6 a^2_\\parallel + \\gamma^4 a^2_\\perp)$" },
          { label: "$\\gamma^6$ per $a_\\parallel$" },
          { label: "$\\gamma^4$ per $a_\\perp$" },
        ],
      },
    ],
  },
});
