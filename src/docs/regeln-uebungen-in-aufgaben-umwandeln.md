# Bisherige Übungen in Aufgaben umwandeln

Stand: 2026-11-11. Mit der Lehrkraft vereinbart, gilt für alle Einheiten.

## Regeln

1. **Grundsatz:** Jede bisherige Übung eines Lernpakets wird eine eigene Aufgabe im selben Lernpaket, mit der Übung als einzigem Element.
2. **Einstellungen:** Neue Aufgaben starten mit Niveau „GE" und „Pflicht". Sie behalten ihre bisherige Reihenfolge und stehen hinter den schon vorhandenen Aufgaben.
3. **Titel:** Steht im Aufgabentext eine Überschrift, wird sie der Titel. Sonst ein kurzer Titel, der sagt, was die Schüler tun. Die Lehrkraft bekommt die Titelliste vor der Umwandlung zur Durchsicht.
4. **Offene Aufgaben:** Übernommen wird die freigegebene fertige Fassung. Der ursprüngliche Auftrag an die KI („Prompt für die KI …") bleibt nur als Hintergrund erhalten.
5. **Varianten:** Eine Übung mit mehreren Varianten wird eine Aufgabe mit einem Element je Variante und der Auswahl „1 von N".
6. **Alte Übung:** Sie wird ausgeblendet, nicht gelöscht, bis die Lehrkraft die Umwandlung geprüft hat. Schüler und Export dürfen sie nicht doppelt bekommen.

## Zusammenfassen zu einer Aufgabe mit mehreren Elementen

Zusammengefasst wird nur innerhalb eines Lernpakets und nur in zwei Fällen:

- **Deutlich:** Die Übungen arbeiten mit denselben Inhalten oder demselben Material.
- **Naheliegend:** Die Übungen bauen unmittelbar aufeinander auf (erst der Einstieg, dann die Anwendung zum selben Gegenstand).

Nicht zusammengefasst wird:

- **KI-Tutor-Aufgaben:** Jedes Gespräch bleibt eine eigene Aufgabe.
- **Übungen mit eigenem Material:** Auch wenn sie didaktisch aufeinander aufbauen.
- **Ähnlich klingende Übungen ohne gemeinsame Inhalte:** Das können Alternativen sein, keine Schritte.
- **Gleiches Format allein:** Reicht nicht als Grund.

Folgen beim Zusammenfassen:

- Niveau und Pflicht oder freiwillig gelten für alle Elemente gemeinsam.
- Die Zufallsauswahl gilt für die ganze Aufgabe. Hat eine zusammengefasste Übung Varianten, wird nur eine Variante übernommen.

Der Lehrkraft gemeldet, nicht selbst entschieden, werden:

- Texte, die auf eine frühere Übung verweisen („vorhin hast du …"), wenn diese im Lernpaket fehlt.
- Übungen, die eher Material zu einer anderen Übung sind als eine eigene Aufgabe.

## Technische Zuordnung (so umgesetzt bei Kurzgeschichten)

- Offene Aufgabe → Element „offen" mit dem freigegebenen Fragment. Der Auftragstext (description) bleibt nur an der ausgeblendeten Übung.
- KI-Tutor → Element „brian": instruction → Anweisung für Lernende, system_prompt → interne Anweisung. Fehlt der Dialogname, wird der Aufgabentitel eingesetzt.
- Alle anderen Formate → Element „katalog" mit derselben Aktivität. Der Inhalt liegt oft nicht an der Übung, sondern an ihren Varianten (MasterAufgabe).
- Ausblenden = sync_status 'to_delete' an der Übung. Die Varianten bleiben unverändert. Rückgängig: sync_status wieder auf den alten Wert setzen und die neue Aufgabe löschen.
- Zusatzfelder an Elementen (z. B. ein Verweis auf die alte Übung) werden beim Speichern verworfen. Die Zuordnung alt → neu steht deshalb nur in diesem Dokument.

## Einheit Kurzgeschichten (umgewandelt am 2026-11-11)

Die 40 Übungen (Kennungen unten) sind ausgeblendet, vorher sync_status 'new'. Die 36 neuen Aufgaben sind Entwürfe. Bei 10 KI-Tutor-Elementen fehlte schon vorher die Abschlussregel: 2f486, 928a1, 8de87, 0fce0, f1d71, 1bcd9, d112c, 61726, 2552f, cc78b. Sie wurde am 2026-11-11 in den neuen Aufgaben ergänzt, abgeleitet aus dem Abschluss, den die interne Anweisung des jeweiligen Gesprächs schon beschreibt.

Aus 40 Übungen werden 36 Aufgaben. Kennungen = letzte fünf Zeichen der Übung. „(?)" = Titel nur aus dem Textanfang abgeleitet, unsicher.

### Zusammengefasst

| Lernpaket | Übungen | Titel |
|---|---|---|
| Thema und Aussageabsicht | ee4a4 + 542d0 (nur eine Variante) + 1e88d | Die großen Lebensthemen kennenlernen |
| Handlung und Konflikt | acf04 + fd6fd | Erzählbausteine zuordnen und den zentralen bestimmen |
| Analyseteil | 55b5d + 1e943 | Den Hauptteil Schritt für Schritt aufbauen |

### Einzeln

| Übung | Lernpaket | Titel |
|---|---|---|
| 8cbcd | Merkmale benennen | Wahr oder falsch? Fehlersuche zu den Merkmalen |
| ff720 | Merkmale benennen | Beschreibungen den Merkmalen zuordnen |
| 274b5 | Merkmale benennen | Strukturmerkmale treffend beschreiben (1 von 3) |
| f856a | Merkmale benennen | Lernzettel: Merkmale einer Kurzgeschichte |
| 4195f | Merkmale nachweisen | Prüffragen den Merkmalen zuordnen |
| d6af9 | Merkmale nachweisen | Merkmale in Textpassagen erkennen (1 von 3) |
| 3ab6a | Merkmale nachweisen | Das dominierende Merkmal bestimmen (1 von 3) |
| 5fd91 | Merkmale nachweisen | Textbelege markieren: Wo steckt das Merkmal? |
| 048c3 | Erzählperspektive | Erzählperspektive im Lückentext ergänzen (1 von 3) |
| 048c4 | Erzählperspektive | Textproben-Detektiv: Welcher Erzähler spricht? |
| cc78b | Erzählperspektive | Die Sprungbrett-Szene aus anderer Perspektive erzählen |
| d8551 | Sprachliche Mittel | Stilmittel und Beispiele zuordnen |
| a7498 | Sprachliche Mittel | Der Stiftkasten: Textstellen markieren und einordnen |
| 2552f | Sprachliche Mittel | Flachbügeln: Wirkung durch Zerstören sichtbar machen |
| 42153 | Offener Schluss | Die interaktive Abzweigung: Wie geht es weiter? |
| 33141 | Offener Schluss | Ein offenes Ende deuten und begründen (?) |
| 61726 | Offener Schluss | „Das Fenster-Theater": Warum bleibt der Schluss offen? |
| d112c | Thema und Aussageabsicht | Perspektivwechsel: Werde selbst zum Autor |
| 6e15a | Thema und Aussageabsicht | „Das Brot": Vom Geschehen zum Thema |
| f1d71 | Symbolik | Der Symbol-Vergleichstest |
| fe0ab | Symbolik | Einen Gegenstand als Symbol deuten (?) |
| 64f00 | Symbolik | Literarische Symbole erkennen und deuten (?) |
| 1bcd9 | Symbolik | Erschaffe ein Symbol: Die Lücke im Text füllen |
| 76242 | Historischer Kontext | Handlung und Rahmenbedingungen zuordnen |
| 8de87 | Historischer Kontext | Gedankenexperiment: Zeitreise einer Alltagshandlung |
| 0fce0 | Historischer Kontext | „Das Brot": Das stumme Spiel um eine Scheibe Brot |
| 59b01 | Aufbau und Struktur | Den Aufbau einer Analyse üben |
| f072e | Aufbau und Struktur | Eine Beispielanalyse untersuchen: „Die Nachricht" (?) |
| 928a1 | Aufbau und Struktur | Den Aufbau einer Analyse erklären |
| 9398a | Einleitung und Inhaltsangabe | Eine Einleitung schreiben |
| 2f486 | Analyseteil | Behauptung, Beleg, Erklärung: Den Hauptteil üben |
| c50dd | Schlussteil | Den Schlussteil verfassen |
| 5e047 | Idee finden und planen | Die Schreibideen-Maschine |

### Offen

- **cc78b:** verweist auf einen „inneren Monolog" von vorhin, der unter den Übungen des Lernpakets nicht vorkommt.
- **f072e:** könnte Material zu 59b01 sein statt einer eigenen Aufgabe.

## Einheit Kreis und Körper (umgewandelt am 2026-11-11)

Die 64 Übungen (Kennungen unten) sind ausgeblendet, vorher sync_status 'new'. Aus 64 Übungen wurden 64 Aufgaben, alle Entwürfe mit „GE" und „Pflicht". Zusammengefasst wurde nichts, weil keine zwei Übungen dasselbe Material nutzen.

- **Offen, leer (10):** Zu diesen offenen Aufgaben gab es keine fertige Fassung. Angelegt als geplantes Element ohne Fragment; der Auftragstext steht als Aufgabenstellung an der Aufgabe und als Kurzbeschreibung am Element. Sie müssen in der Werkstatt gebaut werden.
- **KI-Tutor (15):** Allen fehlte die Abschlussregel. Sie wurde am 2026-11-11 in den neuen Aufgaben ergänzt, abgeleitet aus der Lösung in der internen Anweisung des jeweiligen Gesprächs. Fehlte der Dialogname, wurde der Titel eingesetzt.
- **261ce, Teil c):** Die hinterlegte Lösung (6 763,72 cm²) passt nicht zu d = 0,5 m (rechnerisch 7 853,98 cm²). Auf Wunsch der Lehrkraft am 2026-11-11 in der neuen Aufgabe auf 7 853,98 cm² korrigiert; die ausgeblendete Übung hat noch den alten Wert.
- **Nachgerechnet am 2026-11-11 (nur in den neuen Aufgaben geändert):** Volumen von Kugeln a) von 659,60 auf 659,58 cm³ korrigiert. Bei drei Zylinder-Aufgaben gelten jetzt beide Werte (mit und ohne Zwischenrunden), in Lösung und Abschlussregel: Volumen r = 4,8 cm (694,85 / 694,87 cm³), Oberfläche r = 2 cm (87,97 / 87,96 cm²), Oberfläche r = 3,5 cm (252,89 / 252,90 cm²). Bei „Oberfläche einer Kugel mit r = 3“ fehlte in der Aufgabe die Einheit: jetzt r = 3 cm in Titel, Aufgabentext und Abschlussregel.
- **Reihenfolge am 2026-11-11 neu geordnet (17 Lernpakete):** Die umgewandelten Aufgaben standen zunächst hinter den bisherigen. Jetzt gilt je Lernpaket: erst Begriffe und Aufbau, dann Herleitung, einfaches Rechnen, zuletzt Sachaufgaben. Beurteilt nach Titel und Aufgabenart, nicht nach jedem Inhalt. „Die Kugel beschriften“ ist von „Volumen der Kugel berechnen“ nach „Eigenschaften und Oberfläche der Kugel“ umgezogen. Die zwei gleichnamigen Aufgaben „Sachaufgabe zur Oberfläche einer Kugel“ heißen jetzt mit Zusatz „Erdoberfläche“ (Kugel-Paket 1) und „Anstrich mit Wandstärke“ (Kugel-Paket 3).
- **fbd00, am 2026-11-11 umgebaut:** Aus dem einen KI-Gespräch („Wichtiges notieren“) wurde die Aufgabe „Kreiszahl Pi und Umfangsformel verstehen“ mit vier Elementen: Infotext (Material), Lückentext, Herleitung ordnen (Sortierung), KI-Tutor (Pi erklären und Umfang für r = 5 cm berechnen). Der bisherige Infotext steht unverändert im ersten Element. Weiter Entwurf.
- **„Umfang berechnen“ (keine umgewandelte Übung), am 2026-11-11 umgebaut:** Der Buchauftrag (S. 93, Nr. 4 und 5) wurde eine Aufgabe mit vier Elementen: Musterbeispiel (Bildausschnitt), sechs Kreise (Bildausschnitt), Lückentext für die Ergebnisse zu Nr. 4, KI-Tutor für die Tabelle Nr. 5. Die Ausschnitte stammen aus der von der Lehrkraft hochgeladenen Buchseite und sind öffentlich gespeichert. Die Aufgabe war freigegeben und ist jetzt wieder Entwurf. In der Lösung korrigiert: Nr. 5 a) in m statt cm (wie im Buch), Nr. 4 d) 25,1 cm statt 25,12 cm.
- **Aufgabensequenzen ausgepackt am 2026-11-11:** Fünf Übungen im Format „Aufgabensequenz“ lagen als ein einziges Katalog-Element in der Aufgabe; die Werkstatt konnte dessen Schritte weder zeigen noch bearbeiten. Die inneren Schritte (Material, Freitextfrage) sind jetzt die Elemente der Aufgabe selbst, mit unveränderten Kennungen und Inhalten; der Sequenz-Auftragstext steht als Aufgabenstellung an der Aufgabe. Betroffen: 23ad6 (4 Elemente), 9ff11 (4), 310a5 (5), e81c3 (4), 495e6 (8). Regel für künftige Umwandlungen: Eine Übung im Format „Aufgabensequenz“ wird nie als Katalog-Element angelegt, sondern ausgepackt. e051f („Familie Meyer plant ihren Garten“) hatte keine Schritte, nur einen Auftragstext; sie wurde am 2026-11-11 neu aufgebaut: Ausgangslage (Text) und vier Freitextfragen mit KI-Rückmeldung, Lösungen neu berechnet (π ≈ 3,14 und π-Taste). Das Format „Aufgabensequenz“ ist seitdem in der Formatauswahl für Elemente nicht mehr wählbar (useAktivitaetenKatalog.auswahlListe).
- **23ad6, am 2026-11-11 neu aufgebaut:** Die vier Freitextfragen („Lies im Buch S. 92 …“) hatten keine Musterlösung und verwiesen nur ins Buch. Neu: „Durchmesser und Umfang: Die Kreiszahl π entdecken“ mit sieben Elementen nach Buch S. 92–93, Nr. 1 bis 3: sechs Freitextfragen mit KI-Rückmeldung und Musterlösung, dazu der Merkkasten als Text. Drei Fragen zeigen einen Bildausschnitt der Buchseite (Fahrrad-Messung, Fotos der Gegenstände, π-Taste), die Tabellen stehen als Text in der Aufgabenstellung, damit auch die KI die Werte kennt. Nr. 4 und 5 bleiben in „Umfang berechnen“. Weiter Entwurf.
- **23ad6, am 2026-11-11 ein zweites Mal umgebaut (ohne KI, wo es geht):** Die Lehrkraft will Freitext mit KI nur dort, wo wirklich begründet wird. Jetzt sieben Elemente: (1) offene Aufgabe „Durchmesser und Umfang messen“ mit beiden Bildausschnitten und Auswahlfeldern (frühere Schritte 1 und 3 zusammengelegt), (2) offene Aufgabe Fahrradreifen u : d mit drei Zahlenfeldern und anschließender Auswahlfrage, (3) offene Aufgabe Tabelle mit sechs Zahlenfeldern, (4) Begriffe zuordnen zu „doppelter/dreifacher Durchmesser“, (5) Freitextfrage mit KI nur noch für die Begründung der Proportionalität, (6) Merkkasten unverändert, (7) Miniquiz zur π-Taste (ohne Bild). Zahlenfelder gelten als richtig, wenn sie höchstens 0,05 vom genauen Quotienten abweichen (3,1 und 3,14 gelten beide). Der Lückentext wurde für die Rechenschritte nicht genommen, weil er nur mit Wortkasten arbeitet und die Ergebnisse dort schon stehen würden. Die offene Aufgabe (1) lädt die zwei Bilder über ihre öffentliche Adresse nach.
- **Regel Freitext mit KI (2026-11-11):** Vor einer Freitextfrage wird geprüft, ob ein Format reicht, das sich selbst prüft (Zuordnen, Miniquiz, Lückentext, Bildbeschriftung, Sortierung, offene Aufgabe mit Eingabefeldern). Freitext mit KI bleibt für Begründungen und Erklärungen in eigenen Worten.
- **Regel Freitextfrage (2026-11-11):** Eine Freitextfrage mit Texteingabe ist nur mit Musterlösung vollständig, bei „Musterlösung anzeigen“ wie bei „KI-Rückmeldung“. Ein Bild zur Frage liegt in `aufgabe.bild_url` und steht über der Aufgabenstellung.
- **91e4a:** Der eingebettete Inhalt war schon vorher defekt („???"). Als unvollständig angelegt.
- **6de22 und 495e6:** „Die Suppendose" kommt doppelt vor, als eigenes Gespräch und als erster Schritt von 495e6.
- **Varianten:** d22a0 und abf9a haben je zwei freigegebene Varianten (Variante 2 am Element).

| Übung | Lernpaket | Titel | Element |
|---|---|---|---|
| 23ad6 | Kreisumfang und Kreiszahl Pi | Kreisumfang berechnen (Buch S. 92–93) | katalog |
| fbd00 | Kreisumfang und Kreiszahl Pi | Kreiszahl Pi und Umfangsformel: Wichtiges notieren | brian |
| 8f429 | Kreisfläche berechnen | Herleitung der Flächenformel erklären (Buch S. 94) | offen, leer |
| af994 | Kreisfläche berechnen | Quiz: Flächeninhalt des Kreises | katalog |
| 91e4a | Kreisfläche berechnen | Kreisflächen berechnen (Buch S. 95, Nr. 5–8) | katalog |
| 74965 | Kreisfläche berechnen | Größter Kreis aus der Blechplatte | brian |
| 115ff | Kreisring, Kreisausschnitt und Kreisbogen | Kreisring, Kreisausschnitt und Kreisbogen berechnen | katalog |
| a9989 | Anwendungsaufgaben zu Kreis und Kreisformen | Lückentext: Begriffe und Formeln am Kreis | katalog |
| 737dc | Anwendungsaufgaben zu Kreis und Kreisformen | Kreise im Alltag: Planschbecken, Beet und Sitzplatz | katalog |
| e051f | Anwendungsaufgaben zu Kreis und Kreisformen | Familie Meyer plant ihren Garten | katalog |
| 084dc | Anwendungsaufgaben zu Kreis und Kreisformen | Pizzeria „Bella Torta“: Kreisausschnitte berechnen | offen, leer |
| 9ff11 | Einstieg Prismen | Umbauter Raum: Erster Überblick zu Prismen | katalog |
| 8f3dc | Aufbau und Netz von Prismen | Prismennetze konstruieren | offen, leer |
| 1b634 | Aufbau und Netz von Prismen | Körper benennen | katalog |
| be348 | Aufbau und Netz von Prismen | Körper und Körpernetze zuordnen | katalog |
| 8bac8 | Oberfläche von Prismen berechnen | Oberfläche von Prismen berechnen | offen, leer |
| 4358f | Volumen von Prismen berechnen | Volumen von Prismen berechnen | offen, leer |
| 7bc42 | Anwendungsaufgaben zu Prismen | Oberflächeninhalt eines Prismas am 3D-Modell | offen, leer |
| 4c94c | Anwendungsaufgaben zu Prismen | Volumen eines Bahndamms | offen, leer |
| 51f23 | Aufbau und Netz der quadratischen Pyramide | Netz der Pyramide beschriften | katalog |
| b7226 | Aufbau und Netz der quadratischen Pyramide | Aufbau und Netz der Pyramide begründen | katalog |
| a7829 | Aufbau und Netz der quadratischen Pyramide | Quiz: Aufbau der quadratischen Pyramide | katalog |
| d4696 | Aufbau und Netz der quadratischen Pyramide | Die quadratische Pyramide beschriften | katalog |
| 0e0e0 | Aufbau und Netz der quadratischen Pyramide | Begriffe zur Pyramide zuordnen | katalog |
| 3d132 | Oberfläche der quadratischen Pyramide berechnen | Pavillondach: Mantelfläche berechnen | brian |
| 284e2 | Oberfläche der quadratischen Pyramide berechnen | Aussagen und Rechnungen zur Oberfläche prüfen | katalog |
| 310a5 | Oberfläche der quadratischen Pyramide berechnen | Oberfläche der Pyramide berechnen | katalog |
| 366b1 | Oberfläche der quadratischen Pyramide berechnen | Quiz: Oberfläche der Pyramide | katalog |
| f4992 | Oberfläche der quadratischen Pyramide berechnen | Lückentext: Oberfläche der Pyramide | katalog |
| 1d5e0 | Oberfläche der quadratischen Pyramide berechnen | Fachbegriffe zur Oberfläche zuordnen | katalog |
| a2e50 | Volumen der quadratischen Pyramide berechnen | Fachbegriffe zum Volumen zuordnen | katalog |
| 101e4 | Volumen der quadratischen Pyramide berechnen | Rechenschritte zum Volumen ordnen | katalog |
| 1565e | Volumen der quadratischen Pyramide berechnen | Quiz: Volumen der Pyramide | katalog |
| e81c3 | Volumen der quadratischen Pyramide berechnen | Volumen der Pyramide berechnen | katalog |
| 8c743 | Volumen der quadratischen Pyramide berechnen | Eine eigene Pyramide entwerfen und berechnen | offen, leer |
| 012cc | Anwendungsaufgaben zur quadratischen Pyramide | Arbeitsschritte bei Sachaufgaben ordnen | katalog |
| 20567 | Anwendungsaufgaben zur quadratischen Pyramide | Lösungswege zu Anwendungsaufgaben beurteilen | katalog |
| 414bb | Anwendungsaufgaben zur quadratischen Pyramide | Das Pyramidenzelt | brian |
| ab785 | Aufbau und Netz des Zylinders | Das Netz des Zylinders zeichnen | offen, leer |
| a50e3 | Aufbau und Netz des Zylinders | Lückentext: Aufbau des Zylinders | katalog |
| 6efaf | Aufbau und Netz des Zylinders | Teilflächen des Zylindernetzes beschriften | katalog |
| 127e8 | Oberfläche des Zylinders berechnen | Quiz: Oberfläche des Zylinders | katalog |
| e893d | Oberfläche des Zylinders berechnen | Oberfläche berechnen (r = 3,5 cm, h = 8 cm) | brian |
| 5eeca | Oberfläche des Zylinders berechnen | Oberfläche berechnen (r = 2 cm, h = 5 cm) | brian |
| d5046 | Oberfläche des Zylinders berechnen | Rechenschritte zur Oberfläche ordnen | katalog |
| d6284 | Volumen des Zylinders berechnen | Quiz: Volumen des Zylinders | katalog |
| af2b8 | Volumen des Zylinders berechnen | Volumen berechnen (r = 4,8 cm, h = 9,6 cm) | brian |
| 2859e | Volumen des Zylinders berechnen | Volumen berechnen (r = 3,5 cm, h = 8 cm) | brian |
| af15b | Volumen des Zylinders berechnen | Rechenschritte zum Volumen ordnen | katalog |
| bb6f8 | Anwendungsaufgaben zum Zylinder | Der Getränkebecher | brian |
| 2237e | Anwendungsaufgaben zum Zylinder | Das Etikett der Pfirsichdose | brian |
| 6de22 | Anwendungsaufgaben zum Zylinder | Die Suppendose | brian |
| 495e6 | Anwendungsaufgaben zum Zylinder | Oberfläche, Mantel oder Volumen? Entscheiden | katalog |
| afe87 | Aufbau des Kegels | Schrägbild und Netz des Kegels beschriften | katalog |
| 514e8 | Mantelfläche und Oberfläche des Kegels | Oberfläche mit dem Online-Rechner berechnen | offen, leer |
| d22a0 | Mantelfläche und Oberfläche des Kegels | Rechenschritte zum Mantel ordnen (1 von 2) | katalog |
| b6210 | Volumen des Kegels berechnen | Volumen eines Kegels berechnen | offen |
| abf9a | Volumen des Kegels berechnen | Rechenschritte zum Volumen ordnen (1 von 2) | katalog |
| cbc8c | Anwendungsaufgaben zum Kegel | Der Sandhaufen: Lösungsschritte ordnen | katalog |
| 261ce | Eigenschaften und Oberfläche der Kugel | Oberfläche von Kugeln berechnen (a–c) | brian |
| 7110b | Eigenschaften und Oberfläche der Kugel | Oberfläche einer Kugel mit r = 3 | brian |
| 5ae36 | Volumen der Kugel berechnen | Die Kugel beschriften | katalog |
| 6122a | Volumen der Kugel berechnen | Volumen von Kugeln berechnen (a–f) | brian |
| 416ed | Anwendungsaufgaben zur Kugel | Fehlende Größen in der Kugel-Tabelle ergänzen | brian |

## Lernpaket „Kreisfläche berechnen“ neu aufgebaut (2026-11-11)

Nach Buch S. 94–95, mit der Lehrkraft abgestimmt. Alle neuen Aufgaben sind Entwürfe.

| Nr. | Aufgabe | Niveau | Elemente |
|---|---|---|---|
| 1 | Wie groß ist ein Kreis? Erst schätzen (Nr. 1, 2) | GE, Pflicht | offen: Kästchen im Viertelkreis antippen; offen: Faustformel 3 · r² |
| 2 | Vom Kreis zum Rechteck: Die Formel A = π · r² verstehen (Nr. 3) | GE, Pflicht | offen: Kreis in 4 bis 64 Teile zerlegen; Begriffe zuordnen; Sortierung; Freitextfrage mit KI |
| 3 | Herleitung Flächeninhalt Kreis (Ausschneiden, Bestand 672e2) | GE, freiwillig | Handlung, unverändert |
| 4 | Die Formel anwenden: Kreisflächen berechnen (Nr. 4, 5) | GE, Pflicht | Musterbeispiel (Text); Miniquiz Pia und Lukas; offen: Tabelle Nr. 5 a–k |
| 5 | Kreise im Alltag: Sachaufgaben zur Kreisfläche (Nr. 6–8) | GE, Pflicht | drei offene Aufgaben mit geführten Rechenschritten |
| 6 | Blumenbeet im Stadtpark (Nr. 9) | E, Pflicht | KI-Tutor |

- **Zahlenfelder:** Ergebnisse mit π-Taste und mit π ≈ 3,14 gelten beide. Die offenen Aufgaben erkennen typische Fehler am Ergebnis (Durchmesser statt Radius, Umfang statt Fläche, r · 2 statt r², π vergessen) und nennen sie.
- **Nr. 9:** Die Buchseite nennt keine Fragen. Formuliert wurden a) Anzahl der Pflanzen (294, abrunden), b) Rasenfläche (1467,82 m²), c) Rasensamen (etwa 44 kg bei 3 kg je 100 m²).
- **Ausgeblendet (sync_status 'to_delete', vorher 'new'):** 4e369 Herleitung erklären, 9b846 Flächeninhalt Kreis berechnen (war freigegeben), 4e36a Quiz, 4e36b Kreisflächen berechnen (Nr. 5–8), 4e36c Blechplatte.
- **Lernziele umgehängt (vorher alle an „Kreisfläche berechnen“):** d216c (Kreisring) und ba57d (Kreisausschnitt) nach „Kreisring, Kreisausschnitt und Kreisbogen“; dc146 (Umfang) und 56638 (Pi als Verhältnis) nach „Kreisumfang und Kreiszahl Pi“.
- **Offen:** Das Umstellen nach Radius oder Durchmesser steht im Lernziel, wird aber von keiner Aufgabe geübt.
- **Lernziele der anderen drei Kreis-Pakete umgehängt (2026-11-11, nichts gelöscht):**
  - von „Kreisumfang und Kreiszahl Pi“: 6d767 (Kreisbogen, Kreisausschnitt) und c0da1 (Kreisring) nach „Kreisring, Kreisausschnitt und Kreisbogen“; 749f3 (A = π · r²) nach „Kreisfläche berechnen“.
  - von „Kreisring, Kreisausschnitt und Kreisbogen“: 3bdc2 (Pi als Verhältnis) nach „Kreisumfang und Kreiszahl Pi“; b421e (Umfang und Flächeninhalt berechnen) nach „Kreisfläche berechnen“.
  - von „Anwendungsaufgaben zu Kreis und Kreisformen“: 9698d (Kreisring) und 73156 (Kreisbogen, Kreisausschnitt) nach „Kreisring, Kreisausschnitt und Kreisbogen“; 313a1 (Pi experimentell herleiten) nach „Kreisumfang und Kreiszahl Pi“.
  - Nicht verschoben: ca206 (Rundungsregeln und Einheiten) bleibt bei „Kreisring, Kreisausschnitt und Kreisbogen“, weil es zu allen Kreis-Paketen passt.
  - Stand danach: Umfang 6, Kreisfläche 3, Kreisring 8, Anwendungsaufgaben 1. Durch das Umhängen stehen inhaltlich fast gleiche Lernziele nebeneinander (Kreisring: 9698d, d216c, c0da1; Kreisausschnitt/Kreisbogen: 73156, ba57d, 6d767, 2ac68; Pi als Verhältnis: 3bdc2, 56638; Formel A = π · r²: 749f3, ac2f0). Zusammenlegen entscheidet die Lehrkraft.
