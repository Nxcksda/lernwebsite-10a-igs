(function (app) {
  "use strict";

  app.utils.escapeHtml = function (value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[character];
    });
  };

  app.utils.shuffle = function (items) {
    var result = items.slice();
    for (var index = result.length - 1; index > 0; index -= 1) {
      var swapIndex = Math.floor(Math.random() * (index + 1));
      var current = result[index];
      result[index] = result[swapIndex];
      result[swapIndex] = current;
    }
    return result;
  };

  app.utils.page = function (content) {
    return [
      '<div class="app-shell">',
        '<header class="site-header">',
          '<a class="brand" href="#" data-action="home" aria-label="Zum Hauptmenü">',
            '<span class="brand-mark" aria-hidden="true">KL</span><span>Klassen-Quiz</span>',
          '</a>',
          '<button class="home-button" type="button" data-action="home"><span aria-hidden="true">⌂</span> Hauptmenü</button>',
        '</header>',
        '<div class="page-content">', content, '</div>',
        '<footer class="site-footer">Ein Lernportal für eure Klasse</footer>',
      '</div>'
    ].join("");
  };
})(window.Lernportal);
