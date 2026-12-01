(function (app) {
  "use strict";

  function getAnswerModeLabel(answerMode) {
    if (answerMode === "multiple") return "Multiple Choice";
    if (answerMode === "typed") return "Texteingabe";
    return "Gemischt";
  }

  function getStartModes(test) {
    if (Array.isArray(test.startModes) && test.startModes.length) {
      return test.startModes;
    }

    var answerMode = test.answerMode || "mixed";
    var description = answerMode === "multiple"
      ? "Wähle bei jeder Frage eine Antwort aus."
      : answerMode === "typed"
        ? "Tippe die Lösung bei jeder Frage selbst ein."
        : "Die Fragen wechseln zwischen Auswahl und Texteingabe.";

    return [{
      id: "standard",
      badge: getAnswerModeLabel(answerMode),
      title: "Test starten",
      description: description,
      startLabel: "Jetzt starten",
      answerMode: answerMode
    }];
  }

  function questionMatchesFilter(question, filter) {
    if (!filter || typeof filter !== "object") return true;
    return Object.keys(filter).every(function (key) {
      return question[key] === filter[key];
    });
  }

  function getQuestionsForMode(questions, mode) {
    return questions.filter(function (question) {
      return questionMatchesFilter(question, mode.questionFilter);
    });
  }

  function renderStartMode(mode, questions) {
    var matchingQuestions = getQuestionsForMode(questions, mode);
    var count = matchingQuestions.length;
    var disabled = count === 0;
    var startLabel = mode.startLabel || "Jetzt starten";

    if (disabled) {
      startLabel = mode.emptyLabel || "Noch keine passenden Fragen eingetragen";
    } else if (mode.countLabel && typeof mode.countLabel === "object") {
      var countLabel = mode.countLabel[count === 1 ? "singular" : "plural"] ||
        mode.countLabel.plural || mode.countLabel.singular;
      if (countLabel) startLabel = count + " " + countLabel;
    }

    return [
      '<button class="difficulty-card" type="button" data-action="start-quiz" data-mode="',
        app.utils.escapeHtml(mode.id || "standard"), '"', disabled ? " disabled" : "", '>',
        '<span class="difficulty-level">', app.utils.escapeHtml(mode.badge || getAnswerModeLabel(mode.answerMode)), '</span>',
        '<h3>', app.utils.escapeHtml(mode.title || "Test starten"), '</h3>',
        '<p>', app.utils.escapeHtml(mode.description || "Starte den Test mit dieser Abfrage."), '</p>',
        '<span class="start-label">', app.utils.escapeHtml(startLabel), ' <span aria-hidden="true">→</span></span>',
      '</button>'
    ].join("");
  }

  app.views.test = function (subject, topic, test) {
    var questions = Array.isArray(test.questions) ? test.questions : [];
    var hasQuestions = questions.length > 0;
    var startModes = getStartModes(test);

    var testOptions = !hasQuestions
      ? '<div class="empty-state">Für diesen Test sind noch keine Fragen eingetragen. Sobald du Fragen ergänzt hast, kannst du hier starten.</div>'
      : '<div class="difficulty-grid">' + startModes.map(function (mode) {
          return renderStartMode(mode, questions);
        }).join("") + '</div>';

    var sectionTitle = !hasQuestions
      ? "Dieser Test wird vorbereitet"
      : test.startSelectionTitle || (startModes.length > 1 ? "Wähle deine Abfrage" : "Test starten");
    var sectionDescription = !hasQuestions
      ? "Hier erscheinen die Startoptionen, sobald Fragen vorhanden sind."
      : test.startSelectionDescription || (startModes.length > 1
        ? "Wähle aus, wie du diesen Test üben möchtest."
        : "Die Fragen kommen in zufälliger Reihenfolge.");

    return app.utils.page([
      '<section class="page-heading">',
        '<div class="breadcrumbs"><button type="button" data-action="back-subject">', app.utils.escapeHtml(subject.name), '</button><span aria-hidden="true">/</span><span>', app.utils.escapeHtml(topic.title), '</span></div>',
        '<div class="eyebrow">Dein Test</div>',
      '</section>',
      '<section class="test-summary"><div>',
        '<h2>', app.utils.escapeHtml(test.title), '</h2><p>', app.utils.escapeHtml(test.description), '</p>',
        '<div class="stat-row">',
          '<span class="stat-chip"><strong>', questions.length, '</strong> Fragen</span>',
          hasQuestions ? '<span class="stat-chip"><strong>10</strong> Punkte pro richtiger Antwort</span>' : '',
          hasQuestions ? '<span class="stat-chip"><strong>−3</strong> Punkte bei Tipp-Nutzung</span>' : '',
        '</div>',
      '</div><div class="test-symbol" aria-hidden="true">✎</div></section>',
      '<section aria-labelledby="start-modes-title">',
        '<div class="section-heading"><div><h2 class="section-title" id="start-modes-title">', app.utils.escapeHtml(sectionTitle), '</h2>',
          '<p>', app.utils.escapeHtml(sectionDescription), '</p></div></div>',
        testOptions,
      '</section>'
    ].join(""));
  };
})(window.Lernportal);

