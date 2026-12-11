// Übungswerkstatt (2026-12-11, Etappe 5): Bauplan (Struktur, Inhalt als Daten, Layout) und HTML je Seite.
// Schülerdaten gehen nie an die KI: hier stehen nur Kontext der Planung, Bauplan und Wünsche der Lehrkraft.
import { base44 } from '@/api/base44Client';
import { SCHNITTSTELLE_TEXT } from '@/lib/uebungLaufzeit';

const MODELL = 'claude_sonnet_4_6';
const t = { type: 'string' };
const aufgabeSchema = {
  type: 'object',
  properties: {
    id: t, typ: { type: 'string', enum: ['auswahl', 'eingabe', 'zuordnen', 'reihenfolge', 'luecken', 'offen'] }, frage: t,
    optionen: { type: 'array', items: t }, paare: { type: 'array', items: { type: 'object', properties: { links: t, rechts: t } } },
    loesung: { type: 'array', items: t }, hilfe: t, niveau: { type: 'string', enum: ['einfach', 'mittel', 'schwer'] },
  },
};
const inhaltSchema = { type: 'object', properties: { einleitung: t, aufgaben: { type: 'array', items: aufgabeSchema } } };
const seiteSchema = { type: 'object', properties: { art: { type: 'string', enum: ['einstieg', 'arbeit', 'abschluss'] }, name: t, fuer: t, struktur: t, inhalt: inhaltSchema } };

export const neueSeitenId = () => `s${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
const ids = (seite) => ({
  ...seite, id: seite.id || neueSeitenId(),
  inhalt: { ...(seite.inhalt || {}), aufgaben: (seite.inhalt?.aufgaben || []).map((a, i) => ({ ...a, id: a.id || `a${i + 1}` })) },
});

const kontextText = (k = {}) => [
  k.fach && `Fach: ${k.fach}`, k.jahrgang && `Jahrgang: ${k.jahrgang}`, k.einheit && `Einheit: ${k.einheit}`,
  k.stunde && `Stunde: ${k.stunde}`, k.thema && `Thema: ${k.thema}`, k.ziel && `Lernziel: ${k.ziel}`, k.lerngruppe && `Lerngruppe: ${k.lerngruppe}`,
  k.karte && `Karte in der Stunde: ${k.karte}`, k.quelle && `Vorlage: ${k.quelle}`,
].filter(Boolean).join('\n') || '(keine Planung, die Übung entsteht frei)';

/** Was der Assistent schon weiß (erster Satz in der Werkstatt). */
export function wasIchWeiss(k = {}) {
  const teile = [k.fach, k.jahrgang && `Jahrgang ${k.jahrgang}`, k.thema && `Thema „${k.thema}“`, k.ziel && `Ziel: ${String(k.ziel).replace(/[.\s]+$/, '')}`].filter(Boolean);
  return teile.length ? `Ich weiß schon: ${teile.join(', ')}.` : 'Ich habe noch keine Planung zu dieser Übung. Erzähl mir Fach, Jahrgang und Thema gleich mit.';
}

/**
 * Bauplan eines Pakets. team = { gruppen, verteilung: 'gruppe'|'rolle', rollen: [], einstieg: bool, abschluss: bool } oder null.
 * Ergebnis: { titel, beschreibung, seiten: [{ id, art, name, fuer, struktur, inhalt }] }
 */
export async function bauplanEntwerfen(kontext, wunsch, team) {
  const teamText = team
    ? `TEAMARBEIT: Verteilung je ${team.verteilung === 'rolle' ? `Rolle (${(team.rollen || []).join(', ')})` : `Gruppe (${team.gruppen} Gruppen)`}.
