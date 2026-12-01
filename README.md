# Anleitung für die LernWebsite

Mit dieser Anleitung kannst du Fächer, Themen, Tests, Fragen und Lernmaterialien selbst ergänzen. Besonders wichtig: **Die Startauswahl eines Tests und die Fragen dafür stehen zusammen in der Datendatei dieses Tests.** Dort legst du fest, ob es zum Beispiel Schwierigkeitsstufen, Übersetzungsrichtungen oder nur einen Startknopf gibt.

Wenn du eine neue Auswahlart erstellst, musst du dafür keine neue Seite oder Sonderfunktion programmieren. Eine neue Testdatei muss trotzdem einmal in **index.html** geladen und in **catalog.js** mit Fach und Thema verbunden werden. Die Anleitung führt dich durch alle Schritte.

## 1. Website öffnen und Änderungen speichern

1. Öffne den Projektordner **LernWebsite**.
2. Öffne **index.html** mit einem Doppelklick. Die Website startet im Browser.
3. Bearbeite die Dateien zum Beispiel mit Visual Studio Code oder einem Texteditor.
4. Speichere die Änderungen und lade die Browserseite neu. Wenn du noch die alte Version siehst, lade mit **Strg + F5** neu.

Die Website läuft lokal und braucht keine Installation. Speichere Dateien als UTF-8, damit Umlaute richtig angezeigt werden.

## 2. Welche Datei bearbeitest du?

