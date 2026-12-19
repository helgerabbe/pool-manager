import { base44 } from '@/api/base44Client';
import { FOLIEN_VORLAGEN, vorlagenText, folieSchema } from '@/lib/folienVorlagen';
import { standardSatz } from '@/lib/standardFoliensaetze';
import { BAUREGELN } from '@/lib/foliensatzBauregeln';
import { CI_REGELN } from '@/lib/standardFolienRegeln';
import { BEFUELLBARE_STANDARDS, BEFUELLBAR_HINWEIS, FELD_NAMEN } from '@/lib/befuellbareStandardfolien';

// Stundenbau-Assistent (2026-10-25): Phase für Phase einen Foliensatz der Stunde bauen.
// 1. fragenZurPhase: alle offenen Fragen auf einmal. 2. bauePhase: Folien bauen, Unbeantwortetes entscheidet die KI selbst.
// 3. folieAusWunsch: eine einzelne (eingefügte) Folie nach Wunsch der Lehrkraft füllen.

const MODELL = 'claude_sonnet_4_6';

/** Grundsatz der gewählten Methode (Standardsatz oder gespeicherter Foliensatz), sonst null. */
// Zuerst der in der Methodengalerie gebaute Foliensatz (passendes Fach bevorzugt), dann der feste Standardsatz.
export async function methodenSatz(name, fach) {
  if (!name) return null;
  const [m] = await base44.entities.MethodenKatalog.filter({ name });
  const saetze = Object.entries(m?.grafik_vorlagen || {}).filter(([, x]) => x?.folien?.length);
  const v = saetze.find(([k]) => fach && k.startsWith(fach)) || saetze[0];
  if (v) return v[1].folien;
  const fest = standardSatz(name, 'digital') || standardSatz(name, 'analog');
  return fest?.folien?.length ? fest.folien : null;
}

