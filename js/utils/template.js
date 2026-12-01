(function (app) {
  "use strict";

  app.utils.escapeHtml = function (value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", "\"": "&quot;", "'": "&#39;" }[character];
    });
  };

  app.utils.themeIcon = function (theme) {
    if (theme === "dark") {
      return '<svg viewBox="0 0 24 24" focusable="false"><path d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6.25 6.25 0 0 0 8.24 8.24c.343-.215.825-.003.803.402Z" fill="currentColor"></path></svg>';
    }
    return '<svg viewBox="0 0 24 24" focusable="false" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2m0 16v2M4.93 4.93l1.41 1.41m11.32 11.32 1.41 1.41M2 12h2m16 0h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41"></path></svg>';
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
    var darkMode = document.documentElement.getAttribute("data-theme") === "dark";
    var currentTheme = darkMode ? "Dunkel" : "Hell";
    var currentThemeLabel = darkMode ? "Dunkelmodus aktiv" : "Hellmodus aktiv";
    return [
      '<div class="app-shell">',
        '<header class="site-header">',
          '<a class="brand" href="#" data-action="home" aria-label="Zum Hauptmenü">',
            '<span class="brand-mark" aria-hidden="true">KL</span><span>Klassen-Quiz</span>',
          '</a>',
          '<div class="header-actions">',
            '<button class="theme-toggle" type="button" data-action="toggle-theme" aria-label="Hell-Dunkelmodus wechseln" title="', currentThemeLabel, '" aria-pressed="', darkMode ? "true" : "false", '">',
              '<span class="theme-toggle-icon" aria-hidden="true">', app.utils.themeIcon(darkMode ? "dark" : "light"), '</span><span class="theme-toggle-label">', currentTheme, '</span>',
            '</button>',
            '<button class="home-button" type="button" data-action="home"><span aria-hidden="true">⌂</span> Hauptmenü</button>',
          '</div>',
        '</header>',
        '<div class="page-content">', content, '</div>',
        '<footer class="site-footer">Ein Lernportal für unsere Klasse</footer>',
      '</div>'
    ].join("");
  };
})(window.Lernportal);
