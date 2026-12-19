import { kalibrierungAD } from '@/lib/anspruchsKalibrierungAD';
import { kalibrierungEP } from '@/lib/anspruchsKalibrierungEP';
import { kalibrierungQZ } from '@/lib/anspruchsKalibrierungQZ';

// Bezugsgruppe: heterogene Gesamtschulklasse ohne eingeübte Methodenroutine.
// 1 = gering, 3 = spürbar, 5 = sehr hoch; 2 und 4 sind Zwischenstufen.
// Komplexität: ein Auftrag / verbundene Schritte / verzahnte Rollen und Entscheidungen.
// Einübung: einmal vormachen / mehrere Anläufe / langfristig wiederkehrend üben.
// Lerngruppe: kurze Mitarbeit / verlässliche Kooperation / anhaltend selbstständig steuern.
// Lehrkraft: erklären / aktiv moderieren / komplexe Prozesse und Störungen auffangen.
// Vorbereitung: kaum Vorlauf / gezielt planen / umfangreiches Szenario entwickeln.
// Material: austauschbar / gezielte Auswahl / qualitätskritischer Materialverbund.
// Steuerung: klar überblickbar / Wechsel und mehrere Beiträge / viele parallele Prozesse.
// Jahrgänge pädagogisch je Methode festgelegt, nicht aus der Summe berechnet:
// hoher Material- oder Vorbereitungsaufwand allein verschiebt die Eignung nicht.
// Spanne: erster Jahrgang mit sinnvoller Anleitung/Kurzform, dann Standard (A=10, B=11).
const skalen = ['komplexitaet', 'einuebung', 'lerngruppe', 'lehrkraft', 'vorbereitung', 'material', 'steuerung'];
const jahrgaenge = [5, 6, 7, 8, 9, 10, 11, 12, 13];

function kalibriere(zeile) {
  const [name, stufen, spanne, hinweis] = zeile.split('|');
  const [gefuehrt, standard] = [...spanne].map((zeichen) => parseInt(zeichen, 12));
  const jahrgaengeProfil = Object.fromEntries(jahrgaenge.map((jahrgang) => [jahrgang,
    jahrgang >= standard ? 'ja' : jahrgang >= gefuehrt ? 'vereinfachen' : jahrgang === gefuehrt - 1 ? 'warnung' : 'nein',
  ]));
  const empfehlung = gefuehrt === standard
    ? `Ab Klasse ${standard} regulär geeignet.`
    : `Ab Klasse ${gefuehrt} mit Vereinfachung, mehr Zeit oder klarer Führung, ab Klasse ${standard} in der Standardform.`;
  return [name, {
    werte: Object.fromEntries(skalen.map((skala, index) => [skala, Number(stufen[index])])),
    jahrgaenge: jahrgaengeProfil,
    fazit: `${empfehlung} ${hinweis}`,
  }];
}

export const KALIBRIERTE_ANSPRUCHSPROFILE = Object.fromEntries(
  [kalibrierungAD, kalibrierungEP, kalibrierungQZ].flatMap((teil) => teil.split('\n').map(kalibriere)),
);