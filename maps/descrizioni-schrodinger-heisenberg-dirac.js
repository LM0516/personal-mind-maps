/* Generated from: La descrizione di Heisenberg, di Schrödinger e di Dirac (intermedie) */
registerMindMap({
  id: "descrizioni-schrodinger-heisenberg-dirac",
  title: "Descrizioni di Schrödinger, Heisenberg e Dirac",
  subject: "Meccanica Quantistica",
  description: "Schrödinger picture, Heisenberg picture, descrizioni intermedie e interaction picture.",
  tags: ["operatore di evoluzione", "equazione di Heisenberg", "interaction picture"],
  root: {
    label: "Descrizioni della dinamica quantistica",
    children: [
      { label: "Idea di fondo", children: [
        { label: "Predizioni = elementi di matrice $\\langle\\varphi|\\hat A|\\psi\\rangle$" },
        { label: "Invarianti per trasformazione unitaria comune a ket e operatori" },
        { label: "Libertà: chi porta l'evoluzione, stati o operatori" },
      ] },
      { label: "Descrizione di Schrödinger", children: [
        { label: "Operatori indipendenti dal tempo" },
        { label: "Evoluzione tutta in $|\\psi_S(t)\\rangle$" },
        { label: "Equazione di Schrödinger" },
      ] },
      { label: "Descrizione di Heisenberg", children: [
        { label: "Trasformazione con $\\hat U^\\dagger(t,t_0)$ (unitario)" },
        { label: "Stato costante: $|\\psi_H\\rangle=|\\psi_S(t_0)\\rangle$" },
        { label: "Operatori: $\\hat A_H(t)=\\hat U^\\dagger \\hat A_S \\hat U$", children: [
          { label: "$H$ costante: $\\hat A_H=e^{i\\hat Ht/\\hbar}\\hat A e^{-i\\hat Ht/\\hbar}$" },
        ] },
        { label: "Equazione del moto", children: [
          { label: "$i\\hbar\\frac{d}{dt}\\hat A_H=[\\hat A_H,\\hat H_H]+i\\hbar\\big(\\partial_t\\hat A_S\\big)_H$" },
          { label: "Condizione iniziale $\\hat A_H(t_0)=\\hat A_S(t_0)$" },
          { label: "Più generale di Ehrenfest: identità fra operatori" },
        ] },
        { label: "Caso costanti del moto", children: [
          { label: "Sistema conservativo: $\\hat U=e^{-i\\hat H(t-t_0)/\\hbar}$" },
          { label: "Se $[\\hat A_S,\\hat H]=0 \\Rightarrow \\hat A_H=\\hat A_S$" },
          { label: "$\\hat H_H=\\hat H_S$: indici superflui" },
        ] },
        { label: "Esempio: particella 1D", children: [
          { label: "$\\hat H_H=\\frac{\\hat p_H^2}{2m}+V(\\hat x_H)$" },
          { label: "Commutatore preservato: $[\\hat x_H,\\hat p_H]=i\\hbar$" },
          { label: "$\\frac{d\\hat x_H}{dt}=\\frac{\\hat p_H}{m}$" },
          { label: "$\\frac{d\\hat p_H}{dt}=-\\partial_{\\hat x_H}V$" },
          { label: "Forma classica, ma niente traiettorie" },
        ] },
        { label: "Storia: meccanica delle matrici" },
      ] },
      { label: "Descrizioni di Dirac (intermedie)", children: [
        { label: "Split $H=H_1+H_2$, $U=U_aU_b$" },
        { label: "Una parte evolve gli stati, l'altra gli operatori" },
        { label: "Schrödinger e Heisenberg = casi estremi" },
      ] },
      { label: "Descrizione d'interazione", children: [
        { label: "$\\hat H(t)=\\hat H_0(t)+\\hat W(t)$" },
        { label: "$|\\psi_I(t)\\rangle=\\hat U_0^\\dagger(t,t_0)|\\psi_S(t)\\rangle$" },
        { label: "$i\\hbar\\frac{d}{dt}|\\psi_I\\rangle=\\hat W_I(t)|\\psi_I\\rangle$", children: [
          { label: "$\\hat W_I=\\hat U_0^\\dagger \\hat W \\hat U_0$" },
        ] },
        { label: "Evoluzione lenta: assorbita la parte veloce di $\\hat H_0$" },
        { label: "Forma integrale + iterazione", children: [
          { label: "Serie di potenze in $\\hat W$" },
          { label: "Base della teoria perturbativa dipendente dal tempo" },
        ] },
      ] },
    ],
  },
});