Baue ${team.einstieg ? 'eine Einstiegsseite für alle (art "einstieg": worum es geht, wie die Gruppen arbeiten), dann ' : ''}je ${team.verteilung === 'rolle' ? 'Rolle' : 'Gruppe'} eine eigene Seite (art "arbeit", fuer = Name der Gruppe oder Rolle, eigener Teilauftrag und eigenes Material, damit die Gruppe etwas beitragen kann)${team.abschluss ? ' und eine gemeinsame Abschlussseite (art "abschluss": Ergebnisse zusammenführen, Produkt abgeben)' : ''}.`
    : 'EINE Seite (art "arbeit") für alle.';
  const r = await base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Du bist die Übungswerkstatt einer Schul-App. Entwirf den BAUPLAN für eine Übung, die Schüler am eigenen Gerät bearbeiten.
KONTEXT:
${kontextText(kontext)}
WUNSCH DER LEHRKRAFT: ${wunsch || '(keiner, schlage eine passende Übung vor)'}
${teamText}
Je Seite:
- "struktur": 2-5 Sätze: Schritte in Reihenfolge, Aufgabenarten, Hilfen, Niveaus, ggf. Spielelemente. Das ist der Bauplan für das HTML.
- "inhalt": { "einleitung": ein kurzer Satz an die Schüler, "aufgaben": [...] }. Jede Aufgabe mit id ("a1", "a2", …), typ, frage, optionen (falls nötig), loesung, hilfe (ein Tipp, verrät die Lösung nicht), niveau. "loesung" ist IMMER eine Liste von Texten. Typen: auswahl (optionen = Liste, loesung = [richtige Option wörtlich]), eingabe (loesung = alle erlaubten Antworten, z. B. ["12", "12 cm"]), zuordnen (paare = [{links, rechts}] richtig zugeordnet, loesung leer), reihenfolge (optionen = richtige Reihenfolge, loesung leer), luecken (frage mit ___ je Lücke, loesung = je Lücke ein Text), offen (freie Antwort, loesung = [Erwartungshorizont]).
- 4-10 Aufgaben je Arbeitsseite, fachlich korrekt, Schülersprache (du), passend zum Jahrgang. Rechne Lösungen nach.
Außerdem "titel" (max. 50 Zeichen) und "beschreibung" (ein Satz für die Lehrkraft).`,
    response_json_schema: { type: 'object', properties: { titel: t, beschreibung: t, seiten: { type: 'array', items: seiteSchema } } },
  });
  // Höchstens eine Einstiegs- und eine Abschlussseite (der Assistent verdoppelt sie gelegentlich).
  const seiten = (r.seiten || []).filter((s, i, a) => s.art === 'arbeit' || a.findIndex((x) => x.art === s.art) === i);
  return { titel: r.titel || 'Neue Übung', beschreibung: r.beschreibung || '', seiten: seiten.map(ids) };
}

const HTML_REGELN = `REGELN FÜR DAS HTML:
- Liefere NUR den Inhalt von <body>: Markup, höchstens ein kurzes <style> und ein <script>.
- Schul-Layout: Nutze die fertigen CSS-Klassen. Setze KEINE eigenen Schriftarten, Hintergründe oder Grundfarben für body und Überschriften; eigenes CSS nur für Anordnung (Abstände, Raster) – außer die Layout-Wünsche verlangen anderes. Kein <html>, <head>, keine externen Dateien, Schriften oder Bibliotheken.
- Kein alert, confirm, prompt, localStorage, sessionStorage, Cookies, fetch, keine Links nach außen.
- Rendere die Aufgaben aus d.inhalt dynamisch, so dass jede Zahl der Aufgaben funktioniert und die Lehrkraft Aufgaben ändern kann, ohne die Seite neu zu bauen.
- Jede Aufgabe zeigt nach dem Prüfen eine Rückmeldung (richtig/falsch) und erlaubt einen neuen Versuch; „Tipp“ zeigt die hilfe.
- Schritt für Schritt oder alle Aufgaben untereinander, wie der Bauplan sagt; Fortschrittsbalken. Uebung.fortschritt(erledigt, gesamt) meldet die Zahl der richtig gelösten Aufgaben bzw. den erreichten Schritt: beim Start einmal (0, gesamt), danach nach jeder gelösten Aufgabe. Wenn alles gelöst ist: Abschlussmeldung und Uebung.fertig().
- Groß lesbar auf einem Tablet (Querformat), ruhig, ohne Comic-Grafik. Schülersprache (du). Kompakt bleiben (höchstens ~220 Zeilen).`;

