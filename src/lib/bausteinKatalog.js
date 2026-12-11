// Bausteinkatalog des Stundenbaukastens (2026-12-11, Konzept „Grafische Unterrichtsplanung“, Kapitel Bausteinkatalog).
// Kategorien stehen fest im Code; die Unterkategorien liegen als Datensatz `StundenBaustein` in der Datenbank
// (pflegbar wie der Methodenkatalog). UNTERKATEGORIEN unten ist die Vorgabe, falls der Datensatz fehlt.
// Nicht verwechseln mit base44/shared/bausteinKatalog.js (Vokabular für den Kursbau).
import { STANDARD_FOLIEN } from '@/lib/standardFolienBibliothek';
import { FOLIEN_VORLAGEN } from '@/lib/folienVorlagen';
import { BEFUELLBARE_STANDARDS } from '@/lib/befuellbareStandardfolien';
import { REGIE_START } from '@/lib/regieFolien';

/** Die neun Kategorien und die freie Karte, in der Reihenfolge einer Stunde. `wer` steht klein unter dem Namen. */
export const KATEGORIEN = {
  einsteigen: { label: 'Einsteigen', wer: 'Lehrkraft und Klasse', hinweis: 'Wie fange ich an? Ritual, informieren, anknüpfen, Neugier wecken' },
  zeigen: { label: 'Zeigen und erklären', wer: 'Lehrkraft', hinweis: 'Inhalt, den die Lehrkraft mitbringt' },
  organisieren: { label: 'Stunde organisieren', wer: 'Lehrkraft', hinweis: 'Ablauf, Partner, Gruppen, Raum, Runden' },
  gespraech: { label: 'Gespräche führen', wer: 'Klasse', hinweis: 'Besprechen, sammeln, abwägen' },
  arbeiten: { label: 'Arbeiten und üben', wer: 'Schüler', hinweis: 'Eine Aufgabe bearbeiten, allein, gemeinsam oder im Team' },
  vorstellen: { label: 'Ergebnisse vorstellen', wer: 'Schüler', hinweis: 'Zeigen, was in der Stunde entstanden ist' },
  live: { label: 'Live-Plenum', wer: 'alle gleichzeitig', hinweis: 'Antworten und Meinungen einsammeln' },
  spielen: { label: 'Spielen', wer: 'Klasse', hinweis: 'Quiz, Teamspiel, Ratespiel, Rollenspiel, Bewegung' },
  beenden: { label: 'Stunde beenden', wer: 'Lehrkraft und Klasse', hinweis: 'Reflexion, Exit-Ticket, Hausaufgabe, Ausblick' },
  frei: { label: 'Freie Karte', wer: 'offen', hinweis: 'Für alles, was nirgends passt' },
};

/** Alte Bausteintypen (bis 2026-12-10) → neue Kategorien. */
export const ALT_TYP = { leer: 'frei', zeigen: 'zeigen', regie: 'organisieren', gespraech: 'gespraech', bearbeiten: 'arbeiten', praesentieren: 'vorstellen', plenum: 'live' };

const u = (kategorie, schluessel, name, passt, braucht, erzeugt, geraete, dauer, minuten, folien = [], neu = false) =>
  ({ kategorie, schluessel, name, passt, braucht, erzeugt, geraete, dauer, minuten, folien, neu });

