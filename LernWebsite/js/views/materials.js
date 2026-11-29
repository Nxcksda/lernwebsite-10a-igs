(function (app) {
  "use strict";

  function safeMaterialFile(file) {
    if (typeof file !== "string") return null;
    var normalized = file.replace(/\\/g, "/");
    if (normalized.indexOf("materialien/") !== 0) return null;

    var parts = normalized.split("/");
    if (parts.some(function (part) { return !part || part === "." || part === ".."; })) return null;

    var extension = normalized.split(".").pop().toLowerCase();
    var images = ["png", "jpg", "jpeg", "webp", "gif"];
    if (extension === "pdf") return { path: normalized, kind: "PDF", image: false };
    if (images.indexOf(extension) !== -1) return { path: normalized, kind: "Bild", image: true };
    return null;
  }

  app.views.materials = function (materials, heading) {
    if (!Array.isArray(materials) || materials.length === 0) return "";

    var cards = materials.map(function (material) {
      var file = safeMaterialFile(material && material.file);
      if (!file) return "";

      var title = app.utils.escapeHtml(material.title || "Lernmaterial");
      var description = app.utils.escapeHtml(material.description || "");
      var path = app.utils.escapeHtml(file.path);
      var preview = file.image
        ? '<img class="material-image" src="' + path + '" alt="' + title + '" loading="lazy">'
        : '<span class="material-file-icon" aria-hidden="true">PDF</span>';

      return [
        '<a class="material-card', file.kind === "PDF" ? " material-card-pdf" : "", '" href="', path, '" target="_blank" rel="noopener noreferrer">',
          '<span class="material-preview">', preview, '</span>',
          '<span class="material-copy"><span class="material-kind">', file.kind, '</span>',
            '<strong>', title, '</strong>',
            description ? '<span class="material-description">' + description + '</span>' : '',
            '<span class="material-open">Öffnen <span aria-hidden="true">↗</span></span>',
          '</span>',
        '</a>'
      ].join("");
    }).join("");

    if (!cards) return "";
    return [
      '<section class="materials-block" aria-label="', app.utils.escapeHtml(heading || "Lernmaterialien"), '">',
        '<h3 class="materials-heading">', app.utils.escapeHtml(heading || "Lernmaterialien"), '</h3>',
        '<div class="material-grid">', cards, '</div>',
      '</section>'
    ].join("");
  };
})(window.Lernportal);
