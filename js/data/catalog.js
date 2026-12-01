(function (app) {
  "use strict";

  app.data.subjects = [
    {
      id: "gl",
      name: "GL",
      fullName: "Gesellschaftslehre",
      description: "Übe die Themen und Ereignisse aus unserem GL-Unterricht.",
      materials: [],
      topics: [
        {
          id: "deutsche-geschichte",
          title: "Revolution, Reichsgründung und Bismarck",
          description: "Zeittafel und Ereignisse von 1848 bis 1890.",
          materials: [
            {
              title: "GL DatenBlatt 1",
              description: "Seite 1 der Zeittafel.",
              file: "materialien/GL/GL_1.pdf",
              preview: "materialien/GL/vorschau/GL_1.webp",
            },
            {
              title: "GL DatenBlatt 2",
              description: "Seite 2 der Zeittafel.",
              file: "materialien/GL/Gl_2.pdf",
              preview: "materialien/GL/vorschau/GL_2.webp",
            },
          ],
          tests: ["gl-datentest-hu"],
        },
      ],
    },
    {
      id: "englisch",
      name: "Englisch",
      fullName: "Englisch",
      description: "Übe Vokabeln und Grammatik.",
      materials: [],
      topics: [
        {
          id: "vokabeln",
          title: "Vokabeln",
          description: "Übe deine Vokabeln in beide Übersetzungsrichtungen.",
          materials: [],
          tests: ["englisch-vokabeln"],
        },
      ],
    },
  ];
})(window.Lernportal);
