/* Generated from: L'equazione di Schrödinger - i criteri guida della sua formulazione */
registerMindMap({
  id: "equazione-schrodinger-criteri-guida",
  title: "L'equazione di Schrödinger — criteri guida della formulazione",
  subject: "Meccanica Quantistica",
  description:
    "Non ricavata storicamente ma costruita da ipotesi plausibili: i requisiti imposti alla teoria ne determinano la forma.",
  tags: ["Schrödinger", "principio di sovrapposizione", "de Broglie", "funzione d'onda"],
  root: {
    label: "Equazione di Schrödinger",
    children: [
      {
        label: "Impostazione",
        children: [
          { label: "Quantistica ma NON relativistica" },
          { label: "Costruita da ipotesi plausibili" },
          { label: "Requisiti → forma dell'equazione" },
        ],
      },
      {
        label: "Criteri guida",
        children: [
          {
            label: "Indeterminazione di Heisenberg",
            children: [{ label: "No traiettoria: posizione e velocità non simultanee" }],
          },
          {
            label: "Corretto limite classico",
            children: [{ label: "Principio di corrispondenza → Newton su scala macro" }],
          },
          {
            label: "Linearità",
            children: [
              { label: "Principio di sovrapposizione (come campo E)" },
              { label: "Somma coerente → interferenza" },
              { label: "Intensità totale ≠ somma delle intensità" },
              { label: "$|\\Psi|^2$ = densità di probabilità" },
            ],
          },
          {
            label: "Lunghezza d'onda",
            children: [{ label: "Ritrovare l'ipotesi di de Broglie" }],
          },
          {
            label: "Rasoio di Occam",
            children: [
              { label: "Campo scalare complesso, non vettoriale" },
              { label: "Unità immaginaria essenziale" },
              { label: "Un solo campo non contiene lo spin" },
              { label: "Dirac: 4 campi complessi (MQ + relatività)" },
            ],
          },
        ],
      },
      {
        label: "Realizzazione",
        children: [
          {
            label: "Pacchetto d'onde",
            children: [
              { label: "Combinazione lineare di onde piane" },
              { label: "Strumento: trasformata di Fourier" },
            ],
          },
          {
            label: "Baricentro segue Newton",
            children: [
              { label: "$v_g = d_k\\omega(k_0) = p_0/m = \\hbar k_0/m$" },
              { label: "Dispersione libera: $\\omega = \\dfrac{\\hbar k^2}{2m} = \\dfrac{p^2}{2m\\hbar}$" },
              { label: "Coeff. del tempo = $E = p^2/2m$" },
            ],
          },
          {
            label: "Funzione d'onda",
            children: [
              { label: "$\\Psi(x,t) = \\int_{\\mathbb{R}} \\varphi(p)\\, e^{\\frac{i}{\\hbar}(px - Et)}\\, dp$" },
              { label: "Normalizzazione: $\\int |\\Psi|^2 d^n x = 1$" },
            ],
          },
          {
            label: "Particella libera",
            children: [
              { label: "$i\\hbar\\,\\partial_t \\Psi = -\\dfrac{\\hbar^2}{2m}\\,\\partial_x^2 \\Psi$" },
              { label: "Da confronto $\\partial_t\\Psi$ vs $\\partial_x^2\\Psi$" },
            ],
          },
          {
            label: "Proprietà dell'equazione",
            children: [
              { label: "Lineare in $\\Psi$ → sovrapposizione" },
              { label: "2° ordine in $x$, 1° in $t$ → non relativistica" },
              { label: "Unità immaginaria: diversa da trasporto, onde, calore, Laplace" },
            ],
          },
        ],
      },
      {
        label: "Potenziale arbitrario",
        children: [
          { label: "Ipotesi: $E = p^2/2m + V(x)$" },
          { label: "$V$ = energia potenziale, non il potenziale" },
          { label: "Moltiplicare per $\\varphi(p)e^{\\frac{i}{\\hbar}(px-Et)}$ e integrare in $dp$" },
          { label: "$i\\hbar\\,\\partial_t \\Psi = \\left[-\\dfrac{\\hbar^2}{2m}\\nabla^2 + V(\\vec{x},t)\\right]\\Psi$" },
          { label: "$dP = |\\Psi|^2 d^3x$, con $\\int_V |\\Psi|^2 d^3x = 1\\ \\forall t$" },
        ],
      },
    ],
  },
});