- **Doppelte Lernziele zusammengelegt (2026-11-11, mit der Lehrkraft abgestimmt):** Aus 18 Lernzielen wurden 9. Stand danach: Umfang 4 (313a1, dc146, 56638, 59b7b), Kreisfläche 1 (ac2f0, mit Umstellen), Kreisring 3 (ca206, d216c, 6d767), Anwendungsaufgaben 1 (7f50e). In der Lernzielanalyse der Aufgabe „Kreisausschnitt, Kreisbogen“ (e4178) wurde der Eintrag zu ba57d entfernt; der Eintrag zu 6d767 stand dort schon und nennt jetzt das richtige Lernpaket. Gelöscht wurden (Fachsprache / Schülersprache, zum Neuanlegen):

| Kennung | Lernpaket | Kategorie | Fachsprache | Schülersprache |
|---|---|---|---|---|
| 3bdc2 | Kreisumfang und Kreiszahl Pi | Fachwissen | Ich kann die Kreiszahl Pi als Verhältnis von Umfang zu Durchmesser interpretieren und anwenden. | Ich verstehe, was die Zahl Pi bedeutet und wofür ich sie bei Kreisaufgaben brauche. |
| 10cc4 | Kreisumfang und Kreiszahl Pi | Fachwissen | Ich kann den proportionalen Zusammenhang zwischen Durchmesser und Umfang herleiten und die Kreiszahl Pi zur Umfangsberechnung anwenden. | Ich kann berechnen, wie lang die Außenlinie eines Kreises ist, und verstehen, was die besondere Zahl Pi bedeutet. |
| 749f3 | Kreisfläche berechnen | Fähigkeit/Fertigkeit | Ich kann den Flächeninhalt eines Kreises unter Verwendung der Formel A = π · r² bestimmen. | Ich kann ausrechnen, wie groß die Fläche innerhalb eines Kreises ist. |
| b421e | Kreisfläche berechnen | Fähigkeit/Fertigkeit | Ich kann den Umfang und Flächeninhalt von Kreisen bei gegebenem Radius oder Durchmesser korrekt berechnen. | Ich kann ausrechnen, wie lang der Rand eines Kreises ist und wie groß die Fläche in der Mitte ist. |
| 9698d | Kreisring, Kreisausschnitt und Kreisbogen | Fähigkeit/Fertigkeit | Ich kann zusammengesetzte Flächen berechnen, die durch die Differenz von zwei Kreisflächen (Kreisringe) entstehen. | Ich kann Flächen berechnen, die wie ein Ring aussehen, indem ich eine kleine Kreisfläche von einer großen abziehe. |
| c0da1 | Kreisring, Kreisausschnitt und Kreisbogen | Fähigkeit/Fertigkeit | Ich kann den Inhalt eines Kreisrings durch die Differenz der Flächeninhalte von Außen- und Innenkreis berechnen. | Ich kann die Fläche von ringförmigen Objekten ausrechnen, indem ich zwei Kreisflächen voneinander abziehe. |
| 73156 | Kreisring, Kreisausschnitt und Kreisbogen | Fähigkeit/Fertigkeit | Ich kann Kreisbogen und Kreisausschnitt in Abhängigkeit vom Mittelpunktswinkel berechnen. | Ich kann ausrechnen, wie lang ein Bogenstück ist oder wie groß ein Pizzastück (Sektor) bei einem bestimmten Winkel ist. |
| ba57d | Kreisring, Kreisausschnitt und Kreisbogen | Fähigkeit/Fertigkeit | Ich kann den Flächeninhalt von Kreisausschnitten berechnen. | Ich kann berechnen, wie groß ein 'Tortenstück' eines Kreises ist. |
| 2ac68 | Kreisring, Kreisausschnitt und Kreisbogen | Fachwissen | Ich kann Teilflächen und Teilstrecken am Kreis unter Berücksichtigung des Mittelpunktswinkels Alpha präzise berechnen und formal darstellen. | Ich kann den Umfang und die Fläche von 'Tortenstücken' oder Ringen bestimmen. |

