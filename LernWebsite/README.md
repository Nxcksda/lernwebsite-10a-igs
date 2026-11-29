# Anleitung für das Klassen-Quiz

## Seite starten

1. Öffne den Ordner **Test**.
2. Doppelklicke auf **index.html**.
3. Die Seite öffnet sich im Browser. Sie läuft lokal und braucht keine Installation.
4. Wenn du Dateien änderst, lade die Seite im Browser neu.

## Welche Datei macht was?

- **index.html** startet die Seite und lädt alle JavaScript-Dateien.
- **css/style.css** bestimmt Farben, Abstände und Darstellung.
- **js/data/catalog.js** enthält die Fächer, Themen und Verknüpfungen zu Materialien und Tests.
- **js/data/** enthält die Fragen für einzelne Tests.
- **js/views/** enthält die Seitenansichten, zum Beispiel Hauptmenü, Fach, Materialkarten, Quiz und Auswertung.
- **js/app.js** verbindet die Menüs und die Quizfunktionen.
- **materialien/** ist der Ordner für Bilder und PDF-Lernzettel. Diesen Ordner legst du bei Bedarf selbst an.

## Bilder oder Lernzettel zu einem Fach oder Thema hinzufügen

Bilder und PDF-Dateien werden im Fach oder beim jeweiligen Thema als Materialkarten angezeigt. Bilder bekommen eine Vorschau. Ein Klick auf eine Karte öffnet die Datei in einem neuen Browser-Tab.

### Schritt 1: Datei in den Ordner legen

Lege deine Datei im Projektordner ab. Zum Beispiel:

~~~text
materialien/Mathe/Sinus-Cosinus/formeln.pdf
materialien/GL/Revolution/zeitleiste.jpg
~~~

Du kannst diese Ordner im Datei-Explorer selbst anlegen. Unterstützt werden Bilder mit der Endung .png, .jpg, .jpeg, .webp oder .gif sowie PDF-Dateien mit der Endung .pdf.

### Schritt 2: Material im Katalog eintragen

Öffne **js/data/catalog.js**.

- Für Material zum ganzen Fach kommt **materials** direkt in den Fach-Eintrag, neben **description**.
- Für Material zu nur einem Thema kommt **materials** in den passenden Themen-Eintrag.

Beispiel für Material beim Thema Sinus und Cosinus:

~~~js
{
  id: "Sinus-Cosinus",
  title: "Sinus und Cosinus",
  description: "Hier kannst du passende Aufgaben ergänzen.",
  materials: [
    {
      title: "Formelblatt",
      description: "Die wichtigsten Formeln auf einen Blick.",
      file: "materialien/Mathe/Sinus-Cosinus/formeln.pdf"
    },
    {
      title: "Übersicht der Winkel",
      description: "Eine Bildübersicht zum Wiederholen.",
      file: "materialien/Mathe/Sinus-Cosinus/winkel.jpg"
    }
  ],
  tests: ["mathe"]
}
~~~

Trage für jede Datei einen eigenen Eintrag in **materials** ein. Achte darauf, dass der Pfad und die Schreibweise genau zum Dateinamen passen. Verwende im Pfad **/** und beginne ihn mit **materialien/**. Der Pfad ist vom Ordner mit **index.html** aus angegeben.

Wenn **materials** noch nicht im Fach oder Thema steht, füge es dort ein, zum Beispiel:

~~~js
materials: [],
~~~

Dann ersetze die leere Liste durch deine Material-Einträge. Hat das Fach oder Thema keine Materialien, lass die Liste leer.

## Ein neues Fach hinzufügen

1. Öffne **js/data/catalog.js**.
2. Füge innerhalb der Liste **app.data.subjects** einen neuen Fach-Eintrag ein.
3. Gib dem Fach eine eindeutige **id**, einen Namen, eine Beschreibung und zunächst eine leere Themenliste.

Beispiel:

~~~js
{
  id: "deutsch",
  name: "Deutsch",
  fullName: "Deutsch",
  description: "Übe Themen aus dem Deutschunterricht.",
  materials: [],
  topics: []
}
~~~

Wenn du mehrere Fächer in der Liste hast, trenne die Einträge mit einem Komma. Eine **id** ist der kurze technische Name; verwende dafür am besten Kleinbuchstaben ohne Leerzeichen.

## Ein Thema zu einem Fach hinzufügen

1. Suche in **catalog.js** das gewünschte Fach.
2. Füge in dessen **topics**-Liste ein Thema ein.
3. Gib eine eindeutige **id**, einen sichtbaren **title** und eine kurze **description** an.
4. Setze **materials** auf **[]**, wenn das Thema noch keine Bilder oder Lernzettel hat.
5. Setze **tests** auf **[]**, bis du einen Test angelegt hast.

Beispiel:

~~~js
{
  id: "grammatik",
  title: "Grammatik",
  description: "Wiederhole Wortarten und Satzbau.",
  materials: [],
  tests: []
}
~~~

## Einen Test hinzufügen

Ein Test besteht aus zwei Teilen: einer JavaScript-Datei mit den Fragen und einem Eintrag im Katalog.

### Schritt 1: Testdatei anlegen

Erstelle eine Datei im passenden Unterordner von **js/data/**, zum Beispiel:

~~~text
js/data/Deutsch/grammatik.js
~~~

Kopiere diesen Aufbau und passe die Texte und Namen an:

~~~js
(function (app) {
  "use strict";

  app.data.tests["deutsch-grammatik"] = {
    id: "deutsch-grammatik",
    subjectId: "deutsch",
    topicId: "grammatik",
    title: "Deutsch: Grammatik",
    description: "Übe Wortarten und Satzbau.",
    questions: [
      {
        prompt: "Welche Wortart ist das Wort „schnell“?",
        context: "Der Hund läuft schnell.",
        answer: "Adverb",
        options: ["Adverb", "Nomen", "Verb", "Artikel"],
        keywords: "adverb",
        hint: "Das Wort beschreibt, wie der Hund läuft.",
        learnTip: "Ein Adverb beschreibt zum Beispiel, wie, wann oder wo etwas geschieht."
      }
    ]
  };
})(window.Lernportal);
~~~

Die Felder bedeuten:

- **id**: eindeutige Test-ID. Sie muss überall genau gleich geschrieben sein.
- **subjectId**: **id** des Fachs aus **catalog.js**.
- **topicId**: **id** des Themas aus **catalog.js**.
- **title** und **description**: Überschrift und kurze Erklärung.
- **questions**: Liste mit den Fragen. Ein Test sollte mindestens eine Frage enthalten.
- **prompt**: eigentliche Frage oder Aufgabe.
- **context**: optionaler Text, der zur Aufgabe gehört, zum Beispiel ein Satz, Datum oder eine Formel.
- **answer**: richtige Lösung. Bei Multiple Choice muss sie auch in **options** vorkommen.
- **options**: optionale Antwortauswahl für Multiple Choice. Wenn du sie angibst, werden diese Antworten verwendet. Ohne **options** erstellt die Seite Auswahlmöglichkeiten aus anderen Fragen desselben Tests.
- **keywords**: optionale Wörter, mit denen freie Antworten geprüft werden. **|** trennt alternative Schreibweisen; ein Komma verbindet Pflichtgruppen, die alle in der Antwort vorkommen müssen. Wenn **keywords** fehlt, muss die normalisierte Antwort genau der Lösung entsprechen.
- **hint**: optionaler Tipp. Bei einer richtigen Antwort mit Tipp gibt es 7 statt 10 Punkte.
- **learnTip**: optionaler Lerntipp, der bei einer falschen Antwort in der Auswertung erscheint.

Bei Dezimalzahlen kannst du zum Beispiel **0.5** als Schlüsselwort verwenden; beim Prüfen wird es wie **0,5** behandelt.

Für GL-Fragen kannst du weiterhin **date** statt **prompt** und **context** verwenden. Das Datum wird dann angezeigt und die Frage lautet automatisch „Was geschah an diesem Datum?“.

### Schritt 2: Datei in index.html laden

Öffne **index.html** und trage deine Testdatei bei den anderen Datendateien ein. Sie muss **vor** **js/data/catalog.js** stehen.

~~~html
<script defer src="js/data/Deutsch/grammatik.js"></script>
~~~

Der Dateipfad muss genau stimmen. Behalte die Reihenfolge bei: erst **namespace.js**, dann die Datendateien, dann **catalog.js** und anschließend die Ansichten und **app.js**.

### Schritt 3: Test mit dem Thema verbinden

Öffne **js/data/catalog.js**. Füge die Test-ID in die **tests**-Liste des passenden Themas ein:

~~~js
tests: ["deutsch-grammatik"]
~~~

Kontrolliere, dass die Test-ID, **subjectId** und **topicId** in beiden Dateien übereinstimmen. Die Fächer und Tests erscheinen danach automatisch auf der Startseite und in der Fachübersicht.

## Neue Fragen zu einem bestehenden Test hinzufügen

1. Öffne die passende Datei unter **js/data/**, zum Beispiel **js/data/gl/datentest-hu.js**.
2. Füge ein neues Objekt in die **questions**-Liste ein.
3. Trenne Frage-Objekte mit Kommas.
4. Speichere die Datei und lade **index.html** im Browser neu.

Beispiel für eine neue Frage:

~~~js
{
  prompt: "Wie heißt die Hauptstadt von Frankreich?",
  answer: "Paris",
  options: ["Paris", "Rom", "Madrid", "Berlin"],
  keywords: "paris",
  hint: "Der Eiffelturm steht in dieser Stadt.",
  learnTip: "Paris ist die Hauptstadt Frankreichs."
}
~~~

Für eine Frage ohne Auswahl kannst du **options** weglassen. Dann wird eine Texteingabe angezeigt.

## Wenn etwas nicht angezeigt wird

1. Kontrolliere, ob **index.html** und der **materialien**-Ordner auf derselben Ebene liegen.
2. Vergleiche die Pfade in **index.html** und **catalog.js** mit den echten Ordner- und Dateinamen.
3. Kontrolliere, ob alle IDs genau gleich geschrieben sind.
4. Achte auf Kommas zwischen Einträgen und darauf, dass Anführungszeichen paarweise vorkommen.
5. Prüfe, ob die Testdatei in **index.html** **vor** **js/data/catalog.js** geladen wird.
6. Lade die Seite im Browser neu. Bei einem Tippfehler öffne die Browser-Konsole mit **F12**; dort wird die betroffene Datei angezeigt.

Die Seite ist derzeit für die lokale Nutzung im Browser eingerichtet. Wenn du sie später online mit der Klasse teilen willst, müssen der gesamte Projektordner und alle Materialdateien gemeinsam auf einen Webserver hochgeladen werden.