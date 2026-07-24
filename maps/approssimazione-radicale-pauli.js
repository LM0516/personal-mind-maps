/* Generated from: Approssimazione radicale con Principio di Pauli.md */
registerMindMap({
  id: "approssimazione-radicale-pauli",
  title: "Approssimazione radicale con Principio di Pauli",
  subject: "Struttura della Materia",
  description: "Evoluzione del modello radicalissimo: aggiunge spin e Pauli (ancora V_ee=0), introduce la periodicità ma resta inadeguato.",
  tags: ["struttura materia", "atomo", "pauli", "ionizzazione", "schermo", "idrogenoide"],
  root: {
    label: "Radicale con Pauli",
    children: [
      {
        label: "Ruolo teorico",
        children: [
          { label: "Evoluzione del modello radicalissimo" },
          { label: "Elettroni indipendenti in campo idrogenoide $Z$" },
        ],
      },
      {
        label: "Ipotesi",
        children: [
          { label: "No interazione e-e: $V_{e-e}=0$" },
          {
            label: "Spin + Principio di Pauli",
            children: [
              { label: "Natura fermionica degli elettroni" },
              { label: "Ogni orbitale: max 2 e⁻ con spin opposti" },
            ],
          },
        ],
      },
      {
        label: "Riempimento dei gusci",
        children: [
          { label: "Degenerazione idrogenoide: $g_m = 2m^2$" },
          { label: "Energia: $\\epsilon_m = \\dfrac{Z^2}{m^2} E_H^g$" },
          { label: "$m=1$: 2 e⁻" },
          { label: "$m=2$: 8 e⁻ ($2s$ + tre $2p$)" },
          { label: "$m=3$: 18 e⁻" },
        ],
      },
      {
        label: "Potenziale di ionizzazione $V^I$",
        children: [
          { label: "Profilo \"a dente di sega\" (non più parabola)" },
          { label: "Cresce $\\propto Z^2$ per $Z=1,2$ (H, He)" },
          {
            label: "Crolla a $Z=3$ (Li)",
            children: [{ label: "3° e⁻ nel guscio $m=2$, legame molto minore" }],
          },
          { label: "Ricresce fino a $Z=10$ (Ne), poi crolla a $Z=11$ (Na)" },
        ],
      },
      {
        label: "Successi",
        children: [
          { label: "Introduce la periodicità" },
          { label: "Gas nobili He ($m=1$) e Ne ($m=2$) stabili" },
        ],
      },
      {
        label: "Limiti / discrepanze",
        children: [
          {
            label: "Struttura periodica incompleta",
            children: [
              { label: "Fallisce con Argon ($Z=18$)" },
              { label: "$m=3$ richiederebbe 18 e⁻ ⇒ chiusura a $Z=28$" },
            ],
          },
          {
            label: "Manca l'effetto di schermo",
            children: [
              { label: "Prevede legame alcalini $\\propto Z^2$" },
              { label: "Realtà: $Z_{eff} \\approx 1$, $V^I$ quasi costante" },
            ],
          },
          {
            label: "Degenerazione in $l$ errata",
            children: [
              { label: "Suppone energia dipenda solo da $m$" },
              { label: "In realtà $2s$ e $2p$ hanno energie diverse" },
            ],
          },
          { label: "Trascura la repulsione inter-elettronica" },
        ],
      },
    ],
  },
});