## Lernpaket „Kreisring, Kreisausschnitt und Kreisbogen“ neu aufgebaut (2026-11-11)

Nach Buch S. 97–98. Alle neuen Aufgaben sind Entwürfe. Die Zeichnungen sind nachgezeichnet, keine Bildausschnitte aus dem Buch.

| Nr. | Aufgabe | Niveau | Elemente |
|---|---|---|---|
| 1 | Herleitung Kreisring (Bestand 79f24) | wie bisher | Handlung, unverändert |
| 2 | Die Formel für den Kreisring anwenden (S. 97, Nr. 8, 9) | GE, Pflicht | Merkkasten und Musterbeispiel (Text); offen: Tabelle Nr. 9 a–e; offen: vier Kreisringe Nr. 8 |
| 3 | Kreisringe im Alltag: Blechstück und Sitzbank (Nr. 10, 11) | GE, Pflicht | zwei offene Aufgaben mit geführten Rechenschritten |
| 4 | Wo liegt das Loch? Der Kettenanhänger (Nr. 7) | GE, freiwillig | Miniquiz; Freitextfrage mit KI (nur die Begründung) |
| 5 | Vom Umfang zum Kreisring (Nr. 12) | E, Pflicht | offen: geführte Rechenschritte |
| 6 | Kreisausschnitt und Kreisbogen: Winkel und Formeln verstehen (S. 98, Nr. 1, 2, 4) | GE, Pflicht | offen: Glücksräder; Merkkasten (Text); Sortierung; Miniquiz |
| 7 | Kreisausschnitt und Kreisbogen berechnen (S. 98, Nr. 3 a, 5, 6) | GE, Pflicht | offen: vier Kreise; offen: zwei Kreisausschnitte; offen: Baukran |