/** Alle Entscheidungen für diese Phase, je mit einem konkreten Vorschlag des Assistenten. */
export async function vorschlaegeZurPhase(stunde, phase, vorlage) {
  const offen = (vorlage || []).flatMap((f) => CI_REGELN[f.standard]?.klaeren || f.entscheidungen || []);
  return base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Du bist der Stundenbau-Assistent für Lehrkräfte. Die Vorlage der Methode soll jetzt mit den Inhalten dieser Stunde gefüllt werden.
${kontext(stunde, phase, vorlage)}
${offen.length ? `Diese Punkte muss die Vorlage geklärt bekommen: ${[...new Set(offen)].join(' | ')}` : ''}
Schreibe eine kurze "einleitung" (1-2 Sätze, du-Form). Liste dann alle Entscheidungen (2 bis 7, ohne Dopplungen) als "fragen". Ordne jede Frage mit "folie" (1, 2, 3 …) der Folie der Vorlage zu, auf der sie wirkt. Mache zu JEDER Frage einen konkreten, fertigen Vorschlag passend zur Stunde (z. B. Wortlaut der Leitfrage, Motiv des Bildes, Zahl der Karten), damit die Lehrkraft nur noch zustimmen muss.`,
    response_json_schema: { type: 'object', properties: { einleitung: { type: 'string' }, fragen: { type: 'array', items: { type: 'object', properties: { folie: { type: 'number' }, frage: { type: 'string' }, vorschlag: { type: 'string' } } } } } },
  });
}

/** Schreibt einen Vorschlag nach dem (gesprochenen) Wunsch der Lehrkraft um. */
export async function vorschlagAnpassen(stunde, frage, vorschlag, wunsch) {
  const r = await base44.integrations.Core.InvokeLLM({
    prompt: `Stunde: ${stunde.arbeitstitel}. Frage: ${frage}
Bisheriger Vorschlag: ${vorschlag}
Die Lehrkraft möchte es anders (frei gesprochen): ${wunsch}
Formuliere den neuen Vorschlag kurz und fertig, genau im Sinne der Lehrkraft.`,
    response_json_schema: { type: 'object', properties: { vorschlag: { type: 'string' } } },
  });
  return r.vorschlag || wunsch;
}

// Nur die Textfelder gehen an die KI, damit das Füllen schnell bleibt.
const TEXTFELDER = ['titel', 'untertitel', 'satz', 'frage', 'auftrag', 'hinweis', 'inhalt', 'methodisch', 'minuten', 'sozialform', 'zusatz', 'nachbar', 'punkte',
  // Regiefolien (Etappe 4)
  'aufstellung', 'gruppen', 'bildung', 'rollen', 'runden', 'rundenzeit', 'wechsel', 'fragen', 'ziehung', 'bis', 'eintraege', 'ziel', 'schritte'];
// Befuellbare Standardfolien (2026-12-11) bekommen ihre Felder auch dann mit, wenn sie noch leer sind, damit die KI sie füllt.
const kurz = (f) => {
  const leer = f.vorlage === 'standard' ? (BEFUELLBARE_STANDARDS[f.standard] || []).filter((k) => f[k] === undefined || f[k] === '').map((k) => [k, '']) : [];
  return Object.fromEntries(TEXTFELDER.filter((k) => f[k] !== undefined && f[k] !== '').map((k) => [k, f[k]]).concat(leer, [['standard', f.standard]]));
};
const BEFUELLBAR_REGEL = `Standardfolien (vorlage "standard") mit den Feldern inhalt, sozialform, minuten, zusatz oder nachbar zeigen diese Felder an: inhalt = die Aufgabe, wie sie an der Tafel steht (knapp, höchstens 160 Zeichen, Buchseiten und Nummern wörtlich), sozialform = EA | PA | GA, minuten = Zahl, zusatz = Aufgabe für alle, die fertig sind (kurz), nachbar = true, wenn die Schüler mit dem Nachbarn zusammenarbeiten dürfen. Leere Felder dieser Folien FÜLLEN (zusatz nur, wenn es sinnvoll ist). Eine Folie mit dem Titel „Lösungen“ (vorlage sicherung) bekommt in "punkte" die Lösungen der Aufgaben, knapp, je Aufgabe ein Punkt. Hinweise je Folie: ${Object.entries(BEFUELLBAR_HINWEIS).map(([k, v]) => `${k}: ${v}`).join(' ')}`;

/** Füllt die Vorlage: gleiche Folien, gleiche Reihenfolge, nur Inhalte der Stunde. */
export async function fuelleVorlage(stunde, phase, vorlage, entscheidungen) {
  const r = await base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Du bist der Stundenbau-Assistent. Fülle die Vorlage mit den Inhalten dieser Stunde.
${kontext(stunde, phase, vorlage)}
Entscheidungen der Lehrkraft: ${entscheidungen}
Vorlage (JSON): ${JSON.stringify(vorlage.map(kurz))}
Gib GENAU ${vorlage.length} Folien in derselben Reihenfolge zurück. "vorlage" und "standard" jeder Folie bleiben unverändert, nur die Texte werden an die Stunde angepasst. Schülersprache.
${BEFUELLBAR_REGEL}
${BAUREGELN}`,
    response_json_schema: { type: 'object', properties: { folien: { type: 'array', items: folieSchema } } },
  });
  return vorlage.map((v, i) => ({ ...v, ...(r.folien?.[i] || {}), vorlage: v.vorlage, standard: v.standard, folientyp: v.folientyp, id: v.id, phase: phase.name, lernfunktion: v.lernfunktion ?? r.folien?.[i]?.lernfunktion, status: 'fertig' }));
}

const kurzFolie = (f) => `${f.vorlage}${f.standard ? `:${f.standard}` : ''} „${f.titel || ''}“`;

const kontext = (stunde, phase, satz) => {
  const v = stunde.planer_stand?.v || {};
  const alle = stunde.planer_stand?.entwurf?.phasen || [];
  return `Stunde: ${stunde.arbeitstitel} (${stunde.fach || ''}, Jahrgang ${stunde.jahrgangsstufe || ''})
Thema: ${v.anker?.thema || ''}
Stundenziel: ${v.ziel?.haupt || stunde.stundenziel || ''}
Ablauf der Stunde: ${alle.map((p, i) => `${i + 1}. ${p.name} (${p.minuten} Min.)`).join(' · ')}
JETZT ZU BAUEN: Phase „${phase.name}“, ${phase.minuten || '?'} Min., Sozialform ${phase.sozialform || '-'}, Methode ${phase.methode || 'keine'}.
Was die Schüler tun: ${phase.aktivitaet || ''}
${satz ? `Standard-Foliensatz der Methode (Grundlage, Reihenfolge übernehmen, nur Inhalte anpassen): ${satz.map(kurzFolie).join(' · ')}` : 'Für diese Phase gibt es keinen Standard-Foliensatz der Methode.'}`;
};