/** Vorgabe der Unterkategorien (deckt sich mit dem Konzeptpapier). */
export const UNTERKATEGORIEN = [
  u('einsteigen', 'ritual', 'Ritual', 'die Klasse ankommen soll; jede Stunde gleich', 'Art des Rituals (Begrüßung, Satz/Zahl/Bild des Tages, Stimmungsbarometer, Kopfrechnen)', 'Tafel: Ritualfolie', 'optional', '3–5 Min.', 4, ['ci:begruessung']),
  u('einsteigen', 'informieren', 'Informierender Einstieg', 'Thema und Ziel klar sein sollen', 'Thema, Stundenziel; Ablauf kommt aus der Planung', 'Tafel: Thema, Ziel, Ablauf auf einen Blick', 'nein', '2–3 Min.', 3, ['vorlage:ablauf']),
  u('einsteigen', 'anknuepfen', 'Anknüpfen', 'an die letzte Stunde oder die Hausaufgabe angeschlossen wird', 'was letzte Stunde dran war; ggf. Hausaufgabe', 'Tafel: Leitfrage oder Kurzquiz; Lehrkraft: Lösungen', 'optional', '5–10 Min.', 7, ['vorlage:fokus']),
  u('einsteigen', 'neugier', 'Neugier wecken', 'ein neues Thema beginnt', 'Impuls: Bild, Gegenstand, These, Schätzfrage oder Kopfstandfrage', 'Tafel: Impuls, danach Gesprächsfolie mit Mitschrift', 'optional', '5–10 Min.', 7, ['ci:impuls']),

  u('zeigen', 'foliensatz', 'Foliensatz', 'ein Inhalt erklärt wird', 'Thema, Kernaussagen oder hochgeladenes Material', 'Tafel: Folien; Gerät: auf Wunsch zum Mitlesen', 'optional', '5–15 Min.', 10),
  u('zeigen', 'impuls', 'Impuls', 'ein Bild, eine Quelle oder eine Frage zum Nachdenken anregen soll', 'das Bild, die Quelle oder die Frage', 'Tafel: Impuls groß', 'nein', '2–5 Min.', 3, ['ci:impuls']),
  u('zeigen', 'film', 'Film/Video', 'ein Ausschnitt mehr zeigt als Worte', 'Datei oder Link, Start- und Endmarke', 'Tafel: Film; Gerät: Beobachtungsauftrag auf Wunsch', 'optional', 'nach Länge', 5),
  u('zeigen', 'audio', 'Audio/Hörtext', 'gehört statt gelesen wird', 'Datei', 'Tafel: Player für alle oder Gerät: einzeln mit Kopfhörern', 'optional', 'nach Länge', 5, [], true),
  u('zeigen', 'dokumentenkamera', 'Dokumentenkamera', 'live gezeigt wird: Rechnung, Skizze, Buchseite', 'nichts, die Kamera startet aus der Karte', 'Tafel: Kamerabild, einfrierbar als Foto', 'nein', 'frei', 5, [], true),
  u('zeigen', 'gegenstand', 'Gegenstand', 'ein Objekt im Mittelpunkt steht', 'Name und Beobachtungsfragen', 'Tafel: Foto oder Kamerabild und Fragen', 'nein', '5 Min.', 5, [], true),
  u('zeigen', 'anschauung', 'Interaktive Anschauung', 'sich etwas bewegt oder verändern lässt (Simulation, Modell)', 'Beschreibung des Phänomens', 'Tafel: interaktive Seite; Gerät: auf Wunsch zum Selberprobieren', 'optional', '5–10 Min.', 7),
  u('zeigen', 'merksatz', 'Merksatz/Sicherung', 'das Wichtigste festgehalten wird', 'Kernaussage oder Tafelbild', 'Tafel: Merksatz; Gerät: zum Übernehmen ins Heft', 'nein', '3–5 Min.', 4, ['vorlage:sicherung']),

  u('organisieren', 'phase', 'Phase ankündigen', 'ein neuer Abschnitt beginnt', 'Titel der Phase', 'Tafel: Übergangsfolie', 'nein', '1 Min.', 1, ['vorlage:uebergang']),
  u('organisieren', 'methode', 'Methode erklären', 'eine Methode neu oder selten ist', 'die Methode (aus dem Katalog)', 'Tafel: Ablaufübersicht mit Runden und Rollen', 'nein', '2–3 Min.', 2, ['vorlage:uebersicht']),
  u('organisieren', 'partner', 'Partner finden', 'zu zweit gearbeitet wird', 'Art (Sitznachbar, Zufall, wer fertig ist)', 'Tafel: Regel; Gerät: Partnername', 'optional', '1–2 Min.', 1, ['vorlage:partnersuche']),
  u('organisieren', 'gruppen', 'Raum, Gruppen und Rollen', 'Gruppen, Rollen oder eine Aufstellung im Raum gebraucht werden', 'Gruppenzahl, Bildung (Tisch, Zufall, Lehrkraft), Rollen, Aufstellung (Kreis, Ecken, Linie, Podium, Stände)', 'Tafel: Raumskizze mit Gruppen; Gerät: Gruppe und Rolle; Lehrkraft: Gruppenliste', 'optional', '2–3 Min.', 2, ['vorlage:raum'], true),
  u('organisieren', 'lernort', 'Lernort wählen', 'Schüler den Platz wechseln oder wählen', 'Orte', 'Tafel: Orte; Gerät: Auswahl', 'optional', '1 Min.', 1, ['ci:lernort']),
  u('organisieren', 'runden', 'Runden und Timer', 'gewechselt oder rotiert wird, oder einfach Zeit läuft', 'Rundenzahl, Zeit pro Runde, wer wohin wechselt', 'Tafel: Runde x von n, Countdown, Wechselsignal; Lehrkraft: Nächste Runde', 'optional', 'nach Runden', 5, ['vorlage:runden'], true),
  u('organisieren', 'zufall', 'Zufall', 'jemand oder etwas ausgelost wird', 'was gezogen wird (Name, Zettel, Begriff, Würfel)', 'Tafel: Ziehung', 'nein', '1 Min.', 1, ['vorlage:zufall'], true),

  u('gespraech', 'unterrichtsgespraech', 'Unterrichtsgespräch', 'eine Frage gemeinsam entwickelt wird', 'Leitfrage, ggf. Impuls', 'Tafel: Leitfrage und Mitschrift; Lehrkraft: Impulse und Erwartungshorizont', 'nein', '5–15 Min.', 10, ['vorlage:sammlung']),
  u('gespraech', 'sammeln', 'Sammeln', 'Ideen oder Vorwissen zusammengetragen werden', 'Frage', 'Tafel: Sammelfläche, Lehrkraft ordnet', 'nein', '5–10 Min.', 7, ['vorlage:sammlung']),
  u('gespraech', 'procontra', 'Pro und Contra', 'abgewogen oder debattiert wird', 'Streitfrage', 'Tafel: zwei Spalten', 'nein', '10–15 Min.', 12, ['ci:sammlung_procontra']),
  u('gespraech', 'kleingespraech', 'Partner- oder Gruppengespräch', 'erst im Kleinen gesprochen wird', 'Frage, Zeit', 'Tafel: Frage und Timer', 'nein', '3–10 Min.', 5, ['ci:partnerphase']),

  u('arbeiten', 'buch', 'Im Buch', 'Aufgaben aus dem Schulbuch bearbeitet werden', 'Buchseite und Aufgaben (z. B. S. 34, Nr. 3–4); am besten ein Foto der Seite', 'Tafel: Aufgabe, Zeit, Zusammenarbeit; Lehrkraft: Lösungsfolie', 'nein', '10–20 Min.', 15, ['ci:arbeitsphase_analog', 'vorlage:loesung']),
  u('arbeiten', 'arbeitsblatt', 'Mit einem Arbeitsblatt', 'ein Blatt ausgeteilt wird', 'das Blatt aus dem Material oder als Foto', 'Tafel: Aufgabe, Zeit, Zusammenarbeit; Lehrkraft: Lösungsfolie', 'nein', '10–20 Min.', 15, ['ci:arbeitsphase_analog', 'vorlage:loesung']),
  u('arbeiten', 'geraet', 'Am Gerät', 'digital geübt wird', 'Übung aus dem Fundament oder erstellen lassen', 'Gerät: die Übung; Lehrkraft: Fortschritt der Klasse', 'ja', '10–20 Min.', 15, ['ci:einzelphase']),
  u('arbeiten', 'material', 'Mit Material', 'etwas ausgeteilt wird, an dem gearbeitet wird: Bruchkasten, Atlas, Bildkarten, Modell', 'was ausgeteilt wird, Auftrag', 'Tafel: Auftrag und Zeit; Lehrkraft: Liste „Was muss raus?“', 'nein', '10–20 Min.', 15, ['ci:arbeitsphase_analog'], true),
  u('arbeiten', 'experiment', 'Experiment', 'Schüler selbst experimentieren', 'Fragestellung, Material, Sicherheitshinweise', 'Tafel: Frage, Sicherheit, Schritte Vermutung – Durchführung – Beobachtung – Auswertung; Gerät: Protokoll auf Wunsch; Lehrkraft: Materialliste', 'optional', '15–30 Min.', 20, ['ci:arbeitsphase_analog'], true),
  u('arbeiten', 'stationen', 'An Stationen', 'an mehreren Stationen gearbeitet wird', 'Stationen mit Material und Auftrag; Wechsel frei oder getaktet', 'Tafel: Stationsübersicht, ggf. Runden; Gerät: Laufzettel', 'optional', '20–45 Min.', 30, ['ci:arbeitsphase_analog']),
  u('arbeiten', 'gemeinsam', 'Gemeinsam üben', 'die Klasse eine Aufgabe zusammen löst und die Lehrkraft führt', 'die Aufgabe', 'Tafel: Aufgabe groß und Mitschrift der Lösung', 'nein', '5–15 Min.', 10, ['ci:klassenmodus']),
  u('arbeiten', 'team', 'Teamarbeit', 'Gruppen wirklich zusammenarbeiten und ein Ergebnis entsteht', 'Gruppenzahl und Bildung, Aufgabe gleich oder je Gruppe, Rollen, was am Ende herauskommt', 'Tafel: Gruppen, Auftrag, Zeit; Gerät: Gruppe, Rolle, Material', 'optional', '20–45 Min.', 25, ['ci:gruppenphase']),

  u('vorstellen', 'spiegeln', 'Bildschirm spiegeln', 'jemand am Gerät gearbeitet hat', 'nichts', 'Tafel: Gerät des Schülers; Lehrkraft: Auswahl, wer', 'ja', '2–5 Min. je Ergebnis', 5, [], true),
  u('vorstellen', 'foto', 'Foto an die Tafel', 'auf Papier gearbeitet wurde: Heft, Plakat, Modell', 'nichts', 'Tafel: Foto, auch per Dokumentenkamera', 'optional', '2–5 Min. je Ergebnis', 5, [], true),
  u('vorstellen', 'galerie', 'Galerie', 'mehrere Ergebnisse verglichen werden', 'Anzahl', 'Tafel: Ergebnisse nebeneinander', 'optional', '5–10 Min.', 7, [], true),
  u('vorstellen', 'vortrag', 'Vortrag', 'eine Gruppe oder Person vorne präsentiert', 'Reihenfolge, Zeit pro Vortrag', 'Tafel: Folie oder Foto der Gruppe, Timer; Lehrkraft: Reihenfolge', 'optional', '3–5 Min. je Vortrag', 10, [], true),
  u('vorstellen', 'feedback', 'Feedback nach Kriterien', 'Zuhörer Rückmeldung geben: Galeriegang, Pecha Kucha, Peer-Evaluation', 'Kriterien oder Vorlage', 'Gerät: Feedbackraster; Tafel: Zusammenfassung', 'ja', '3–5 Min.', 4, [], true),

  u('live', 'kartenabfrage', 'Kartenabfrage', 'Ideen oder Vorwissen von allen kommen sollen', 'Frage', 'Gerät: Eingabe; Tafel: Karten, die die Lehrkraft clustert', 'ja', '5–10 Min.', 7, ['ci:kartenabfrage']),
  u('live', 'abstimmung', 'Abstimmung', 'eine Entscheidung oder Einschätzung gefragt ist', 'Frage und Antworten; auf Wunsch zweimal abstimmen und vergleichen', 'Gerät: Auswahl; Tafel: Ergebnis', 'ja', '2–5 Min.', 3, ['ci:abstimmung']),
  u('live', 'positionierung', 'Positionierung', 'Zustimmung auf einer Skala gefragt ist', 'These, Skala', 'Gerät: Schieberegler; Tafel: Verteilung', 'ja', '2–5 Min.', 3, ['ci:positionierung']),
  u('live', 'wortwolke', 'Wortwolke', 'spontane Begriffe gesammelt werden', 'Frage', 'Gerät: Eingabe; Tafel: Wolke', 'ja', '2–3 Min.', 2, [], true),

  u('spielen', 'quiz', 'Quiz', 'Wissen spielerisch abgefragt wird', 'Fragen oder erstellen lassen; alle am Gerät oder per Handzeichen', 'Tafel: Frage, Countdown, Auflösung, Rangliste; Gerät: Antwortfeld', 'optional', '5–15 Min.', 10, [], true),
  u('spielen', 'teamspiel', 'Teamspiel mit Punktestand', 'Teams gegeneinander antreten: Jeopardy, Bingo, Buchstaben-Duell', 'Spielart, Fragen, Teams', 'Tafel: Spielbrett und Punktestand; Lehrkraft: Punkte vergeben', 'optional', '10–20 Min.', 15, [], true),
  u('spielen', 'ratespiel', 'Ratespiel', 'Begriffe umschrieben oder erraten werden: Tabu, Zwei Wahrheiten eine Lüge', 'Begriffe oder Karten', 'Gerät: geheime Karte; Tafel: Zufall und Timer', 'optional', '10–15 Min.', 12, [], true),
  u('spielen', 'rollenspiel', 'Rollenspiel und Szene', 'gespielt wird: Rollenspiel, heißer Stuhl, Talkshow, Standbild', 'Situation, Rollen', 'Gerät: Rollenkarte je Schüler; Tafel: Bühne und Beobachtungsaufträge', 'optional', '15–30 Min.', 20, [], true),
  u('spielen', 'bewegung', 'Bewegungsspiel', 'sich bewegt wird: Wurfball-Kette, TPR', 'Regel', 'Tafel: Regel und Timer', 'nein', '5–10 Min.', 7),

  u('beenden', 'reflexion', 'Reflexion', 'Schüler auf ihr Lernen schauen: Fünf-Finger, Zielscheibe, Two Stars and a Wish', 'Form', 'Tafel: Reflexionsfrage oder Grafik; Gerät: Eingabe auf Wunsch', 'optional', '3–5 Min.', 4, ['ci:reflexion']),
  u('beenden', 'exit', 'Exit-Ticket', 'ein kurzer Lernstand erhoben wird', 'ein bis drei Fragen', 'Gerät: Fragen; Lehrkraft: Auswertung für die nächste Stunde', 'ja', '3–5 Min.', 4, ['ci:reflexion']),
  u('beenden', 'hausaufgabe', 'Hausaufgabe', 'eine Aufgabe für zu Hause gestellt wird', 'Aufgabe (oft Buchseite und Nummern)', 'Tafel: Hausaufgabe; Gerät: Eintrag für zu Hause', 'optional', '1–2 Min.', 2, ['ci:aufgabenerklaerung']),
  u('beenden', 'ausblick', 'Ausblick', 'die nächste Stunde angekündigt wird', 'Thema der nächsten Stunde', 'Tafel: Ausblicksfolie', 'nein', '1–2 Min.', 2, ['vorlage:ausblick']),
  u('beenden', 'ritual', 'Ritual', 'jede Stunde gleich endet', 'Art des Rituals', 'Tafel: Ritualfolie', 'nein', '1–3 Min.', 2, ['vorlage:abschluss']),
].map((x, i) => ({ ...x, reihenfolge: (i + 1) * 10, ist_aktiv: true }));

