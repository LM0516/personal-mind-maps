/* Generated from: Cosa significa diagonalizzare un operatore? Legame autovalori ↔ risultati di misura */
registerMindMap({
  id: "diagonalizzare-operatore-autovalori-misura",
  title: "Diagonalizzare un operatore: autovalori ↔ risultati di misura",
  subject: "Meccanica Quantistica",
  description:
    "Dal problema agli autovalori all'interpretazione fisica: autovalori come esiti di misura, collasso e probabilità.",
  tags: ["autovalori", "operatori hermitiani", "misura", "collasso", "teorema spettrale"],
  root: {
    label: "Diagonalizzare un operatore",
    children: [
      {
        label: "Il problema",
        children: [
          { label: "Equazione agli autovalori: $\\hat{A}|a\\rangle = a|a\\rangle$" },
          {
            label: "Teorema spettrale",
            children: [
              { label: "Autovettori di operatore auto-aggiunto → base di Hilbert" },
              { label: "Difficoltà: è la base incognita cercata" },
            ],
          },
          {
            label: "Riduzione ad algebra lineare",
            children: [
              { label: "Serve un'altra base nota $|j\\rangle$, $j=1,\\dots,n$" },
              { label: "Completezza + proiezione su $\\langle j|$" },
              { label: "$\\sum_i \\langle j|\\hat{A}|i\\rangle\\langle i|a\\rangle = a\\,\\langle j|a\\rangle$" },
              { label: "Forma matriciale: $(A_M - a\\,\\mathbb{I})\\,v = 0$" },
              { label: "$v$: componenti $\\langle i|a\\rangle$" },
            ],
          },
          {
            label: "Diagonalizzazione",
            children: [
              { label: "$\\det(A_M - a\\,\\mathbb{I}) = 0$" },
              { label: "$n$ autovalori (non tutti distinti) e $n$ autovettori" },
            ],
          },
        ],
      },
      {
        label: "Autovalori = risultati di misura",
        children: [
          {
            label: "Dispersione sperimentale",
            children: [
              { label: "Stesso stato $\\psi$, molte misure di $\\hat{A}$ → valori diversi" },
              { label: "Non è errore sperimentale: distanze ≫ ampiezza errori" },
            ],
          },
          {
            label: "Stati a misura certa",
            children: [
              { label: "Richiesta: scarto quadratico medio nullo" },
              { label: "Hermiticità: $\\int|(\\hat{A}-\\langle\\hat{A}\\rangle)\\psi|^2 dx = 0$" },
              { label: "⇒ $(\\hat{A}-\\langle\\hat{A}\\rangle)\\psi = 0$ (casi patologici esclusi)" },
              { label: "$\\hat{A}\\psi_a = a\\,\\psi_a$, con $\\langle\\hat{A}\\rangle = a$" },
              { label: "Non prova ancora che gli $a$ siano gli unici esiti" },
            ],
          },
        ],
      },
      {
        label: "Argomento dinamico",
        children: [
          {
            label: "Riproducibilità in piccolo",
            children: [
              { label: "Due misure a $t$ e $t+\\Delta t$, $\\Delta t$ piccolo" },
              { label: "Sistema non ha tempo di evolvere → stesso risultato $a_j$" },
            ],
          },
          {
            label: "Conseguenze",
            children: [
              { label: "Dopo la misura lo stato è $\\psi_{a_j}$ (proiezione)" },
              { label: "Unici esiti possibili = autovalori dell'osservabile" },
              { label: "Collasso sull'autofunzione del valore ottenuto" },
              { label: "Se $\\psi$ è già autofunzione → esito certo" },
              { label: "Su quale $\\psi_{a_j}$ collassi: non prevedibile a priori" },
            ],
          },
        ],
      },
      {
        label: "Ruolo dei coefficienti",
        children: [
          { label: "Sviluppo sugli autostati: $\\psi = \\sum_n c_n\\psi_{a_n}$" },
          { label: "Normalizzazione + ortogonalità: $\\sum_i |c_i|^2 = 1$" },
          { label: "$|c_i|^2$ = probabilità di ottenere $a_i$" },
          { label: "$c_j = \\int \\psi_{a_j}^*\\psi\\,dx$ (proiezione)" },
          { label: "Autovalori + base = esiti e loro probabilità" },
        ],
      },
      {
        label: "Perché serve l'hermiticità",
        children: [
          { label: "Autovalori reali → sono valori misurati" },
          { label: "Autovettori ortogonali → $|c_i|^2$ distribuzione di probabilità" },
          { label: "Motivo dell'uso di operatori auto-aggiunti in spazi di Hilbert" },
        ],
      },
      {
        label: "Esempi",
        children: [
          { label: "Energia: $\\hat{H}\\varphi_E = E\\varphi_E$, $V$ indipendente da $t$" },
          { label: "Posizione: $\\hat{x}|x_0\\rangle = x_0|x_0\\rangle$" },
        ],
      },
    ],
  },
});
