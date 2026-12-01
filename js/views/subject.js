(function (app) {
  "use strict";

  app.views.subject = function (subject) {
    var topics = subject.topics.map(function (topic, topicIndex) {
      var testCards = topic.tests.map(function (testId) {
        var test = app.data.tests[testId];
        if (!test) return "";
        var ready = Array.isArray(test.questions) && test.questions.length > 0;

        return [
          '<article class="test-card"><div>',
            '<h3>', app.utils.escapeHtml(test.title), '</h3>',
            '<p>', app.utils.escapeHtml(test.description), '</p>',
            '<div class="test-card-meta"><span class="pill">', ready ? test.questions.length + " Fragen" : "Noch keine Fragen", '</span><span class="pill">', ready ? "3 Schwierigkeitsstufen" : "Wird vorbereitet", '</span></div>',
            ready ? "" : '<p class="test-status-note">Der Test lässt sich starten, sobald Fragen eingetragen sind.</p>',
          '</div>',
          '<button class="button button-primary" type="button" data-action="open-test" data-test-id="', app.utils.escapeHtml(test.id), '"', ready ? "" : " disabled", '>',
            ready ? 'Test ansehen <span aria-hidden="true">→</span>' : 'Fragen folgen',
          '</button>',
          '</article>'
        ].join("");
      }).join("");

      return [
        '<section class="topic-section">',
          '<div class="topic-heading"><span class="topic-number">', String(topicIndex + 1).padStart(2, "0"), '</span>',
            '<div><h2>', app.utils.escapeHtml(topic.title), '</h2><p>', app.utils.escapeHtml(topic.description), '</p></div>',
          '</div>',
          app.views.materials(topic.materials, "Materialien zum Thema"),
          testCards || '<div class="empty-state">Für dieses Thema ist noch kein Test eingetragen.</div>',
        '</section>'
      ].join("");
    }).join("");

    return app.utils.page([
      '<section class="page-heading">',
        '<div class="breadcrumbs"><button type="button" data-action="home">Hauptmenü</button><span aria-hidden="true">/</span><span>', app.utils.escapeHtml(subject.name), '</span></div>',
        '<div class="eyebrow">Fachübersicht</div>',
        '<h1>', app.utils.escapeHtml(subject.name), '</h1>',
        '<p class="lead">', app.utils.escapeHtml(subject.description), '</p>',
      '</section>',
      app.views.materials(subject.materials, "Materialien zum Fach"),
      topics || '<div class="empty-state">Für dieses Fach gibt es noch keine Themen.</div>'
    ].join(""));
  };
})(window.Lernportal);