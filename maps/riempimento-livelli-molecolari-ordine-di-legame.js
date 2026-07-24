/* Generated from: Riempimento dei livelli molecolari - ordine di legame */
registerMindMap({
  id: "riempimento-livelli-molecolari-ordine-di-legame",
  title: "Riempimento livelli molecolari e ordine di legame",
  subject: "Struttura della Materia",
  description: "Aufbau molecolare, ordine di legame e configurazioni delle biatomiche (MO-LCAO).",
  tags: ["orbitali molecolari", "ordine di legame", "MO-LCAO"],
  root: {
    label: "Livelli molecolari & B.O.",
    children: [
      { label: "Riempimento (Aufbau molecolare)", children: [
        { label: "orbitali a energia crescente" },
        { label: "principio di Pauli" },
        { label: "regole di Hund" },
      ] },
      { label: "Ordine di legame (B.O.)", children: [
        { label: "misura forza e stabilità del legame" },
        { label: "$B.O. = \\dfrac{N_{leg} - N_{ant}}{2}$" },
        { label: "$B.O. > 0$ → stabile" },
        { label: "$B.O. \\le 0$ → instabile" },
      ] },
      { label: "Biatomiche (MO-LCAO)", children: [
        { label: "$H_2$", children: [
          { label: "$(\\sigma_g 1s)^2$" },
          { label: "B.O. = 1, stabile" },
        ] },
        { label: "$He_2$", children: [
          { label: "$(\\sigma_g 1s)^2(\\sigma^*_u 1s)^2$" },
          { label: "B.O. = 0, instabile" },
        ] },
        { label: "$Li_2$", children: [
          { label: "core si annulla" },
          { label: "$(\\sigma_g 2s)^2$ → B.O. = 1" },
        ] },
        { label: "$N_2$", children: [
          { label: "$\\pi_u 2p$ e $\\sigma_g 2p$ pieni" },
          { label: "B.O. = 3 (triplo)" },
          { label: "$E_{leg} \\sim 9$ eV" },
        ] },
        { label: "$O_2$", children: [
          { label: "2 e⁻ in $\\pi^*_g 2p$ spin paralleli (Hund)" },
          { label: "B.O. = 2" },
          { label: "paramagnetica" },
        ] },
      ] },
      { label: "Ordine energetico dipende da Z", children: [
        { label: "interazione $2s$–$2p$" },
        { label: "$B_2, C_2, N_2$: invertito", children: [
          { label: "$\\pi_u 2p < \\sigma_g 2p$" },
        ] },
        { label: "da $O_2$: normale", children: [
          { label: "$\\sigma_g 2p < \\pi_u 2p$" },
        ] },
      ] },
      { label: "Molecole eteronucleari", children: [
        { label: "orbitali con pesi diversi sui due nuclei" },
        { label: "CO: isoelettronico con $N_2$ → B.O. = 3" },
        { label: "NO: 1 e⁻ extra antilegante → B.O. = 2,5" },
        { label: "elettroni di core non contribuiscono" },
      ] },
    ],
  },
});