/** Baut das HTML einer Seite aus ihrem Bauplan. */
export async function seiteBauen(kontext, seite, wunsch = '') {
  const r = await base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Baue die Schülerseite einer Übung als HTML.
KONTEXT:
${kontextText(kontext)}
SEITE: ${seite.name || ''} (${seite.art || 'arbeit'}${seite.fuer ? `, für ${seite.fuer}` : ''})
BAUPLAN (Struktur): ${seite.struktur || ''}
LAYOUT-WÜNSCHE: ${seite.layout || 'Schul-Layout'}
${wunsch ? `ÄNDERUNGSWUNSCH: ${wunsch}\n` : ''}BEISPIEL-INHALT (kommt zur Laufzeit über d.inhalt, NICHT abschreiben): ${JSON.stringify(seite.inhalt || {}).slice(0, 2500)}
${SCHNITTSTELLE_TEXT}
${HTML_REGELN}`,
    response_json_schema: { type: 'object', properties: { html: t } },
  });
  return (r.html || '').replace(/^```html?\s*/i, '').replace(/```\s*$/, '');
}

/**
 * Änderung im Gespräch. art: 'inhalt' (nur Daten, kein Neubau), 'struktur' oder 'layout' (Bauplan anpassen, HTML neu bauen).
 * Ergebnis: neue Seite.
 */
export async function seiteAendern(kontext, seite, wunsch, art) {
  if (art === 'inhalt') {
    const r = await base44.integrations.Core.InvokeLLM({
      model: MODELL,
      prompt: `Ändere den INHALT einer Übungsseite nach dem Wunsch der Lehrkraft. Struktur und Aussehen bleiben.
KONTEXT:
${kontextText(kontext)}
BAUPLAN: ${seite.struktur || ''}
INHALT BISHER: ${JSON.stringify(seite.inhalt || {})}
WUNSCH: ${wunsch}
Gib den vollständigen neuen Inhalt zurück (gleiches Format, ids "a1", "a2", …). Rechne Lösungen nach.`,
      response_json_schema: { type: 'object', properties: { inhalt: inhaltSchema } },
    });
    return ids({ ...seite, inhalt: r.inhalt || seite.inhalt });
  }
  let neu = seite;
  if (art === 'struktur') {
    const r = await base44.integrations.Core.InvokeLLM({
      model: MODELL,
      prompt: `Passe den Bauplan einer Übungsseite an den Wunsch der Lehrkraft an (leichter/schwerer, Reihenfolge, Element weg oder dazu).
KONTEXT:
${kontextText(kontext)}
STRUKTUR BISHER: ${seite.struktur || ''}
INHALT BISHER: ${JSON.stringify(seite.inhalt || {})}
WUNSCH: ${wunsch}
Gib die neue "struktur" (2-5 Sätze) und den passenden "inhalt" zurück (gleiches Format; nur ändern, was der Wunsch verlangt).`,
      response_json_schema: { type: 'object', properties: { struktur: t, inhalt: inhaltSchema } },
    });
    neu = ids({ ...seite, struktur: r.struktur || seite.struktur, inhalt: r.inhalt || seite.inhalt });
  } else {
    neu = { ...seite, layout: [seite.layout, wunsch].filter(Boolean).join('; ') };
  }
  return { ...neu, html: await seiteBauen(kontext, neu, wunsch) };
}

/** Repariert eine Seite, die in der Vorschau einen Fehler meldet. */
export async function seiteReparieren(kontext, seite, fehler) {
  return { ...seite, html: await seiteBauen(kontext, seite, `Die bisherige Seite meldet den Fehler „${fehler}“. Baue sie fehlerfrei neu.`) };
}

/** Sortiert eine Wunsch-Nachricht grob ein (Vorschlag, die Lehrkraft kann umstellen). */
export function aenderungsArt(text) {
  const s = text.toLowerCase();
  if (/(farbe|farbig|grün|orange|türkis|knopf|knöpfe|button|größer|kleiner|schrift|aussehen|layout|bunt|dunkel|abstand|rahmen|hintergrund)/.test(s)
    || /(^|[^a-zäöüß])(rot|blau|gelb|grau|lila|pink|hell)(e[nrsm]?)?([^a-zäöüß]|$)/.test(s)) return 'layout';
  if (/(leichter|schwerer|reihenfolge|schritt|tipp|hilfe|niveau|spiel|punkte|timer|weg|dazu|zusätzlich)/.test(s)) return 'struktur';
  return 'inhalt';
}
