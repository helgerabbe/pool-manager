// Feste Folienvorlagen (2026-10-23): Das Aussehen ist im Code gebaut, die KI wählt nur die Vorlage und füllt kurze Texte.
import { CI_STANDARDFOLIEN } from '@/lib/folienCIStandard';
import { LERN_FUNKTIONS_IDS } from '@/lib/lernFunktionen';

export const FOLIEN_VORLAGEN = {
  uebersicht: { name: 'Methodenübersicht', folientyp: 'methode', felder: 'titel (max. 40 Zeichen), untertitel (max. 60), phasen: 2-4 Einträge je { name (max. 14), sozialform EA|PA|GA|PL, satz (max. 70) }' },
  phase: { name: 'Aufgabenfolie einer Phase', folientyp: 'aufgabe', felder: 'titel = Phasenname (max. 30), sozialform, methodisch (max. 110: feststehende Arbeitsanweisung der Methode, z. B. „Denke allein und leise nach …“), inhalt (max. 140: konkrete inhaltliche Aufgabe zum Thema), leise (true = Stille-Zeichen oben rechts), minuten' },
  impuls: { name: 'Impulsfolie', folientyp: 'methode', felder: 'Tafel zeigt NUR den Impuls (bild), ohne Überschrift und Hinweisbox. Tablet: methodisch + inhalt (Aufgabe) und Notizfeld. Felder: bild, methodisch (max. 110), inhalt (max. 140), sozialform, leise, minuten' },
  aufgabe: { name: 'Aufgaben-Platzhalter', folientyp: 'aufgabe', felder: 'titel (max. 30), sozialform, minuten. Der Aufgabentext wird später von der Lehrkraft eingesetzt.' },
  fokus: { name: 'Fokusfolie (Einstieg)', folientyp: 'inhalt', felder: 'titel (max. 40), titel (animierende Ansprache, nie Methodenname oder „Einstieg“, z. B. „Was meinst du dazu?“), satz (max. 110: der eigentliche Impuls, z. B. die These selbst; nur wenn die Methode keinen Impuls verlangt, ein Satz mit „jetzt“ / „als Nächstes“), optional bild = fotorealistisches Impulsbild unten rechts im Hintergrund, nie Comic' },
  uebergang: { name: 'Methodenfolie (Phase ankündigen)', folientyp: 'methode', felder: 'titel (max. 30, z. B. „Jetzt: Pair“), sozialform der NÄCHSTEN Phase, satz (max. 80, genau ein Satz: was gleich passiert und wie gearbeitet wird)' },
  partnersuche: { name: 'Partner finden (Standard)', folientyp: 'organisation', felder: 'partnersuche = frei | nachbar | los | duett (Lerntempo-Duett); Bild und Satz sind fest' },
  sammlung: { name: 'Sammlung (Lehrkraft schreibt mit)', folientyp: 'reflexion', felder: 'titel (max. 30), frage (max. 80, Leitfrage der Sammlung). Die Liste bleibt leer und wird im Unterricht live von der Lehrkraft gefüllt.' },
  abstimmung: { name: 'Abstimmung (optional nach Sammlung)', folientyp: 'reflexion', felder: 'titel (max. 30), abstimmung = gewichten | bewerten | auswaehlen; punkte = die gesammelten Einträge (werden im Unterricht automatisch übernommen). Nicht zum Ordnen oder Merksatz-Formulieren.' },
  sicherung: { name: 'Sicherung', folientyp: 'sicherung', felder: 'titel (max. 30), punkte: 2-4 Stichpunkte (je max. 60)' },
  satzanfaenge: { name: 'Satzanfänge ergänzen', folientyp: 'aufgabe', felder: 'titel (animierende Ansprache, max. 30), sozialform, minuten, inhalt (max. 80, z. B. „Wähle zwei Satzanfänge und ergänze sie.“), satzimpulse: 2-4 Satzanfänge. Tafel zeigt die Satzanfänge, auf dem Tablet tippt der Schüler einen an und schreibt den Satz zu Ende.' },
  einschub: { name: 'Einschub: Folien aus dem Unterricht', folientyp: 'organisation', felder: 'titel (max. 40, z. B. „Erarbeitung im Unterricht“), satz (max. 110: was hier eingefügt wird, z. B. Lehrerimpuls, Erarbeitung, Übung). Platzhalter für mehrere Unterrichtsfolien, die später der Unterrichtsassistent einsetzt.' },
  entwurf: { name: 'Bauauftrag (noch keine Standardfolie)', folientyp: 'methode', felder: 'titel (max. 40), beschreibung = die VOLLSTÄNDIGE Beschreibung der Folie aus der Anweisung für den Grafikassistenten (Aufbau, Elemente, Texte, Tafel und Tablet), nicht kürzen. Die Folie wird erst später auf direkten Auftrag gebaut.' },
  raum: { name: 'Raum, Gruppen und Rollen', folientyp: 'organisation', felder: 'titel (max. 30), aufstellung = tische | kreis | innenaussen | fishbowl | podium | linie | ecken | staende; gruppen (Zahl, nur bei tische/staende), bildung = tisch | zufall | lehrkraft; rollen: 0-4 kurze Rollennamen (z. B. Zeitwächter, Schreiber, Sprecher). Die Raumskizze zeichnet die App.' },
  runden: { name: 'Runden und Timer', folientyp: 'organisation', felder: 'titel (max. 30), runden (Zahl), rundenzeit (Minuten je Runde), wechsel (max. 80: wer beim Signal wohin wechselt), fragen: optional je Runde eine Frage oder ein Auftrag (max. 80). Die Tafel zeigt „Runde x von n“, Countdown und Wechselsignal.' },
  zufall: { name: 'Zufall (Ziehung)', folientyp: 'organisation', felder: 'titel (max. 30, z. B. „Wer ist dran?“), ziehung = name | zahl | zettel | begriff | wuerfel; bis (Zahl, höchste Nummer bei zahl), eintraege: die Zettel, Begriffe oder Namen (bei zettel, begriff, name).' },
  ablauf: { name: 'Stundenüberblick', folientyp: 'inhalt', felder: 'titel (Thema der Stunde, max. 40), ziel (max. 110: Stundenziel in Schülersprache, „Am Ende kannst du …“), schritte: 3-6 kurze Schritte der Stunde (je max. 40).' },
  standard: { name: 'Standardfolie', folientyp: 'organisation', felder: `standard = einer von ${Object.keys(CI_STANDARDFOLIEN).join(', ')}` },
};

