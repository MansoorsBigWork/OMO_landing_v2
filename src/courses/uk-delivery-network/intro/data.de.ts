/* German text for the intro page. Structure (ids, answers, flashcards)
   comes from data.ts; options are in the English order. */

import type { IntroText } from "./data";

export const de: IntroText = {
  glossary: {
    "fulfilment-centre": {
      front: "Fulfillment-Center",
      inline: "Fulfillment-Center",
      back: "Das Lager des Händlers, in dem die Ware gelagert und Bestellungen kommissioniert, verpackt und etikettiert werden. Es gehört nicht zum Netzwerk des Paketdienstes.",
    },
    depot: {
      front: "Depot",
      inline: "Depot",
      back: "Das lokale Gebäude eines Paketdienstes. Hier gelangen Pakete ins Netzwerk (Einspeisung) und verlassen es wieder (Zustellung).",
    },
    hub: {
      front: "Hub",
      inline: "Hub",
      back: "Ein großes automatisiertes Sortierzentrum, meist in den Midlands, das Lkw aus allen Depots empfängt und die Pakete über Nacht nach Zieldepot sortiert.",
    },
    linehaul: {
      front: "Hauptlauf (Linehaul)",
      inline: "Hauptlauf",
      back: "Die geplanten Lkw-Fahrten zwischen Depots und Hubs. Auch Trunking genannt. Die günstigste Etappe pro Paket.",
    },
    "last-mile": {
      front: "Letzte Meile",
      inline: "letzte Meile",
      back: "Die letzte Etappe vom lokalen Depot bis zur Adresse des Empfängers. Nicht wörtlich eine Meile. Die teuerste Etappe pro Paket.",
    },
    "cut-off": {
      front: "Bestellschluss (Cut-off)",
      inline: "Bestellschluss",
      back: "Der späteste Zeitpunkt, zu dem eine Bestellung aufgegeben werden kann und trotzdem für einen bestimmten Liefertag zugesagt wird. Der Händler legt ihn anhand der Abholzeit des Paketdienstes fest.",
    },
    "service-level": {
      front: "Servicelevel",
      inline: "Servicelevel",
      back: "Das Lieferversprechen eines Pakets: nächster Tag, 48 Stunden, Zeitfenster und so weiter. Es bestimmt, wie das Paket bei jeder Sortierung priorisiert wird.",
    },
    wms: {
      front: "WMS",
      inline: "WMS",
      back: "Warehouse-Management-System, also Lagerverwaltungssystem. Die Software, die die Lagerplätze kennt und aus einer Bestellung einen Kommissionierauftrag macht.",
    },
    "pick-path": {
      front: "Kommissionierweg",
      inline: "Kommissionierweg",
      back: "Der Weg durch das Lager, dem ein Kommissionierer folgt, um eine Gruppe von Bestellungen mit möglichst wenig Laufweg einzusammeln.",
    },
    "first-mile": {
      front: "Erste Meile",
      inline: "erste Meile",
      back: "Die Abholung beim Händler und der Transport zum lokalen Depot des Paketdienstes.",
    },
    induction: {
      front: "Einspeisung",
      inline: "Einspeisung",
      back: "Der erste Scan im Netzwerk des Paketdienstes, meist verbunden mit automatischem Wiegen und Vermessen.",
    },
    exceptions: {
      front: "Ausnahmen",
      inline: "Ausnahmen",
      back: "Pakete, die eine Prüfung nicht bestehen: unlesbares Etikett, falsches Gewicht, beschädigt, verboten. Sie werden vom Band genommen und von einem Menschen bearbeitet.",
    },
    wave: {
      front: "Sortierwelle",
      inline: "Welle",
      back: "Ein festes Zeitfenster, in dem der Hub Pakete für eine Gruppe von Zielen sortiert. Wer die Welle verpasst, verpasst den Tag.",
    },
    trunk: {
      front: "Hauptlauffahrt",
      inline: "Hauptlauffahrt",
      back: "Eine einzelne Fahrt im Hauptlauf, zum Beispiel „die Fahrt um 23:40 Uhr nach Rugby“.",
    },
    "tilt-tray": {
      front: "Kippschalensorter",
      inline: "Kippschalensorter",
      back: "Ein Kreislauf kleiner Schalen, die je ein Paket tragen und kippen, um es in die richtige Rutsche fallen zu lassen. Sortiert Tausende Pakete pro Stunde.",
    },
    "sort-wave": {
      front: "Sortierwelle",
      inline: "Sortierwelle",
      back: "Ein festes Zeitfenster, in dem der Hub Pakete für eine Gruppe von Zielen sortiert. Wer die Welle verpasst, verpasst den Tag.",
    },
    chute: {
      front: "Rutsche",
      inline: "Rutsche",
      back: "Der Ausgang eines Sorters für ein Ziel. Die Pakete rutschen hinunter in einen Rollbehälter oder Sack.",
    },
    route: {
      front: "Tour",
      inline: "Tour",
      back: "Die Stopps eines Fahrers für einen Tag in einem festen geografischen Gebiet.",
    },
    sequencing: {
      front: "Sequenzierung",
      inline: "Sequenzierung",
      back: "Die Stopps einer Tour so ordnen, dass der Transporter mit dem letzten Stopp zuerst beladen wird und der Fahrer nie nach einem Paket suchen muss.",
    },
    "stem-time": {
      front: "Anfahrtszeit (Stem Time)",
      inline: "Anfahrtszeit",
      back: "Die Fahrzeit vom Depot zum ersten Stopp und vom letzten Stopp zurück. Reine Kosten: In dieser Zeit wird nichts zugestellt.",
    },
    "first-attempt-rate": {
      front: "Erstzustellquote",
      inline: "Erstzustellquote",
      back: "Der Anteil der Zustellungen, die beim ersten Versuch gelingen. Die wichtigste Kennzahl der letzten Meile.",
    },
    "proof-of-delivery": {
      front: "Zustellnachweis",
      inline: "Zustellnachweis",
      back: "Der Scan, die Unterschrift oder das Foto, das die Reise des Pakets abschließt und die Uhr für das Servicelevel anhält.",
    },
  },

  sections: {
    "a-country-that-moves-parcels": {
      heading: "Jeden Tag bewegt das Vereinigte Königreich rund 11 Millionen Pakete, die Sie nie sehen",
      body: [
        "Im vergangenen Jahr haben Menschen im Vereinigten Königreich rund 4,2 Milliarden Pakete verschickt und empfangen. Das sind etwa 11,5 Millionen am Tag, jeden Tag, auch sonntags. Fast alle bleiben für die Besteller unsichtbar, bis sie vor der Haustür liegen.",
        "Hinter diesem Moment steht ein physisches Netzwerk: {{term:fulfilment-centre:Fulfillment-Center}}, in denen Waren gelagert werden, {{term:depot:Depots}}, in denen Pakete ins System gelangen und es wieder verlassen, {{term:hub:Hubs}}, in denen sie in großem Maßstab sortiert werden, Lkw im {{term:linehaul:Hauptlauf}}, die sie über Nacht zwischen Städten transportieren, und die Transporter der {{term:last-mile:letzten Meile}}, die die Arbeit zu Ende bringen.",
        "In den nächsten Minuten verfolgen Sie ein Paket durch dieses Netzwerk. Danach machen Sie sich daran, den Teil zu verbessern, der am meisten kostet.",
      ],
      question: {
        prompt: "Wie viele Pakete werden im Vereinigten Königreich an einem typischen Tag bearbeitet?",
        options: ["Etwa 1 Million", "Etwa 4 Millionen", "Etwa 11 Millionen", "Etwa 40 Millionen"],
        explanation:
          "Rund 4,2 Milliarden pro Jahr, also etwa 11,5 Millionen pro Tag. Die Mengen wachsen weiter, am schnellsten die Importe von ausländischen Online-Marktplätzen.",
      },
    },
    "the-order": {
      heading: "Dienstag, 21:14 Uhr. Amira klickt auf „Bestellen“",
      body: [
        "Amira wohnt in Sheffield. Sie bestellt ein Paar Sneaker bei Northline Outfitters, einem Onlinehändler mit einem einzigen Lager in Milton Keynes, 210 Kilometer weiter südlich. Die Website verspricht Lieferung am nächsten Tag, weil sie vor dem {{term:cut-off:Bestellschluss}} um 22:00 Uhr bestellt hat.",
        "Physisch hat sich noch nichts bewegt. Bewegt haben sich Daten: ihre Adresse, der Artikel, das gewählte Servicelevel und ein Lieferversprechen, das der Händler nun im Namen von Kestrel Parcels gegeben hat. Kestrel hat das Paket noch nicht gesehen und schuldet ihr bereits ein Lieferfenster.",
        "Bevor irgendetwas anderes passiert, prüft das System des Händlers die Adresse. Etwa jede fünfte beim Bezahlen eingegebene Adresse enthält einen Fehler. Eine falsche Postleitzahl wird hier drei Tage später zu einer fehlgeschlagenen Zustellung.",
      ],
      question: {
        prompt: "Was ist bereits passiert, wenn Amira die Bestellbestätigung sieht?",
        options: [
          "Ihre Sneaker wurden aus dem Regal kommissioniert",
          "Ein Lieferversprechen wurde gegeben und ihre Adresse wurde geprüft",
          "Ihrer Straße wurde ein Transporter zugewiesen",
          "Das Paket wurde in das Netzwerk von Kestrel eingescannt",
        ],
        explanation:
          "Bewegt haben sich nur Daten. Kommissionierung, Scan und Transporter kommen später. Aber das Versprechen und das Risiko einer falschen Adresse stehen bereits fest.",
      },
    },
    "pick-pack-label": {
      heading: "Milton Keynes, 21:15 Uhr. Die Bestellung kommt im Lager an",
      body: [
        "Die Bestellung erreicht das {{term:wms:WMS}} von Northline. Sie wird mit Hunderten anderen für dieselbe Region gebündelt und einem Kommissionierer als Weg durch die Regale übergeben: Gang, Feld, Fach, Behälter.",
        "Die Sneaker werden kommissioniert, gescannt, verpackt und gewogen. Ein Etikett wird gedruckt, mit einem Barcode, der die Ziel-Postleitzahl, das Servicelevel und eine eindeutige Sendungsnummer enthält. Dieser Barcode ist für den Rest der Reise die Identität des Pakets. Jede Maschine und jeder Fahrer wird ihn lesen.",
        "Am nächsten Tag um 18:00 Uhr stehen Tausende etikettierte Pakete auf Paletten und in Rollbehältern an der Laderampe, grob nach Paketdienst und Service sortiert. Der Abholtransporter von Kestrel wird erwartet.",
      ],
      question: {
        prompt: "Was macht der Barcode auf dem Etikett eigentlich?",
        options: [
          "Er sagt dem Kunden, wann das Paket ankommt",
          "Er enthält Ziel und Service, damit jeder Scanpunkt das Paket ohne menschliche Entscheidung weiterleiten kann",
          "Er beweist, dass der Händler bezahlt wurde",
          "Er speichert das Gewicht des Pakets",
        ],
        explanation:
          "Der Barcode ist die Arbeitsanweisung des Pakets. Sorter, Scanner und Fahrer lesen ihn; im Hub liest niemand das Adressetikett mit dem Auge.",
      },
    },
    "into-the-network": {
      heading: "Abholung und Einspeisung",
      body: [
        "Um 18:10 Uhr verlässt ein Abholtransporter von Kestrel Northline mit 640 Paketen und fährt zum Kestrel-Depot in Milton Keynes. Das ist die {{term:first-mile:erste Meile}}.",
        "Im Depot wird jedes Paket {{term:induction:eingespeist}}: gescannt und dann durch eine Mess- und Wiegestation geführt. Hat der Händler 1,2 kg angegeben und die Waage zeigt 2,6 kg, stuft Kestrel das Paket neu ein und berechnet die Differenz. Pakete mit unlesbaren Etiketten kommen an einen Klärplatz für Ausnahmen.",
        "Jetzt wird das Paket nach Ziel-Postleitzahlbereich und Service sortiert. Pakete für den nächsten Tag in den Norden kommen in Rollbehälter, die heute Nacht zum nationalen Hub fahren. Alles für die Umgebung bleibt hier.",
      ],
      question: {
        prompt: "Warum wiegt und misst das Depot ein Paket, das der Händler schon gewogen hat?",
        options: [
          "Um zu prüfen, dass der Händler nicht gelogen hat, und korrekt nach Größe abzurechnen",
          "Um zu entscheiden, in welchen Transporter es kommt",
          "Weil das Gesetz es verlangt",
          "Um ein zweites Etikett zu drucken",
        ],
        explanation:
          "Paketdienste berechnen nach Gewicht und Volumen. Bei der Einspeisung gleicht das Netzwerk das angegebene Paket mit dem tatsächlichen ab.",
      },
    },
    "the-trunk": {
      heading: "23:40 Uhr. Im Dunkeln die M1 hinauf",
      body: [
        "Ein Sattelzug verlässt das Depot in Milton Keynes mit rund 4.000 Paketen, die meisten für Nordengland und Schottland. Er ist eine von Dutzenden Fahrten im {{term:linehaul:Hauptlauf}}, die Kestrel jede Nacht durchführt. Der Hauptlauf ist pro Paket der günstigste Teil der Reise, weil sich die Kosten für einen Lkw und einen Fahrer auf Tausende Sendungen verteilen.",
        "Er fährt zum nationalen Hub von Kestrel bei Rugby, etwa 90 Kilometer entfernt. Fast alle landesweiten Paketdienste haben ihren Hub aus demselben Grund in den Midlands: Rund 90 Prozent der britischen Bevölkerung sind von dort in höchstens vier Stunden Fahrt erreichbar.",
        "Timing ist alles. Der Hub arbeitet nach einem Wellenplan. Ein Lkw, der 40 Minuten zu spät kommt, kann die Sortierwelle für seine Region verpassen, und dann verpasst jedes Paket an Bord die Zustellung am nächsten Tag.",
      ],
      question: {
        prompt: "Warum ist der mittlere Teil der Reise pro Paket der günstigste?",
        options: [
          "Treibstoff ist nachts billiger",
          "Ein Fahrzeug und ein Fahrer bedienen Tausende Pakete gleichzeitig",
          "Autobahnen sind kostenlos",
          "Pakete sind nach der Sortierung leichter",
        ],
        explanation:
          "Der Hauptlauf bündelt. Die letzte Meile macht das Gegenteil: ein Fahrer, ein Transporter, und jeder Stopp ist eine andere Adresse.",
      },
    },
    "the-hub": {
      heading: "01:10 Uhr. Zwölftausend Pakete pro Stunde",
      body: [
        "Im Hub werden die Pakete auf Förderbänder gekippt, und Kameras lesen jeden Barcode von sechs Seiten. Jedes Paket kommt auf einen {{term:tilt-tray:Kippschalensorter}}, einen Kreislauf kleiner Schalen, der im Schritttempo läuft, und wird in die Rutsche seines Zieldepots befördert. Amiras Sneaker fallen in die Rutsche mit der Aufschrift S, für Sheffield.",
        "Ein Hub wie dieser bearbeitet pro Nacht Hunderttausende Pakete mit einigen Hundert Beschäftigten. Zwischen dem Abkippen und dem Ausgangsbehälter fasst fast niemand ein Paket an.",
        "Um 03:30 Uhr ist der Rollbehälter für Sheffield verplombt und auf einem zweiten Lkw in Richtung Norden unterwegs.",
      ],
      question: {
        prompt: "Wer entscheidet im Hub, in welche Rutsche Amiras Paket kommt?",
        options: [
          "Ein Schichtleiter, der die Adresse liest",
          "Der Fahrer des ankommenden Lkw",
          "Eine Kamera, die den Barcode liest, und eine Routingtabelle",
          "Der Händler, als er das Etikett gedruckt hat",
        ],
        explanation:
          "Das Etikett kodiert das Ziel; die Routingtabelle des Hubs ordnet Postleitzahlbereiche den Rutschen zu. Bei einem einwandfreien Paket ist keine menschliche Entscheidung nötig.",
      },
    },
    "the-last-mile": {
      heading: "06:45 Uhr. Depot Sheffield. Der teure Teil beginnt",
      body: [
        "Die Hauptlauffahrt kommt im Kestrel-Depot Sheffield an. Die Pakete werden eingescannt, nach {{term:route:Zustelltouren}} sortiert und so {{term:sequencing:sequenziert}}, dass jeder Transporter in umgekehrter Reihenfolge beladen wird: der letzte Stopp hinten, der erste Stopp an der Tür. Ein Fahrer hat typischerweise 120 bis 180 Stopps.",
        "Das ist die {{term:last-mile:letzte Meile}}, und hier fließt das Geld hin. Je nach Netzwerk entfallen auf sie zwischen 40 und 55 Prozent der Gesamtkosten für den Transport eines Pakets, denn die Effizienz des Lkw ist weg: ein Fahrer, ein Transporter, eine Adresse nach der anderen, dazu Verkehr, Parkplatzsuche, Treppen und Menschen, die nicht zu Hause sind.",
        "Um 14:52 Uhr erreicht der Transporter Amiras Straße. Sie ist nicht da. Der Fahrer gibt das Paket bei einem Nachbarn ab, fotografiert die Haustür und die Übergabe, und die App schickt Amira eine Nachricht. Erfolg beim ersten Versuch. Wäre die Zustellung gescheitert, hätte das Paket Kestrel rund 13 £ mehr gekostet, und Amiras Meinung über Northline wäre gesunken, nicht die über Kestrel.",
      ],
      question: {
        prompt: "Welchen Anteil an den Gesamtkosten eines Pakets hat ungefähr die letzte Meile?",
        options: ["5 bis 10 Prozent", "15 bis 25 Prozent", "40 bis 55 Prozent", "80 bis 90 Prozent"],
        explanation:
          "Die Schätzungen reichen von etwa 41 bis 53 Prozent. Jede Verbesserung, die sich in diesem OMOship lohnt, liegt hier.",
      },
    },
    "what-you-will-fix": {
      heading: "Jetzt kennen Sie das Netzwerk. Hier ist das Problem",
      body: [
        "Das Kestrel-Depot in Sheffield verfehlt sein Servicelevel für die Zustellung am nächsten Tag. Es sollte 97 Prozent der Pakete für den nächsten Tag pünktlich zustellen. Im letzten Monat waren es 91,4 Prozent. Der Depotleiter hält es für ein Problem der Fahrer. Der Regionaldirektor hält es für ein Routingproblem. Niemand hat sich die Daten richtig angesehen.",
        "Sie erhalten die Betriebsdaten des Depots für eine Woche und einen Auftrag vom Operations-Team. Sie finden heraus, wo die Zeit verloren geht, und entwickeln dann eine Lösung, die Sie empfehlen.",
        "Alles, was Sie gerade durchgescrollt haben, ist die Karte. Ab jetzt arbeiten Sie an einem einzigen Feld davon.",
      ],
    },
  },

  closingStats: [
    { value: "4,2 Mrd.", label: "Pakete pro Jahr" },
    { value: "~4,7 Mio.", label: "zugelassene Transporter in Großbritannien" },
    { value: "78 %", label: "der Empfänger sind mit Paketdiensten zufrieden" },
    { value: "40 bis 55 %", label: "der Kosten auf der letzten Meile" },
  ],

  copy: {
    pageTitle: "So funktioniert das britische Zustellnetz",
    railLabel: "Abschnitte der Einführung",
    stageLabel:
      "Animierte Karte des Vereinigten Königreichs, die ein Paket verfolgt: von einer Bestellung in Sheffield nach Süden zu einem Lager in Milton Keynes, durch Depots, eine Nachtfahrt im Hauptlauf und den nationalen Hub und zurück zu einer Haustür in Sheffield.",
    questionLabel: "Frage {n}",
    optionLetters: ["A", "B", "C", "D"],
    flashcardsLabel: "Begriffe aus diesem Abschnitt",
    flashcardHint: "Wählen Sie eine Karte aus, um sie umzudrehen",
    startButton: "Nächste Aufgabe starten",
    startDisabled: "Beantworten Sie die restlichen Fragen, um fortzufahren",
    remainingTemplate: "noch {count} offen",
    correctLabel: "Richtig.",
    incorrectLabel: "Nicht ganz.",
  },

  stage: {
    events: [
      { title: "Bestellung aufgegeben", body: "Northline Outfitters, 1 Artikel, Lieferung am nächsten Tag" },
      { title: "Bestellung eingegangen", body: "Fulfillment-Center Milton Keynes" },
      { title: "Kommissioniert und verpackt", body: "Etikett gedruckt, 1,2 kg angegeben" },
      { title: "Abgeholt", body: "640 Pakete, Kestrel-Depot MK" },
      { title: "Neu eingestuft", body: "Waage zeigt 2,6 kg, berechnet mit 2,6 kg" },
      { title: "Hauptlauf gestartet", body: "MK zum nationalen Hub, 4.000 Pakete" },
      { title: "Sortiert", body: "Rutsche S, Behälter für Sheffield verplombt" },
      { title: "In Zustellung", body: "Tour R5, Stopp 41 von 142" },
      { title: "Zugestellt", body: "Beim Nachbarn abgegeben, Foto gemacht" },
    ],
    stats: [
      { value: "4.000", label: "Pakete in der Nachtfahrt" },
      { value: "2,6 kg", label: "berechnet, 1,2 kg angegeben" },
      { value: "12.000 / h", label: "sortiert im nationalen Hub" },
      { value: "142", label: "Stopps auf Tour R5" },
    ],
  },
};