export async function fragenZurPhase(stunde, phase) {
  const satz = await methodenSatz(phase.methode);
  return base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Du bist der Stundenbau-Assistent für Lehrkräfte. Du baust gleich die Folien (Tafel + Schüler-Tablet) für eine Phase.
${kontext(stunde, phase, satz)}
Schreibe zuerst eine kurze "einleitung" (2-3 Sätze, du-Form): was du gleich baust und auf welcher Grundlage (Methode, Standardsatz, Inhalte der Stunde).
Stelle dann ALLE Fragen, die du vor dem Bau noch geklärt haben musst, als Liste (2 bis 5, kurz, konkret, je eine Sache, z. B. Material, Leitfrage, Beispiele, Zeit, Sozialform). Keine Fragen, deren Antwort schon oben steht.`,
    response_json_schema: { type: 'object', properties: { einleitung: { type: 'string' }, fragen: { type: 'array', items: { type: 'string' } } } },
  });
}

const fertig = (f, phase, i) => ({ ...f, id: `f${Date.now()}${i}${Math.random().toString(36).slice(2, 6)}`, status: 'fertig', phase: phase.name,
  vorlage: FOLIEN_VORLAGEN[f.vorlage] ? f.vorlage : 'fokus', folientyp: FOLIEN_VORLAGEN[f.vorlage]?.folientyp || 'inhalt' });

export async function bauePhase(stunde, phase, fragen, antworten) {
  const satz = await methodenSatz(phase.methode, stunde.fach);
  const r = await base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Du bist der Stundenbau-Assistent. Baue jetzt den Foliensatz für diese eine Phase.
${kontext(stunde, phase, satz)}
Deine Fragen: ${fragen.map((f, i) => `${i + 1}. ${f}`).join(' ')}
Antworten der Lehrkraft (frei gesprochen, evtl. nach Nummern): ${antworten || '(keine)'}
Wo die Lehrkraft nichts oder „weiß nicht“ geantwortet hat: entscheide selbst sinnvoll und nenne jede solche Entscheidung kurz in "annahmen" (sie kann es später ändern). Brich niemals ab.
Baue 1 bis 6 Folien in Unterrichtsreihenfolge. Inhalte konkret zum Thema, Schülersprache.
${BAUREGELN}
VORLAGEN (wähle je Folie genau eine, nicht "entwurf"):
${vorlagenText()}`,
    response_json_schema: { type: 'object', properties: { folien: { type: 'array', items: folieSchema }, annahmen: { type: 'array', items: { type: 'string' } } } },
  });
  return { folien: (r.folien || []).map((f, i) => fertig(f, phase, i)), annahmen: r.annahmen || [] };
}

// Seiteneditor (2026-12-09): nur Vorlagen, die ihren Inhalt auch anzeigen. Die CI-Standardfolien sind feste Grafiken
// mit Beispieltext, „aufgabe“/„entwurf“/„einschub“ sind Platzhalter – sie zeigen nicht, was die Lehrkraft sich wünscht.
const NICHT_BEFUELLBAR = ['standard', 'entwurf', 'einschub', 'aufgabe'];
const BEFUELLBAR = Object.keys(FOLIEN_VORLAGEN).filter((k) => !NICHT_BEFUELLBAR.includes(k));
const editorSchema = { ...folieSchema, properties: { ...folieSchema.properties, vorlage: { type: 'string', enum: BEFUELLBAR } } };
const editorVorlagenText = () => vorlagenText().split('\n').filter((z) => !NICHT_BEFUELLBAR.some((k) => z.startsWith(`- ${k} (`))).join('\n');
const EDITOR_REGEL = `WICHTIG, abweichend von den Bauregeln: KEINE Standardfolie (vorlage "standard") und keine Platzhalter. Wähle eine dieser Vorlagen: ${BEFUELLBAR.join(', ')}. Alles, was die Lehrkraft sich wünscht, muss in den Feldern der Folie stehen (titel, satz, inhalt, punkte, frage, phasen …).`;

