import { CI_BOXEN, CI_TEXT } from '@/lib/folienCI';

// Jede Zeile: relative Position, Baustein aus dem Layout-Konzept, Einsatz auf der Folie.
const titel = (f, ort = 'Inhaltsbereich · oben links') => [ort, CI_TEXT.titel.name, f.titel || 'Überschrift'];
const text = (ort, inhalt) => [ort, CI_TEXT.fliess.name, inhalt];
const box = (ort, art, inhalt) => [ort, `Inhaltsbox „${CI_BOXEN[art].titel}“`, inhalt];
const entwurf = (f) => [['Inhaltsbereich · oben', CI_TEXT.klein.name, 'Kennzeichnung als Bauauftrag'], titel(f, 'Inhaltsbereich · darunter'), ...(f.beschreibung ? [text('Inhaltsbereich · unter dem Titel', f.beschreibung)] : [])];
const blick = (p) => [p.name, p.satz].filter(Boolean).join(': ');

export function vorlagenAufbau(f) {
  if (f.mindmap_zeigen) return [titel(f), text('Inhaltsbereich · unter dem Titel', f.satz),
    ['Mindmap · mittig über den Ästen', 'Ellipse · Text', f.mindmap_zentrum],
    ['Mindmap · zwischen Zentrum und Ästen', 'Linie', 'Drei Verbindungen zeigen die Zuordnung zum Thema'],
    ...(f.mindmap_aeste || []).map((a, i) => [`Mindmap · Ast ${i + 1} von links`, 'Textfeld · Zwischenüberschrift und Fließtext', `${a.name}: ${a.ideen}`]),
  ];
  switch (f.vorlage) {
    case 'fokus': return [...(f.titel ? [titel(f)] : []), ...(f.satz ? [text(f.titel ? 'Inhaltsbereich · links unter dem Titel' : 'Inhaltsbereich · oben links', f.satz)] : []), ...(f.bild ? [[f.bild_verblassend ? 'Inhaltsbereich · am unteren Rand, über die Breite' : 'Inhaltsbereich · rechts unten', 'Bild · verblassend', 'Motiv zum Fokus-Satz']] : [])];
    case 'uebersicht': return [titel(f), ['Inhaltsbereich · unter dem Titel', CI_TEXT.zwischen.name, f.untertitel || 'Einordnung des Ablaufs'], ...(f.phasen || []).slice(0, 4).map((p, i) => [`Inhaltsbereich · Ablaufreihe, Karte ${i + 1} von links`, 'Ablaufkarte', `${blick(p)} (${p.sozialform ? 'Sozialform-Piktogramm' : 'Schrittnummer'} oben, Zwischenüberschrift und Text darunter)`]), ...((f.phasen?.length || 0) > 1 ? [['Inhaltsbereich · zwischen den Karten', 'Pfeil (dünn)', 'Markiert die Leserichtung von links nach rechts']] : [])];
    case 'uebergang': return [['Inhaltsbereich · mittig, über dem Titel', 'Sozialform-Piktogramm mit Beschriftung', f.sozialform || 'Einzelarbeit'], titel(f, 'Inhaltsbereich · mittig'), text('Inhaltsbereich · mittig unter dem Titel', f.satz || 'Kurze Wechselanweisung')];
    case 'impuls': return [['Inhaltsbereich · zentral, ohne Überschrift', 'Bild · Bildrahmen', f.bild ? 'Stummer Bildimpuls' : 'Platzhalter für den Impuls; kein Bild hinterlegt']];
    case 'sammlung': return [titel(f), text('Inhaltsbereich · unter dem Titel', f.frage || 'Leitfrage der Sammlung'), ...(f.satzimpulse?.length ? [['Inhaltsbereich · unter der Leitfrage', 'Satzanfänge', f.satzimpulse.join(' · ')]] : []), ['Inhaltsbereich · unter der Leitfrage bzw. den Satzanfängen', 'Ergebnisanzeige · offene Liste', 'Live-Mitschrift in zwei Spalten'], ['Inhaltsbereich · am Fuß der Ergebnisanzeige', 'Eingabefeld (kurz)', 'Mitschreiben; Enter fügt einen Beitrag hinzu']];
    case 'sicherung': return [titel(f), box('Inhaltsbereich · unter dem Titel', 'merksatz', f.punkte?.slice(0, 4).join(' · ') || 'Fachliche Sicherung')];
    case 'satzanfaenge': return [titel(f), box('Inhaltsbereich · unter dem Titel', 'aufgabe', f.inhalt || 'Arbeitsauftrag'), ...(f.satzimpulse?.length ? [['In der Aufgabenbox · unter dem Auftrag', 'Satzanfänge', 'Sprachliche Starthilfen']] : [])];
    case 'entwurf': return entwurf(f);
    case 'ablauf': return [titel(f), ...(f.ziel ? [box('Inhaltsbereich · unter dem Titel', 'merksatz', f.ziel)] : []), ['Inhaltsbereich · unter dem Titel bzw. dem Ziel', 'Nummerierte Liste', 'Schritte in zwei Spalten, jeweils mit einer Nummer im Kreis']];
    case 'raum': return [['Inhaltsbereich · links', 'Raumskizze', 'Grafische Aufstellung im Raum'], titel(f, 'Inhaltsbereich · rechte Spalte'), text('Inhaltsbereich · rechts beim Titel', 'Bezeichnung und Anweisung zur Aufstellung'), ...(['tische', 'staende'].includes(f.aufstellung || 'tische') && f.gruppen > 0 ? [['Inhaltsbereich · rechts unter der Anweisung', 'Gruppenkennung', 'Anzahl und Einteilung der Gruppen']] : []), ...(f.rollen?.some(Boolean) ? [['Inhaltsbereich · rechts unter der Anweisung', 'Rollenkennzeichnung', f.rollen.filter(Boolean).slice(0, 4).join(' · ')]] : [])];
    case 'runden': return [titel(f, 'Inhaltsbereich · linke Spalte'), ['Inhaltsbereich · links unter dem Titel', 'Schrittfortschritt · Punkte', 'Aktuelle Runde und Rundenanzahl'], ...(f.fragen?.some(Boolean) ? [box('Inhaltsbereich · links unter der Rundenanzeige', 'aufgabe', 'Frage der aktuellen Runde')] : []), ...(f.wechsel ? [text('Inhaltsbereich · links unter der Rundenanzeige bzw. Frage', f.wechsel)] : []), ['Inhaltsbereich · rechte Spalte', 'Timer · Ring', 'Restzeit der Runde'], ...(!f.passiv ? [['Inhaltsbereich · rechts unter dem Timer', 'Hauptaktion / Zurücksetzen', 'Runde starten, wechseln oder zurücksetzen']] : [])];
    case 'zufall': return [titel(f, 'Inhaltsbereich · linke Spalte'), ['Inhaltsbereich · rechte Spalte', 'Zufallsgenerator', 'Ausgelostes Ergebnis'], ...(!f.passiv ? [['Inhaltsbereich · links unter dem Titel', 'Hauptaktion / Zurücksetzen', 'Ziehen oder würfeln; nach der Ziehung ggf. neu mischen']] : [])];
    case 'partnersuche': return [titel(f, 'Inhaltsbereich · rechts'), ['Inhaltsbereich · links', 'Bild', 'Motiv zur Partnersuche'], ['Inhaltsbereich · rechts beim Titel', 'Sozialform-Piktogramm und Fließtext', 'Suchform und Anweisung']];
    case 'einschub': return [['Inhaltsbereich · um den gesamten Einschub', 'Rahmen · gestrichelt', 'Kennzeichnet einen Platzhalter'], ['Inhaltsbereich · mittig über dem Titel', 'Symbol (Piktogramm)', 'Stapel für mehrere Folien'], titel(f, 'Inhaltsbereich · mittig'), text('Inhaltsbereich · mittig unter dem Titel', f.satz || 'Hinweis auf nachfolgende Unterrichtsfolien'), ['Inhaltsbereich · mittig unter dem Hinweis', CI_TEXT.klein.name, 'Platzhalter · mehrere Folien']];
    case 'abstimmung': return [titel(f), text('Inhaltsbereich · unter dem Titel', 'Anweisung zur gewählten Abstimmungsart'), ['Inhaltsbereich · unter der Anweisung, zweispaltig', 'Textfeld', 'Ein Kasten je Abstimmungspunkt mit dessen Bezeichnung'], ['In den Kästen · unter dem jeweiligen Punkt', 'Antwortknöpfe / Ergebnisanzeige', 'Je nach Abstimmungsart: bewerten, auswählen oder Stimmen zählen']];
    default: return f.inhalt || (f.tablet_mitlesen && f.vorlage === 'phase')
      ? [titel(f), box('Inhaltsbereich · direkt unter dem Titel', 'hinweis', f.methodisch || 'Vorgehen'), box('Inhaltsbereich · unter dem Hinweis', 'aufgabe', f.inhalt || 'Arbeitsauftrag')]
      : [titel(f), box('Inhaltsbereich · unter dem Titel', 'aufgabe', f.auftrag || 'Arbeitsauftrag'), ...(f.hinweis ? [[ 'Inhaltsbereich · unter der Aufgabenbox', CI_TEXT.klein.name, f.hinweis]] : [])];
  }
}