/* Generated from: Temperatura di Debye - definizione e significato */
registerMindMap({
  id: "temperatura-di-debye",
  title: "Temperatura di Debye — definizione e significato",
  subject: "Fisica III",
  description: "Definizione di $\\theta_D$, sua origine dalla frequenza di taglio e ruolo di confine tra regime classico e quantistico.",
  tags: ["Debye", "calore specifico", "solidi", "temperatura caratteristica"],
  root: {
    label: "Temperatura di Debye $\\theta_D$",
    children: [
      { label: "Definizione", children: [
        { label: "$\\theta_D = \\dfrac{h\\nu_D}{k}$" },
        { label: "$h$: costante di Planck" },
        { label: "$\\nu_D$: frequenza di Debye (cut-off)" },
        { label: "$k$ ($k_B$): costante di Boltzmann" },
        { label: "Parametro del modello di Debye per il calore specifico dei solidi" },
      ] },
      { label: "Origine di $\\nu_D$", children: [
        { label: "Massima frequenza di vibrazione permessa nel reticolo" },
        { label: "Solido di $N$ atomi: $3N$ gradi di libertà (finiti)" },
        { label: "Condizione: $\\int_0^{\\nu_D} G(\\nu)\\,d\\nu = 3N$" },
        { label: "Da $\\nu_D$ segue $\\theta_D$" },
      ] },
      { label: "Significato fisico", children: [
        { label: "Misura della \"rigidità\" del reticolo" },
        { label: "Propria di ogni materiale (diamante: $\\theta_D$ alta → legami forti)" },
        { label: "Soglia di eccitazione dei modi ad alta frequenza ($\\lambda$ corte)" },
        { label: "Confine tra regime classico e quantistico" },
      ] },
      { label: "Limite classico $T \\gg \\theta_D$", children: [
        { label: "Tutti i modi di vibrazione eccitati" },
        { label: "Si recupera la legge di Dulong-Petit" },
        { label: "$c_V = 3R$ costante" },
      ] },
      { label: "Limite quantistico $T \\ll \\theta_D$", children: [
        { label: "Attivi solo i modi a bassa frequenza (onde sonore, $\\lambda$ grandi)" },
        { label: "Legge del cubo: $c_V \\propto T^3$" },
        { label: "Corregge Einstein (decadimento esponenziale errato)" },
      ] },
      { label: "Limiti / non idealità", children: [
        { label: "$\\theta_D$ non rigorosamente costante" },
        { label: "Lieve dipendenza sperimentale da $T$" },
        { label: "Continuo elastico isotropo: approssimazione" },
        { label: "$G(\\nu)$ non perfettamente parabolica su tutto lo spettro" },
      ] },
    ],
  },
});
