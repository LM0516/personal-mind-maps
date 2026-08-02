/* Generated from: Spettro discreto vs continuo; teorema di non degenerazione in 1D */
registerMindMap({
  id: "spettro-discreto-continuo-non-degenerazione",
  title: "Spettro discreto vs continuo; non degenerazione in 1D",
  subject: "Meccanica Quantistica",
  description:
    "Proprietà dello spettro discreto (realtà, ortogonalità, non degenerazione, nodi) e differenze con lo spettro continuo.",
  tags: [
    "spettro discreto",
    "spettro continuo",
    "non degenerazione",
    "parità",
    "delta di Dirac",
  ],
  root: {
    label: "Spettro discreto vs continuo (1D)",
    children: [
      {
        label: "Impostazione",
        children: [
          { label: "$\\hat{H}\\phi = E\\phi$, $\\hat{H}$ auto-aggiunto" },
          {
            label:
              "$-\\frac{\\hbar^2}{2m}\\phi'' + V\\phi = E\\phi$",
          },
          { label: "Prodotto scalare $(g,f)=\\int g^* f\\,dx$" },
          {
            label: "Criterio di distinzione",
            children: [
              { label: "Discreto: $\\phi \\in L^2(\\mathbb{R})$" },
              { label: "Continuo: non quadrato-integrabili" },
            ],
          },
        ],
      },
      {
        label: "Vincolo generale: $E > V_{\\min}$",
        children: [
          { label: "Moltiplica per $\\phi^*$, integra per parti" },
          {
            label:
              "$E = \\frac{\\hbar^2}{2m}\\int|\\phi'|^2 + \\int V|\\phi|^2 \\geq V_{\\min}$",
          },
        ],
      },
      {
        label: "Proprietà spettro discreto",
        children: [
          {
            label: "Autovalori reali",
            children: [
              { label: "Differenza eq. e coniugata" },
              { label: "$(E-E^*)\\int|\\phi|^2 = 0$" },
              { label: "Vale anche nel continuo (caveat al bordo)" },
            ],
          },
          {
            label: "Ortogonalità",
            children: [
              { label: "$E_1 \\neq E_2 \\Rightarrow \\int\\phi_1^*\\phi_2\\,dx = 0$" },
            ],
          },
          {
            label: "Non degenerazione",
            children: [
              { label: "Una sola soluzione per ogni $E$ permesso" },
              { label: "$\\phi_i''/\\phi_i = \\frac{2m}{\\hbar^2}(V-E)$ comune" },
              { label: "$d_x(\\phi_1'\\phi_2 - \\phi_1\\phi_2') = 0$" },
              {
                label: "Costante $=0$ grazie a $L^2$",
                children: [{ label: "$\\phi,\\phi'$ decrescono all'infinito" }],
              },
              { label: "$d_x\\ln(\\phi_1/\\phi_2)=0 \\Rightarrow \\phi_1 = \\phi_2$" },
            ],
          },
          {
            label: "Nodi",
            children: [
              { label: "$\\phi_n$ si annulla in $n$ punti finiti" },
              { label: "$E_0$ stato fondamentale, $n \\in \\mathbb{N}\\cup\\{0\\}$" },
            ],
          },
        ],
      },
      {
        label: "Corollari dell'unicità",
        children: [
          {
            label: "Autofunzioni reali",
            children: [
              { label: "$\\phi_n^*$ soluzione con stessa $E$" },
              { label: "$\\phi_n^* = \\lambda\\phi_n$, $|\\lambda| = 1$ (fase)" },
            ],
          },
          {
            label: "Parità definita se $V(-x)=V(x)$",
            children: [
              { label: "$\\phi_n(-x)$ soluzione con stessa $E_n$" },
              { label: "$\\phi_n(-x) = \\pm\\,\\phi_n(x)$" },
              { label: "Simmetria → caratteristica in più delle soluzioni" },
            ],
          },
        ],
      },
      {
        label: "Spettro continuo",
        children: [
          {
            label: "Non normalizzabili",
            children: [
              { label: "$\\int|\\phi_{p+}|^2 dx \\to \\infty$" },
              { label: "Onde piane: non esistono in natura" },
            ],
          },
          {
            label: "Pacchetti d'onda",
            children: [
              {
                label:
                  "$\\int_{E-\\Delta E}^{E+\\Delta E} c(E)\\phi_E(x)\\,dx \\in L^2$",
              },
              { label: "$c(E)$ funzione limitata" },
            ],
          },
          {
            label: "Degenerazione",
            children: [
              { label: "Cade l'ipotesi $L^2$ → cade l'unicità" },
              { label: "Particella libera: $e^{ikx}$, $e^{-ikx}$" },
              { label: "Stessa $E = p^2/2m$, due soluzioni" },
              { label: "$k$ continuo: niente punti di inversione" },
            ],
          },
          {
            label: "Normalizzazione nel continuo",
            children: [
              { label: "$u_p(x) = \\frac{1}{\\sqrt{2\\pi\\hbar}}e^{i\\frac{p}{\\hbar}x}$" },
              { label: "$\\int u_{p'}^* u_p\\,dx = \\delta(p-p')$" },
              { label: "Delta di Dirac ← Kronecker nel discreto" },
              { label: "Le $u_p$ sono base di $L^2(\\mathbb{R})$" },
            ],
          },
          { label: "Potenziale generico: regioni discrete e continue" },
        ],
      },
    ],
  },
});
