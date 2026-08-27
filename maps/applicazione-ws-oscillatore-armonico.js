/* Generated from: Applicazione W-S - oscillatore armonico.md */
registerMindMap({
  id: "applicazione-ws-oscillatore-armonico",
  title: "Applicazione W-S - oscillatore armonico",
  subject: "Fisica III",
  description: "Derivazione della quantizzazione di Planck $E = nh\\nu$ applicando le regole di Wilson-Sommerfeld all'oscillatore armonico 1D.",
  tags: ["vecchia teoria dei quanti", "oscillatore armonico", "Planck", "spazio delle fasi", "energia di punto zero"],
  root: {
    label: "W-S applicata all'oscillatore armonico",
    children: [
      { label: "Significato", children: [
        { label: "Successo della \"vecchia teoria dei quanti\"" },
        { label: "Deriva $E = nh\\nu$ da principi meccanici generali" },
        { label: "Planck l'aveva solo ipotizzata" },
      ] },
      { label: "Sistema", children: [
        { label: "Oscillatore armonico monodimensionale" },
        { label: "Massa $m$" },
        { label: "Costante elastica $k$" },
        { label: "Coordinata $x$: distanza dall'equilibrio" },
      ] },
      { label: "Impostazione lagrangiana", children: [
        { label: "$T = \\frac{1}{2} m \\dot{x}^2$" },
        { label: "$U = \\frac{1}{2} k x^2$" },
        { label: "$L = \\frac{1}{2} m \\dot{x}^2 - \\frac{1}{2} k x^2$" },
        { label: "Momento coniugato $p_x = \\frac{\\partial L}{\\partial \\dot{x}} = m\\dot{x}$" },
      ] },
      { label: "Energia e spazio delle fasi", children: [
        { label: "$E = \\frac{p_x^2}{2m} + \\frac{1}{2} k x^2$ (costante nel tempo)" },
        { label: "$p_x = \\pm\\sqrt{2m\\left(E - \\frac{1}{2}kx^2\\right)}$" },
        { label: "Traiettoria in $(x, p_x)$: ellisse" },
        { label: "Estremi da $p_x = 0$: $x_{max} = \\pm\\sqrt{\\frac{2E}{k}} = \\pm c$" },
      ] },
      { label: "Calcolo dell'integrale d'azione", children: [
        { label: "$\\oint p_x \\, dx = 2\\int_{-c}^{c} \\sqrt{2m\\left(E - \\frac{1}{2}kx^2\\right)} \\, dx$" },
        { label: "Interpretazione: area dell'ellisse" },
        { label: "Sostituzione $x = \\sqrt{\\frac{2E}{k}} \\sin t$" },
        { label: "Risultato: $\\oint p_x \\, dx = 2\\pi E \\sqrt{\\frac{m}{k}}$" },
      ] },
      { label: "Quantizzazione", children: [
        { label: "Frequenza propria $\\nu = \\frac{1}{2\\pi}\\sqrt{\\frac{k}{m}}$" },
        { label: "$\\sqrt{\\frac{m}{k}} = \\frac{1}{2\\pi\\nu} \\Rightarrow \\oint p_x \\, dx = \\frac{E}{\\nu}$" },
        { label: "Regola W-S: $\\oint p_q \\, dq = nh$" },
        { label: "$\\frac{E}{\\nu} = nh \\Rightarrow E = nh\\nu$" },
        { label: "Conferma l'ipotesi di Planck (energia discreta)" },
      ] },
      { label: "Correzione quantistica moderna", children: [
        { label: "$E_n = \\left(n + \\frac{1}{2}\\right)\\hbar\\omega$" },
        { label: "Energia di punto zero $\\frac{1}{2}\\hbar\\omega$" },
        { label: "L'energia non può mai essere nulla" },
        { label: "Indeterminazione: impossibile $x = 0$ e $p = 0$ insieme" },
      ] },
    ],
  },
});