- **Ausgeblendet (sync_status 'to_delete', vorher 'new'):** 18839 Kreisring berechnen (war freigegeben), e4178 Kreisausschnitt, Kreisbogen (war freigegeben, hat ein Gespräch in Brian), 4e368 Kreisring, Kreisausschnitt und Kreisbogen berechnen (PDF-Arbeitsblatt, Entwurf).
- **Hinweise des Moodle-Teams:** „KI verzählt sich bei zu vielen Teilaufgaben“ (18839) und „Auftrag ohne Material“ (e4178) sind inhaltlich erledigt, weil die neuen Aufgaben sich selbst prüfen und Formeln und Maße enthalten. Die beiden Hinweise stehen im Prüfbereich noch auf „offen“.
- **Lösungen nachgerechnet:** Nr. 8 a) 69,27, b) 164,75, c) 106,91, d) 32,99 cm². Nr. 9 a) 24,10 cm², b) 12,72 cm², c) 0,47 m², d) 43,83 m², e) 149 539,81 cm². Nr. 10: 33,37 cm². Nr. 11: 2,01 m² und 2,61 m². Nr. 12: 5,45 m² (mit gerundeten Radien bis 5,53 m², beides gilt). S. 98 Nr. 3 a: 180°, 120°, 60°, 22,5°. Nr. 5: 160,85 cm² / 20,11 cm und 1847,26 cm² / 87,96 cm. Nr. 6: 13,44 m.
- **Nr. 8 b bis d:** Im Buch liegen die Innenkreise nicht in der Mitte. Die Aufgabe nennt nur die Maße und zeigt einen allgemeinen Kreisring.
- **Weggelassen:** S. 96 ganz (zusammengesetzte Figuren), S. 97 Nr. 6 (Maße nicht sicher lesbar), S. 98 Nr. 1 a (Anzahl der Felder im Buchbild nicht sicher lesbar; das Glücksrad hat hier 10 Felder), Nr. 3 b als Rechenaufgabe (steckt im Miniquiz).
- **Offen:** Der Sofatutor-Link im Wissensspeicher (nur mit Konto abspielbar) ist im Pool-Manager noch nicht durch die Studyflix-Videos ersetzt; im Kurs hat das Moodle-Team das schon getan.

## Einheit Exploring Australia: Aufgaben in Lernpakete eingeordnet (2026-11-11)

Die elf Aufgaben ohne Lernpaket wurden eingeordnet, Inhalte und Freigaben unverändert. Die alten Übungen der Lernpakete wurden danach umgewandelt (siehe nächster Abschnitt).

| Aufgabe | Lernpaket | Platz | Niveau |
|---|---|---|---|
| f5efb Comment on the School of the Air | Outback and School of the Air | 2 | GE |
| 7b468 vocabulary training | Applying for a Job | 1 | GE |
| b7a83 Jobs and qualities | Applying for a Job | 2 | GE |
| ba90a Writing a job application – A | Applying for a Job | 3 | GE |
| 2ffb8 Writing a job application – B | Applying for a Job | 4 | E |
| ab19f Job Interview Simulation | Applying for a Job | 5 | E |
| 624bf Grammar: Steigerung | Grammar (neu, 29ba6) | 1 | GE |
| ea006 Grammar: Modal Verbs | Grammar (neu, 29ba6) | 2 | GE |
| 8a58e An Aboriginal Painting | Aboriginal Art | 1 | GE |
| a89f9 Discussing respectful behaviour | Discussing respectful behaviour | 1 | GE |
| 90381 A Survival Guide for Australia | Gesamtaufgabe von „Aboriginal Culture“ | 1 | GE |

- **Niveau E bei 2ffb8 und ab19f:** Beide standen bisher nur in den Plänen Ehrgeizig und Passioniert. So bekommen die G-Pläne sie weiterhin nicht.
- **Neues Lernpaket „Grammar“:** Themenfeld „Life and Society in Australia“, Platz 4, ohne Wissensspeicher und Lernziele.
- **Arbeitsplan:** Die sieben Aufgaben aus „Life and Society“ standen als Einzelbausteine im Plan (G: fünf, E: sieben). Sie wurden entfernt, ebenso das dadurch leere Aufgaben-Bündel der Arbeitsphase. „Grammar“ steht in allen vier Plänen direkt hinter „Applying for a Job“ im selben Bündel. Der vorherige Plan liegt als private Datei: `mp/private/69cb7e99726da2a1d81bee50/121c30076_lernpfade_backup_exploring_australia_2026-11-11.json`.
- **Rückgängig:** `lernpaket_id` bzw. `themenfeld_platz` an den Aufgaben leeren, Lernpaket „Grammar“ löschen, Plan aus der Sicherung zurückspielen.
- **Offen:** „vocabulary training“ doppelt sich mit der Übung f8923 im selben Lernpaket; „Discussing respectful behaviour“ überschneidet sich mit dem Abschluss des gleichnamigen Lernpakets. Die Gesamtaufgabe „Survival Guide“ steht noch in keinem Arbeitsplan.

## Einheit Exploring Australia: Übungen umgewandelt (2026-11-11)

Die 23 Übungen (Kennungen unten) sind ausgeblendet, vorher sync_status 'new'. Aus 23 Übungen wurden 22 Aufgaben, alle Entwürfe mit „GE“ und „Pflicht“, hinter den schon vorhandenen Aufgaben ihres Lernpakets. Die Titelliste ging der Lehrkraft nicht vorab zur Durchsicht, sondern mit der Umwandlung; die Titel sind aus Auftragstext und Inhalt abgeleitet.

- **Zusammengefasst (gleiches Hörmaterial):** 563c0 (Part a) + 7a95a (Part b) im Lernpaket „Outback and School of the Air“.
- **Nicht zusammengefasst:** f3175 und dde5f („Working with words“) üben beide Wortarten, sind aber eher Alternativen als Schritte.
- **Offen, leer:** 3b7d4 hatte keine fertige Fassung. Geplantes Element ohne Fragment, Auftragstext als Aufgabenstellung und Kurzbeschreibung. Unvollständig.
- **KI-Quiz ohne Fragen:** 728ae und 99e3b enthalten keine Fragen, nur den Hinweis „MALTE: Quiz ist (schon) bei Brian angelegt“ in der Einleitung. Unverändert übernommen und als unvollständig markiert.
- **KI-Tutor 5968c:** Dialogname = Titel. Die Abschlussregel fehlte und wurde ergänzt (je Situation A bis C eine begründete Regel, danach Hinweis auf sprachliche Fehler). Die Anweisung für Lernende nennt die drei Situationen nicht; sie stehen nur in der internen Anweisung.
- **9dc99:** enthält nur den Verweis aufs Workbook (pp. 2 f., 1–3), leeres Material und eine Platzhalterfrage.
- **Miniquiz und Begriffe zuordnen:** Inhalt aus der einen Variante (MasterAufgabe) ins Element übernommen. Keine Übung hatte mehrere Varianten.
- **Rückgängig:** sync_status der Übungen wieder auf 'new', die 22 Aufgaben löschen.

