(function (app) {
  "use strict";

  app.views.test = function (subject, topic, test) {
    var levels = [
      { id: "leicht", title: "Leicht", description: "Nur Multiple Choice. Du wählst die passende Antwort aus.", label: "Einfach starten" },
      { id: "mittel", title: "Mittel", description: "Multiple Choice und selbst eintippen im Wechsel.", label: "Gemischt üben" },
      { id: "schwer", title: "Schwer", description: "Nur selbst eintippen. Gut zum Prüfen, was du schon weißt.", label: "Knifflig starten" }
    ];
    var difficultyCards = levels.map(function (level) {
      return [
        '<button class="difficulty-card" type="button" data-action="start-quiz" data-mode="', level.id, '">',
          '<span class="difficulty-level">', level.title, '</span><h3>', level.title, '</h3>',
          '<p>', level.description, '</p>',
          '<span class="start-label">', level.label, ' <span aria-hidden="true">→</span></span>',
        '</button>'
      ].join("");
    }).join("");
    var hasQuestions = Array.isArray(test.questions) && test.questions.length > 0;
    var testOptions = hasQuestions
      ? '<div class="difficulty-grid">' + difficultyCards + '</div>'
      : '<div class="empty-state">Für diesen Test sind noch keine Fragen eingetragen. Sobald die Fragen ergänzt sind, kannst du hier starten.</div>';

    return app.utils.page([
      '<section class="page-heading">',
        '<div class="breadcrumbs"><button type="button" data-action="back-subject">', app.utils.escapeHtml(subject.name), '</button><span aria-hidden="true">/</span><span>', app.utils.escapeHtml(topic.title), '</span></div>',
        '<div class="eyebrow">Dein Test</div>',
      '</section>',
      '<section class="test-summary"><div>',
        '<h2>', app.utils.escapeHtml(test.title), '</h2><p>', app.utils.escapeHtml(test.description), '</p>',
        '<div class="stat-row">',
          '<span class="stat-chip"><strong>', test.questions.length, '</strong> Fragen</span>',
          hasQuestions ? '<span class="stat-chip"><strong>10</strong> Punkte pro richtiger Antwort</span>' : '',
          hasQuestions ? '<span class="stat-chip"><strong>−3</strong> Punkte bei Tipp-Nutzung</span>' : '',
        '</div>',
      '</div><div class="test-symbol" aria-hidden="true">✎</div></section>',
      '<section aria-labelledby="difficulty-title">',
        '<div class="section-heading"><div><h2 class="section-title" id="difficulty-title">', hasQuestions ? 'Wähle deinen Schwierigkeitsgrad' : 'Dieser Test wird vorbereitet', '</h2>',
          '<p>', hasQuestions ? 'Die Fragen kommen in zufälliger Reihenfolge.' : 'Hier erscheinen die Startoptionen, sobald Fragen vorhanden sind.', '</p></div></div>',
        testOptions,
      '</section>'
    ].join(""));
  };
})(window.Lernportal);