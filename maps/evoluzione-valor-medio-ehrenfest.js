/* Generated from: Evoluzione temporale del valor medio di un'osservabile. Teorema di Ehrenfest e limite classico.md */
registerMindMap({
  id: "evoluzione-valor-medio-ehrenfest",
  title: "Evoluzione temporale del valor medio. Teorema di Ehrenfest e limite classico",
  subject: "Meccanica Quantistica",
  description:
    "Dalla formula generale $\\frac{d}{dt}\\langle A\\rangle=\\frac{1}{i\\hbar}\\langle[A,H]\\rangle+\\langle\\partial_t A\\rangle$ al teorema di Ehrenfest, al moto del centro del pacchetto, alle costanti del moto e alle frequenze di Bohr.",
  tags: ["valor medio", "Ehrenfest", "limite classico", "costanti del moto", "frequenze di Bohr"],
  root: {
    label: "Evoluzione dei valori medi",
    children: [
      {
        label: "Valor medio",
        children: [
          { label: "$\\langle A\\rangle(t)=\\langle\\psi(t)|A|\\psi(t)\\rangle$" },
          { label: "Media su molte misure ripetute" },
          { label: "NON \"il valore che $A$ ha\"" },
          { label: "Stato normalizzato" },
        ],
      },
      {
        label: "Formula generale",
        children: [
          { label: "$\\frac{d}{dt}\\langle A\\rangle=\\frac{1}{i\\hbar}\\langle[A,H]\\rangle+\\langle\\frac{\\partial A}{\\partial t}\\rangle$" },
          {
            label: "Derivazione",
            children: [
              { label: "Derivare $\\langle\\psi|A|\\psi\\rangle$ rispetto a $t$" },
              { label: "Sostituire Schrödinger per $|\\psi\\rangle$ e l'aggiunta" },
            ],
          },
          {
            label: "Due sorgenti di dipendenza da $t$",
            children: [
              { label: "Evoluzione di $|\\psi(t)\\rangle$" },
              { label: "Dipendenza esplicita di $A$ dal tempo" },
            ],
          },
        ],
      },
      {
        label: "Dove sta la dipendenza temporale",
        children: [
          { label: "Classico: $\\vec r(t),\\vec p(t)$ da Hamilton" },
          { label: "Quantizzazione: $\\vec r\\to\\vec R$, $\\vec p\\to\\vec P$ (+ simmetrizzazione)" },
          { label: "Autostati e autovalori di $\\vec R,\\vec P$ non dipendono da $t$" },
          { label: "Tutta la dipendenza passa in $\\psi(\\vec r,t)$" },
          { label: "$\\langle A\\rangle=\\int d^3r\\,\\psi^*\\,\\mathcal{A}(\\vec r,\\tfrac{\\hbar}{i}\\nabla,t)\\,\\psi$" },
          { label: "È questo numero (non l'operatore) da confrontare col classico" },
        ],
      },
      {
        label: "Teorema di Ehrenfest",
        children: [
          { label: "Ipotesi: particella senza spin, $H=\\frac{\\vec P^2}{2m}+V(\\vec R)$" },
          {
            label: "Commutatori necessari",
            children: [
              { label: "$[\\vec R,\\frac{\\vec P^2}{2m}]=\\frac{i\\hbar}{m}\\vec P$" },
              { label: "$[\\vec P,V(\\vec R)]=-i\\hbar\\nabla V(\\vec R)$" },
              { label: "Seguono dalle relazioni canoniche" },
            ],
          },
          { label: "$\\vec R,\\vec P$ senza dipendenza esplicita → secondo termine nullo" },
          { label: "$\\frac{d}{dt}\\langle\\vec R\\rangle=\\frac{1}{m}\\langle\\vec P\\rangle$" },
          { label: "$\\frac{d}{dt}\\langle\\vec P\\rangle=-\\langle\\nabla V(\\vec R)\\rangle$" },
          { label: "Analogia con Hamilton / Newton $m\\ddot{\\vec r}=-\\nabla V$" },
        ],
      },
      {
        label: "Centro del pacchetto",
        children: [
          { label: "$\\langle\\vec R\\rangle(t)$ = centro del pacchetto d'onda" },
          { label: "Traiettoria del centro, mai della particella" },
          { label: "Il pacchetto ha sempre un'estensione spaziale" },
          { label: "Se l'estensione ≪ distanze in gioco → pacchetto ≈ suo centro" },
        ],
      },
      {
        label: "Il moto è classico?",
        children: [
          { label: "Da 1ª eq.: membro sinistro $=m\\frac{d^2}{dt^2}\\langle\\vec R\\rangle$" },
          { label: "Servirebbe $\\vec F=[-\\nabla V(\\vec r)]_{\\vec r=\\langle\\vec R\\rangle}$" },
          { label: "Ma si ha la media della forza su tutto il pacchetto" },
          { label: "$\\langle\\nabla V(\\vec R)\\rangle\\neq[\\nabla V(\\vec r)]_{\\vec r=\\langle\\vec R\\rangle}$" },
          { label: "Media di una funzione ≠ funzione della media → risposta negativa" },
          {
            label: "Esempio $V(x)=\\lambda x^n$",
            children: [
              { label: "$\\langle\\frac{dV}{dX}\\rangle=n\\lambda\\langle X^{n-1}\\rangle$" },
              { label: "vs $n\\lambda\\langle X\\rangle^{n-1}$" },
              { label: "$n=3$: $\\langle X^2\\rangle\\neq\\langle X\\rangle^2$ (entra in $\\Delta X$)" },
              { label: "$n=0,1,2$: uguaglianza rigorosa" },
              { label: "Libera, forza uniforme, oscillatore armonico" },
            ],
          },
        ],
      },
      {
        label: "Situazioni quasi-classiche",
        children: [
          { label: "$\\langle\\nabla V(\\vec R)\\rangle=\\int d^3r\\,|\\psi|^2\\,\\nabla V(\\vec r)$" },
          { label: "Condizione: pacchetto molto localizzato rispetto alla scala di variazione di $V$" },
          { label: "$\\nabla V$ ≈ costante → esce dall'integrale in $\\langle\\vec R\\rangle$" },
          { label: "Integrale residuo $=1$ (normalizzazione)" },
          {
            label: "Limite macroscopico",
            children: [
              { label: "$\\lambda_{dB}\\ll$ scala di variazione di $V$" },
              { label: "Pacchetti piccoli e con impulso ben definito" },
              { label: "Le equazioni classiche discendono da Schrödinger" },
            ],
          },
        ],
      },
      {
        label: "Costanti del moto",
        children: [
          { label: "$\\frac{\\partial A}{\\partial t}=0$ e $[A,H]=0\\Rightarrow\\frac{d}{dt}\\langle A\\rangle=0$" },
          { label: "Vale per qualunque stato" },
          { label: "Sistema conservativo: $H$ stessa è costante del moto (energia)" },
          {
            label: "Base comune $|\\varphi_{n,k}\\rangle$",
            children: [
              { label: "Autostati di $H$ → stati stazionari" },
              { label: "Restano autostati di $A$ con lo stesso autovalore" },
              { label: "Autovalori = buoni numeri quantici" },
            ],
          },
          { label: "$P(a_p)$ indipendente dal tempo anche per stato arbitrario" },
        ],
      },
      {
        label: "Frequenze di Bohr",
        children: [
          { label: "$|\\psi(0)\\rangle=\\sum_n c_n|n\\rangle$, fasi $e^{-iE_nt/\\hbar}$" },
          { label: "$\\langle A\\rangle(t)=\\sum_{n,m}c_n^*c_m e^{-i(E_m-E_n)t/\\hbar}A_{nm}$" },
          { label: "$\\omega_{mn}=(E_m-E_n)/\\hbar$" },
          { label: "Nascono dai termini d'interferenza fra stati stazionari" },
          { label: "Autostato singolo → sola fase globale, nessuna evoluzione" },
          { label: "Evoluzione solo se l'energia iniziale non è certa" },
        ],
      },
      {
        label: "Descrizione di Heisenberg",
        children: [
          { label: "Evolve l'operatore: $A_H(t)=e^{iHt/\\hbar}Ae^{-iHt/\\hbar}$" },
          { label: "$\\frac{dA_H}{dt}=\\frac{1}{i\\hbar}[A_H,H]+(\\frac{\\partial A}{\\partial t})_H$" },
          { label: "Formalmente identica a quella dei valori medi" },
        ],
      },
    ],
  },
});
