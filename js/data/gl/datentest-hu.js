(function (app) {
  "use strict";

  app.data.tests["gl-datentest-hu"] = {
    id: "gl-datentest-hu",
    subjectId: "gl",
    topicId: "deutsche-geschichte",
    title: "GL Datentest HU",
    description: "Übe die Ereignisse aus deiner Zeittafel von 1848 bis 1890.",
    startSelectionTitle: "Wähle deinen Schwierigkeitsgrad",
    startSelectionDescription: "Bei allen Stufen kommen dieselben Fragen; die Antwortart wird schwieriger.",
    startModes: [
      {
        id: "leicht",
        badge: "Antwort auswählen",
        title: "Leicht",
        description: "Nur Multiple Choice. Du wählst die passende Antwort aus.",
        startLabel: "Einfach starten",
        answerMode: "multiple",
      },
      {
        id: "mittel",
        badge: "Gemischt",
        title: "Mittel",
        description: "Multiple Choice und selbst eintippen im Wechsel.",
        startLabel: "Gemischt üben",
        answerMode: "mixed",
      },
      {
        id: "schwer",
        badge: "Antwort eintippen",
        title: "Schwer",
        description: "Nur selbst eintippen. Gut zum Prüfen, was du schon weißt.",
        startLabel: "Knifflig starten",
        answerMode: "typed",
      },
    ],
    questions: [
      {
        date: "02.1848 (März 1848)",
        answer:
          "Volksversammlung in Mannheim: Die „Märzforderungen“ verlangen Pressefreiheit, Schwurgerichte und ein deutsches Parlament.",
        keywords: "märz|mannheim|volksversammlung",
        hint: "Eine Stadt in Baden. Die Forderungen sind nach einem Monat benannt.",
        learnTip:
          "Mannheim steht für die frühen Märzforderungen: Grundrechte, Pressefreiheit und ein gesamtdeutsches Parlament.",
      },
      {
        date: "18-19.03.1848",
        answer:
          "Barrikadenkämpfe in Berlin: Friedrich Wilhelm IV. zieht die Truppen ab und verspricht Reformen.",
        keywords: "barrikad|berlin|truppen",
        hint: "Straßenkämpfe in der preußischen Hauptstadt. Der König gibt nach.",
        learnTip:
          "Die Berliner Barrikadenkämpfe gehören zur Märzrevolution. Friedrich Wilhelm IV. ließ die Truppen abziehen und versprach Reformen.",
      },
      {
        date: "18.05.1848",
        answer:
          "Die Frankfurter Nationalversammlung, das erste frei gewählte gesamtdeutsche Parlament, tritt in der Paulskirche zusammen.",
        keywords: "nationalversammlung|paulskirche|frankfurt|parlament",
        hint: "Erstes frei gewähltes gesamtdeutsches Parlament. Tagungsort ist eine Kirche.",
        learnTip:
          "Merke dir den 18. Mai: An diesem Tag trat die Nationalversammlung in der Frankfurter Paulskirche zusammen.",
      },
      {
        date: "09.11.1848",
        answer: "Der Demokrat Robert Blum wird in Wien hingerichtet.",
        keywords: "blum|hinricht",
        hint: "Ein Demokrat wird in Wien getötet. Sein Nachname erinnert an eine Pflanze.",
        learnTip:
          "Robert Blum wurde während der Gegenrevolution in Wien hingerichtet. Sein Tod steht für das Scheitern der Revolution.",
      },
      {
        date: "12.1848",
        answer:
          "Der preußische König erlässt eigenmächtig eine Verfassung („oktroyierte Verfassung“).",
        keywords: "oktroy|eigenmächtig|preußisch",
        hint: "Der König entscheidet allein, ohne Parlament. „Oktroyiert“ heißt aufgezwungen.",
        learnTip:
          "„Oktroyiert“ bedeutet aufgezwungen: Der preußische König gab die Verfassung eigenmächtig vor.",
      },
      {
        date: "03.1849",
        answer:
          "Die Paulskirchenverfassung wird beschlossen; Friedrich Wilhelm IV. wird zum Kaiser gewählt.",
        keywords: "paulskirchenverfassung|kaiser|beschlossen",
        hint: "Die Nationalversammlung beschließt eine Verfassung und wählt einen Kaiser, der im April ablehnt.",
        learnTip:
          "Die Nationalversammlung beschloss die Paulskirchenverfassung und wählte Friedrich Wilhelm IV. zum Kaiser. Er lehnte die Krone im April ab.",
      },
      {
        date: "07.1849",
        answer: "Die Festung Rastatt gibt auf: Ende der Revolution in Baden.",
        keywords: "rastatt|festung|baden",
        hint: "Eine badische Festung gibt auf. Die Revolution ist vorbei.",
        learnTip:
          "Mit der Aufgabe der Festung Rastatt endete die Revolution in Baden.",
      },
      {
        date: "1862",
        answer:
          "Heereskonflikt in Preußen; König Wilhelm I. ernennt Otto von Bismarck zum Ministerpräsidenten.",
        keywords: "bismarck|heereskonflikt|ministerpräsident",
        hint: "Streit ums Heer. Ein neuer Mann bekommt das Amt des Ministerpräsidenten.",
        learnTip:
          "Bismarcks Ernennung fiel in den preußischen Heereskonflikt. Merke: 1862 wird er Ministerpräsident, 1871 Reichskanzler.",
      },
      {
        date: "1864",
        answer:
          "Preußen und Österreich führen Krieg gegen Dänemark um Schleswig und Holstein.",
        keywords: "dänemark|schleswig|holstein",
        hint: "Zwei Großmächte kämpfen gemeinsam im Norden um zwei Herzogtümer.",
        learnTip:
          "Der Krieg gegen Dänemark drehte sich um Schleswig und Holstein. Preußen und Österreich kämpften dabei zunächst gemeinsam.",
      },
      {
        date: "1867",
        answer:
          "Norddeutscher Bund unter preußischer Führung; der Reichstag wird nach allgemeinem, gleichem und geheimem Männerwahlrecht gewählt.",
        keywords: "norddeutsch",
        hint: "Ein Bund der Staaten nördlich des Mains. Preußen führt.",
        learnTip:
          "Der Norddeutsche Bund stand unter preußischer Führung. Der Reichstag wurde von Männern allgemein, gleich und geheim gewählt.",
      },
      {
        date: "13.07.1870",
        answer:
          "Emser Depesche; am 19.07. erklärt Frankreich Preußen den Krieg.",
        keywords: "emser|depesche|ems",
        hint: "Ein Telegramm aus einem Kurort. Es löst den Krieg mit Frankreich aus.",
        learnTip:
          "Die Emser Depesche verschärfte den Konflikt mit Frankreich; am 19. Juli 1870 begann der Deutsch-Französische Krieg.",
      },
      {
        date: "18.01.1871",
        answer:
          "Kaiserproklamation im Spiegelsaal von Versailles: König Wilhelm I. von Preußen wird Deutscher Kaiser.",
        keywords: "kaiserproklamation|versailles|spiegelsaal|kaiser",
        hint: "Ein berühmter Saal in Frankreich. Preußens König wird Kaiser.",
        learnTip:
          "Im Spiegelsaal von Versailles wurde Wilhelm I. zum Deutschen Kaiser ausgerufen. Das Deutsche Reich war gegründet.",
      },
      {
        date: "1835-1844",
        answer:
          "Erste deutsche Eisenbahn (Nürnberg–Fürth) und Aufstand der schlesischen Weber.",
        keywords: "eisenbahn,weber",
        hint: "Zwei Ereignisse: eine erste Bahnstrecke und ein Aufstand armer Arbeiter in Schlesien.",
        learnTip:
          "Zwei Daten verbinden Technik und soziale Folgen: 1835 fuhr die erste deutsche Eisenbahn, 1844 erhoben sich schlesische Weber.",
      },
      {
        date: "1850-1873",
        answer:
          "Hochindustrialisierung: Kohle, Eisen und Stahl wachsen schnell; Krupp beschäftigt 1873 fast 12 000 Arbeiter.",
        keywords: "industrialisierung|industrie",
        hint: "Kohle, Eisen und Stahl boomen. Die Wirtschaft verändert sich stark.",
        learnTip:
          "Kohle, Eisen und Stahl trieben die Hochindustrialisierung. Krupp war ein Beispiel für den schnellen Ausbau der Industrie.",
      },
      {
        date: "1871-1878",
        answer:
          "Kulturkampf gegen die katholische Kirche (z. B. „Kanzelparagraph“, Jesuitenverbot).",
        keywords: "kulturkampf|katholisch",
        hint: "Bismarck kämpft gegen eine Konfession. Stichwort: Jesuitenverbot.",
        learnTip:
          "Der Kulturkampf war Bismarcks Konflikt mit der katholischen Kirche. Kanzelparagraph und Jesuitenverbot sind typische Stichwörter.",
      },
      {
        date: "1875",
        answer:
          "Gründung der Sozialistischen Arbeiterpartei Deutschlands in Gotha (später SPD).",
        keywords: "arbeiterpartei|gotha|spd|sozialisten",
        hint: "Gründung in Thüringen. Daraus wird später die SPD.",
        learnTip:
          "Die Sozialistische Arbeiterpartei wurde 1875 in Gotha gegründet und entwickelte sich später zur SPD.",
      },
      {
        date: "Okt. 1878",
        answer:
          "Sozialistengesetz: Sozialdemokratische Vereine, Versammlungen und Zeitungen werden verboten.",
        keywords: "sozialistengesetz|sozialisten|sozialdemokrat",
        hint: "Ein Gesetz gegen die Arbeiterbewegung. Vereine und Zeitungen werden verboten.",
        learnTip:
          "Das Sozialistengesetz verbot Vereine, Versammlungen und Zeitungen der Sozialdemokraten; es galt bis 1890.",
      },
      {
        date: "1878",
        answer:
          "Berliner Kongress: Bismarck vermittelt als „ehrlicher Makler“ im Konflikt um den Balkan.",
        keywords: "kongress|makler|balkan",
        hint: "Bismarck ist Vermittler im Streit um den Balkan.",
        learnTip:
          "Beim Berliner Kongress vermittelte Bismarck im Streit um den Balkan. Daher der Beiname „ehrlicher Makler“.",
      },
      {
        date: "1879-1882",
        answer:
          "Zweibund mit Österreich-Ungarn; Dreibund mit Österreich-Ungarn und Italien.",
        keywords: "zweibund,dreibund",
        hint: "Zwei Bündnisse. Beim zweiten kommt Italien dazu.",
        learnTip:
          "Der Zweibund verband Deutschland mit Österreich-Ungarn. Beim Dreibund kam Italien hinzu.",
      },
      {
        date: "1883-1889",
        answer:
          "Sozialversicherung: Krankenversicherung, Unfallversicherung, Invaliditäts- und Altersversicherung.",
        keywords:
          "sozialversicherung|krankenversicherung|unfallversicherung|altersversicherung|rentenversicherung",
        hint: "Der Staat sichert Arbeiter ab: Krankheit, Unfall, Alter.",
        learnTip:
          "Merke die Reihenfolge der Sozialversicherungen: Krankenversicherung 1883, Unfallversicherung 1884, Alters- und Invaliditätsversicherung 1889.",
      },
      {
        date: "06.1887",
        answer: "Geheimer Rückversicherungsvertrag mit Russland.",
        keywords: "rückversicherung|russland",
        hint: "Ein geheimer Vertrag mit Russland sichert Deutschland nach hinten ab.",
        learnTip:
          "Der geheime Rückversicherungsvertrag war ein Abkommen zwischen Deutschland und Russland.",
      },
      {
        date: "1888",
        answer:
          "„Dreikaiserjahr“: Nach Wilhelm I. und Friedrich III. wird Wilhelm II. Kaiser.",
        keywords: "dreikaiser|drei kaiser|wilhelm ii|wilhelm 2",
        hint: "Drei Kaiser in einem Jahr. Der letzte heißt Wilhelm II.",
        learnTip:
          "Im Dreikaiserjahr regierten nacheinander Wilhelm I., Friedrich III. und Wilhelm II.",
      },
      {
        date: "1890",
        answer:
          "Wilhelm II. entlässt Bismarck. Karikatur „Dropping the Pilot“ im „Punch“.",
        keywords: "entlass|rücktritt|dropping",
        hint: "Der junge Kaiser trennt sich vom Reichskanzler. Die Karikatur heißt „Dropping the Pilot“.",
        learnTip:
          "Wilhelm II. entließ Bismarck 1890. „Dropping the Pilot“ zeigt diesen Machtwechsel als Karikatur.",
      },
    ],
  };
})(window.Lernportal);
