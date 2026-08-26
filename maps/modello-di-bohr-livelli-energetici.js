/* Generated from: Modello di Bohr - livelli energetici */
registerMindMap({
  id: "modello-di-bohr-livelli-energetici",
  title: "Modello di Bohr - livelli energetici",
  subject: "Fisica III",
  description: "Derivazione dei livelli energetici dell'elettrone nel modello di Bohr, correzione della massa ridotta e conseguenze fisiche della formula.",
  tags: ["bohr", "atomo", "livelli energetici", "massa ridotta", "quantizzazione"],
  root: {
    label: "Livelli energetici (Bohr)",
    children: [
      {
        label: "Energia totale $E_n = K_n + U_n$",
        children: [
          {
            label: "Energia potenziale $U_n$",
            children: [
              { label: "Attrazione coulombiana nucleo ($+Ze$) - elettrone ($-e$)" },
              { label: "$U_n = -\\dfrac{1}{4\\pi\\epsilon_0} \\dfrac{Ze^2}{r_n}$" },
            ],
          },
          {
            label: "Energia cinetica $K_n$",
            children: [
              { label: "Dall'equilibrio meccanico (Coulomb = forza centripeta)" },
              { label: "$K_n = \\dfrac{1}{2}|U_n|$" },
            ],
          },
          { label: "$E_n = -\\dfrac{1}{2}\\left(\\dfrac{1}{4\\pi\\epsilon_0}\\dfrac{Ze^2}{r_n}\\right)$" },
        ],
      },
      {
        label: "Formula generale",
        children: [
          { label: "Sostituendo $r_n = \\dfrac{4\\pi\\epsilon_0\\hbar^2}{\\mu e^2}\\dfrac{n^2}{Z}$" },
          { label: "$E_n = -\\dfrac{1}{(4\\pi\\varepsilon_0)^2}\\dfrac{\\mu Z^2 e^4}{2\\hbar^2}\\dfrac{1}{n^2}$" },
        ],
      },
      {
        label: "Massa ridotta $\\mu$",
        children: [
          { label: "$\\mu = \\dfrac{mM}{M+m}$" },
          { label: "Nucleo non infinitamente massiccio → si muove attorno al centro di massa" },
          { label: "Rilevante per atomi leggeri; distingue spettri di isotopi (M diverso → μ e livelli diversi)" },
        ],
      },
      {
        label: "Il segno negativo",
        children: [
          { label: "Stato legato: energia inferiore all'elettrone libero a riposo ($n \\to \\infty \\Rightarrow E=0$)" },
          { label: "$|E_n|$ = energia di legame (ionizzazione)" },
        ],
      },
      {
        label: "Quantizzazione ($1/n^2$)",
        children: [
          { label: "$n=1$: stato fondamentale, energia minima, massima stabilità" },
          { label: "$n$ crescente: livelli meno negativi, convergono a zero" },
        ],
      },
      {
        label: "Dipendenza da $Z^2$",
        children: [
          { label: "Z alto → energia molto più negativa" },
          { label: "Atomi pesanti: elettroni interni estremamente legati (servono raggi X per rimuoverli)" },
        ],
      },
      {
        label: "Spiegazione degli spettri",
        children: [
          { label: "$\\Delta E = E_i - E_f = h\\nu$" },
          { label: "Base per derivare teoricamente la costante di Rydberg" },
        ],
      },
    ],
  },
});