| Übung | Lernpaket | Platz | Titel | Element |
|---|---|---|---|---|
| 9dc99 | Exploring Australia | 1 | Workbook pp. 2–3: Tasks 1–3 (?) | katalog |
| daea1 | Exploring Australia | 2 | Label the map of Australia | katalog |
| 3462e | Exploring Australia | 3 | Quiz: Facts about Australia | katalog |
| 3b7d4 | Australian Wildlife | 1 | Australian animals: Research and write | offen, leer |
| a4b17 | Geography and Climate of Australia | 1 | Australia's climate: Read and take notes | katalog |
| 563c0 + 7a95a | Outback and School of the Air | 3 | Listening: Peter talks about the School of the Air | katalog, katalog |
| 4c2e1 | Features of Australian English | 1 | The Australian accent: Compare the vowel sounds | katalog |
| dc518 | Features of Australian English | 2 | Aussie words: Find the standard English word (?) | katalog |
| 61212 | Features of Australian English | 3 | Listening: Jack's day at Bondi Beach | katalog |
| f8923 | Applying for a Job | 6 | Vocabulary "Station 2": Learn and practise | katalog |
| cc5f6 | Applying for a Job | 7 | Vocabulary trainer: Jobs and applications | katalog |
| 4bbd0 | Discussing respectful behaviour | 2 | Quiz: Showing respect for Aboriginal culture | katalog |
| 728ae | A sacred place | 1 | Quiz: Uluru – culture and tourism | katalog, leer |
| 99e3b | Just a Rock? | 1 | Quiz: Uluru and Aboriginal culture | katalog, leer |
| b1877 | Words in context | 1 | Words in context: Aboriginal culture | offen |
| f3175 | Working with words | 1 | Match the words with their word class | katalog |
| dde5f | Working with words | 2 | Sort the words: verb, noun or adjective | offen |
| 7f36d | Talking about respect | 1 | Right or wrong? Talking about respect | katalog |
| 512b4 | Aboriginal Art | 2 | Speaking: Describe the picture | katalog |
| 5968c | Unit task: Respectful behavior | 1 | Discuss your rules for respectful behaviour | brian |
| b09c4 | Great Barrier Reef 1 | 1 | Great Barrier Reef: Match the sentence halves | katalog |
| 60175 | Fire at the sheep station | 1 | Right or wrong? Fire at the sheep station | katalog |

## Einheit Einführung in die Poolzeit (umgewandelt am 2026-12-09)

Die 7 Übungen (Kennungen unten) sind ausgeblendet, vorher sync_status 'synced' (nicht 'new' wie bei den anderen Einheiten: sie waren schon im Kurs). Aus 7 Übungen wurden 7 Aufgaben, alle Entwürfe mit „GE" und „Pflicht", jeweils hinter den schon vorhandenen Aufgaben. Zusammengefasst wurde nichts. Die Titelliste wurde der Lehrkraft erst nach der Umwandlung gezeigt.

| Übung | Lernpaket | Platz | Titel | Element |
|---|---|---|---|---|
| 2a979 | Die Freiheits-Leiter | 2 | Freiarbeitsrang und Menüleiste in der App finden | katalog (Bildbeschriftung) |
| d9267 | Die Freiheits-Leiter | 3 | Quiz: Die Stufen der Freiheits-Leiter | katalog (Miniquiz) |
| ec26d | Die Regeln in der Poolzeit | 1 | Gebots- und Verbotsschilder zur Poolzeit | offen |
| 1a259 | Sport, Kunst & Musik | 1 | Die Schritte der Sportkurswahl ordnen | katalog (Sortierung) |
| 8d781 | Sport, Kunst & Musik | 2 | Kurse beschreiben: Satzanfänge zuordnen (1 von 2) | katalog (Begriffe zuordnen) |
| 13be6 | Einchecken bitte! (Das Buchungssystem) | 2 | Lückentext: So funktioniert das Buchungssystem | katalog (Lückentext) |
| 2e286 | Einchecken bitte! (Das Buchungssystem) | 3 | Erkläre, wie du dich in einen Poolzeit-Raum einbuchst | brian |

- **ec26d:** Die freigegebene Fassung ist ein ganzes HTML-Dokument, kein Fragment (div.aufgabe). Sie liegt deshalb in `offen.snapshot_html`, `offen.fragment` ist leer. Die Schüleransicht zeigt sie so; in der Werkstatt lässt sie sich erst nach einem Umbau zum Fragment bearbeiten.
- **2e286:** Die Abschlussregel fehlte. Ergänzt, abgeleitet aus der internen Anweisung (nach drei bis vier Fragen eine Einschätzung geben).
- **8d781:** Die zwei Varianten sind nicht gleichwertig. Variante 1 (Sport- und MuKuBi-Kurse) passt zum Lernpaket, Variante 2 (Sprach- und Naturwissenschaftskurse) nicht; ihre Aussagen sind nicht geprüft. Der Lehrkraft gemeldet.
- **Unverändert:** Wissensspeicher und Abschlüsse der vier Lernpakete, die vorhandenen Aufgaben „Erstellung eines Plans für Poolzeiten" und „Regeln für das Buchungssystem: Was ist wichtig?", das Projekt „Alternative Organisation". Die Arbeitspläne sind nicht angepasst.

## Einheit Grundlagen Musiktheorie und Epochen (umgewandelt am 2026-12-09)

Die 13 Übungen (Kennungen unten) sind ausgeblendet, vorher sync_status 'new'. Aus 13 Übungen wurden 13 Aufgaben, alle Entwürfe mit „GE" und „Pflicht". Die Lernpakete hatten noch keine Aufgaben. Reihenfolge nach dem Anlegedatum der Übungen, weil die Übungen keine eigene Reihenfolge hatten. Zusammengefasst wurde nichts: Sortierung und Zeitstrahl in „Überblick Musikepochen" behandeln dasselbe, der Zeitstrahl hat aber ein eigenes Bild.

| Übung | Lernpaket | Platz | Titel | Element |
|---|---|---|---|---|
| 9a23c | Töne, Noten und das Notensystem | 1 | Töne am Klavier und im Violinschlüssel benennen | katalog (Externer Inhalt) |
| 8b196 | Rhythmus, Takt und Metrum | 1 | Gespräch mit dem KI-Tutor: Rhythmus, Takt und Metrum | brian, leer |
| 96ad8 | Rhythmus, Takt und Metrum | 2 | Notenwerte üben: Ganze, Halbe, Viertel und Achtel | katalog (Externer Inhalt) |
| 448fd | Dur und Moll – Tonarten und ihre Wirkung | 1 | Gespräch mit dem KI-Tutor: Dur und Moll | brian, leer |
| 1bac8 | Dur und Moll – Tonarten und ihre Wirkung | 2 | Dur- und Mollakkorde am Klavier und in Noten erkennen | katalog (Externer Inhalt) |
| 234d0 | Intervalle | 1 | Gespräch mit dem KI-Tutor: Intervalle | brian, leer |
| 5417b | Intervalle | 2 | Intervalle von der Prime bis zur Oktave bestimmen | katalog (Externer Inhalt) |
| 2bdd4 | Überblick Musikepochen – Zeitleiste und Merkmale | 1 | Die Epochen der Reihe nach ordnen | katalog (Sortierung) |
| 3f1d2 | Überblick Musikepochen – Zeitleiste und Merkmale | 2 | Die Epochen in den Zeitstrahl eintragen | katalog (Bildbeschriftung) |
| f4897 | Überblick Musikepochen – Zeitleiste und Merkmale | 3 | Begriffe den Epochen zuordnen | katalog (Begriffe zuordnen), leer |
| 55969 | Renaissance – Mehrstimmigkeit und neue Klangideale | 1 | Gespräch mit dem KI-Tutor: Renaissance | brian, leer |
| 7ee69 | Renaissance – Mehrstimmigkeit und neue Klangideale | 2 | Quiz: Renaissance | katalog (KI-Quiz), leer |
| f62bf | Renaissance – Mehrstimmigkeit und neue Klangideale | 3 | Zuordnungstraining: Renaissance | katalog (Zuordnungstraining), leer |

- **Leer (7):** Die vier KI-Tutor-Gespräche hatten weder Anweisung noch interne Anweisung. Angelegt als geplantes Element mit Kurzbeschreibung. Die drei leeren Katalog-Übungen sind unverändert übernommen. Alle sieben sind unvollständig. Titel aus Format und Lernpaket, weil es keinen Inhalt gab.
- **Reihenfolge:** Zunächst nach Anlegedatum, dabei standen die KI-Tutor-Gespräche vorn. Auf Wunsch der Lehrkraft stehen sie jetzt in jedem Lernpaket am Ende (Plätze in der Tabelle oben sind damit überholt).
- **Übergreifende Aufgaben eingeordnet (2026-12-09):** „Notennamen" nach „Töne, Noten und das Notensystem" (Platz 2), „Ein Überblick über die Epochen" nach „Überblick Musikepochen" (Platz 4), beide „GE" und „Pflicht". Beide bestehen nur aus einem leeren Material-Element.

## Einheit Berufliche Selbstverwirklichung (umgewandelt am 2026-12-09)

Die 15 Übungen (Kennungen unten) sind ausgeblendet, vorher sync_status 'new'. Aus 15 Übungen wurden 15 Aufgaben, alle Entwürfe mit „GE" und „Pflicht". Zusammengefasst wurde nichts. Reihenfolge im Lernpaket: erst die übrigen Aufgaben, KI-Tutor-Gespräche immer am Ende (Wunsch der Lehrkraft, seit Musiktheorie); innerhalb der Gruppen vorhandene Aufgaben vor neuen, sonst nach Anlegedatum.

| Übung | Lernpaket | Platz | Titel | Element |
|---|---|---|---|---|
| ff93b | Vorbereitung und Bewerbung | 1 | Steckbrief meines Praktikumsbetriebs | offen |
| 005a3 | Vorbereitung und Bewerbung | 2 | Die Bausteine eines Bewerbungsanschreibens ordnen | katalog (Sortierung) |
| 61b4c | Rechte und Pflichten im Betrieb | 1 | Rechte und Pflichten im Betrieb zuordnen | katalog (Zuordnungstraining) |
| 297eb | Sicherheit, Hygiene und Verhalten im Betrieb | 1 | Tims erste Woche im Praktikum | offen |
| 3135b | Regionaler Arbeitsmarkt | 1 | Lückentext: Der regionale Arbeitsmarkt im Landkreis Harburg | katalog (Lückentext) |
| 7642d | Regionaler Arbeitsmarkt | 2 | Drei Berufe auswählen und recherchieren | offen, leer |
| 312cf | Zukunftsfähige Berufe | 1 | Anforderungen meines Wunschberufs recherchieren | offen |
| 6d0ca | Praktikumsplatzsuche | 1 | Praktikumsplätze auf zwei Portalen suchen | offen |
| ba5ea | Austauschprogramme | 1 | Das Parlamentarische Patenschafts-Programm (PPP) | offen |
| a71bf | Ausbildungshilfen und staatliche Förderangebote | 1 | Lückentexte zu den drei Lernvideos | katalog ×3 (Lückentext) |
| d23f3 | Eigene Ressourcen entdecken | 1 | Job, Beruf und Berufung beschreiben | brian |
| fd463 | Chancengleichheit im Beruf | 1 | Equal Pay Day: Die Grafik beschreiben | brian |
| e5654 | Chancengleichheit im Beruf | 2 | Die Frauenquote erklären | brian |
| 7251b | Selbstdarstellung in sozialen Medien | 2 | Bewerbungsformen und soziale Netzwerke | brian |
| 9c816 | Ständige Verfügbarkeit und ortsflexibles Arbeiten | 2 | Crowdworking | brian |

