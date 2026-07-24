/* Generated from: Perché non è possibile avere campi progressivi e regressivi (onda piana) */
registerMindMap({
  id: "campi-progressivi-regressivi",
  title: "Perché non è possibile avere campi progressivi e regressivi",
  subject: "Fisica II",
  description: "E e B devono propagarsi nello stesso verso: dimostrazione via equazioni di Maxwell.",
  tags: ["onde piane", "Maxwell", "Faraday", "Ampere", "propagazione"],
  root: {
    label: "E e B concordi",
    children: [
      {
        label: "Vincolo di Maxwell",
        children: [
          { label: "Faraday" },
          { label: "Ampere-Maxwell" },
          { label: "Fase e direzione legate" },
        ],
      },
      {
        label: "Dimostrazione per assurdo",
        children: [
          {
            label: "Ipotesi: versi discordi",
            children: [
              { label: "E progressiva, B regressiva" },
            ],
          },
          {
            label: "Contraddizione sui segni",
            children: [
              { label: "Faraday → un segno" },
              { label: "Ampere → segno opposto" },
            ],
          },
          { label: "Soluzione: $\\mathbf{E} = 0,\\; \\mathbf{B} = 0$" },
        ],
      },
      {
        label: "Equazione delle onde",
        children: [
          {
            label: "Soluzione generale",
            children: [
              { label: "$E = E^+ e^{i(kz - \\omega t)} + E^- e^{i(-kz - \\omega t)}$" },
            ],
          },
          {
            label: "B da Faraday",
            children: [
              { label: "$B = \\frac{1}{c}(E^+ e^{i(kz-\\omega t)} - E^- e^{i(-kz-\\omega t)})$" },
              { label: "Segno $-$ sul regressivo" },
            ],
          },
          {
            label: "B da Ampere",
            children: [
              { label: "$B = \\frac{1}{c}(E^+ e^{i(kz-\\omega t)} + E^- e^{i(-kz-\\omega t)})$" },
              { label: "Segno $+$ sul regressivo" },
            ],
          },
          {
            label: "Uguaglianza",
            children: [
              { label: "$-E^- = +E^- \\implies E^- = 0$" },
              { label: "Stesso verso obbligatorio" },
            ],
          },
        ],
      },
      {
        label: "Analogia — corda tesa",
        children: [
          { label: "Onda che va ≠ onda che torna" },
          { label: "Fisicamente indipendenti" },
        ],
      },
    ],
  },
});
