(function (app) {
  "use strict";

  app.data.tests["englisch-vokabeln"] = {
    id: "englisch-vokabeln",
    subjectId: "englisch",
    topicId: "vokabeln",
    title: "Vokabeltest",
    description: "Übe deine Vokabeln Englisch–Deutsch und Deutsch–Englisch.",
    startSelectionTitle: "Wähle die Abfragerichtung",
    startSelectionDescription:
      "Du tippst jede Übersetzung in ein Textfeld ein.",
    startModes: [
      {
        id: "vocabulary-de-en",
        badge: "Vokabeltest",
        title: "Deutsch → Englisch",
        description: "Tippe die englische Übersetzung ein.",
        answerMode: "typed",
        questionMap: {
          prompt: "Übersetze ins Englische.",
          context: "german",
          answer: "english",
          keywords: "englishKeywords",
          hint: "hintDeEn",
          learnTip: "learnTipDeEn",
        },
        countLabel: {
          singular: "Vokabel abfragen",
          plural: "Vokabeln abfragen",
        },
      },
      {
        id: "vocabulary-en-de",
        badge: "Vokabeltest",
        title: "Englisch → Deutsch",
        description: "Tippe die deutsche Übersetzung ein.",
        answerMode: "typed",
        questionMap: {
          prompt: "Übersetze ins Deutsche.",
          context: "english",
          answer: "german",
          keywords: "germanKeywords",
          hint: "hintEnDe",
          learnTip: "learnTipEnDe",
        },
        countLabel: {
          singular: "Vokabel abfragen",
          plural: "Vokabeln abfragen",
        },
      },
    ],
    questions: [
      // Eine Vokabel kommt nur einmal hinein: german und english gehören zusammen.
      // Optionale Keywords, Hinweise und Lerntipps können je Richtung ergänzt werden.
      {
        german: "Haus",
        english: "house",
        englishKeywords: "house|home",
        germanKeywords: "haus",
        learnTipDeEn:
          "Das Wort 'Haus' wird im Englischen mit 'house' übersetzt.",
        learnTipEnDe: "Das englische Wort 'house' bedeutet auf Deutsch 'Haus'.",
      },
      {
        german: "Baum",
        english: "tree",
        englishKeywords: "tree",
        germanKeywords: "baum",
        learnTipDeEn: "",
        learnTipEnDe: "",
      },
      {
        german: "Auto",
        english: "car",
        englishKeywords: "car",
        germanKeywords: "auto",
        learnTipDeEn: "",
        learnTipEnDe: "",
      },
      {
        german: "Seife",
        english: "soap",
        englishKeywords: "soap",
        germanKeywords: "seife",
        learnTipDeEn: "",
        learnTipEnDe: "",
      },
    ],
    /*
    {
        german: "",
        english: "",
        englishKeywords: "|",
        germanKeywords: "",
        learnTipDeEn: "",
        learnTipEnDe: "",
      },
    */
  };
})(window.Lernportal);
