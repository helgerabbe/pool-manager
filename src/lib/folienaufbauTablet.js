import { CI_TEXT, CI_BOXEN, CI_HILFEN } from '@/lib/folienCI';
import { vorlagenAufbau } from '@/lib/folienaufbauInhalt';

const titel = (f) => ['Inhaltsbereich · oben links', CI_TEXT.titel.name, f.titel || 'Überschrift'];
const notiz = (ort, inhalt) => [ort, 'Texteingabe (lang) · Notizfeld', inhalt];
const uebungen = { lueckentext: 'Lückentext', zuordnen: 'Zuordnen', reihenfolge: 'Reihenfolge', richtig_falsch: 'Richtig/Falsch', multiple_choice: 'Multiple Choice', bildbeschriftung: 'Bildbeschriftung', zuordnungstraining: 'Zuordnungstraining', ki_quiz: 'KI-Quiz', materialaufgabe: 'Materialaufgabe', sprechaufgabe: 'Sprechaufgabe' };

export function tabletAufbau(f) {
  if (f.brainstorming_tablet && f.kanal === 'digital') {
    const m = f.brainstorming_tablet;
    const zeilen = [titel(f), ['Inhaltsbereich · direkt unter dem Titel', `Inhaltsbox „${CI_BOXEN.aufgabe.titel}“`, [f.inhalt, f.methodisch].filter(Boolean).join(' · ')]];
    if (['sammeln', 'sichten'].includes(m)) zeilen.push(['Arbeitsfläche · unter dem Auftrag, drei Spalten', 'Eingabefeld (kurz) · Ideenkarten', 'Je ein Stichwort pro Karte, beim Sichten auch überarbeitbar']);
    if (m === 'ordnen') zeilen.push(['Arbeitsfläche · oberhalb der Mindmap', CI_TEXT.fliess.name, 'Eigene Notizen aus der Sammlung']);
    if (['ordnen', 'mindmap'].includes(m)) zeilen.push(['Mindmap · mittig über den Ästen', 'Ellipse · Text', f.mindmap_zentrum], ['Mindmap · zwischen Zentrum und Ästen', 'Linie', 'Drei Verbindungen vom Zentrum zur Astreihe'], ['Mindmap · darunter, drei Spalten', m === 'ordnen' ? 'Eingabefeld (kurz) · je zwei je Ast' : 'Textfeld · Zwischenüberschrift und Fließtext', 'Oberbegriff steht jeweils über seinen Stichwörtern']);
    if (m === 'auswerten') zeilen.push(['Arbeitsfläche · unter dem Auftrag', 'Eingabefeld (kurz)', 'Mein sinnvollster nächster Schritt']);
    return zeilen;
  }
  const modus = f.kanal === 'digital' && f.brain_dump_tablet;
  if (modus) {
    const zeilen = [titel(f)];
    if (f.satz) zeilen.push(['Inhaltsbereich · unter dem Titel', CI_TEXT.fliess.name, f.satz]);
    if (f.untertitel) zeilen.push(['Inhaltsbereich · unter Titel bzw. Einleitung', CI_TEXT.zwischen.name, f.untertitel]);
    if (modus === 'orientierung') (f.phasen || []).forEach((p, i) => zeilen.push([`Inhaltsbereich · Karte ${i + 1} von links`, 'Ablaufkarte · Tablet-Variante', `${p.name}: ${p.satz} (Sozialform-Piktogramm oben, nummerierte Zwischenüberschrift und Text darunter)`]));
    if (['abruf', 'abgleich', 'plenum', 'transfer'].includes(modus)) zeilen.push(['Inhaltsbereich · über der Arbeitsfläche', `Inhaltsbox „${CI_BOXEN.aufgabe.titel}“`, [f.inhalt, f.methodisch, ...(f.punkte || [])].filter(Boolean).join(' · ') || 'Arbeitsauftrag']);
    if (modus === 'abruf') zeilen.push(['Arbeitsfläche · unter dem Auftrag', 'Freie Schreibfläche', 'Meine ersten Notizen: Handschrift und Skizzen']);
    if (['abgleich', 'plenum'].includes(modus)) zeilen.push(['Arbeitsfläche · linke Spalte', 'Freie Schreibfläche', 'Meine ersten Notizen (nur ansehen)'], ['Arbeitsfläche · rechte Spalte', 'Freie Schreibfläche', `Meine Ergänzungen und Korrekturen (${modus === 'abgleich' ? 'mit dem Stift bearbeiten' : 'nur ansehen'})`]);
    if (modus === 'transfer') zeilen.push(notiz('Arbeitsfläche · unter dem Auftrag', 'Meine Erklärung in einem Satz (bearbeitbar)'));
    return zeilen;
  }
  if (f.tablet_mitlesen) return vorlagenAufbau(f);
  if (f.placemat) return [titel(f), ['Inhaltsbereich · unter dem Titel', 'Inhaltsbox „Aufgabe“', f.inhalt || 'Arbeitsauftrag']];
  if (f.vorlage === 'phase' && f.phase === 'Share') return [['Inhaltsbereich · oben', 'Ergebnisanzeige · Textfeld', 'Euer Ergebnis aus der Pair-Phase'], ['Inhaltsbereich · links unter dem Ergebnis', 'Meldeknopf', 'Ich möchte etwas sagen']];
  if (['phase', 'impuls'].includes(f.vorlage)) return [
    ...(f.tipps?.length ? [['Inhaltsbereich · rechts oben', CI_HILFEN.tipp.titel, 'Glühbirne öffnet gestufte Tipps']] : []),
    notiz('Inhaltsbereich · als große Arbeitsfläche', f.phase === 'Pair' ? 'Gemeinsames Notizfeld' : 'Meine Ideen'),
  ];
  if (f.vorlage === 'sammlung') return [titel(f), ['Inhaltsbereich · unter dem Titel', CI_TEXT.fliess.name, f.frage || 'Leitfrage der Sammlung'], ['Inhaltsbereich · unter der Leitfrage', 'Textfeld', 'Deine Notizen zum Nachlesen'], ['Inhaltsbereich · links unter den Notizen', 'Meldeknopf', 'Ich möchte etwas sagen']];
  if (f.vorlage === 'satzanfaenge') return [titel(f), ['Inhaltsbereich · unter dem Titel', 'Satzanfänge', 'Sprachliche Starthilfen und Arbeitsfläche']];
  if (uebungen[f.vorlage]) return [['Inhaltsbereich · gesamte Arbeitsfläche', `Grafische Elemente interaktiver Aufgabenfolien · ${uebungen[f.vorlage]}`, 'Formatbezogene Aufgabenansicht']];
  return vorlagenAufbau(['runden', 'zufall'].includes(f.vorlage) ? { ...f, passiv: true } : f);
}