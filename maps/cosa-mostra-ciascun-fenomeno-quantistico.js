/* Generated from: Corpo nero, effetto fotoelettrico, spettri atomici, calori specifici - cosa mostra ciascuno?.md */
registerMindMap({
  id: "cosa-mostra-ciascun-fenomeno-quantistico",
  title: "Corpo nero, fotoelettrico, spettri atomici, calori specifici — cosa mostra ciascuno?",
  subject: "Meccanica quantistica",
  description: "Cosa dimostra ciascuno dei quattro fenomeni fondanti della quantizzazione.",
  tags: ["corpo nero", "effetto fotoelettrico", "spettri atomici", "calori specifici", "quantizzazione"],
  root: {
    label: "Cosa mostra ciascun fenomeno",
    children: [
      {
        label: "Corpo nero",
        children: [
          { label: "Mostra: serve quantizzare l'energia" },
          {
            label: "Universalità (Kirchhoff)",
            children: [
              { label: "Stesso spettro, indipendente dalla composizione" },
              { label: "Fatto termodinamico, non spiegato da EM classico" },
            ],
          },
          {
            label: "Planck 1900 — fit empirico",
            children: [
              { label: "$\\rho(\\nu,T) = \\frac{8\\pi h}{c^3}\\, \\frac{\\nu^3}{e^{h\\nu/k_B T} - 1}$" },
              { label: "$h \\approx 6.6 \\times 10^{-34}\\ \\text{J s}$, nasce come parametro di fit" },
            ],
          },
        ],
      },
      {
        label: "Effetto fotoelettrico",
        children: [
          { label: "Mostra: scambio di energia in quanti discreti" },
          {
            label: "Einstein 1905",
            children: [
              { label: "Energia = multiplo intero di $h\\nu$" },
            ],
          },
          {
            label: "Verifica sperimentale",
            children: [
              { label: "Grafico $\\nu$ vs $E_{min}$ → retta" },
              { label: "Pendenza $h/e$" },
              { label: "Millikan la misura e conferma" },
            ],
          },
        ],
      },
      {
        label: "Spettri atomici",
        children: [
          { label: "Mostra: livelli energetici discreti nella materia" },
          {
            label: "Righe spettrali",
            children: [
              { label: "Righe mancanti nello spettro solare" },
              { label: "Assorbimento/ri-diffusione selettiva della fotosfera" },
              { label: "Così fu scoperto l'elio" },
            ],
          },
          {
            label: "Bohr",
            children: [
              { label: "Energia atomica quantizzata" },
              { label: "Frequenza ↔ salto tra due livelli" },
              { label: "$m_e v r = n\\hbar,\\quad \\hbar = h/2\\pi$" },
            ],
          },
          { label: "Modelli classici post-1897 (elettrone) falliscono" },
        ],
      },
      {
        label: "Calori specifici dei solidi",
        children: [
          { label: "Mostra: inadeguatezza classica in termodinamica" },
          {
            label: "Dulong-Petit (classico)",
            children: [
              { label: "$C_V = 3\\mathcal{N}k$ costante a ogni $T$" },
              { label: "≈ 6 cal·grado⁻¹·mole⁻¹" },
            ],
          },
          { label: "Esperimento: $C_V \\to 0$ per $T \\to 0$ (inspiegabile)" },
          {
            label: "Modello di Einstein",
            children: [
              { label: "$\\mathcal{N}$ oscillatori 3D indipendenti, stessa $\\omega$" },
              { label: "Livelli $(n+\\tfrac{1}{2})\\hbar\\omega$" },
              { label: "$C_V = 3\\mathcal{N}k \\left(\\frac{\\hbar\\omega}{k_B T}\\right)^2 \\frac{e^{\\hbar\\omega/k_B T}}{\\left[e^{\\hbar\\omega/k_B T} - 1\\right]^2}$" },
            ],
          },
          {
            label: "Limiti",
            children: [
              { label: "$k_B T \\gg \\hbar\\omega$: $C_V \\to 3\\mathcal{N}k$ (Dulong-Petit)" },
              { label: "$k_B T \\ll \\hbar\\omega$: $C_V \\to 0$, gradi di libertà congelati" },
            ],
          },
          {
            label: "Oltre Einstein",
            children: [
              { label: "Oscillatori accoppiati → modi normali (fononi)" },
              { label: "Spettro di frequenze → $C_V \\propto T^3$ a basse $T$" },
            ],
          },
        ],
      },
    ],
  },
});
