(function (app) {
  "use strict";

  app.views.results = function (test, quiz) {
    var total = quiz.questions.length;
    var correctCount = quiz.answers.filter(function (answer) { return answer && answer.correct; }).length;
    var percentage = total ? Math.round((correctCount / total) * 100) : 0;
    var hintCount = quiz.answers.filter(function (answer) { return answer && answer.hintUsed; }).length;
    var resultMessage = percentage >= 85
      ? "Stark gemacht! Du kennst dich mit diesem Thema gut aus."
      : percentage >= 60
        ? "Gute Arbeit! Ein paar Wiederholungen helfen dir weiter."
        : "Gut, dass du geübt hast. Schau dir die Lerntipps in der Auswertung an.";

    var reviews = quiz.questions.map(function (question, index) {
      var answer = quiz.answers[index];
      var givenAnswer = answer && answer.given ? answer.given : "Keine Antwort";
      var label = question.prompt || question.context || question.date || ("Frage " + (index + 1));
      return [
        '<article class="result-review"><div class="review-top">',
          '<span class="review-label">', app.utils.escapeHtml(label), '</span>',
          '<span class="review-status ', answer && answer.correct ? "is-success" : "is-error", '">',
            answer && answer.correct ? "Richtig · +" + answer.points + " Punkte" : "Noch üben",
          '</span></div>',
          answer && !answer.correct ? '<p class="review-answer"><strong>Deine Antwort:</strong> ' + app.utils.escapeHtml(givenAnswer) + '</p>' : "",
          '<p class="review-answer"><strong>Lösung:</strong> ', app.utils.escapeHtml(question.answer), '</p>',
          answer && !answer.correct ? '<div class="learn-tip"><strong>Lerntipp:</strong> ' + app.utils.escapeHtml(question.learnTip || "Präge dir Frage und Lösung gemeinsam ein.") + '</div>' : "",
        '</article>'
      ].join("");
    }).join("");

    return app.utils.page([
      '<section class="score-panel">',
        '<div class="eyebrow">Test abgeschlossen</div><h1 tabindex="-1" data-focus-target="results-title">', app.utils.escapeHtml(test.title), '</h1>',
        '<div class="score-number">', quiz.score, ' <span style="font-size:.48em;font-weight:700">/ ', total * 10, '</span></div>',
        '<p class="score-subtitle">', correctCount, ' von ', total, ' Fragen richtig · ', hintCount, ' Tipps benutzt</p>',
        '<div class="score-track" role="progressbar" aria-label="Richtige Antworten" aria-valuemin="0" aria-valuemax="100" aria-valuenow="', percentage, '"><span style="width:', percentage, '%"></span></div>',
        '<p>', resultMessage, '</p>',
        '<div class="result-actions">',
          correctCount < total ? '<button class="button button-primary" type="button" data-action="restart-incorrect">Falsche Fragen wiederholen (' + (total - correctCount) + ')</button>' : '',
          '<button class="button ', correctCount === total ? 'button-primary' : '', '" type="button" data-action="restart-quiz">Ganzen Test wiederholen</button>',
          '<button class="button" type="button" data-action="home">Zum Hauptmenü</button>',
        '</div>',
      '</section>',
      '<section><div class="review-heading"><h2>Deine Auswertung</h2><p class="muted">Hier kannst du die Lösungen noch einmal durchgehen.</p></div>',
        '<div class="review-list">', reviews, '</div></section>'
    ].join(""));
  };
})(window.Lernportal);
