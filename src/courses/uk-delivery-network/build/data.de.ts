import type { BuildText } from "./data";

/* German text for the build page. File names, commands, code and
   product names (GitHub, Google Drive, VS Code) stay as they are. */
export const de: BuildText = {
  header: "Projekt · The Last Mile",
  status: {
    notStarted: "Nicht begonnen",
    inProgress: "In Bearbeitung",
    submitted: "Eingereicht",
    graded: "Bewertet",
  },
  markRead: "Als gelesen markieren",
  markedRead: "Gelesen",
  copy: "Kopieren",
  copied: "Kopiert",
  navLabel: "Abschnitte",
  sections: {
    prerequisites: { navLabel: "Voraussetzungen", title: "Bevor Sie beginnen" },
    "the-brief": { navLabel: "Der Auftrag", title: "Der Auftrag von Kestrel Parcels" },
    "project-files": { navLabel: "Code herunterladen", title: "Code herunterladen" },
    codebase: { navLabel: "Die Codebasis", title: "Wo was liegt und wo Sie Code schreiben" },
    submission: { navLabel: "Abgabe", title: "Ihre Arbeit abgeben" },
  },
  prerequisites: {
    intro:
      "Sie brauchen vier Dinge auf Ihrem Rechner. Jedes ist in wenigen Minuten eingerichtet. Wenn Sie sie schon haben, führen Sie die Prüfbefehle aus und machen Sie weiter.",
    items: {
      git: { name: "Git", why: "Um den Code zu holen und Ihre fertige Arbeit auf GitHub zu stellen" },
      node: { name: "Node.js 22 oder neuer", why: "Das Projekt läuft damit" },
      editor: { name: "Ein Code-Editor", why: "In den Anleitungen verwenden wir VS Code; jeder Editor funktioniert" },
      github: { name: "Ein GitHub-Konto", why: "Dort liegt Ihr fertiges Repository; es ist Ihr Portfolio" },
    },
    video:
      "Außerdem brauchen Sie eine Möglichkeit, ein zweiminütiges Video von sich aufzunehmen. Ein Smartphone, die Webcam eines Laptops oder ein Bildschirmrekorder genügen. Einzelheiten in Abschnitt 5.",
  },
  memo: {
    from: "Von: Regionaler Betrieb, Kestrel Parcels",
    paragraphs: [
      "Kestrel betreibt vier Depots in Harrowgate. Jedes Depot hat Ware auf Lager, aber nicht dieselbe: Manche Artikel gibt es nur in einem Depot, und die Mengen unterscheiden sich. Jeden Morgen verlässt eine Flotte von Lieferwagen die Depots, um Bestellungen an Adressen in der ganzen Stadt zuzustellen, jede mit einem Lieferzeitfenster, das dem Kunden zugesagt wurde.",
      "Heute wird der Plan von Hand erstellt, und er ist nicht gut. Lieferwagen fahren für ein einziges Paket quer durch die Stadt. Zwei Lieferwagen fahren im Abstand von einer Stunde durch dieselbe Straße. Wenn eine Brücke gesperrt ist, erfahren es die Fahrer erst, wenn sie davorstehen. Wenn eine Bestellung eingeht, nachdem die Lieferwagen losgefahren sind, wartet sie bis morgen.",
      "Wir wollen einen Algorithmus, der drei Dinge tut. Entscheiden, welcher Lieferwagen welche Lieferung übernimmt, unter Beachtung dessen, was jedes Depot tatsächlich vorrätig hat und was jeder Lieferwagen laden kann. Die Reihenfolge der Stopps und die Straßen dazwischen festlegen, nach dem Verkehr, den wir sehen, nicht nach dem Tempolimit. Und wenn sich im Laufe des Tages etwas ändert, ein Stau, eine gesperrte Straße, eine späte Bestellung, ein ausgefallener Lieferwagen, den Plan anpassen, ohne bei null anzufangen.",
      "Wir messen vor allem eines: Pakete, die innerhalb ihres Zeitfensters zugestellt werden. Danach die gefahrenen Kilometer. Ein Plan, der gegen die Regeln verstößt, also Ware lädt, die ein Depot nicht hat, oder einen Lieferwagen überlädt, ist kein Plan.",
    ],
    after:
      "Das ist die ganze Aufgabe. Der Rest dieser Seite gibt Ihnen eine funktionierende Simulation von Harrowgate, damit Sie Ihren Algorithmus an realistischen Tagen bauen und testen können, auch an den schlechten.",
    scoringTitle: "Woran sich gute Arbeit zeigt",
    columns: { measure: "Kriterium", weight: "Gewichtung", why: "Warum" },
    scoring: [
      { measure: "Pünktliche Pakete", weight: "100 × Anteil pünktlicher Pakete", note: "Der Kern der Bewertung" },
      { measure: "Gefahrene Kilometer", weight: "minus 0,02 pro km", note: "Effizienz, nach der Zuverlässigkeit" },
      { measure: "Nicht zugestellte Pakete", weight: "minus 10 × Anteil nicht zugestellter Pakete", note: "Ein verpasstes Paket kostet mehr als ein verspätetes" },
      { measure: "Regelverstöße", weight: "minus 25, falls es welche gibt", note: "Phantombestand oder ein überladener Lieferwagen machen den Plan ungültig" },
    ],
    scoringNote:
      "Die Formel steht im README des Starters und in src/sim/scoring.ts. Sie optimieren etwas, das Sie nachlesen können.",
  },
  getCode: {
    intro:
      "Drei Schritte. Legen Sie auf GitHub Ihre eigene Kopie des Starters an, laden Sie diese Kopie auf Ihren Rechner herunter und starten Sie sie. Am Ende läuft die Simulation lokal, in einem Repository, das Ihnen gehört, und genau dieses Repository geben Sie in Abschnitt 5 ab.",
    starterDescription: "Ein simulierter Liefertag für Kestrel Parcels in Harrowgate, mit einem naiven Planer, den Sie ersetzen",
    viewRepoLink: "Zuerst einen Blick in den Starter werfen",
    forkTitle: "Schritt 1 · Eigene Kopie auf GitHub anlegen",
    forkBody:
      "Klicken Sie auf die Schaltfläche unten. GitHub öffnet eine Seite mit dem Titel Create a new fork; klicken Sie dort auf die grüne Schaltfläche Create fork und warten Sie einen Moment. Sie haben jetzt Ihre eigene Kopie des Starters mit allen Dateien unter github.com/your-username/omo-last-mile-starter. Alles Weitere geschieht in Ihrer Kopie.",
    forkButton: "Auf GitHub forken",
    cloneTitle: "Schritt 2 · Kopie auf den Rechner herunterladen",
    cloneBody:
      "Öffnen Sie ein Terminal in dem Ordner, in dem Sie Ihre Projekte ablegen, und führen Sie diese beiden Befehle aus, wobei Sie your-username durch Ihren GitHub-Benutzernamen ersetzen. Der erste lädt Ihre Kopie in einen neuen Ordner namens omo-last-mile-starter herunter; der zweite wechselt in diesen Ordner.",
    cloneTip:
      "Unsicher, welche Adresse? Klicken Sie auf der GitHub-Seite Ihres Forks auf die grüne Schaltfläche Code; die dort angezeigte Adresse ist die richtige zum Klonen.",
    runTitle: "Schritt 3 · Starten",
    runBody:
      "Führen Sie, immer noch in diesem Ordner, diese beiden Befehle aus. Der erste installiert die Pakete des Projekts und dauert eine Minute; der zweite startet die Ansicht des Liefertags und gibt eine lokale Adresse aus, die Sie im Browser öffnen.",
    viewerCaption:
      "Die Ansicht im Szenario Ruhiger Tag: vier Depots, Lieferwagen, die mit ihren Routen als gestrichelte Linien losfahren, Haustüren, die bei pünktlicher Zustellung grün und bei Verspätung rot werden. Eine echte Sekunde entspricht einer simulierten Minute.",
    scoreTitle: "Bewerten",
    scoreNote:
      "Das ist Ihr Ausgangspunkt. Er erreicht an einem ruhigen Tag etwa 60 Punkte und bricht an den anderen ein. Ihre Aufgabe ist, ihn zu schlagen und dann weiter zu verbessern.",
    scenariosTitle: "Was die Simulation Ihnen abverlangt",
    columns: { scenario: "Szenario", vans: "Lieferwagen", deliveries: "Lieferungen", character: "Charakter" },
    scenarios: {
      s01: { name: "Ruhiger Tag", character: "Nichts geht schief. Wenn Sie hier keine Punkte holen, verbessern Sie zuerst die Routenplanung" },
      s02: { name: "Voller Tag", character: "Menge. Enge Zeitfenster und Berufsverkehr" },
      s03: { name: "Umleitungen", character: "Am Vormittag werden Brücken gesperrt. Der naive Planer steht davor im Stau" },
      s04: { name: "Späte Bestellungen", character: "Dreißig Bestellungen gehen ein, während die Lieferwagen schon unterwegs sind" },
      s05: { name: "Belastungstest", character: "Alles auf einmal, dazu eine Panne und knapper Bestand" },
    },
    eventsTitle: "Vier Dinge können an einem Tag passieren",
    events: [
      { name: "Verkehr", plain: "manche Straßen werden eine Zeit lang langsamer" },
      { name: "Umleitung", plain: "manche Straßen werden ganz gesperrt und später wieder geöffnet" },
      { name: "Bestellung", plain: "eine neue Lieferung kommt hinzu, nachdem die Lieferwagen losgefahren sind" },
      { name: "Panne", plain: "ein Lieferwagen bleibt eine Zeit lang stehen" },
    ],
  },
  codebase: {
    tags: { edit: "BEARBEITEN", readonly: "NUR LESEN" },
    treeHint:
      "Mit den Pfeiltasten bewegen. Rechts klappt einen Ordner auf, links klappt ihn zu oder springt zum übergeordneten Ordner. Pos1 und Ende springen an den Anfang und das Ende, und ein getippter Buchstabe springt zum nächsten Namen, der damit beginnt.",
    files: {
      "src/planner/": "Ihr Bereich. Die drei Funktionen, die bei der Bewertung in eine frische Kopie übernommen werden",
      "index.ts": "Exportiert das Planer-Objekt; Verdrahtung, selten bearbeitet",
      "assign.ts": "Welcher Lieferwagen welche Lieferung übernimmt",
      "route.ts": "Die Reihenfolge der Stopps und der Weg dazwischen",
      "replan.ts": "Was zu tun ist, wenn ein Ereignis eintritt",
      "README.md": "Der Vertrag, die Schwächen des naiven Planers, die Regeln",
      "src/sim/": "Das System des Unternehmens: die Welt, die Uhr, die Bewertung",
      "graph.ts": "Das Straßennetz: Knoten, Kanten, Nachbarn, Entfernungen",
      "travelTime.ts": "Aktuelle Minuten pro Kante: Zonen, Rauschen, Verkehr",
      "clock.ts": "Der simulierte Tag, Minute für Minute",
      "events.ts": "Verkehr, Umleitungen, späte Bestellungen, Pannen",
      "world.ts": "Aktueller Zustand: Lkw, Lieferungen, Depots, Zähler",
      "executor.ts": "Fährt die Lieferwagen nach Ihren Plänen und setzt die Regeln durch",
      "scoring.ts": "Die Formel. Lesen Sie sie; Sie optimieren genau sie",
      "types.ts": "Alle Datenstrukturen, die der Vertrag erwähnt",
      "src/viewer/": "Die Karte, die Sie beobachten. Lädt beim Speichern neu",
      "main.ts": "Startet ein Szenario und lässt den Tag ablaufen",
      "map.ts": "Zeichnet Harrowgate, Lieferwagen und Haustüren",
      "ui.ts": "Steuerung, Live-Punktestand, Detailansichten",
      "data/": "Harrowgate und die fünf Szenario-Tage",
      "city/harrowgate.json": "Der Straßengraph, die Depots und die Zeichendaten",
      "scenarios/": "Von s01 ruhig bis s05 Belastungstest, Seeds inklusive",
      "tests/": "Halten Sie sie grün; die Bewertung lehnt eine rote Testsuite ab",
      "planner/planner.test.ts": "Keine Verstöße auf s01, zusammenhängende Wege, Neuplanung unter 200 ms",
      "scripts/": "Generatoren für Stadt und Szenarien sowie das Bewertungswerkzeug selbst",
    },
  },
  simFiles: {
    title: "Das System des Unternehmens",
    intro: "In der Reihenfolge, in der ein Tag abläuft:",
    files: {
      "graph.ts":
        "Enthält das Straßennetz und beantwortet die Fragen, die die Routenplanung braucht: Nachbarn eines Knotens, die Kante zwischen zwei Knoten, Luftlinienentfernung.",
      "travelTime.ts":
        "Rechnet eine Kante in aktuelle Minuten um: Tempolimit, Zonenfaktor, reproduzierbares Rauschen und jedes laufende Verkehrsereignis.",
      "clock.ts": "Lässt den Tag Minute für Minute voranschreiten und löst aus, was fällig ist.",
      "events.ts":
        "Spielt Verkehr, Umleitungen, späte Bestellungen und Pannen des Szenarios zu ihrer Zeit ein und übergibt jedes Ereignis an Ihr replan.",
      "world.ts":
        "Die schreibgeschützte Momentaufnahme, die Ihre Funktionen erhalten: Lkw, Lieferungen, Depots, Bestand und Zähler, eingefroren zum Zeitpunkt des Aufrufs.",
      "executor.ts":
        "Fährt jeden Lieferwagen auf Ihren Routen, prüft Beladung, Zeitfenster und Sperrungen und ruft Ihre Funktionen zu den Zeitpunkten auf, die der Vertrag zusichert.",
      "scoring.ts":
        "Rechnet den Tag mit den angegebenen Gewichtungen zusammen. Nichts ist versteckt; die Notenstufen stehen neben der Formel.",
    },
  },
  contract: {
    title: "Ihre drei Funktionen",
    labels: { when: "Wann", receives: "Erhält", returns: "Gibt zurück", stub: "Die Ausgangsversion" },
    functions: {
      assign: {
        when: "Einmal zu Beginn des Tages.",
        receives: "Die Momentaufnahme der Welt: Depots mit Bestand, Lkw mit Kapazität, jede offene Lieferung.",
        returns: "Eine Zuordnung von Lieferungs-ID zu Lkw-ID, oder null, um eine Lieferung nicht zuzuweisen.",
        stub: "Verteilt die Lieferungen reihum an das nächstgelegene besetzte Depot. Sie beachtet weder Zeitfenster noch Bestand noch Kapazität, weshalb s05 Verstöße durch Phantombestand und überladene Lieferwagen erzeugt.",
        prompts: [
          "Welches Depot hat die SKU jeder Lieferung tatsächlich vorrätig, und wie viel kann jeder Lieferwagen laden?",
          "Lieferungen, die nahe beieinander liegen, gehören wahrscheinlich in denselben Lieferwagen. Was bedeutet nah in einem Straßennetz?",
        ],
      },
      route: {
        when: "Pro Lkw nach der Zuweisung und erneut nach jeder Neuplanung, die seine Lieferungen geändert hat.",
        receives: "Der Lkw, seine Lieferungen und die Welt, einschließlich aktueller Fahrzeiten pro Kante.",
        returns:
          "Die Stopps in Lieferreihenfolge sowie einen zusammenhängenden Knotenpfad ab der aktuellen Position des Lkw. Ein Depot-Stopp ohne Lieferung ist ein Nachladepunkt.",
        stub: "Fährt die Stopps in Zuweisungsreihenfolge an und findet jeden Abschnitt per Breitensuche: die wenigsten Kanten, nicht die wenigsten Minuten, mitten durch das langsame Zentrum.",
        prompts: [
          "Sie haben in Aufgabe 1 fünf Algorithmen verglichen. Die Ausgangsversion nutzt den ersten. Welchen halten Sie für den richtigen Kompromiss, und was braucht er von der Welt, um zu funktionieren?",
          "Zeitfenster sind nicht optional. Welche Reihenfolge hält die meisten Zeitfenster ein, nicht die kürzeste Runde?",
          "world.travelTimeMin(edgeId) ist die Wahrheit über eine Kante in diesem Moment. Das Tempolimit ist es nicht.",
        ],
      },
      replan: {
        when: "Jedes Mal, wenn im Laufe des Tages ein Ereignis eintritt.",
        receives: "Das Ereignis, der aktuelle Plan und die aktuelle Welt.",
        returns: "null, um weiterzumachen, oder ein Plan mit neuen Zuweisungen oder Routen nur für die Lkw, die Sie ändern.",
        stub: "Gibt immer null zurück: Lieferwagen stauen sich vor gesperrten Brücken, späte Bestellungen werden nie abgeholt, ein liegengebliebener Lieferwagen behält seine Pakete.",
        prompts: [
          "Welche Lkw betrifft dieses Ereignis tatsächlich? Die meisten Ereignisse betreffen keinen.",
          "Führt der restliche Weg eines betroffenen Lkw wirklich über die verlangsamten oder gesperrten Kanten, oder kommt er nur in der Nähe vorbei?",
          "Reicht eine neue Route, oder sollten Lieferungen auf einen anderen Lkw wechseln? Bereits geladene Pakete können den Lkw nicht wechseln.",
        ],
      },
    },
  },
  rules: {
    title: "Regeln",
    rules: [
      "Bearbeiten Sie nichts außerhalb von src/planner/. Die Bewertung lässt Ihren Planer gegen den ursprünglichen Simulator und die ursprünglichen Daten laufen, daher werden Änderungen an anderer Stelle verworfen.",
      "Sie dürfen in src/planner/ Dateien hinzufügen.",
      "Sie dürfen diese Abhängigkeiten hinzufügen und keine anderen: lodash, heap-js, tinyqueue.",
      "Halten Sie npm test grün. Die Bewertung lehnt eine rote Testsuite ab.",
    ],
  },
  ai: {
    title: "KI nutzen",
    text: "Nutzen Sie sie. Lassen Sie sich den Simulator erklären, Ansätze vorschlagen und Ihren Code prüfen. Kopieren Sie nicht den Auftrag hinein, um dann abzugeben, was zurückkommt. In Ihrem Video erklären Sie jede Entscheidung, und eine Entscheidung, die Sie nicht selbst getroffen haben, können Sie nicht erklären.",
  },
  submission: {
    intro:
      "Zwei Links. Ihr Repository, denn Ihr GitHub ist Ihr Portfolio und dieses Projekt gehört dorthin. Und ein zweiminütiges Video, in dem Sie über das Projekt sprechen, denn so werden Sie auch in einem Vorstellungsgespräch darüber sprechen.",
    repoTitle: "Ihr Repository",
    repoSteps: [
      "Stellen Sie sicher, dass npm test und npm run check erfolgreich durchlaufen.",
      "Schreiben Sie im README einen Abschnitt mit dem Titel My approach: fünf bis zehn Sätze dazu, was Sie für assign, route und replan getan haben und was Sie als Nächstes tun würden.",
      "Pushen Sie in ein öffentliches Repository in Ihrem eigenen GitHub-Konto.",
      "Kopieren Sie die URL.",
    ],
    repoNote:
      "Das ist der Fork, den Sie in Abschnitt 3 angelegt haben. Prüfen Sie, dass er öffentlich ist, pushen Sie Ihren neuesten Stand und geben Sie seine URL ab.",
    videoTitle: "Ihr Video",
    videoRequirements: [
      "Zwei Minuten, plus oder minus 20 Sekunden.",
      "Sie selbst zumindest zeitweise vor der Kamera; den Rest kann Ihr Bildschirm zeigen.",
      "Keine Folien nötig.",
      "Pausen nicht herausgeschnitten. Wir bewerten keinen Feinschliff.",
    ],
    videoPromptsTitle: "Was Sie ansprechen sollten",
    videoPrompts: [
      "Worin das Problem bestand, in einem Satz.",
      "Welchen Ansatz Sie für die Routenplanung gewählt haben und warum, mit Bezug auf Aufgabe 1.",
      "Was Sie getan haben, als eine Straße gesperrt wurde oder eine Bestellung zu spät kam.",
      "Was Sie mit einer weiteren Woche verbessern würden.",
    ],
    videoHosting:
      "Laden Sie es auf Google Drive hoch, stellen Sie die Freigabe auf „Jeder, der über den Link verfügt“ und geben Sie diesen Link ab.",
    assessment: {
      title: "Wie bewertet wird",
      project:
        "Projekt: bewertet danach, ob die Anforderungen des Auftrags erfüllt sind, und nach den Designentscheidungen, wobei die Szenario-Ergebnisse als Beleg dienen, nicht als ganze Note.",
      video: "Video: bewertet danach, wie klar Sie die technischen Details erklären, wie prägnant Sie sind und wie Sie sich präsentieren.",
      criteria: "Die Kriterien legen die Betriebsleiter des Partners fest.",
      line: "Niemand wird von der Teilnahme ausgeschlossen. Nicht alle bestehen.",
    },
    form: {
      repoLabel: "Repository-URL",
      repoPlaceholder: "https://github.com/you/your-repo",
      videoLabel: "Video-URL",
      videoPlaceholder: "https://drive.google.com/…",
      ownWork: "Dies ist meine eigene Arbeit, und ich kann jeden Teil davon erklären",
      submit: "Abgeben",
      deadlinePrefix: "Abgabefrist",
      countdownTemplate: "Noch {hours} Stunden",
      closedTemplate: "Die Abgabe wurde am {date} geschlossen",
      errors: {
        repoPattern: "Geben Sie die URL eines GitHub-Repositorys im Format https://github.com/owner/repo ein.",
        repoIsStarter: "Das ist der OMO-Starter selbst. Geben Sie Ihr eigenes Repository ab.",
        repoUnreachable:
          "GitHub kann dieses Repository nicht finden. Prüfen Sie die URL und stellen Sie sicher, dass das Repository öffentlich ist.",
        videoPattern: "Geben Sie einen Google-Drive-Link ein, der mit https://drive.google.com/ beginnt.",
        ownWork: "Bestätigen Sie vor der Abgabe, dass es Ihre eigene Arbeit ist.",
        saveFailed: "Ihre Abgabe wurde nicht gespeichert. Prüfen Sie Ihre Verbindung und versuchen Sie es erneut.",
      },
      successTitle: "Eingereicht",
      successBody:
        "Wir bewerten Ihre Arbeit anhand aller fünf Szenarien und zwei weiterer, verdeckter Szenarien. Sie erhalten innerhalb von {n} Tagen eine Rückmeldung.",
      resubmitNote:
        "Eine erneute Abgabe vor der Frist ersetzt diese Abgabe. Sobald OMO mit der Bewertung beginnt, sind die Links endgültig.",
      feedbackTitle: "Rückmeldung von OMO",
      scoreTemplate: "Punktzahl: {score}",
    },
  },
};