| Datei oder Ordner | Wofür du ihn brauchst |
| --- | --- |
| **js/data/catalog.js** | Fächer, Themen, Material-Listen und die Verknüpfungen zu Tests |
| **js/data/** | Die Datendatei mit Startauswahl und Fragen jedes Tests |
| **js/data/gl/datentest-hu.js** | Beispiel: GL-Auswahl Leicht, Mittel und Schwer |
| **js/data/Englisch/vokabeln.js** | Beispiel: Deutsch → Englisch oder Englisch → Deutsch |
| **index.html** | Lädt eine neue Testdatei, damit sie auf der Website verfügbar ist |
| **js/views/** und **js/app.js** | Aufbau und Verhalten der Website. Für neue Fächer, Modi und Fragen normalerweise nicht bearbeiten |
| **js/utils/answer-checker.js** | Prüft Antworten aus Texteingabefeldern |
| **css/base.css** | Farben, Schrift und Grundregeln |
| **css/layout.css** | Seitenaufbau, Abstände und Navigation |
| **css/components.css** | Karten und Knöpfe |
| **css/quiz.css** | Testauswahl, Fragen und Auswertung |
| **css/materials.css** | Materialkarten, Vorschau und Download |
| **css/responsive.css** | Anpassungen für Handy und Tablet |
| **materialien/** | Bilder und PDF-Dateien für die Materialkarten |

Die Website passt sich automatisch an PC, Tablet und Handy an. Die Hell- oder Dunkel-Einstellung wird gespeichert. Falsche Fragen kannst du nach einem Test gezielt wiederholen.

## 3. So ist ein Test aufgebaut

Jeder Test hat eine eigene Datei in **js/data/**. In dieser einen Datei stehen:

1. die Angaben zum Test, zum Beispiel Titel und Beschreibung;
2. **startModes**: die Startkarten, zwischen denen man auswählen kann;
3. **questions**: alle Fragen und Antworten für diesen Test.

Eine Startkarte legt unter anderem fest, welche Fragen dazugehören und ob man Multiple Choice, Texteingabe oder beides verwendet. Die Website baut daraus automatisch die Testauswahl.

### Die Felder eines Startmodus

~~~js
{
  id: "leicht",
  badge: "Antwort auswählen",
  title: "Leicht",
  description: "Wähle die passende Antwort aus.",
  startLabel: "Einfach starten",
  answerMode: "multiple",
  questionFilter: { difficulty: "leicht" }
}
~~~

- **id**: eindeutiger interner Name dieser Startkarte. Verwende ihn nur einmal innerhalb von **startModes**.
- **badge**: kleine Beschriftung über dem Titel, zum Beispiel „Vokabeltest“.
- **title**: sichtbarer Titel der Startkarte.
- **description**: kurze Erklärung, was in diesem Modus passiert.
- **startLabel**: Text auf der Startkarte, zum Beispiel „Jetzt starten“.
- **answerMode**: Antwortform für die Fragen, die dieser Modus startet.
- **questionFilter**: optional. Damit wählst du nur Fragen mit passenden Zusatzfeldern aus.
- **questionMap**: optional. Damit baust du aus Feldern eines Eintrags eine Quizfrage zusammen. Das Vokabel-Beispiel zeigt es.
- **countLabel**: optional. Zeigt die Anzahl der passenden Fragen an; siehe Vokabel-Beispiel weiter unten.
- **emptyLabel**: optional. Eigener Text, wenn ein Filter noch keine passenden Fragen findet.

Die drei erlaubten Werte für **answerMode** sind:

- **multiple**: Multiple Choice;
- **typed**: Antwort eintippen;
- **mixed**: Multiple Choice und Texteingabe im Wechsel.

Eine Startkarte ohne **questionFilter** verwendet alle Fragen des Tests. Mehrere Startkarten ohne Filter können also dieselben Fragen mit unterschiedlichen Antwortarten anbieten.

### Felder der Testdatei

~~~js
app.data.tests["deutsch-grammatik"] = {
  id: "deutsch-grammatik",
  subjectId: "deutsch",
  topicId: "grammatik",
  title: "Deutsch: Grammatik",
  description: "Übe Wortarten und Satzbau.",
  startSelectionTitle: "Wähle deine Abfrage",
  startSelectionDescription: "Wähle aus, wie du diesen Test üben möchtest.",
  startModes: [
    // Hier kommen die Startkarten hinein.
  ],
  questions: [
    // Hier kommen die Fragen hinein.
  ]
};
~~~

- **id** ist die Test-ID. Sie muss im Testeintrag, im Katalog und in der Zuordnung zum Thema genau gleich sein.
- **subjectId** ist die ID des Fachs aus **catalog.js**.
- **topicId** ist die ID des Themas aus **catalog.js**.
- **title** und **description** werden auf der Testseite gezeigt.
- **startSelectionTitle** und **startSelectionDescription** bestimmen die Überschrift und Erklärung über den Startkarten. Beide Felder sind optional.
- **startModes** enthält eine oder mehrere Startkarten.
- **questions** enthält die Fragen des Tests.

Bei mehreren Startmodi erscheinen mehrere Auswahlkarten. Bei nur einem Startmodus erscheint eine Startkarte. Wenn du **startSelectionTitle** weglässt, setzt die Website eine passende allgemeine Überschrift ein.

## 4. Antwortarten und Fragen

### Multiple Choice

Trage bei jeder Frage vier verschiedene Antwortmöglichkeiten in **options** ein. Die richtige Lösung muss genau so in der Liste stehen wie in **answer**:

~~~js
{
  prompt: "Wie heißt das englische Wort für Haus?",
  answer: "house",
  options: ["house", "tree", "water", "book"]
}
~~~

Wenn du keine **options** einträgst, versucht die Website, falsche Auswahlmöglichkeiten aus den Antworten anderer Fragen desselben Modus zu erstellen. Am sichersten sind immer vier eigene, passende **options** pro Frage.

### Texteingabe

Bei **answerMode: "typed"** erscheint ein Textfeld. Für eine einfache Frage brauchst du nur **prompt** und **answer**:

~~~js
{
  prompt: "Übersetze house ins Deutsche.",
  answer: "Haus"
}
~~~

### Gemischt

Bei **answerMode: "mixed"** wechseln sich Multiple Choice und Texteingabe ab. Die Fragen werden vorher gemischt, deshalb kann die Reihenfolge wechseln. Trage am besten für jede Frage **options** ein, damit sie auch dann passende Antwortknöpfe hat, wenn sie als Multiple Choice drankommt.

### Optionale Angaben zu einer Frage

~~~js
{
  prompt: "Welche Wortart ist schnell?",
  context: "Der Hund läuft schnell.",
  answer: "Adverb",
  options: ["Adverb", "Nomen", "Verb", "Artikel"],
  keywords: "adverb",
  hint: "Das Wort beschreibt, wie der Hund läuft.",
  learnTip: "Ein Adverb beschreibt zum Beispiel, wie etwas geschieht."
}
~~~

- **prompt**: Frage oder Arbeitsanweisung.
- **context**: zusätzlicher Text, zum Beispiel ein Satz oder eine Vokabel.
- **date**: optionales Datum. Wenn **prompt** fehlt, fragt die Website automatisch „Was geschah an diesem Datum?“.
- **answer**: richtige Lösung.
- **options**: Antwortmöglichkeiten für Multiple Choice.
- **keywords**: alternative oder notwendige Begriffe zur Prüfung einer getippten Antwort.
- **hint**: optionaler Tipp. Bei einer richtigen Antwort gibt es mit benutztem Tipp 7 statt 10 Punkte.
- **learnTip**: optionaler Lerntipp, der nach einer falschen Antwort in der Auswertung steht.

Ohne **keywords** vergleicht die Website die Texteingabe mit **answer** und vereinfacht dabei Groß- und Kleinschreibung, Satzzeichen und Leerzeichen. Wenn du **keywords** setzt, zählen diese als erlaubte Begriffe; **answer** wird nicht automatisch ergänzt. Mit **|** trennst du alternative Begriffe, die alle für sich akzeptiert werden. Mit Kommas trennst du Begriffe, die gemeinsam vorkommen müssen. Beispiel: **"house|home"** akzeptiert beide Wörter; **"bismarck,preussen"** verlangt beide Begriffe.

## 5. Beispiel: GL-Test mit Leicht, Mittel und Schwer

Der GL-Test ist ein Beispiel mit drei Startkarten. Alle drei Karten verwenden dieselben Fragen. Nur die Antwortart ändert sich.

Öffne **js/data/gl/datentest-hu.js**. In der Testdatei stehen am Anfang die Auswahlangaben:

~~~js
startSelectionTitle: "Wähle deinen Schwierigkeitsgrad",
startSelectionDescription: "Bei allen Stufen kommen dieselben Fragen; die Antwortart wird schwieriger.",
startModes: [
  {
    id: "leicht",
    badge: "Antwort auswählen",
    title: "Leicht",
    description: "Nur Multiple Choice.",
    startLabel: "Einfach starten",
    answerMode: "multiple"
  },
  {
    id: "mittel",
    badge: "Gemischt",
    title: "Mittel",
    description: "Multiple Choice und Texteingabe im Wechsel.",
    startLabel: "Gemischt üben",
    answerMode: "mixed"
  },
  {
    id: "schwer",
    badge: "Antwort eintippen",
    title: "Schwer",
    description: "Tippe die Lösung selbst ein.",
    startLabel: "Knifflig starten",
    answerMode: "typed"
  }
],
~~~

Da die Modi **questionFilter** weglassen, kommen dieselben Fragen in allen drei Stufen vor. Du kannst diese Auswahl in eine andere Testdatei kopieren und Titel, Beschreibungen sowie Antwortarten ändern. Für Multiple Choice solltest du den Fragen vier passende **options** geben. Bei GL-Fragen kann **date** anstelle von **prompt** verwendet werden.

### Eigene Fragensets pro Schwierigkeitsstufe

Wenn Leicht, Mittel und Schwer verschiedene Fragen bekommen sollen, kennzeichne die Fragen selbst, zum Beispiel:

~~~js
{
  difficulty: "leicht",
  prompt: "Wie heißt das englische Wort für Haus?",
  answer: "house",
  options: ["house", "tree", "water", "book"]
}
~~~

Setze dann beim passenden Modus einen Filter:

~~~js
questionFilter: { difficulty: "leicht" }
~~~

Der Wert muss genau übereinstimmen. Eine Frage mit **difficulty: "mittel"** kommt also nur in einen Modus mit **questionFilter: { difficulty: "mittel" }**. Wenn ein Modus noch keine passenden Fragen hat, bleibt seine Karte deaktiviert.

## 6. Beispiel: Englisch-Vokabeltest mit zwei Richtungen

Im Vokabeltest trägst du jedes Wort **nur einmal** ein. Die beiden Startkarten wählen mit **questionMap** automatisch aus, welche Sprache angezeigt und welche abgefragt wird. Du brauchst also weder zwei Zeilen für dasselbe Wort noch ein **direction**-Feld pro Vokabel.

### Schritt 1: Startkarten in derselben Testdatei festlegen

Öffne **js/data/Englisch/vokabeln.js**. Die beiden Startkarten stehen unter **startModes**:

~~~js
startSelectionTitle: "Wähle die Abfragerichtung",
startSelectionDescription: "Du tippst jede Übersetzung in ein Textfeld ein.",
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
      learnTip: "learnTipDeEn"
    },
    countLabel: { singular: "Vokabel abfragen", plural: "Vokabeln abfragen" }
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
      learnTip: "learnTipEnDe"
    },
    countLabel: { singular: "Vokabel abfragen", plural: "Vokabeln abfragen" }
  }
],
~~~

In **questionMap** ist **prompt** der feste Arbeitsauftrag. Die anderen Werte sind Feldnamen aus dem Vokabeleintrag: **context** ist das Wort, das angezeigt wird, **answer** ist die gesuchte Übersetzung. **keywords**, **hint** und **learnTip** sind optional und verweisen ebenfalls auf Felder des Eintrags.

### Schritt 2: Ein Objekt pro Vokabel eintragen

Weiter unten in derselben Datei steht die Liste **questions**. Füge pro Wort ein Objekt mit beiden Sprachen ein:

~~~js
questions: [
  {
    german: "Haus",
    english: "house",
    englishKeywords: "house|home",
    germanKeywords: "haus",
    learnTipDeEn: "Haus heißt auf Englisch house.",
    learnTipEnDe: "House heißt auf Deutsch Haus."
  },
  {
    german: "Apfel",
    english: "apple",
    englishKeywords: "apple",
    germanKeywords: "apfel"
  }
]
~~~

Die Startkarte **Deutsch → Englisch** zeigt den Wert aus **german** und prüft die Eingabe gegen **english**. Bei **Englisch → Deutsch** zeigt sie **english** und prüft gegen **german**. So funktionieren beide Richtungen aus demselben Eintrag.

- **german** und **english** sind die Pflichtfelder für jedes Wort.
- **englishKeywords** und **germanKeywords** sind optional. Sie enthalten erlaubte Antworten; trenne Alternativen mit **|**. Wenn ein Feld fehlt, wird nur die jeweilige Übersetzung akzeptiert.
- **learnTipDeEn** und **learnTipEnDe** sind optionale Lerntipps für die jeweilige Richtung. Für einen Tipp vor der Antwort kannst du zusätzlich **hintDeEn** und **hintEnDe** eintragen und in den passenden **questionMap**-Eintrag aufnehmen.
- Beide Startkarten zählen automatisch die Vokabeleinträge. Eine neue Richtungskarte braucht ein eigenes **questionMap**, aber keine zusätzlichen Fragezeilen.

Um die Vokabeln nur in einer Richtung abzufragen, kannst du die nicht benötigte Startkarte aus **startModes** entfernen. Für eine andere Sprache verwendest du passende Feldnamen, Kartentitel und **questionMap**-Einträge.

## 7. Einen neuen Test Schritt für Schritt erstellen

### Schritt 1: Prüfen, ob Fach und Thema existieren

Öffne **js/data/catalog.js**. Der Test braucht ein vorhandenes Fach und ein vorhandenes Thema. Die IDs findest du jeweils bei **id**. Falls Fach oder Thema fehlen, füge sie zuerst wie in Abschnitt 8 beschrieben hinzu.

### Schritt 2: Testdatei erstellen

Lege eine Datei in einem passenden Unterordner an, zum Beispiel:

~~~text
js/data/Deutsch/grammatik.js
~~~

Kopiere diese Vorlage und ändere die IDs und Inhalte. Dieses Beispiel startet einen gemischten Test mit einer Startkarte:

~~~js
(function (app) {
  "use strict";

  app.data.tests["deutsch-grammatik"] = {
    id: "deutsch-grammatik",
    subjectId: "deutsch",
    topicId: "grammatik",
    title: "Deutsch: Grammatik",
    description: "Übe Wortarten und Satzbau.",
    startSelectionTitle: "Test starten",
    startSelectionDescription: "Die Fragen wechseln zwischen Auswahl und Texteingabe.",
    startModes: [
      {
        id: "gemischt",
        badge: "Gemischt",
        title: "Test starten",
        description: "Multiple Choice und Texteingabe im Wechsel.",
        startLabel: "Jetzt starten",
        answerMode: "mixed"
      }
    ],
    questions: [
      {
        prompt: "Welche Wortart ist das Wort schnell?",
        context: "Der Hund läuft schnell.",
        answer: "Adverb",
        options: ["Adverb", "Nomen", "Verb", "Artikel"],
        keywords: "adverb",
        hint: "Das Wort beschreibt, wie der Hund läuft.",
        learnTip: "Ein Adverb beschreibt, wie etwas geschieht."
      }
    ]
  };
})(window.Lernportal);
~~~

Für einen Test mit mehreren Startkarten kopierst du weitere Objekte in **startModes**. Die Auswahlkarten, ihre Antwortarten und die Filter stehen dann alle in dieser Testdatei.

### Schritt 3: Neue Testdatei in index.html laden

Öffne **index.html** und ergänze bei den Daten-Dateien einen Script-Eintrag **vor js/data/catalog.js**:

~~~html
<script defer src="js/data/Deutsch/grammatik.js"></script>
~~~

Für jeden neuen Test brauchst du einen eigenen Script-Eintrag. Wenn du nur Fragen oder Startmodi in einer bereits geladenen Testdatei änderst, brauchst du keinen neuen Eintrag.

### Schritt 4: Test im Katalog mit dem Thema verbinden

Öffne **js/data/catalog.js**, suche das richtige Fach und Thema und ergänze die Test-ID unter **tests**:

~~~js
tests: ["deutsch-grammatik"]
~~~

Bei mehreren Tests steht jede Test-ID in der Liste, getrennt durch Kommas:

~~~js
tests: ["deutsch-grammatik", "deutsch-gedichte"]
~~~

### Schritt 5: IDs kontrollieren und speichern

Prüfe, dass **deutsch-grammatik** in der Testdatei, im Script-Pfad und in **tests** richtig geschrieben ist. **subjectId** und **topicId** müssen ebenfalls zu den IDs in **catalog.js** passen. Speichere und lade die Website neu.

## 8. Fach oder Thema hinzufügen

Fächer und Themen stehen in **js/data/catalog.js**. Wenn ein Fach fehlt, füge innerhalb von **app.data.subjects** einen neuen Eintrag hinzu:

~~~js
{
  id: "deutsch",
  name: "Deutsch",
  fullName: "Deutsch",
  description: "Übe Rechtschreibung, Grammatik und Texte.",
  materials: [],
  topics: [
    {
      id: "grammatik",
      title: "Grammatik",
      description: "Wiederhole Wortarten und Satzbau.",
      materials: [],
      tests: []
    }
  ]
}
~~~

- **id** muss eindeutig sein. Verwende kurze Namen ohne Leerzeichen.
- **name** ist der sichtbare Fachname; **fullName** kann die ausgeschriebene Form enthalten.
- Jedes Thema braucht eine eigene **id**, einen **title**, eine **description**, eine **materials**-Liste und eine **tests**-Liste.
- Zwischen Einträgen in einer Liste muss ein Komma stehen.

Wenn das Fach bereits existiert, füge nur ein neues Objekt innerhalb seiner **topics**-Liste ein. Wenn du ein Thema ergänzt, trage anschließend die Test-IDs in dessen **tests**-Liste ein.

## 9. Bilder und PDF-Lernblätter hinzufügen

Bilder und PDFs können einem Fach oder einem bestimmten Thema zugeordnet werden.

### Schritt 1: Dateien ablegen

Lege die Datei im Projektordner unter **materialien/** ab. Unterordner kannst du selbst erstellen:

~~~text
materialien/Deutsch/Grammatik/arbeitsblatt.pdf
materialien/Deutsch/Grammatik/arbeitsblatt-vorschau.webp
materialien/GL/Revolution/zeitleiste.jpg
~~~

Unterstützte Bilder: **.png**, **.jpg**, **.jpeg**, **.webp** und **.gif**. PDF-Dateien enden mit **.pdf**.

### Schritt 2: Material im Katalog eintragen

Füge ein Objekt in die **materials**-Liste des Fachs oder Themas ein:

~~~js
{
  title: "Arbeitsblatt Grammatik",
  description: "Übungen zu Wortarten.",
  file: "materialien/Deutsch/Grammatik/arbeitsblatt.pdf",
  preview: "materialien/Deutsch/Grammatik/arbeitsblatt-vorschau.webp"
}
~~~

**file** ist der Pfad zur Datei. **preview** ist optional und sollte bei einer PDF auf ein Bild zeigen. PDFs haben einen Download-Knopf; wenn eine Vorschau eingetragen ist, kann das Blatt auch als Bild auf der Seite angesehen werden. Bilder, die direkt als **file** eingetragen sind, lassen sich in einem neuen Browser-Tab öffnen.

Verwende im Pfad **/** und beginne ihn mit **materialien/**. Ordner- und Dateinamen müssen genau übereinstimmen.

## 10. Häufige Fehler vermeiden

- IDs immer an allen Stellen gleich schreiben.
- Neue Testdateien in **index.html** vor **catalog.js** laden.
- Bei einer neuen Datei diese außerdem in der **tests**-Liste des richtigen Themas eintragen.
- **startModes.id** innerhalb eines Tests nicht doppelt vergeben.
- **answerMode** nur auf **multiple**, **typed** oder **mixed** setzen.
- Bei einem **questionFilter** müssen die Frage und der Filter exakt denselben Feldnamen und Wert verwenden.
- Bei Multiple Choice vier verschiedene **options** eintragen und die richtige **answer** exakt mit aufnehmen.
- Wenn **keywords** angegeben sind, die gewünschte Lösung dort ebenfalls als Begriff aufnehmen.
- Zwischen Objekten in einer Liste Kommas setzen.
- Pfade und Groß-/Kleinschreibung genau von den vorhandenen Dateien übernehmen.

Wenn etwas nicht angezeigt wird, speichere und lade die Seite mit **Strg + F5** neu. Bei einem JavaScript-Fehler kannst du im Browser mit **F12** die Konsole öffnen; dort wird oft die betroffene Datei angezeigt.

Wenn du die Website später online teilen möchtest, lade **index.html**, alle CSS- und JavaScript-Dateien und den gesamten Ordner **materialien/** gemeinsam auf einen Webserver hoch.