/** Kategorie eines Bausteins: gesetzt, aus dem alten Typ übersetzt oder aus Art und Folien abgeleitet. 'methode' = Teil einer Methode. */
const PLENUM = ['kartenabfrage', 'abstimmung', 'positionierung', 'sammlung'];
export function kategorieAbleiten(b) {
  if (b.kategorie && KATEGORIEN[b.kategorie]) return b.kategorie;
  if (b.typ && ALT_TYP[b.typ]) return ALT_TYP[b.typ];
  const folien = b.folien || [];
  if (b.art === 'uebung') return 'arbeiten';
  if (!folien.length) return 'frei';
  if (folien.some((f) => ['begruessung', 'start'].includes(f.standard))) return 'einsteigen';
  if (folien.some((f) => f.standard === 'reflexion')) return 'beenden';
  if (folien.some((f) => PLENUM.includes(f.standard))) return 'live';
  if (folien.some((f) => f.standard === 'sammlung_procontra' || f.vorlage === 'sammlung')) return 'gespraech';
  if (folien.some((f) => f.folientyp === 'aufgabe')) return 'arbeiten';
  if (folien.every((f) => ['organisation', 'methode'].includes(f.folientyp))) return 'organisieren';
  return 'zeigen';
}

// Platzhaltertexte für Folien aus Vorlagen; der Assistent füllt sie später mit Inhalt.
const VORLAGE_START = {
  fokus: { titel: 'Was meinst du dazu?', satz: 'Hier steht gleich der Impuls für diese Stunde.' },
  sicherung: { titel: 'Das merken wir uns', punkte: ['Erster Merkpunkt', 'Zweiter Merkpunkt'] },
  uebergang: { titel: 'Jetzt: …', sozialform: 'PL', satz: 'Gleich geht es weiter mit …' },
  uebersicht: { titel: 'So läuft es ab', untertitel: '', phasen: [{ name: 'Schritt 1', sozialform: 'EA', satz: '…' }, { name: 'Schritt 2', sozialform: 'PA', satz: '…' }] },
  partnersuche: { partnersuche: 'nachbar' },
  sammlung: { titel: 'Wir sammeln', frage: 'Leitfrage …' },
  ...REGIE_START,
};