- **a71bf:** Die drei „Varianten" sind keine gleichwertigen Fassungen, sondern je ein Lückentext zu einem der drei Videos im Wissensspeicher (schulische und duale Ausbildung, Hilfen in der Ausbildung, Studienfinanzierung). Deshalb drei Elemente nacheinander statt „1 von 3". Alle drei waren Entwürfe.
- **7642d:** keine fertige Fassung. Geplantes Element ohne Fragment, Auftragstext als Aufgabenstellung und Kurzbeschreibung. Unvollständig. Hätte sich mit dem Lückentext davor zusammenfassen lassen (beide arbeiten mit dem Text aus dem Wissensspeicher); nicht gemacht, weil sie leer ist.
- **KI-Tutor (5):** Alle hatten Anweisung, interne Anweisung, Dialogname und Abschlussregel; das Bild steht als Aufgabenbild am Element.
- **Übergreifende Aufgaben eingeordnet (Inhalt unverändert, „GE", „Pflicht"):** „Bildungsdurchlässigkeit diskutieren" nach „Bildungswege im Vergleich" (Platz 2), „Frauen in Führungspositionen" nach „Chancengleichheit im Beruf" (Platz 3), „Ausgangspunkte für die Berufswahl" nach „Eigene Ressourcen entdecken" (Platz 2, auf Wunsch der Lehrkraft hinter „Job, Beruf und Berufung", Buch S. 104, Aufgabe A). Alle drei sind KI-Tutor-Aufgaben im alten Einzelmodus.
- **Unverändert:** Wissensspeicher, Abschlüsse, die zwei Projekte. Die Arbeitspläne sind nicht angepasst.

## Einheit Architektur (umgewandelt am 2026-12-09)

Die 17 Übungen (Kennungen unten) sind ausgeblendet, vorher sync_status 'new'. Daraus wurden 16 Aufgaben, alle Entwürfe mit „GE" und „Pflicht". Die Lernpakete hatten noch keine Aufgaben; Reihenfolge nach der Reihenfolge der Übungen. KI-Tutor-Gespräche gab es keine.

| Übung | Lernpaket | Platz | Titel | Element |
|---|---|---|---|---|
| 2fa23 | Was ist Architektur? | 1 | Quiz: Was ist Architektur? | katalog (Miniquiz) |
| 7b950 | Funktion bestimmt Form | 1 | Arbeitsblatt: Form follows function | katalog (Materialaufgabe) |
| 3725c | Grundelemente der Architektur | 1 | Lückentext: Massivbau und Skelettbau | katalog (Lückentext) |
| 48c83 | Grundelemente der Architektur | 2 | Fragen zu Massivbau und Skelettbau | katalog (KI-Quiz) |
| 311fa | Skizzieren und Zeichnen von Gebäuden | 1 | Quiz: Fluchtpunkt und Perspektive | katalog (Miniquiz) |
| ec175 | Skizzieren und Zeichnen von Gebäuden | 2 | Einen Quader in Zwei-Punkt-Perspektive konstruieren | katalog (Sortierung) |
| 7aad7 | Skizzieren und Zeichnen von Gebäuden | 3 | Häuser in Zwei-Punkt-Perspektive zeichnen | material + aufgabe + material + aufgabe |
| 9536e | Historische Architekturstile | 1 | Quiz: Baustile von der Antike bis zum Barock | katalog ×5 (Miniquiz) |
| 5b064 | Moderne und zeitgenössische Architektur | 1 | Entwirf deine Bauhaus-Fassade | offen, leer |
| 67e61 | Moderne und zeitgenössische Architektur | 2 | Entwurf eines modernen Gebäudes (Le Corbusier-Stil) | offen, leer |
| fbfa6 | Moderne und zeitgenössische Architektur | 3 | Konstruktion eines Sichtbeton-Blocks (Brutalismus) | offen, leer |
| f688a | Grundriss | 1 | Arbeitsschritte beim Grundriss ordnen | katalog (Sortierung) |
| 8297a | Grundriss | 2 | Quiz: Maßstab im Grundriss | katalog (Miniquiz) |
| 81324 | Grundriss | 3 | Bauteile beschriften: Fenster, Wand, Tür | katalog (Bildbeschriftung) |
| 72ef6 | Grundriss | 4 | Einen Grundriss beschriften | katalog (Bildbeschriftung) |
| c6f75 + d1ba6 | Präsentation und Reflexion | 1 | Die sechs Gestaltungsmittel zuordnen | katalog ×2 (Zuordnungstraining) |
| bd8a2 | Präsentation und Reflexion | 2 | Der erste Grundriss-Entwurf – mit Begründung und Reflexion | offen, leer |

- **Zusammengefasst:** c6f75 (Begriffe und Erklärungen) und d1ba6 (Situationen) üben dieselben sechs Gestaltungsmittel und bauen aufeinander auf.
- **9536e:** Die fünf „Varianten" sind je ein Quiz zu einer Epoche (Antike, Romanik, Gotik, Renaissance, Barock), keine gleichwertigen Fassungen. Deshalb fünf Elemente nacheinander statt „1 von 5".
- **7aad7:** Aufgabensequenz ausgepackt (zwei Videos, zwei Zeichenaufträge), Kennungen und Inhalte unverändert, Elementtitel ergänzt.
- **Offen, leer (4):** keine fertige Fassung. Geplantes Element ohne Fragment, Auftragstext als Aufgabenstellung und Kurzbeschreibung. Unvollständig. Drei davon (5b064, 67e61, fbfa6) sind Zeichenaufträge auf Papier; sie sind seit 2026-12-09 auf Wunsch der Lehrkraft Handlungsaufgaben (Element „handlung“): Auftragstext ohne die erste Zeile als Arbeitsauftrag, die Zeile „Material: …“ als Materialhinweis, Bestätigung „Ich habe meine Zeichnung fertig.“, Aufgabenstellung an der Aufgabe geleert. Leer bleibt nur bd8a2.
- **Übergreifende Aufgaben eingeordnet (Inhalt unverändert, „GE", „Pflicht"):** „Noras Wohnung" (Platz 5) und „Noras und Finns Wohnung" (Platz 6) nach „Grundriss". Beide im alten Einzelmodus mit Aufgabenstellung als PDF.
- **Aufgefallen, nicht geändert:** Die Lernpakete „Architektur in unserem Alltag" und „Nachhaltiges Bauen" hängen an keinem Themenfeld und haben keine Übungen.
- **Unverändert:** Wissensspeicher, Abschlüsse, das Projekt „Panorama-Bergstation". Die Arbeitspläne sind nicht angepasst.

## Einheit Design (umgewandelt am 2026-12-09)

Die 14 Übungen (Kennungen unten) sind ausgeblendet, vorher sync_status 'new'. Aus 14 Übungen wurden 14 Aufgaben, alle Entwürfe mit „GE" und „Pflicht". Reihenfolge nach der Reihenfolge der Übungen, ohne Reihenfolge nach Anlegedatum. Keine KI-Tutor-Gespräche, keine Übung mit mehreren Varianten.

| Übung | Lernpaket | Platz | Titel | Element |
|---|---|---|---|---|
| 7ad33 | Design im Alltag | 1 | Fachbegriffe zum Design zuordnen | katalog (Begriffe zuordnen) |
| 1af5b | Design im Alltag | 2 | Lückentext: Was ist Design? | katalog (Lückentext) |
| 933f5 | Design im Alltag | 3 | Quiz: Was ist Design? | katalog (Miniquiz) |
| b2e41 | Form und Funktion | 1 | Begriffe zu Form und Funktion zuordnen | katalog (Zuordnungstraining) |
| a71ba | Form und Funktion | 2 | Quiz: Form und Funktion | katalog (Miniquiz) |
| fed94 | Farbe im Design | 1 | Quiz: Farbe und Kontrast | katalog (Miniquiz) |
| ca1fd | Farbe im Design | 2 | Begriffe zu Farbe und Kontrast zuordnen | katalog (Begriffe zuordnen) |
| 35e9e | Schrift als Gestaltungselement | 1 | Quiz: Schrift und Botschaft | katalog (Miniquiz) |
| 2b986 | Schrift als Gestaltungselement | 2 | Zwei Entwürfe für dieselbe Aktion | aufgabe ×4 |
| 0fe2f | Proportion und Balance | 1 | Gestaltungsbegriffe den Teilbildern zuordnen | katalog (Bildbeschriftung) |
| 6bf1d | Designauftrag verstehen | 1 | Problem, Zielgruppe und Anforderungen: Begriffe zuordnen | katalog (Begriffe zuordnen) |
| bdf16 | Ideen entwickeln | 1 | Quiz: Scribbles und Entwurfsvarianten | katalog (Miniquiz) |
| 176b6 | Entwürfe prüfen und weiterentwickeln | 1 | Quiz: Entwürfe prüfen | katalog (Miniquiz) |
| 149fc | Vom Entwurf zum Endprodukt | 1 | Die Schritte eines Designprozesses ordnen | katalog (Sortierung) |

- **2b986:** Aufgabensequenz ausgepackt (vier Freitextfragen), Kennungen und Inhalte unverändert, ihr Auftragstext steht als Aufgabenstellung an der Aufgabe. Keine der vier hat eine Musterlösung; die zweite („Schreibe unter jeden Entwurf einen Satz …") verlangt eine Eingabe und ist damit unvollständig.
- **Nicht zusammengefasst:** In „Design im Alltag" und „Farbe im Design" üben Zuordnen, Lückentext und Quiz dieselben Begriffe, aber ohne gemeinsames Material.
- **Übergreifende Aufgaben eingeordnet (Inhalt unverändert, „GE", „Pflicht", alle Handlungsaufgaben im alten Einzelmodus, hinter den umgewandelten Übungen):** „Schrift wirkt – eine Botschaft gestalten" nach „Schrift als Gestaltungselement" (3); „Blickführung untersuchen", „Drei Blickpunkte gestalten", „Blickführung verändern" nach „Proportion und Balance" (2 bis 4); „Sechs Ideen in sechs Feldern" nach „Ideen entwickeln" (2); „Entwurf unter der Lupe" nach „Entwürfe prüfen und weiterentwickeln" (2); „Meinen Entwurf kurz präsentieren" nach „Vom Entwurf zum Endprodukt" (2).
- **Unverändert:** Wissensspeicher, Abschlüsse, das Projekt „Design for Change".
- **2b986, zweite Frage (2026-12-09):** Musterlösung ergänzt (Beispielsätze zu einem Spielefest und was eine gute Antwort hat).
- **Arbeitspläne angepasst (2026-12-09):** Sicherung: `mp/private/69cb7e99726da2a1d81bee50/app-users/69cb7e99726da2a1d81bee51/438350c4c04e2dc030d7dfb5c1ba7698_backup_arbeitsplaene_design_2026-12-09.json`. Die eingeordneten Aufgaben standen als Einzelbausteine im KI-Bündel der Arbeitsphasen; sie sind entfernt, ebenso die dadurch leeren KI-Bündel (G: eines, E: zwei). Die Lernpakete selbst standen schon in den Plänen. „Blickführung verändern" und „Drei Blickpunkte gestalten" standen nur in den E-Plänen und sind jetzt „E". „Sechs Ideen in sechs Feldern" stand auch im G-Plan, liegt jetzt in „Ideen entwickeln". Auf Wunsch der Lehrkraft steht dieses Lernpaket seitdem auch im G-Plan, in einer neuen Arbeitsphase „Eigenes Designprojekt" vor dem Abschlusstest (nur dieses eine Lernpaket). Das Projekt „Design for Change" steht jetzt im Projektbereich der E-Pläne (vorher leer).
- **Unverändert:** Wissensspeicher und Abschlüsse, die zwei Aufgaben ohne Lernpaket („Notennamen", „Ein Überblick über die Epochen"). Die Lernpakete Mittelalter, Barock, Klassik, Romantik und die zwei Lernpakete in „Musiktheorie trifft Musikgeschichte" hatten keine Übungen. Die Arbeitspläne sind nicht angepasst.

## Einheit Gesundheit und was unser Körper für uns leistet (NAT) (umgewandelt am 2026-12-09)

Die 24 Übungen sind ausgeblendet, vorher sync_status 'new'. Daraus wurden 22 Aufgaben, alle Entwürfe mit „GE" und „Pflicht". Zusammengefasst wurde nichts. Reihenfolge im Lernpaket: erst die übrigen Aufgaben, KI-Tutor-Gespräche (auch alte Einzelaufgaben mit KI-Tutor) am Ende; innerhalb der Gruppen vorhandene Aufgaben vor neuen.

| Übung | Lernpaket | Titel | Element |
|---|---|---|---|
| b7715 | 3.1 Aufbau von Bakterien | Den Aufbau eines Bakteriums beschriften | katalog (Bildbeschriftung) |
| c2f99 | 4.1 Entdeckung des Penicillins | Die Entdeckung des Penicillins: Begriffe zuordnen | katalog (Begriffe zuordnen) |
| 4ac09 | 4.2 Wirkung von Antibiotika | Wirkung von Antibiotika und Antibiotikatest: Lücken füllen | brian |
| e5098 | 5.1 Aufbau von Viren | Den Aufbau eines Virus beschriften | katalog (Bildbeschriftung) |
| 261f6 | 5.1 Aufbau von Viren | Größenvergleich: Dinge nach ihrer Größe ordnen | katalog (Sortierung) |
| 9f29f | 5.2 Vermehrung von Viren | Die Schritte der Virenvermehrung zuordnen | katalog (Bildbeschriftung) |
| 49fbe | 5.3 Vergleich von Viren und Bakterien | Quiz: Tierische Zelle und Virus vergleichen | katalog (Miniquiz) |
| cf764 | 6.1 Schutzbarrieren | Die Schutzbarrieren des Körpers beschriften | katalog (Bildbeschriftung) |
| f2e2e | 6.2 Entzündungsreaktion | Fließdiagramm zur Entzündungsreaktion | katalog (Sortierung) |
| df03e | 6.2 Entzündungsreaktion | Lückentext: Die Entzündungsreaktion | katalog (Lückentext) |
| 5628d | 6.3 Akteure der unspezifischen Immunabwehr | Akteure der unspezifischen Immunabwehr erklären | brian |
| b035c | 6.4 Fieber | Fieber: Warum wird der Körper heiß? | brian |
| 5d80e | Infektionskrankheiten und Ansteckungen | Lückentext: Krankheitserreger und Infektion | katalog (Lückentext) |
| e6f36 | 7.1 Akteure der spezifischen Immunabwehr | Fachbegriffe der spezifischen Immunabwehr zuordnen | katalog (Begriffe zuordnen) |
| b3102 | 7.1 Akteure der spezifischen Immunabwehr | Lückentext: Die spezifische Immunabwehr | katalog (Lückentext) |
| 7d37f | 7.2 Immunabwehr durch Antikörper | Immunantwort durch Antikörper: Textbausteine ordnen | katalog (Sortierung) |
| f2077 | 7.2 Immunabwehr durch Antikörper | Die Immunantwort durch Antikörper beschreiben (Buch S. 29) | offen, leer |
| cf2a9 | 7.3 Schlüssel-Schloss-Prinzip | Passende Antigene und Antikörper zeichnen | offen, leer |
| f4477 | 7.4 Zelluläre Immunabwehr | Die zelluläre Immunantwort beschreiben (Buch S. 30) | offen, leer |
| c7ad4 | 7.4 Zelluläre Immunabwehr | Antikörper oder zelluläre Abwehr? Aussagen zuordnen | katalog (Begriffe zuordnen) |
| 176f0 | 8.1 Aktive Immunisierung | Aktive Immunisierung: Textabschnitte ordnen | katalog (Sortierung) |
| f5ca3 | 8.2 Passive Immunisierung | Passive Immunisierung: Textabschnitte ordnen | katalog (Sortierung) |

- **Nur ausgeblendet, keine neue Aufgabe:** 487f9 (KI-Tutor Salmonellose, 6f6e3): Die Aufgabe „Verlauf einer Infektionskrankheit" ist schon die umgewandelte Fassung (KI-Tutor mit Abschlussregel und Abgabe, freigegeben); sie steht jetzt im Lernpaket. b98e2 (offene Aufgabe „Zu sehen sind zwei Abbildungen …", 8c26c): ohne fertige Fassung; dieselbe Aufgabe gibt es als „Vergleich von Viren und Bakterien" (KI-Tutor), die aber in „5.1 Aufbau von Viren" steht.
- **KI-Tutor (3):** Die Abschlussregel fehlte überall und ist ergänzt, abgeleitet aus der internen Anweisung. 4ac09 lässt den KI-Tutor einen Lückentext erzeugen; das ginge auch als Lückentext ohne KI.
- **Offen, leer (3):** keine fertige Fassung, Auftragstext als Aufgabenstellung und Kurzbeschreibung. „Passende Antigene und Antikörper zeichnen" ist ein Zeichenauftrag und könnte eine Handlungsaufgabe werden.
- **Übergreifende Aufgaben eingeordnet (Inhalt unverändert, „GE", „Pflicht"):** Wirkung von Antibiotika → 4.2; Bildung von Resistenzen → 4.3; Bedingungen für Bakterienwachstum → 3.2 (hatte kein Themenfeld); Entzündungsreaktion → 6.2; Mastzelle → 6.3; Verlauf einer Infektionskrankheit → Infektionskrankheiten; Finde die Fehler und Bildung der Lymphozyten → 7.1; Bildung von Antikörpern (S. 29, M1) → 7.2; Schlüssel zum Schloss (S. 29, M2) → 7.3; Organtransplantation, „Casting", T-Killerzellen (S. 31) → 7.4; Jenner-Experiment, Veränderung von Viren, Impfen Pro und Kontra → 8.1. Zugeordnet nach Inhalt und Buchseite; die Nummern in den Titeln („7.3 …", „7.4 …") passen oft nicht zum Lernpaket und sind unverändert.
- **Gesamtaufgabe:** „7.3 Ablauf der spezifischen Immunabwehr" (kompletter Ablauf mit Bausteinen) ist jetzt Gesamtaufgabe des Themenfelds „7. Spezifische Immunabwehr".
- **Unverändert:** Wissensspeicher, Abschlüsse, die zwei Projekte.
- **Nachgearbeitet (2026-12-09):** „Passende Antigene und Antikörper zeichnen" ist jetzt eine Handlungsaufgabe (Arbeitsauftrag = bisheriger Auftragstext, Material „Buch S. 28, Papier und Stifte", Bestätigung „Ich habe meine Zeichnung fertig.", Aufgabenstellung an der Aufgabe geleert). Der KI-Lückentext 4ac09 ist ein normaler Lückentext ohne KI mit elf Lücken aus dem bisherigen Infotext („Antibiotikatestheraus" berichtigt) und heißt „Lückentext: Wirkung von Antibiotika und Antibiotikatest".
- **Arbeitspläne angepasst (2026-12-09):** Sicherung: `mp/private/69cb7e99726da2a1d81bee50/app-users/69cb7e99726da2a1d81bee51/e4c7196aa412aef09a6991f1fe72be42_backup_arbeitsplaene_nat_gesundheit_2026-12-09.json`. In allen vier Plänen sind die 16 Einzelbausteine entfernt, die jetzt in einem Lernpaket liegen, ebenso die sieben dadurch leeren KI-Bündel. Die Lernpakete standen schon in allen Plänen. Alle Aufgaben standen in G- und E-Plänen, deshalb bleibt das Niveau „GE". Die Gesamtaufgabe „7.3 Ablauf der spezifischen Immunabwehr" bleibt im KI-Bündel von Themenfeld 7. Das Projekt „Pandemie in Deutschland – Podcast" stand in keinem Plan und steht jetzt im Projektbereich der E-Pläne hinter dem Vortrag.

