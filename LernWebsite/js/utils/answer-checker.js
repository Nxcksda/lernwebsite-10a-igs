(function (app) {
  "use strict";

  function normalize(text) {
    return String(text == null ? "" : text).toLowerCase()
      .replace(/ä/g, "ae").replace(/ö/g, "oe").replace(/ü/g, "ue").replace(/ß/g, "ss")
      .replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
  }

  function distance(left, right) {
    var previous = [];
    for (var column = 0; column <= right.length; column += 1) previous[column] = column;
    for (var row = 1; row <= left.length; row += 1) {
      var current = [row];
      for (var col = 1; col <= right.length; col += 1) {
        current[col] = Math.min(previous[col] + 1, current[col - 1] + 1,
          previous[col - 1] + (left.charAt(row - 1) === right.charAt(col - 1) ? 0 : 1));
      }
      previous = current;
    }
    return previous[right.length];
  }

  function containsKeyword(answer, keyword) {
    if (!keyword) return false;
    if (answer.indexOf(keyword) !== -1) return true;
    if (keyword.length <= 4) return false;
    return answer.split(" ").some(function (word) {
      return distance(word.slice(0, keyword.length), keyword) <= 1;
    });
  }

  app.utils.checkAnswer = function (question, givenAnswer) {
    var answer = normalize(givenAnswer);
    if (!answer) return false;
    if (!question.keywords) return answer === normalize(question.answer);
    return question.keywords.split(",").every(function (group) {
      return group.split("|").some(function (keyword) {
        return containsKeyword(answer, normalize(keyword));
      });
    });
  };
})(window.Lernportal);