// Rezept-Namen, die eine Vorlage mit besonderem Zweck anlegen (2026-12-11): 'vorlage:loesung' = Lösungsfolie.
const REZEPT_SONDER = {
  loesung: { vorlage: 'sicherung', rolle: 'loesung', titel: 'Lösungen', punkte: ['Lösung zur ersten Aufgabe', 'Lösung zur zweiten Aufgabe'] },
  // Rahmen der Stunde (Etappe 4): Ausblick und Abschlussritual als Fokusfolien, Aufstellung für Gespräche.
  ausblick: { vorlage: 'fokus', titel: 'Nächste Stunde', satz: 'Als Nächstes geht es um …' },
  abschluss: { vorlage: 'fokus', titel: 'Bis zum nächsten Mal!', satz: 'Danke für eure Mitarbeit. Stellt bitte die Stühle hoch.' },
  aufstellung: { vorlage: 'raum', ...REGIE_START.raum, titel: 'So sitzen wir', aufstellung: 'innenaussen', gruppen: 0 },
};

const neueFolienId = (k) => `${k}${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`;

/** Folienrezept ('ci:<key>' | 'vorlage:<key>') → Folien. Unbekannte Einträge werden übergangen. */
export function folienAusRezept(rezept = []) {
  return rezept.map((r) => {
    const [art, key] = String(r).split(':');
    if (art === 'ci') {
      const s = STANDARD_FOLIEN.find((x) => x.key === key);
      if (!s) return null;
      return s.ci ? { id: neueFolienId(key), vorlage: 'standard', standard: s.key, folientyp: s.folientyp, titel: s.titel?.[0] || s.name } : { ...s.folie, id: neueFolienId(key) };
    }
    if (art === 'vorlage' && REZEPT_SONDER[key]) {
      const s = REZEPT_SONDER[key];
      return { id: neueFolienId(key), status: 'fertig', folientyp: FOLIEN_VORLAGEN[s.vorlage].folientyp, ...s };
    }
    if (art === 'vorlage' && FOLIEN_VORLAGEN[key]) {
      return { id: neueFolienId(key), status: 'fertig', vorlage: key, folientyp: FOLIEN_VORLAGEN[key].folientyp, ...(VORLAGE_START[key] || { titel: FOLIEN_VORLAGEN[key].name }) };
    }
    return null;
  }).filter(Boolean);
}