## Einheit Demokratie (umgewandelt am 2026-12-09)

Die 28 Übungen sind ausgeblendet, vorher sync_status 'new'. Aus 28 Übungen wurden 28 Aufgaben, alle Entwürfe mit „GE" und „Pflicht". Zusammengefasst wurde nichts. Reihenfolge im Lernpaket: erst die übrigen Aufgaben, KI-Tutor-Aufgaben am Ende; innerhalb der Gruppen vorhandene vor neuen, sonst nach Reihenfolge und Anlegedatum der Übungen.

| Übung | Lernpaket | Titel | Element |
|---|---|---|---|
| 8267b | Demokratie bedeutet Mitmachen | Quiz: Demokratie bedeutet Mitmachen | katalog (Miniquiz) |
| b523b | Demokratie bedeutet Mitmachen | Politische Begriffe zuordnen und nachschlagen | katalog (Begriffe zuordnen) |
| 4d088 | Partizipationsformen | Politische Partizipation erklären | brian |
| 2f60b | Demokratie ist nicht selbstverständlich | Lückentexte: Herkunft und Geschichte der Demokratie | katalog ×2 (Lückentext) |
| 31548 | Demokratie ist nicht selbstverständlich | Quiz: Grundwissen Demokratie | katalog (Miniquiz) |
| ac2b2 | Demokratie ist nicht selbstverständlich | Wie Demokratie weltweit bedroht wird | brian |
| 7c06f | LP1 - Parteien | Parteien: Geschichte, Ziele und Haltungen (M3) | offen, leer |
| b8ced | LP2 - Wahl | Die Wahlrechtsgrundsätze zuordnen | katalog (Begriffe zuordnen) |
| 32f09 | LP3 - Weimar | Der Aufstieg der NSDAP 1928 bis 1933 | offen, leer |
| fe3c2 | LP 4: Gesetzgebung | Aufgaben des Bundespräsidenten (Buch S. 116, Nr. 1) | offen, leer |
| a3adc | Die 3 Säulen der Gewaltenteilung | Lückentext: Die drei Gewalten | katalog (Lückentext) |
| 59e98 | Die 3 Säulen der Gewaltenteilung | Begriffe zur Gewaltenteilung zuordnen | katalog (Begriffe zuordnen) |
| 0b79e | Die 3 Säulen der Gewaltenteilung | Quiz: Gewaltenteilung | katalog (Miniquiz) |
| cf124 | Die Einschränkung von Grundrechten | Wann dürfen Grundrechte eingeschränkt werden? | offen, leer |
| 0f538 | An welchen Stellen unterwandere ich … | Negative Meinungen zu Parteien belegen (Buch S. 144) | offen, leer |
| 97c62 | An welchen Stellen unterwandere ich … | Wahlbeteiligung und Parteimitglieder: Grafiken analysieren (Buch S. 144–145) | offen, leer |
| 035b0 | Demokratiegefährdung durch Extremismus und Populismus | Quiz: Extremismus und Populismus | katalog (Miniquiz) |
| 8125b | Was ist die vierte Gewalt? | Medien als vierte Gewalt erklären | aufgabe |
| dc529 | Der Einfluss von Medien auf unsere Meinung | Quiz: Wie Medien berichten | katalog (Miniquiz) |
| 347dd | Der Einfluss von Medien auf unsere Meinung | Das Sender-Empfänger-Modell erläutern | offen |
| e4103 | Fake News und Social Media | Fünf kritische Fragen gegen Fake News | offen |
| 5be14 | Fake News und Social Media | Begriffe zu Fake News und Social Media zuordnen | katalog (Begriffe zuordnen) |
| 8645c | Fake News und Social Media | Quiz: Social Media und Fake News | katalog (Miniquiz) |
| 8af92 | Verantwortung der Medien und Nutzer | Quiz: Pressefreiheit und Verantwortung der Medien | katalog (Miniquiz) |
| 97da8 | Verantwortung der Medien und Nutzer | Rechte und Pflichten von Medien beschreiben | aufgabe |
| 8dfb2 | Einfluss von Interessenverbänden … | Fallbeispiel Verbrenner-Aus: Wer beeinflusst die Politik? | material |
| 24ebb | Einfluss von Interessenverbänden … | Begriffe zu Interessenverbänden und Gewerkschaften zuordnen | katalog (Begriffe zuordnen) |
| f8934 | Einfluss von Interessenverbänden … | Quiz: Lobbyismus | katalog (Miniquiz) |

