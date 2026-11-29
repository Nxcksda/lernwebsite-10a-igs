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
              description: "Bild von dem Datenblatt.",
              file: "materialien/GL/GL_1.pdf",
            },
            {
              title: "GL DatenBlatt 2",
              description: "Bild von dem Datenblatt.",
              file: "materialien/GL/GL_2.pdf",
            },
          ],
          tests: ["gl-datentest-hu"],
        },
      ],
    },
    {
      id: "mathe",
      name: "Mathe",
      fullName: "Mathematik",
      description: "Übe Aufgaben aus deinen Mathe-Themen.",
      materials: [
        {
          title: "",
          description: ".",
          file: "materialien/Mathe/",
        },
      ],
      topics: [
        {
          id: "Sinus-Cosinus",
          title: "Sinus und Cosinus",
          description: "Hier kannst du später passende Aufgaben ergänzen.",
          materials: [],
          tests: ["mathe"],
        },
      ],
    },
  ];
})(window.Lernportal);
