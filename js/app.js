(function (app) {
  "use strict";

  var THEME_STORAGE_KEY = "lernportal-theme";
  var HISTORY_STATE_KEY = "lernportalView";
  var historyInitialized = false;
  var restoringHistory = false;
  var suppressPreviewCloseHistory = false;

  function getHistorySnapshot() {
    return {
      key: HISTORY_STATE_KEY,
      route: app.state.route,
      subjectId: app.state.subjectId,
      testId: app.state.testId,
      quiz: app.state.quiz
    };
  }

  function updateBrowserHistory() {
    if (!window.history || typeof window.history.replaceState !== "function") return;

    var snapshot = getHistorySnapshot();
    var currentEntry = window.history.state;

    try {
      if (!historyInitialized) {
        window.history.replaceState(snapshot, "", window.location.href);
        historyInitialized = true;
      } else if (restoringHistory) {
        if (currentEntry && currentEntry.key === HISTORY_STATE_KEY && currentEntry.preview) {
          snapshot.preview = currentEntry.preview;
        }
        window.history.replaceState(snapshot, "", window.location.href);
      } else if (currentEntry && currentEntry.key === HISTORY_STATE_KEY && (
        currentEntry.route !== snapshot.route ||
        currentEntry.subjectId !== snapshot.subjectId ||
        currentEntry.testId !== snapshot.testId
      )) {
        window.history.pushState(snapshot, "", window.location.href);
      } else {
        window.history.replaceState(snapshot, "", window.location.href);
      }
    } catch (error) {
      // Die Navigation der Seite bleibt nutzbar, auch wenn der Browser keine History-Einträge zulässt.
    }
  }

  function findSubject(subjectId) {
    return app.data.subjects.find(function (subject) { return subject.id === subjectId; });
  }

  function findTopic(subject, topicId) {
    return subject.topics.find(function (topic) { return topic.id === topicId; });
  }

  function currentTest() {
    return app.data.tests[app.state.testId];
  }

  function sameHistoryView(snapshot) {
    return snapshot.route === app.state.route &&
      snapshot.subjectId === app.state.subjectId &&
      snapshot.testId === app.state.testId;
  }

  function restoreHistorySnapshot(snapshot) {
    app.state.route = snapshot.route || "home";
    app.state.subjectId = snapshot.subjectId || null;
    app.state.testId = snapshot.testId || null;
    app.state.quiz = snapshot.quiz || null;
  }

  function readSavedTheme() {
    try {
      return window.localStorage.getItem(THEME_STORAGE_KEY) === "dark" ? "dark" : "light";
    } catch (error) {
      return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
    }
  }

  function applyTheme(theme, persist) {
    var selectedTheme = theme === "dark" ? "dark" : "light";
    var darkMode = selectedTheme === "dark";
    var currentTheme = darkMode ? "Dunkel" : "Hell";
    var currentThemeLabel = darkMode ? "Dunkelmodus aktiv" : "Hellmodus aktiv";

    document.documentElement.setAttribute("data-theme", selectedTheme);
    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) themeMeta.setAttribute("content", darkMode ? "#111522" : "#f4f6fb");

    document.querySelectorAll(".theme-toggle").forEach(function (button) {
      button.setAttribute("aria-pressed", darkMode ? "true" : "false");
      button.setAttribute("aria-label", "Hell-Dunkelmodus wechseln");
      button.setAttribute("title", currentThemeLabel);
      button.innerHTML = '<span class="theme-toggle-icon" aria-hidden="true">' + app.utils.themeIcon(selectedTheme) + '</span><span class="theme-toggle-label">' + currentTheme + '</span>';
    });

    if (persist) {
      try {
        window.localStorage.setItem(THEME_STORAGE_KEY, selectedTheme);
      } catch (error) {
        // Die aktuelle Auswahl bleibt für diese Sitzung aktiv, falls Speichern gesperrt ist.
      }
    }
  }

  function focusAfterRender(root, state) {
    var target = null;
    if (state.route === "quiz" && state.quiz) {
      if (state.quiz.validation) target = root.querySelector("#answer-input");
      else if (state.quiz.answers[state.quiz.current]) target = root.querySelector('[data-focus-target="quiz-next"]');
      else if (state.quiz.hintUsed) target = root.querySelector('[data-focus-target="quiz-hint"]');
      else target = root.querySelector('[data-focus-target="quiz-question"]');
    } else if (state.route === "results") {
      target = root.querySelector('[data-focus-target="results-title"]');
    }

    if (!target || typeof target.focus !== "function") return;
    try {
      target.focus({ preventScroll: true });
    } catch (error) {
      target.focus();
    }
  }

  function fitMobileQuizCard(root) {
    var card = root.querySelector(".question-card");
    if (!card) return;

    card.classList.remove("is-dense", "is-extra-dense", "is-minimal");
    if (!window.matchMedia || !window.matchMedia("(max-width: 720px)").matches) return;

    var densityClasses = ["is-dense", "is-extra-dense", "is-minimal"];
    function fitNextLevel(level) {
      if (!card.isConnected || card.scrollHeight <= card.clientHeight + 1 || level >= densityClasses.length) return;
      card.classList.add(densityClasses[level]);
      window.requestAnimationFrame(function () { fitNextLevel(level + 1); });
    }

    window.requestAnimationFrame(function () { fitNextLevel(0); });
  }

  function getMaterialPreviewDialog() {
    var dialog = document.getElementById("material-preview-dialog");
    if (dialog) return dialog;

    dialog = document.createElement("dialog");
    dialog.id = "material-preview-dialog";
    dialog.className = "material-preview-dialog";
    dialog.innerHTML = [
      '<div class="material-preview-dialog-inner">',
        '<div class="material-preview-dialog-header">',
          '<h2 class="material-preview-dialog-title"></h2>',
          '<form method="dialog"><button class="button button-small" type="submit">Schließen</button></form>',
        '</div>',
        '<img class="material-preview-dialog-image" alt="">',
      '</div>'
    ].join("");
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("close", function () {
      if (suppressPreviewCloseHistory) {
        suppressPreviewCloseHistory = false;
        return;
      }

      var currentEntry = window.history && window.history.state;
      if (currentEntry && currentEntry.key === HISTORY_STATE_KEY && currentEntry.preview) {
        window.history.back();
      }
    });
    document.body.appendChild(dialog);
    return dialog;
  }

  function showMaterialPreview(previewPath, title) {
    var dialog = getMaterialPreviewDialog();
    var image = dialog.querySelector(".material-preview-dialog-image");
    dialog.querySelector(".material-preview-dialog-title").textContent = title;
    image.src = previewPath;
    image.alt = "Bildvorschau: " + title;
    if (typeof dialog.showModal === "function") {
      if (!dialog.open) dialog.showModal();
    }
    else window.open(previewPath, "_blank", "noopener");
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
    updateBrowserHistory();
    window.scrollTo(0, 0);
    focusAfterRender(root, state);
    if (state.route === "quiz") fitMobileQuizCard(root);
  };

  app.actions.goHome = function () {
    app.state.route = "home";
    app.state.subjectId = null;
    app.state.testId = null;
    app.state.quiz = null;
    app.render();
  };

  app.actions.toggleTheme = function () {
    var currentTheme = document.documentElement.getAttribute("data-theme");
    applyTheme(currentTheme === "dark" ? "light" : "dark", true);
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

  app.actions.openMaterialPreview = function (control) {
    var previewPath = control.getAttribute("data-preview-src");
    var title = control.getAttribute("data-preview-title") || "Lernblatt";
    if (!previewPath) return;

    var dialog = getMaterialPreviewDialog();
    if (typeof dialog.showModal === "function") {
      var previewEntry = getHistorySnapshot();
      previewEntry.preview = { src: previewPath, title: title };
      try {
        window.history.pushState(previewEntry, "", window.location.href);
      } catch (error) {
        // Die Vorschau bleibt auch ohne zusätzlichen Verlaufseintrag verwendbar.
      }
    }
    showMaterialPreview(previewPath, title);
  };

  app.actions.downloadMaterial = function (control) {
    var href = control.href;
    var filename = control.getAttribute("download") || "lernblatt.pdf";

    function startDownload(downloadUrl, revokeUrl) {
      var link = document.createElement("a");
      link.href = downloadUrl;
      link.download = filename;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      link.remove();
      if (revokeUrl) window.setTimeout(function () { URL.revokeObjectURL(downloadUrl); }, 1000);
    }

    fetch(href, { credentials: "same-origin" })
      .then(function (response) {
        if (!response.ok) throw new Error("Die Datei konnte nicht geladen werden.");
        return response.blob();
      })
      .then(function (blob) {
        var downloadUrl = URL.createObjectURL(blob);
        startDownload(downloadUrl, true);
      })
      .catch(function () {
        startDownload(href, false);
      });
  };

  function getQuizStartMode(test, modeId) {
    if (Array.isArray(test.startModes) && test.startModes.length) {
      return test.startModes.find(function (mode) { return mode.id === modeId; }) || null;
    }
    if (modeId === "standard") {
      return { id: "standard", answerMode: test.answerMode || "mixed" };
    }
    return null;
  }

  function questionMatchesFilter(question, filter) {
    if (!filter || typeof filter !== "object") return true;
    return Object.keys(filter).every(function (key) {
      return question[key] === filter[key];
    });
  }

  function mapQuestionForStartMode(question, startMode) {
    var questionMap = startMode.questionMap;
    if (!questionMap || typeof questionMap !== "object") return question;

    var mappedQuestion = Object.assign({}, question);
    if (typeof questionMap.prompt === "string") mappedQuestion.prompt = questionMap.prompt;

    ["context", "answer", "keywords", "hint", "learnTip"].forEach(function (field) {
      var sourceField = questionMap[field];
      if (typeof sourceField !== "string" || !sourceField) return;
      mappedQuestion[field] = question[sourceField] == null ? "" : question[sourceField];
    });

    return mappedQuestion;
  }

  app.actions.startQuiz = function (modeId) {
    var test = currentTest();
    if (!test || !Array.isArray(test.questions) || test.questions.length === 0) return;

    var startMode = getQuizStartMode(test, modeId);
    if (!startMode) return;

    var sourceQuestions = test.questions.filter(function (question) {
      return questionMatchesFilter(question, startMode.questionFilter);
    }).map(function (question) {
      return mapQuestionForStartMode(question, startMode);
    });
    if (!sourceQuestions.length) return;

    var answerMode = ["multiple", "typed", "mixed"].indexOf(startMode.answerMode) !== -1
      ? startMode.answerMode
      : test.answerMode || "mixed";
    var questions = app.utils.shuffle(sourceQuestions).map(function (question, index) {
      var type = answerMode === "multiple"
        ? "multiple"
        : answerMode === "typed"
          ? "typed"
          : index % 2 === 0 ? "multiple" : "typed";

      var options = null;
      if (type === "multiple") {
        if (Array.isArray(question.options) && question.options.length > 0) {
          options = question.options.filter(function (option, optionIndex, allOptions) {
            return typeof option === "string" && allOptions.indexOf(option) === optionIndex;
          });
          if (options.indexOf(question.answer) === -1) options.push(question.answer);
        } else {
          var otherAnswers = app.utils.shuffle(sourceQuestions.filter(function (other) {
            return other !== question;
          })).slice(0, 3).map(function (other) { return other.answer; });
          options = [question.answer].concat(otherAnswers);
        }
        options = app.utils.shuffle(options);
      }
      return Object.assign({}, question, { type: type, options: options });
    });

    app.state.quiz = {
      mode: modeId, questions: questions, current: 0, score: 0, answers: [],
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

  app.actions.restartIncorrectQuiz = function () {
    var previousQuiz = app.state.quiz;
    if (!previousQuiz) return;

    var incorrectQuestions = previousQuiz.questions.filter(function (question, index) {
      var answer = previousQuiz.answers[index];
      return answer && !answer.correct;
    });
    if (!incorrectQuestions.length) return;

    app.state.quiz = {
      mode: previousQuiz.mode,
      questions: app.utils.shuffle(incorrectQuestions).map(function (question) {
        var replayQuestion = Object.assign({}, question);
        if (Array.isArray(replayQuestion.options)) {
          replayQuestion.options = app.utils.shuffle(replayQuestion.options);
        }
        return replayQuestion;
      }),
      current: 0,
      score: 0,
      answers: [],
      hintUsed: false,
      draft: "",
      validation: ""
    };
    app.state.route = "quiz";
    app.render();
  };

  document.addEventListener("DOMContentLoaded", function () {
    var root = document.getElementById("app");
    applyTheme(readSavedTheme(), false);

    function refitQuizOnResize() {
      if (app.state.route === "quiz") fitMobileQuizCard(root);
    }
    window.addEventListener("resize", refitQuizOnResize);
    if (window.visualViewport) window.visualViewport.addEventListener("resize", refitQuizOnResize);

    window.addEventListener("popstate", function (event) {
      var snapshot = event.state;
      var dialog = document.getElementById("material-preview-dialog");

      if (dialog && dialog.open && (!snapshot || !snapshot.preview)) {
        suppressPreviewCloseHistory = true;
        dialog.close();
      }
      if (!snapshot || snapshot.key !== HISTORY_STATE_KEY) return;

      if (!snapshot.preview && sameHistoryView(snapshot)) {
        restoreHistorySnapshot(snapshot);
        return;
      }

      restoreHistorySnapshot(snapshot);
      restoringHistory = true;
      try {
        app.render();
      } finally {
        restoringHistory = false;
      }

      if (snapshot.preview && snapshot.preview.src) {
        showMaterialPreview(snapshot.preview.src, snapshot.preview.title || "Lernblatt");
      }
    });

    root.addEventListener("click", function (event) {
      var control = event.target.closest("[data-action]");
      if (!control || !root.contains(control)) return;
      var action = control.getAttribute("data-action");

      if (action === "download-material") {
        if (window.location.protocol !== "file:") {
          event.preventDefault();
          app.actions.downloadMaterial(control);
        }
        return;
      }

      if (action === "home") app.actions.goHome();
      else if (action === "toggle-theme") app.actions.toggleTheme();
      else if (action === "open-subject") app.actions.openSubject(control.getAttribute("data-subject-id"));
      else if (action === "open-test") app.actions.openTest(control.getAttribute("data-test-id"));
      else if (action === "open-material-preview") app.actions.openMaterialPreview(control);
      else if (action === "back-subject") app.actions.backToSubject();
      else if (action === "start-quiz") app.actions.startQuiz(control.getAttribute("data-mode"));
      else if (action === "answer-choice") app.actions.chooseAnswer(Number(control.getAttribute("data-choice-index")));
      else if (action === "show-hint") app.actions.showHint();
      else if (action === "next-question") app.actions.nextQuestion();
      else if (action === "restart-quiz") app.actions.restartQuiz();
      else if (action === "restart-incorrect") app.actions.restartIncorrectQuiz();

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