- **2f60b:** Die zwei „Varianten" sind verschiedene Texte (Geschichte der Demokratie; Wort und Herrschaftsformen), keine gleichwertigen Fassungen. Deshalb zwei Elemente nacheinander statt „1 von 2".
- **Aufgabensequenzen ausgepackt (3):** 8125b und 97da8 (je eine Freitextfrage mit KI-Rückmeldung), 8dfb2 (ein PDF-Material); Kennungen und Inhalte unverändert, der Auftragstext steht als Aufgabenstellung an der Aufgabe. 97da8 hat keine Musterlösung und ist damit unvollständig. 8dfb2 hat nur das Material und den Arbeitsauftrag „Untersuche, wie …“, aber keine Frage zum Beantworten.
- **KI-Tutor (2):** Die Abschlussregel fehlte und ist ergänzt, abgeleitet aus der internen Anweisung. Dialogname = Titel. ac2b2 verweist auf einen Text und ein Video „im Materialbereich“; an der Übung hing kein Material.
- **Offen, leer (7):** keine fertige Fassung, Auftragstext als Aufgabenstellung und Kurzbeschreibung. Unvollständig.
- **Übergreifende Aufgaben eingeordnet (Inhalt unverändert, „GE", „Pflicht"):** Die Gemeinde → Demokratie bedeutet Mitmachen; Aufrufe untersuchen und Demokratische Mitwirkungsrechte wahrnehmen → Partizipationsformen; Vom Kreuz auf dem Wahlzettel zur Sitzverteilung und Wahlabend und jetzt?! → LP2 - Wahl; Gleichschaltung 1933 → Die Einschränkung von Grundrechten; Wahlbeteiligung der Bundestagswahlen - Grafik → An welchen Stellen unterwandere ich …; Projekte stärken Demokratie → Demokratiegefährdung durch Extremismus und Populismus; Einfluss von Medien → Der Einfluss von Medien auf unsere Meinung; Analyse von Fake News → Fake News und Social Media; Einfluss von Interessenverbänden … → gleichnamiges Lernpaket.
- **Doppelung:** „Wahlbeteiligung der Bundestagswahlen - Grafik" (nur eine leere Freitextfrage) und 97c62 behandeln dieselbe Grafik M1.
- **Nicht angefasst:** „Analyse eines nationalistischen Zeitungsartikels von 1914" und „Das Attentat von Sarajevo" gehören zur Einheit, hängen aber an einem Themenfeld, das es in der Einheit nicht gibt (Erster Weltkrieg). Vermutlich aus einer anderen Einheit kopiert.
- **Unverändert:** Wissensspeicher, Abschlüsse, die drei Projekte.
- **Arbeitspläne angepasst (2026-12-09):** Sicherung: `mp/private/69cb7e99726da2a1d81bee50/app-users/69cb7e99726da2a1d81bee51/77d3599a103f1f19cb745489be21581c_backup_arbeitsplaene_demokratie_2026-12-09.json`. Entfernt sind die Einzelbausteine, die jetzt in einem Lernpaket liegen (G-Pläne je 7, E-Pläne je 8), und die dadurch leeren KI-Bündel (je Plan 4). Die Lernpakete standen schon in den Plänen; „An welchen Stellen unterwandere ich …“ steht weiter nur in den E-Plänen. Niveau nach den bisherigen Plänen: „Aufrufe untersuchen“ stand nur im G-Plan und ist jetzt „G“; „Demokratische Mitwirkungsrechte wahrnehmen“ und „Wahlabend und jetzt?!“ standen nur in den E-Plänen und sind jetzt „E“. „Gleichschaltung 1933“ und „Projekte stärken Demokratie“ standen in keinem Plan; auf Wunsch der Lehrkraft jetzt „E“. Das Projekt „Der Faktencheck-Guide“ stand in keinem Plan und steht jetzt im Projektbereich der E-Pläne hinter den beiden anderen. Die Aufgaben aller drei Projekte sind jetzt „E“ (vorher Faktencheck-Guide und „Politische Entscheidungen betreffen uns alle“ „GE“).

## Nachtrag Berufliche Selbstverwirklichung (2026-12-09)

Eine Übung war bei der Umwandlung übersehen worden: 6af9c (offene Aufgabe mit fertiger Fassung, Lernpaket „Bildungswege im Vergleich"). Ausgeblendet (vorher 'new'), neu als „Durchlässigkeit des Bildungssystems: Text und Bild M1 auswerten" auf Platz 1, „GE", „Pflicht", Entwurf. Die zwei KI-Tutor-Aufgaben des Lernpakets rücken auf Platz 2 und 3.

## Einheit Rechtschreibung, Grammatik und Zeichensetzung (umgewandelt am 2026-12-09)

Die 11 Übungen sind ausgeblendet, vorher sync_status 'new'. Daraus wurden 11 Aufgaben, alle Entwürfe mit „GE" und „Pflicht". Die Lernpakete hatten noch keine Aufgaben. Zusammengefasst wurde nichts.

| Übung | Lernpaket | Platz | Titel | Element |
|---|---|---|---|---|
| 2acae | Getrennt- und Zusammenschreibung | 1 | Lückentext: Getrennt- und Zusammenschreibung | katalog, leer |
| d4b84 | Getrennt- und Zusammenschreibung | 2 | Bildbeschriftung: Getrennt- und Zusammenschreibung | katalog, leer |
| 94785 | Getrennt- und Zusammenschreibung | 3 | Quiz: Getrennt- und Zusammenschreibung | katalog, leer |
| f8bb7 | s-Schreibung | 1 | Quiz: s-Schreibung | katalog, leer |
| e7143 | Groß- und Kleinschreibung | 1 | Lückentext: Ausgewogene Ernährung (1 von 4) | katalog mit 4 Varianten |
| 28702 | Groß- und Kleinschreibung | 2 | Bildbeschriftung: Matrosen in Kiel | katalog |
| ad22e | Groß- und Kleinschreibung | 3 | Reihenfolgen ordnen | katalog ×3 (Sortierung) |
| d3848 | Groß- und Kleinschreibung | 4 | Quiz: Italien | katalog (Miniquiz) |
| 94ea8 | Groß- und Kleinschreibung | 5 | Begriffe zuordnen: Deutsch und Englisch | katalog |
| d54dc | Groß- und Kleinschreibung | 6 | Offene Aufgabe: Groß- und Kleinschreibung | offen, leer |
| cd65e | Groß- und Kleinschreibung | 7 | Gespräch mit dem KI-Tutor: Groß- und Kleinschreibung | brian |

- **Testinhalte:** Kein Inhalt passt zum Thema der Einheit (Weinregionen Italiens, Kontinente und Jahreszeiten ordnen, englische Vokabeln, ein Bild „Matrosen in Kiel“, Platzhaltertexte wie „asdfasdf“). Das sieht nach einer Testeinheit aus. Übernommen wurde trotzdem alles unverändert.
- **e7143:** vier gleichwertige Umformulierungen desselben Textes, deshalb ein Element mit Varianten.
- **ad22e:** Die drei Varianten sind verschieden (Kontinente, Jahreszeiten, Platzhalter), deshalb drei Elemente nacheinander.
- **cd65e:** Anweisung und interne Anweisung sind Platzhalter. Eine Abschlussregel ließ sich daraus nicht ableiten und fehlt.
- **Arbeitspläne:** Keine der Übungen stand als Einzelbaustein in einem Plan, deshalb ist nichts angepasst.
- **Gelöscht am 2026-12-09:** Die Lehrkraft hat bestätigt, dass es eine Testeinheit war. Die Einheit ist mit allen zugehörigen Daten gelöscht (159 Datensätze: Themenfelder, Lernpakete, Lernziele, Übungen, Varianten, Aufgaben, Arbeitsplan-Zuordnungen).
