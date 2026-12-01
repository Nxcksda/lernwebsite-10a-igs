(function (app) {
  "use strict";

  app.views.home = function () {
    var subjects = app.data.subjects;
    var cards = subjects.map(function (subject) {
      var subjectMark = subject.name.length <= 2 ? subject.name : subject.name.slice(0, 2).toUpperCase();
      var tests = subject.topics.reduce(function (items, topic) {
        return items.concat(topic.tests.map(function (testId) {
          return app.data.tests[testId];
        }));
      }, []);
      var readyCount = tests.filter(function (test) {
        return test && Array.isArray(test.questions) && test.questions.length > 0;
      }).length;
      var plannedCount = tests.length - readyCount;
      var testSummary = readyCount ? readyCount + (readyCount === 1 ? " Test startklar" : " Tests startklar") : "";
      if (plannedCount) testSummary += (testSummary ? " · " : "") + (plannedCount === 1 ? "Test in Arbeit" : plannedCount + " Tests in Arbeit");

      return [
        '<article class="subject-card">',
          '<div class="subject-card-top">',
            '<div class="subject-icon" aria-hidden="true">', app.utils.escapeHtml(subjectMark), '</div>',
            '<div><div class="eyebrow">Fach</div><h2 class="subject-name">', app.utils.escapeHtml(subject.name), '</h2>',
              '<p class="subject-description">', app.utils.escapeHtml(subject.description), '</p></div>',
          '</div>',
          '<div class="card-footer">',
            '<span class="count-label">', subject.topics.length, subject.topics.length === 1 ? ' Thema' : ' Themen', ' · ', testSummary || 'Noch in Arbeit', '</span>',
            '<button class="button button-primary" type="button" data-action="open-subject" data-subject-id="', app.utils.escapeHtml(subject.id), '">Fach öffnen <span aria-hidden="true">→</span></button>',
          '</div>',
        '</article>'
      ].join("");
    }).join("");

    return app.utils.page([
      '<section class="hero">',
        '<div class="eyebrow"><span class="eyebrow-dot" aria-hidden="true"></span> Dein Lernportal</div>',
        '<h1>Was möchtest du heute lernen?</h1>',
        '<p class="lead">Wähle ein Fach, such dir ein Thema aus und starte einen passenden Test.</p>',
      '</section>',
      '<section aria-labelledby="subjects-title">',
        '<div class="section-heading"><div><h2 class="section-title" id="subjects-title">Deine Fächer</h2><p>Hier findest du deine Tests an einem Ort.</p></div></div>',
        subjects.length ? '<div class="subject-grid">' + cards + '</div>' : '<div class="empty-state">Füge zuerst ein Fach zur Sammlung hinzu.</div>',
      '</section>'
    ].join(""));
  };
})(window.Lernportal);
