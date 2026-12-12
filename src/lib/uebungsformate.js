// Aufgabenformate (2026-10-24): eigener Bereich neben Standardfolien und Layoutvorlagen.
// Ein Aufgabenformat füllt die Leerstelle einer Rahmenfolie.
// digital: Tablet-Ansicht + Tafel-Arbeitsauftrag (umschaltbar zur interaktiven Tafel).
// analog: Übung an der Tafel; Tablets zeigen nur den Hinweis nach vorne.
export const ANALOG_HINWEIS = 'Wir lösen gerade etwas gemeinsam an der Tafel. Bitte richte deine Aufmerksamkeit dorthin.';

// Noch aus dem Pool-Manager-Katalog zu übernehmende Formate (nur Übersicht, noch ohne Skizze).
export const NOCH_OFFEN = [
  'Offene Aufgabe',
  'KI-Check', 'KI-Tutor Aufgabe (Brian)', 'Aufgabensequenz', 'Test', 'Bearbeitung bestätigen',
  'Text lesen', 'Video / Audio', 'Slideshow', 'Kompaktwissen', 'Lehrwerk/Quelle', 'Link / URL', 'Externer Inhalt',
];

export const UEBUNGSFORMATE = [
  // Lückentext, Begriffe zuordnen, Reihenfolge, Richtig/Falsch, Multiple Choice und Bildbeschriftung (Demo-Inhalt)
  // sind seit Etappe 7 (2026-12-12) entfernt: Sie entstehen als echte Übung in der Übungswerkstatt.
  { key: 'zuordnungstraining', name: 'Zuordnungstraining', digital: true, analog: false, tablet_vorlage: 'zuordnungstraining',
    folie: { vorlage: 'phase', folientyp: 'aufgabe', titel: 'Trainiere die Paare', sozialform: 'EA', leise: true, minuten: 8, schritt: 1, schritte: 3, methodisch: 'Arbeite allein und leise.', inhalt: 'Ordne jedem Begriff die richtige Bedeutung zu, bis alles sitzt.' },
    tablet: 'Ein Begriff groß, darunter vier Antworten; jedes Paar muss zweimal richtig sein, ein Fehler setzt es zurück. Geübt wird in Runden zu je vier Paaren, ein Balken zeigt, wie viele sitzen.',
    tafel_digital: 'Arbeitsauftrag: Titel, Arbeitsweise, Auftrag, Timer.' },
  { key: 'sprechaufgabe', name: 'Sprechaufgabe', digital: true, analog: false, tablet_vorlage: 'sprechaufgabe',
    folie: { vorlage: 'phase', folientyp: 'aufgabe', titel: 'Sprich es aus', sozialform: 'EA', leise: false, minuten: 5, schritt: 1, schritte: 3, methodisch: 'Arbeite allein, sprich leise in dein Gerät.', inhalt: 'Nimm deine Antwort auf. Du bekommst sofort eine Rückmeldung.' },
    tablet: 'Aufgabe oben, darunter ein großes Mikrofon; antippen startet, erneut antippen stoppt die Aufnahme. Danach zeigt die KI, was gelungen ist und was fehlt; begrenzte Versuche.',
    tafel_digital: 'Arbeitsauftrag: Titel, Arbeitsweise, Auftrag, Timer.' },
  { key: 'materialaufgabe', scroll: true, name: 'Materialaufgabe', digital: true, analog: false, tablet_vorlage: 'materialaufgabe',
    folie: { vorlage: 'phase', folientyp: 'aufgabe', titel: 'Arbeite mit dem Material', sozialform: 'EA', leise: true, minuten: 8, schritt: 1, schritte: 3, methodisch: 'Arbeite allein und leise.', inhalt: 'Sieh dir das Material genau an und beantworte die Fragen.' },
    tablet: 'Material oben (Text, Bild, Audio oder Film), darunter Fragen mit Kurzantwort, Auswahl oder Richtig/Falsch; „Prüfen“ zeigt, was stimmt, „Neu“ setzt zurück.',
    tafel_digital: 'Arbeitsauftrag: Titel, Arbeitsweise, Auftrag, Timer.' },
  { key: 'ki_quiz', scroll: true, name: 'KI-Quiz', digital: true, analog: false, tablet_vorlage: 'ki_quiz',
    folie: { vorlage: 'phase', folientyp: 'aufgabe', titel: 'Erkläre es in eigenen Worten', sozialform: 'EA', leise: true, minuten: 8, schritt: 1, schritte: 3, methodisch: 'Arbeite allein und leise.', inhalt: 'Beantworte die Fragen in ganzen Sätzen. Du bekommst zu jeder Antwort eine Rückmeldung.' },
    tablet: 'Offene Fragen untereinander mit Schreibfeld; „Abgeben“ schickt die Antwort einmal an die KI, die kurz zurückmeldet, was gelungen ist und was fehlt.',
    tafel_digital: 'Arbeitsauftrag: Titel, Arbeitsweise, Auftrag, Timer.' },
  { key: 'notizen', scroll: true, name: 'Eigene Notizen machen', digital: true, analog: false },
  { key: 'satzanfaenge', name: 'Satzanfänge ergänzen', digital: true, analog: false },
];