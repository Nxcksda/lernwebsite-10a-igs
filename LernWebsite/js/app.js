(function (app) {
  "use strict";

  function findSubject(subjectId) {
    return app.data.subjects.find(function (subject) { return subject.id === subjectId; });
  }

  function findTopic(subject, topicId) {
    return subject.topics.find(function (topic) { return topic.id === topicId; });
  }

  function currentTest() {
    return app.data.tests[app.state.testId];
  }

  app.render = function () {
    var root = document.getElementById("app");
    var state = app.state;
    var html;

    root.classList.toggle("is-quiz-screen", state.route === "quiz");
    document.body.classList.toggle("quiz-active", state.route === "quiz");

    if (state.route === "subject") {
      var subject = findSubject(state.subjectId);
      html = subject ? app.views.subject(subject) : app.views.home();
    } else if (state.route === "test") {
      var test = currentTest();
      var testSubject = test && findSubject(test.subjectId);
      var topic = testSubject && findTopic(testSubject, test.topicId);
      html = test && testSubject && topic ? app.views.test(testSubject, topic, test) : app.views.home();
    } else if (state.route === "quiz" && state.quiz) {
      html = app.views.quiz(currentTest(), state.quiz);
    } else if (state.route === "results" && state.quiz) {
      html = app.views.results(currentTest(), state.quiz);
    } else {
      html = app.views.home();
    }

    root.innerHTML = html;
    window.scrollTo(0, 0);
  };

  app.actions.goHome = function () {
    app.state.route = "home";
    app.state.subjectId = null;
    app.state.testId = null;
    app.state.quiz = null;
    app.render();
  };

  app.actions.openSubject = function (subjectId) {
    if (!findSubject(subjectId)) return;
    app.state.subjectId = subjectId;
    app.state.testId = null;
    app.state.quiz = null;
    app.state.route = "subject";
    app.render();
  };

  app.actions.openTest = function (testId) {
    var test = app.data.tests[testId];
    if (!test) return;
    app.state.subjectId = test.subjectId;
    app.state.testId = testId;
    app.state.quiz = null;
    app.state.route = "test";
    app.render();
  };

  app.actions.backToSubject = function () {
    var test = currentTest();
    if (test) app.actions.openSubject(test.subjectId);
  };

  app.actions.startQuiz = function (mode) {
    var test = currentTest();
    if (!test || !Array.isArray(test.questions) || test.questions.length === 0) return;

    var questions = app.utils.shuffle(test.questions).map(function (question, index) {
      var type = mode === "leicht" ? "multiple" : mode === "schwer" ? "typed" : (index % 2 === 0 ? "multiple" : "typed");
      var options = null;
      if (type === "multiple") {
        if (Array.isArray(question.options) && question.options.length > 0) {
          options = question.options.filter(function (option, optionIndex, allOptions) {
            return typeof option === "string" && allOptions.indexOf(option) === optionIndex;
          });
          if (options.indexOf(question.answer) === -1) options.push(question.answer);
        } else {
          var otherAnswers = app.utils.shuffle(test.questions.filter(function (other) {
            return other !== question;
          })).slice(0, 3).map(function (other) { return other.answer; });
          options = [question.answer].concat(otherAnswers);
        }
        options = app.utils.shuffle(options);
      }
      return Object.assign({}, question, { type: type, options: options });
    });

    app.state.quiz = {
      mode: mode, questions: questions, current: 0, score: 0, answers: [],
      hintUsed: false, draft: "", validation: ""
    };
    app.state.route = "quiz";
    app.render();
  };

  function recordAnswer(given, choiceIndex) {
    var quiz = app.state.quiz;
    var question = quiz.questions[quiz.current];
    if (quiz.answers[quiz.current]) return;

    var correct = question.type === "multiple"
      ? given === question.answer
      : app.utils.checkAnswer(question, given);
    var points = correct ? (quiz.hintUsed ? 7 : 10) : 0;

    quiz.answers[quiz.current] = {
      given: given, correct: correct, points: points,
      hintUsed: quiz.hintUsed, choiceIndex: choiceIndex
    };
    quiz.score += points;
    quiz.validation = "";
    app.render();
  }

  app.actions.chooseAnswer = function (choiceIndex) {
    var quiz = app.state.quiz;
    if (!quiz) return;
    var question = quiz.questions[quiz.current];
    if (question.type !== "multiple" || quiz.answers[quiz.current]) return;
    var answer = question.options[choiceIndex];
    if (typeof answer === "string") recordAnswer(answer, choiceIndex);
  };

  app.actions.submitTypedAnswer = function () {
    var quiz = app.state.quiz;
    if (!quiz) return;
    var field = document.getElementById("answer-input");
    var given = field ? field.value.trim() : quiz.draft.trim();
    quiz.draft = given;

    if (!given) {
      quiz.validation = "Schreib zuerst eine Antwort in das Feld.";
      app.render();
      var refreshedField = document.getElementById("answer-input");
      if (refreshedField) refreshedField.focus();
      return;
    }
    recordAnswer(given, null);
  };

  app.actions.showHint = function () {
    var quiz = app.state.quiz;
    if (!quiz || quiz.answers[quiz.current]) return;
    quiz.hintUsed = true;
    app.render();
  };

  app.actions.nextQuestion = function () {
    var quiz = app.state.quiz;
    if (!quiz || !quiz.answers[quiz.current]) return;
    if (quiz.current + 1 >= quiz.questions.length) {
      app.state.route = "results";
    } else {
      quiz.current += 1;
      quiz.hintUsed = false;
      quiz.draft = "";
      quiz.validation = "";
    }
    app.render();
  };

  app.actions.restartQuiz = function () {
    var quiz = app.state.quiz;
    if (quiz) app.actions.startQuiz(quiz.mode);
  };

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("app");

    root.addEventListener("click", function (event) {
      var control = event.target.closest("[data-action]");
      if (!control || !root.contains(control)) return;
      var action = control.getAttribute("data-action");

      if (action === "home") app.actions.goHome();
      else if (action === "open-subject") app.actions.openSubject(control.getAttribute("data-subject-id"));
      else if (action === "open-test") app.actions.openTest(control.getAttribute("data-test-id"));
      else if (action === "back-subject") app.actions.backToSubject();
      else if (action === "start-quiz") app.actions.startQuiz(control.getAttribute("data-mode"));
      else if (action === "answer-choice") app.actions.chooseAnswer(Number(control.getAttribute("data-choice-index")));
      else if (action === "show-hint") app.actions.showHint();
      else if (action === "next-question") app.actions.nextQuestion();
      else if (action === "restart-quiz") app.actions.restartQuiz();

      if (control.tagName === "A") event.preventDefault();
    });

    root.addEventListener("submit", function (event) {
      if (event.target && event.target.id === "answer-form") {
        event.preventDefault();
        app.actions.submitTypedAnswer();
      }
    });

    root.addEventListener("input", function (event) {
      if (event.target && event.target.id === "answer-input" && app.state.quiz) {
        app.state.quiz.draft = event.target.value;
        app.state.quiz.validation = "";
      }
    });

    app.actions.goHome();
  });
})(window.Lernportal);
