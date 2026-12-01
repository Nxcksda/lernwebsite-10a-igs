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
      var previewFile = file.kind === "PDF" ? safeMaterialFile(material.preview) : null;
      var previewPath = previewFile ? app.utils.escapeHtml(previewFile.path) : "";

      if (file.kind === "PDF") {
        var previewImage = previewFile
          ? '<img class="material-image" src="' + previewPath + '" alt="" loading="lazy">'
          : '<span class="material-file-icon" aria-hidden="true">PDF</span>';
        var previewControl = previewFile
          ? '<button class="material-preview material-preview-button" type="button" data-action="open-material-preview" data-preview-src="' + previewPath + '" data-preview-title="' + title + '" aria-label="Vorschau von ' + title + ' öffnen">' + previewImage + '</button>'
          : '<span class="material-preview">' + previewImage + '</span>';
        var previewAction = previewFile
          ? '<button class="button button-small material-preview-action" type="button" data-action="open-material-preview" data-preview-src="' + previewPath + '" data-preview-title="' + title + '">Vorschau</button>'
          : '';
        var downloadName = app.utils.escapeHtml(file.path.split("/").pop() || "lernblatt.pdf");

        return [
          '<article class="material-card material-card-pdf">',
            previewControl,
            '<div class="material-copy"><span class="material-kind">PDF</span>',
              '<strong>', title, '</strong>',
              description ? '<span class="material-description">' + description + '</span>' : '',
              '<div class="material-card-actions">', previewAction,
                '<a class="button button-primary button-small" href="', path, '" download="', downloadName, '" data-action="download-material">Download</a>',
              '</div>',
            '</div>',
          '</article>'
        ].join("");
      }

      var preview = file.image
        ? '<img class="material-image" src="' + path + '" alt="' + title + '" loading="lazy">'
        : '<span class="material-file-icon" aria-hidden="true">PDF</span>';

      return [
        '<a class="material-card" href="', path, '" target="_blank" rel="noopener noreferrer">',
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
