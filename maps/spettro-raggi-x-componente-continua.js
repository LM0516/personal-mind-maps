/* Generated from: Spettro dei raggi X - componente continua (bremsstrahlung - effetto fotoelettrico inverso).md */
registerMindMap({
  id: "spettro-raggi-x-componente-continua",
  title: "Spettro dei raggi X — componente continua (bremsstrahlung)",
  subject: "Fisica III",
  description:
    "Origine classica della bremsstrahlung, limite quantistico di Duane-Hunt ed effetto fotoelettrico inverso nello spettro continuo dei raggi X.",
  tags: ["raggi X", "bremsstrahlung", "Duane-Hunt", "effetto fotoelettrico inverso", "quantizzazione"],
  root: {
    label: "Spettro continuo dei raggi X (Bremsstrahlung)",
    children: [
      {
        label: "Struttura dello spettro",
        children: [
          { label: "Tubo radiogeno (Coolidge)" },
          {
            label: "Componente discreta",
            children: [{ label: "Righe caratteristiche dell'anodo" }],
          },
          {
            label: "Componente continua",
            children: [{ label: "Fondo continuo (radiazione di frenamento)" }],
          },
        ],
      },
      {
        label: "Spiegazione classica (Bremsstrahlung)",
        children: [
          {
            label: "Accelerazione",
            children: [{ label: "Elettroni accelerati da d.d.p. $V$: $E = eV$" }],
          },
          {
            label: "Decelerazione all'anodo",
            children: [{ label: "Interazione con campi coulombiani dei nuclei" }],
          },
          {
            label: "Irraggiamento EM",
            children: [{ label: "Carica decelerata irraggia onde elettromagnetiche" }],
          },
          {
            label: "Spettro continuo",
            children: [
              { label: "Urti singoli o successivi con perdita continua di energia" },
              { label: "Emissione con molteplicità continua di lunghezze d'onda" },
            ],
          },
        ],
      },
      {
        label: "Crisi della fisica classica",
        children: [
          { label: "Previsione classica: spettro continuo illimitato verso alte frequenze" },
          {
            label: "Evidenza sperimentale: taglio brusco a lunghezza d'onda minima $\\lambda_{min}$",
          },
        ],
      },
      {
        label: "Spiegazione quantistica (Legge di Duane-Hunt)",
        children: [
          { label: "Ipotesi di Planck: quantizzazione della radiazione" },
          {
            label: "Processo limite",
            children: [
              { label: "Un elettrone cede tutta l'energia $eV$ in un singolo urto" },
              { label: "Creazione di un singolo fotone X di energia massima" },
            ],
          },
          {
            label: "Relazione fondamentale",
            children: [
              { label: "$E_{max} = eV = h\\nu_{max} = \\frac{hc}{\\lambda_{min}}$" },
              { label: "$\\lambda_{min} = \\frac{hc}{eV}$" },
            ],
          },
          {
            label: "Proprietà di $\\lambda_{min}$",
            children: [
              { label: "Dipende unicamente dalla tensione $V$ applicata" },
              { label: "Indipendente dal materiale bersaglio dell'anodo" },
            ],
          },
        ],
      },
      {
        label: "Effetto fotoelettrico inverso",
        children: [
          {
            label: "Confronto dei processi",
            children: [
              { label: "Fotoelettrico diretto: fotoni $\\to$ elettroni emessi" },
              { label: "Bremsstrahlung X: elettroni veloci $\\to$ fotoni emessi" },
            ],
          },
          {
            label: "Significato fisico",
            children: [
              { label: "Conferma della natura corpuscolare/quantizzata dell'energia EM" },
              { label: "Energia del fotone X limitata dall'energia cinetica dell'elettrone" },
            ],
          },
        ],
      },
    ],
  },
});
