/* Generated from: Particella libera - pacchetto d'onda, velocità di gruppo, (non) normalizzabilità.md */
registerMindMap({
  id: "particella-libera-pacchetto-onda",
  title: "Particella libera — pacchetto d'onda, velocità di gruppo, (non) normalizzabilità",
  subject: "Meccanica Quantistica",
  description:
    "Dal pacchetto gaussiano e dalla relazione $\\Delta x\\,\\Delta k \\geq 1/2$ alla relazione di dispersione $\\omega = \\hbar k^2/2m$, all'allargamento del pacchetto e alla non normalizzabilità delle onde piane.",
  tags: ["pacchetto d'onda", "trasformata di Fourier", "velocità di gruppo", "spettro continuo", "onde piane"],
  root: {
    label: "Particella libera",
    children: [
      {
        label: "Pacchetto d'onda",
        children: [
          { label: "Combinazione lineare di onde piane" },
          { label: "Fourier: $f(x) = \\int g(k)e^{ikx}dk$" },
          {
            label: "Esempio gaussiano",
            children: [
              { label: "$g(k) = e^{-\\alpha(k-k_0)^2}$" },
              { label: "Completamento del quadrato" },
              { label: "$f(x) = \\sqrt{\\pi/\\alpha}\\,e^{ik_0x}e^{-x^2/4\\alpha}$" },
              { label: "$\\Delta x = \\sqrt{\\alpha}$, $\\Delta k = 1/\\sqrt{2\\alpha}$" },
              { label: "$\\Delta x\\Delta k = 1/\\sqrt{2}$ (comune a tutte le gaussiane)" },
            ],
          },
        ],
      },
      {
        label: "Indeterminazione",
        children: [
          { label: "$\\Delta x\\,\\Delta k \\geq 1/2$ (vale per ogni funzione)" },
          {
            label: "Caso limite: delta di Dirac",
            children: [
              { label: "$f(x) = \\delta(x-x_0) \\to g(k) = e^{ikx_0}$" },
              { label: "$|g(k)|^2 = 1$, $\\Delta k \\to \\infty$" },
              { label: "Localizzazione perfetta ↔ momento indeterminato" },
            ],
          },
          { label: "de Broglie $p = \\hbar k$ → $\\Delta x\\,\\Delta p \\geq \\hbar$" },
          { label: "Fourier dà informazione sul momento" },
        ],
      },
      {
        label: "Evoluzione temporale",
        children: [
          { label: "$f(x,t) = \\int g(k)e^{i(kx-\\omega(k)t)}dk$" },
          {
            label: "Sviluppo di $\\omega(k)$ attorno a $k_0$",
            children: [
              { label: "$g(k)$ piccata su $k_0$" },
              { label: "$v_g \\equiv d_k\\omega(k_0)$" },
              { label: "$\\beta \\equiv \\tfrac{1}{2}d_k^2\\omega(k_0)$ → deformazione" },
            ],
          },
          {
            label: "Velocità di gruppo",
            children: [
              { label: "Velocità del centro del pacchetto" },
              { label: "Sempre $< c$" },
              { label: "Momenti centrati su $p_0 = \\hbar k_0$" },
            ],
          },
          {
            label: "Condizione di Newton",
            children: [
              { label: "Baricentro segue la meccanica classica" },
              { label: "$v_g = p_0/m = \\hbar k_0/m$" },
              { label: "Dispersione: $\\omega = \\dfrac{\\hbar}{m}\\dfrac{k^2}{2} = \\dfrac{p^2}{2m\\hbar}$" },
            ],
          },
          {
            label: "Confronto con onde EM",
            children: [
              { label: "Vuoto: $\\omega = kc$ lineare" },
              { label: "$e^{ik(x-ct)}$: moto rigido, niente dispersione" },
              { label: "Particella: $\\omega \\propto k^2$ → il pacchetto si deforma" },
            ],
          },
        ],
      },
      {
        label: "Funzione d'onda ed equazione",
        children: [
          { label: "$\\Psi(x,t) = \\int \\phi(p)e^{\\frac{i}{\\hbar}(px-Et)}dp$, $E = p^2/2m$" },
          { label: "Normalizzazione $\\int|\\Psi|^2 d^nx = 1$" },
          { label: "Coefficiente del tempo = energia cinetica non relativistica" },
          { label: "Derivando sotto il segno di integrale" },
          { label: "Schrödinger libera: $i\\hbar\\partial_t\\Psi = -\\dfrac{\\hbar^2}{2m}\\partial_x^2\\Psi$" },
        ],
      },
      {
        label: "Allargamento del pacchetto",
        children: [
          { label: "Gaussiana normalizzata integrata esplicitamente" },
          { label: "Centro in $x = \\hbar k_0 t/m$ (velocità $v_g$)" },
          { label: "$\\Delta x = \\dfrac{\\alpha}{2}\\sqrt{1 + \\left(\\dfrac{2\\hbar t}{\\alpha^2 m}\\right)^2}$" },
          { label: "Cresce nel tempo; picco si abbassa (integrale conservato)" },
          {
            label: "Momenti invariati",
            children: [
              { label: "$e^{-\\frac{\\alpha^2}{4}(k-k_0)^2}$ resta identico" },
              { label: "Nessuna forza → $p$ conservato" },
            ],
          },
          { label: "Vale per ogni pacchetto, non solo gaussiano" },
          { label: "A $t<0$ prima si stringe, poi si allarga" },
        ],
      },
      {
        label: "Stati stazionari e non normalizzabilità",
        children: [
          {
            label: "Equazione con $V = 0$",
            children: [
              { label: "$\\phi'' + k^2\\phi = 0$, $k^2 = 2mE/\\hbar^2$" },
              { label: "Nessuna soluzione per $E < 0$" },
              { label: "$\\phi_p = A e^{ikx} + B e^{-ikx}$" },
              { label: "$\\hat{p}\\phi_{p+} = \\hbar k\\,\\phi_{p+}$" },
            ],
          },
          {
            label: "Spettro continuo",
            children: [
              { label: "Nessun punto di inversione del moto" },
              { label: "Indice $k$ continuo" },
            ],
          },
          {
            label: "Problema",
            children: [
              { label: "$\\int|\\phi_{p+}|^2 dx \\to \\infty$" },
              { label: "Le onde piane non esistono in natura" },
              { label: "Esistono le combinazioni lineari (quadrato-integrabili)" },
            ],
          },
          {
            label: "Normalizzazione alla delta",
            children: [
              { label: "$u_p(x) = \\dfrac{1}{\\sqrt{2\\pi\\hbar}}e^{i\\frac{p}{\\hbar}x}$" },
              { label: "$\\int u_{p'}^* u_p\\,dx = \\delta(p-p')$" },
              { label: "Nel discreto: delta di Kronecker" },
              { label: "Base di $L^2(\\mathbb{R})$" },
              { label: "$\\Phi(p) = \\int \\Psi(x)u_p^* dx$: quanto momento $p$ c'è in $\\Psi$" },
            ],
          },
        ],
      },
      {
        label: "Interpretazione fisica di $\\phi_p$",
        children: [
          { label: "$\\rho = |A|^2$, $J = \\dfrac{p}{m}|A|^2 = v\\rho$" },
          { label: "Analogia con fluido / cariche elettriche" },
          { label: "Descrive un insieme di particelle, non una singola" },
          { label: "Cilindro alto $v\\Delta t$ attraversa l'area in $\\Delta t$" },
          { label: "Due flussi: $\\phi_{p+}$ destra, $\\phi_{p-}$ sinistra" },
          { label: "Stessa $E = p^2/2m$ → degenerazione (spettro continuo)" },
        ],
      },
    ],
  },
});
