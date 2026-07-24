/* ============================================================
   MIND MAP TEMPLATE  (mock example)
   ------------------------------------------------------------
   Copy this file, rename it, fill in your content, then add the
   new filename to maps/manifest.js

   Fields:
     id          unique string (no spaces)
     title       name shown in the list and at the top
     subject     optional — course / category
     description optional — short summary shown in the list
     tags        optional — array of strings, used by search
     root        the central node of the map. Every node is:
                   { label: "text", children: [ ...more nodes ] }
                 children is optional (leaf nodes omit it).
   ============================================================ */

registerMindMap({
  id: "template-mock",
  title: "Mock Mind Map (Template)",
  subject: "Example",
  description: "A sample map showing the structure — copy this file to make your own.",
  tags: ["template", "example", "how-to"],
  root: {
    label: "Central Topic",
    children: [
      {
        label: "Main Branch A",
        children: [
          { label: "Idea A1" },
          {
            label: "Idea A2",
            children: [
              { label: "Detail A2.1" },
              { label: "Detail A2.2" },
            ],
          },
        ],
      },
      {
        label: "Main Branch B",
        children: [
          { label: "Idea B1" },
          { label: "Idea B2" },
          { label: "Idea B3" },
        ],
      },
      {
        label: "Main Branch C",
        children: [
          {
            label: "Idea C1",
            children: [
              { label: "Detail C1.1" },
            ],
          },
        ],
      },
    ],
  },
});
