// Layout-Spezifikation und statische Anschauungsbeispiele, keine Live-Vorlagen.
export const METHODEN_LAYOUT = [
  {
    id: 'stimmen', name: 'Concept Cartoons', baustein: 'Impulsbild mit gleichwertigen Stimmen', typ: 'inhalt', sozialform: 'EA',
    titel: 'Warum beschlägt das Glas?',
    tafel: 'Ein gemeinsames Phänomen im Bild; darunter auf dem gleichen Raster zwei bis vier gleich große Sprechblasen mit Figurenkennung. Gleiche Farbe, Schrift und Gewichtung. Keine Figur wird als richtig oder falsch markiert.',
    tablet: 'Bild zuerst, dann dieselben Stimmen in derselben Reihenfolge. Bei wenig Platz untereinander. Eigene Vermutung und Begründung folgen als getrenntes Arbeitsfeld, nicht in der Sprechblase.',
    wechsel: 'Impuls → eigene Vermutung → Austausch und Auflösung. Auflösung erst auf einer Sicherungsfolie, nicht durch Farbe oder Form der ursprünglichen Stimmen.',
  },
  {
    id: 'gruppen', name: 'Gruppenpuzzle', baustein: 'Gruppenwechsel mit Materialfach', typ: 'organisation', sozialform: 'GA',
    titel: 'Wechselt in eure Expertengruppe',
    tafel: 'Ablaufkarten im Inhaltsraster: Stammgruppe → Expertengruppe → Stammgruppe. Der aktuelle Schritt trägt einen Textmarker; daneben steht der gemeinsame Wechselauftrag. Keine persönlichen Zuteilungen oder privaten Materialien an der Tafel.',
    tablet: 'Oben rechts steht die aktuelle Gruppenkennung im bekannten Gruppenstil. Im Inhalt erscheinen zuerst der nächste Treffpunkt und die eigene Rolle, dann nur das dafür freigegebene Material und der Auftrag.',
    wechsel: 'Wechsel nach Freigabe durch die Lehrkraft. Beim Rückwechsel bleiben die eigenen Expertennotizen verfügbar; Kennung und Material wechseln mit dem Schritt.',
  },
  {
    id: 'vergleich', name: 'Peer Instruction', baustein: 'Zwei Abstimmungsrunden im Vergleich', typ: 'sicherung', sozialform: 'PL',
    titel: 'Wie hat sich eure Einschätzung verändert?',
    tafel: 'Gleiche Frage, Antworttexte, Reihenfolge und Balkenskala in beiden Spalten. „Vor dem Austausch“ links, „Nach dem Austausch“ rechts. Nur freigegebene, anonyme Verteilungen; Anzahl der Stimmen je Runde und Prozentwerte stehen dabei.',
    tablet: 'In beiden Runden dieselben Antwortkarten im gleichen Aufbau. Die laufende Runde ist beschriftet; nach Abgabe steht dort der Wartezustand. Der Vergleich zeigt nach Freigabe dieselben Werte, im Hochformat untereinander.',
    wechsel: 'Einzelwahl → Partnergespräch → erneute Einzelwahl → Vergleich. Die erste Verteilung bleibt während der Zweitwahl verborgen, damit sie keine Antwort vorgibt. Die Lehrkraft gibt den Vergleich frei.',
  },
  {
    id: 'exponat', name: 'Galeriegang', baustein: 'Exponat mit Kriterien und Rückmeldung', typ: 'aufgabe', sozialform: 'GA',
    titel: 'Sieh dir das Plakat an und gib Rückmeldung',
    tafel: 'Standkennung, Exponat im vorhandenen Medienrahmen und zwei kurze Kriterien. Die Tafel zeigt keine laufenden Einzelrückmeldungen; die Lehrkraft kann ausgewählte Beispiele für die Auswertung freigeben.',
    tablet: 'Exponat und Kriterien bleiben zusammen. Darunter stehen Felder für eine Stärke und einen konkreten nächsten Schritt. Das verantwortliche Team sieht die freigegebenen Rückmeldungen später direkt neben dem Exponat und überarbeitet es dort.',
    wechsel: 'Ansehen → Rückmeldung geben → überarbeiten. Standkennung und Kriterien bleiben stabil, damit Rückmeldung und Überarbeitung demselben Exponat zugeordnet sind.',
  },
];