/**
 * Setzt Kategorie und Unterkategorie (uk = Eintrag aus dem Katalog oder null) an einem Baustein.
 * Titel und Minuten werden nur übernommen, wo sie noch fehlen bzw. automatisch gesetzt waren.
 * Mit folienAnlegen kommen die Folien aus dem Rezept dazu; die Karte gilt dann als „geplant“,
 * weil die Folien noch Beispieltext tragen.
 */
export function mitKategorie(b, kategorie, uk, folienAnlegen = true) {
  const neu = { ...b, kategorie, unterkategorie: uk?.schluessel || null };
  if (kategorie === 'arbeiten') neu.art = 'uebung';
  else if (b.art === 'uebung') neu.art = 'inhalt';
  if (!b.titel || b.titel_auto) { neu.titel = kategorie === 'frei' ? '' : uk?.name || KATEGORIEN[kategorie]?.label || ''; neu.titel_auto = true; }
  if (!b.minuten && uk?.minuten) neu.minuten = uk.minuten;
  // Neue Arbeitsphasen-Folien übernehmen die Minuten der Karte für ihren Timer.
  const folien = (uk && folienAnlegen ? folienAusRezept(uk.folien) : [])
    .map((f) => (f.vorlage === 'standard' && BEFUELLBARE_STANDARDS[f.standard]?.includes('minuten') && neu.minuten ? { ...f, minuten: neu.minuten } : f));
  if (folien.length) { neu.folien = [...(b.folien || []), ...folien]; neu.zustand = 'geplant'; }
  return neu;
}