export const vorlagenText = () => Object.entries(FOLIEN_VORLAGEN).map(([k, v]) => `- ${k} (${v.name}): ${v.felder}`).join('\n');

const t = { type: 'string' };
export const folieSchema = { type: 'object', properties: {
  lernfunktion: { type: 'string', enum: ['', ...LERN_FUNKTIONS_IDS] },
  titel: t, phase: t, kanal: { type: 'string', enum: ['analog', 'digital'] }, freigabe: t, minuten: { type: 'number' },
  vorlage: { type: 'string', enum: Object.keys(FOLIEN_VORLAGEN) }, standard: t,
  untertitel: t, sozialform: { type: 'string', enum: ['EA', 'PA', 'GA', 'PL'] }, auftrag: t, hinweis: t, satz: t, frage: t, methodisch: t, inhalt: t, leise: { type: 'boolean' }, fluestern: { type: 'boolean' }, liegt: { type: 'array', items: t }, entscheidungen: { type: 'array', items: t }, partnersuche: { type: 'string', enum: ['frei', 'nachbar', 'los', 'duett'] }, abstimmung: { type: 'string', enum: ['gewichten', 'bewerten', 'auswaehlen'] },
  phasen: { type: 'array', items: { type: 'object', properties: { name: t, sozialform: t, satz: t } } },
  punkte: { type: 'array', items: t }, satzimpulse: { type: 'array', items: t },
  erklaerung: t, abfrage: t, beschreibung: t,
  zusatz: t, nachbar: { type: 'boolean' },
  aufstellung: { type: 'string', enum: ['tische', 'kreis', 'innenaussen', 'fishbowl', 'podium', 'linie', 'ecken', 'staende'] }, gruppen: { type: 'number' },
  bildung: { type: 'string', enum: ['tisch', 'zufall', 'lehrkraft'] }, rollen: { type: 'array', items: t },
  runden: { type: 'number' }, rundenzeit: { type: 'number' }, wechsel: t, fragen: { type: 'array', items: t },
  ziehung: { type: 'string', enum: ['name', 'zahl', 'zettel', 'begriff', 'wuerfel'] }, bis: { type: 'number' }, eintraege: { type: 'array', items: t },
  ziel: t, schritte: { type: 'array', items: t },
} };