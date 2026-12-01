(function (app) {
  "use strict";

  app.views.quiz = function (test, quiz) {
    var question = quiz.questions[quiz.current];
    var total = quiz.questions.length;
    var answered = quiz.answers[quiz.current];
    var progress = Math.round((quiz.current / total) * 100);
    var typeLabel = question.type === "multiple" ? "Multiple Choice" : "Eigene Antwort";
    var questionText = question.prompt || (question.date ? "Was geschah an diesem Datum?" : "Beantworte die Frage.");
    var contextText = question.context || question.date || "";
    var answerArea;

    if (question.type === "multiple") {
      var optionButtons = question.options.map(function (option, index) {
          var stateClass = "";
          if (answered && option === question.answer) stateClass = " is-correct";
          else if (answered && index === answered.choiceIndex) stateClass = " is-wrong";
          return [
            '<button class="option-button', stateClass, '" type="button" data-action="answer-choice" data-choice-index="', index, '"', answered ? " disabled" : "", '>',
              '<span class="option-letter">', String.fromCharCode(65 + index), '</span><span>', app.utils.escapeHtml(option), '</span>',
            '</button>'
          ].join("");
        }).join("");
      answerArea = '<div class="option-list option-list-buttons" role="group" aria-label="Antwortmöglichkeiten">' + optionButtons + '</div>';
    } else {
      answerArea = [
        '<form class="answer-form" id="answer-form">',
          '<label for="answer-input">Deine Antwort</label>',
          '<input id="answer-input" name="answer" type="text" autocomplete="off" placeholder="Schreib deine Antwort hier" value="', app.utils.escapeHtml(answered ? answered.given : quiz.draft), '"', answered ? " disabled" : "", '>',
          answered ? "" : '<button class="button button-primary" type="submit">Antwort prüfen</button>',
        '</form>',
        quiz.validation ? '<p class="validation-message" role="alert">' + app.utils.escapeHtml(quiz.validation) + '</p>' : ""
      ].join("");
    }

    var hintArea = !question.hint
      ? ""
      : quiz.hintUsed
        ? '<div class="hint-panel" tabindex="-1" data-focus-target="quiz-hint"><strong>Tipp:</strong> ' + app.utils.escapeHtml(question.hint) + '</div>'
        : answered ? "" : '<button class="button button-quiet button-small" type="button" data-action="show-hint">Tipp anzeigen <span aria-hidden="true">·</span> −3 Punkte</button>';

    var feedback = "";
    if (answered) {
      feedback = [
        '<div class="feedback-box ', answered.correct ? "is-success" : "is-error", '" role="status">',
          '<p class="feedback-title">', answered.correct ? "Richtig! +" + answered.points + " Punkte" : "Noch nicht ganz", '</p>',
          answered.correct ? "" : '<p>Deine Antwort: ' + app.utils.escapeHtml(answered.given || "keine Antwort") + '</p>',
          '<p class="solution"><strong>Lösung:</strong> ', app.utils.escapeHtml(question.answer), '</p>',
          '<button class="button button-primary" type="button" data-action="next-question" data-focus-target="quiz-next">',
            quiz.current + 1 < total ? "Nächste Frage" : "Ergebnis ansehen", ' <span aria-hidden="true">→</span>',
          '</button>',
        '</div>'
      ].join("");
    }

    return app.utils.page([
      '<section class="quiz-wrap">',
        '<div class="quiz-topline"><p>Frage ', quiz.current + 1, ' von ', total, '</p><p>', quiz.score, ' Punkte bisher <span aria-hidden="true">·</span> ', typeLabel, '</p></div>',
        '<div class="progress-track" role="progressbar" aria-label="Fortschritt" aria-valuemin="0" aria-valuemax="', total, '" aria-valuenow="', quiz.current, '"><div class="progress-bar" style="width:', progress, '%"></div></div>',
        '<article class="question-card">',
          '<p class="question-label">', app.utils.escapeHtml(test.title), '</p>',
          '<h1 tabindex="-1" data-focus-target="quiz-question">', app.utils.escapeHtml(questionText), '</h1>',
          contextText ? '<div class="date-display">' + app.utils.escapeHtml(contextText) + '</div>' : '',
          answerArea,
          '<div class="quiz-actions">', hintArea, '</div>',
          feedback,
        '</article>',
      '</section>'
    ].join(""));
  };
})(window.Lernportal);