/** Überarbeitet EINE bestehende Folie nach dem Wunsch der Lehrkraft (Seiteneditor, 2026-12-09). Vorlage darf wechseln, wenn der Wunsch es verlangt. */
export async function folieUeberarbeiten(stunde, phase, folie, wunsch) {
  const r = await base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Du bist der Stundenbau-Assistent. Überarbeite GENAU EINE Folie nach dem Wunsch der Lehrkraft.
${kontext(stunde, phase, null)}
Bisherige Folie (JSON): ${JSON.stringify({ ...kurz(folie), vorlage: folie.vorlage, punkte: folie.punkte, satzimpulse: folie.satzimpulse, bild: folie.bild })}
Wunsch der Lehrkraft (evtl. frei gesprochen): ${wunsch}
Ändere nur, was der Wunsch verlangt; alles andere bleibt. Behalte die Vorlage, außer der Wunsch verlangt ausdrücklich eine andere Art von Folie oder die bisherige Vorlage kann den Inhalt nicht zeigen.
${BAUREGELN}
${EDITOR_REGEL}
VORLAGEN:
${editorVorlagenText()}`,
    response_json_schema: editorSchema,
  });
  const vorlage = BEFUELLBAR.includes(r.vorlage) ? r.vorlage : 'fokus';
  return { ...folie, ...r, vorlage, standard: undefined, folientyp: FOLIEN_VORLAGEN[vorlage]?.folientyp || folie.folientyp, id: folie.id, verbund: folie.verbund, lernfunktion: folie.lernfunktion ?? r.lernfunktion, status: 'fertig' };
}

/**
 * Füllt eine befuellbare Standardfolie (2026-12-11) nach dem Wunsch der Lehrkraft: Die Folie bleibt dieselbe
 * Standardfolie, nur ihre Felder (Aufgabe, Sozialform, Minuten) werden gesetzt.
 */
export async function standardFolieFuellen(stunde, phase, folie, wunsch) {
  const felder = BEFUELLBARE_STANDARDS[folie.standard] || [];
  const props = { inhalt: { type: 'string' }, sozialform: { type: 'string', enum: ['EA', 'PA', 'GA'] }, minuten: { type: 'number' }, zusatz: { type: 'string' }, nachbar: { type: 'boolean' } };
  const r = await base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Du bist der Stundenbau-Assistent. Die Lehrkraft füllt eine feste Standardfolie mit Inhalt.
${kontext(stunde, phase, null)}
Standardfolie: ${folie.standard}. ${BEFUELLBAR_HINWEIS[folie.standard] || ''}
Bisherige Werte: ${JSON.stringify(Object.fromEntries(felder.map((k) => [k, folie[k] ?? ''])))}
Wunsch der Lehrkraft (evtl. frei gesprochen): ${wunsch}
Setze nur diese Felder: ${felder.map((k) => `${k} (${FELD_NAMEN[k]})`).join(', ')}.
- inhalt: die Aufgabe so, wie sie an der Tafel stehen soll, knapp und in Schülersprache (höchstens 160 Zeichen). Buchseiten und Nummern wörtlich übernehmen. Keine Anrede wie „Liebe Klasse“.
- sozialform: EA (allein), PA (zu zweit), GA (Gruppe). „Mit dem Nachbarn“ bei Buch- oder Arbeitsblattarbeit = EA mit nachbar true.
- minuten: Arbeitszeit als Zahl.
- zusatz: Aufgabe für alle, die fertig sind („Wer fertig ist, …“ nicht mitschreiben, nur die Aufgabe).
- nachbar: true, wenn die Schüler allein arbeiten, aber mit dem Nachbarn zusammenarbeiten dürfen.
Ändere nur, was der Wunsch verlangt; was nicht genannt ist, bleibt beim bisherigen Wert.`,
    response_json_schema: { type: 'object', properties: Object.fromEntries(felder.map((k) => [k, props[k]])) },
  });
  // „mit dem Nachbarn“ steht bei der analogen Arbeitsphase als Schalter, nicht als Partnerarbeit.
  const neu = Object.fromEntries(felder.filter((k) => r?.[k] !== undefined && r[k] !== '' && r[k] !== null).map((k) => [k, r[k]]));
  if (neu.nachbar && neu.sozialform === 'PA') neu.sozialform = 'EA';
  return { ...folie, ...neu, vorlage: 'standard', standard: folie.standard, id: folie.id, status: 'fertig' };
}

/** Eine neue Folie nach Wunsch. editor = true: nur Vorlagen, die den Inhalt anzeigen (Seiteneditor). */
export async function folieAusWunsch(stunde, phase, art, wunsch, folien, editor = false) {
  const r = await base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Du bist der Stundenbau-Assistent. Baue GENAU EINE Folie, die die Lehrkraft in die Phase einfügt.
${kontext(stunde, phase, null)}
Bisherige Folien dieser Phase: ${folien.map(kurzFolie).join(' · ') || 'keine'}
Gewünschte Art: ${art}. Was auf der Folie zu sehen sein soll: ${wunsch}
${BAUREGELN}
${editor ? EDITOR_REGEL : ''}
VORLAGEN (wähle die passendste, nicht "entwurf"):
${editor ? editorVorlagenText() : vorlagenText()}`,
    response_json_schema: editor ? editorSchema : folieSchema,
  });
  return fertig(r, phase, 0);
}