/**
 * Standardstunde (2026-12-11, Konzept „Für wen der Assistent plant“): das übliche Gerüst einer Alltagsstunde.
 * Je Eintrag: Phase, Kategorie, Unterkategorie, Titel, Minuten, Auftrag. Alle Karten starten als „geplant“ ohne Folien.
 */
export const STANDARDSTUNDE = [
  { phase: 'Einstieg', kategorie: 'einsteigen', unterkategorie: 'anknuepfen', titel: 'An die letzte Stunde anknüpfen', minuten: 5, auftrag: 'Hausaufgabe oder letzte Stunde kurz aufgreifen.' },
  { phase: 'Erarbeitung', kategorie: 'zeigen', unterkategorie: 'foliensatz', titel: 'Neues erklären', minuten: 10, auftrag: 'Die Lehrkraft erklärt das Neue der Stunde.' },
  { phase: 'Übung', kategorie: 'arbeiten', unterkategorie: 'buch', titel: 'Aufgaben bearbeiten', minuten: 15, auftrag: 'Die Schüler üben das Neue an Aufgaben.' },
  { phase: 'Sicherung', kategorie: 'gespraech', unterkategorie: 'unterrichtsgespraech', titel: 'Ergebnisse vergleichen', minuten: 10, auftrag: 'Ergebnisse gemeinsam vergleichen und festhalten.' },
  { phase: 'Abschluss', kategorie: 'beenden', unterkategorie: 'hausaufgabe', titel: 'Hausaufgabe', minuten: 5, auftrag: 'Hausaufgabe stellen.' },
];

/** Zustand einer Karte: ausdrücklich gesetzt, sonst „fertig“, sobald sie Folien hat. */
export const zustand = (b) => b.zustand || ((b.folien || []).length ? 'fertig' : 'geplant');
