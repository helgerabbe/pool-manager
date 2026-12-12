import { base44 } from '@/api/base44Client';
import { methodenSatz, fuelleVorlage, bauePhase, folieAusWunsch } from '@/lib/kiStundenbau';
import { neuerBaustein, alsPhase, kiStunde, fundamentText, amEinschubTeilen } from '@/lib/stundenbaukasten';
import { KATEGORIEN, UNTERKATEGORIEN, STANDARDSTUNDE, mitKategorie, folienAusRezept } from '@/lib/bausteinKatalog';

const MODELL = 'claude_sonnet_4_6';

/** Lädt die Vorlage-Folien einer Methode in einen Baustein. */
export async function mitVorlage(b, fach) {
  if (b.art !== 'methode' || !b.methode) return b;
  const satz = await methodenSatz(b.methode, fach);
  return { ...b, folien: (satz || []).map((f, i) => ({ ...f, id: `${b.id}v${i}`, phase: b.titel, verbund: `${b.id}m` })), vorlage: !!satz?.length };
}

const katalogText = (liste) => Object.entries(KATEGORIEN).filter(([k]) => k !== 'frei').map(([k, kat]) =>
  `${k} (${kat.label}, ${kat.wer}): ${liste.filter((x) => x.kategorie === k).map((x) => `${x.schluessel} = ${x.name} (passt, wenn ${x.passt})`).join('; ')}`).join('\n');

const grobBaustein = {
  type: 'object',
  properties: {
    phase: { type: 'string' }, kategorie: { type: 'string', enum: [...Object.keys(KATEGORIEN), 'methode'] }, unterkategorie: { type: 'string' },
    methode: { type: 'string' }, titel: { type: 'string' }, auftrag: { type: 'string' }, minuten: { type: 'number' },
  },
};

/**
 * Grobplanung (Konzept „Planen und Bauen“, 2026-12-11): der Assistent legt nur GEPLANTE Karten an –
 * Phase, Kategorie, Unterkategorie aus dem Bausteinkatalog (oder eine Methode), Titel und ein Satz Auftrag.
 * Folien entstehen erst beim Ausarbeiten (Methoden bringen ihre Vorlage mit). wunsch leer = ganzer Ablauf.
 * Jeder Vorschlag trägt `phase_name` (siehe vorschlaegeEinordnen).
 */
// extra (Etappe 8, Planungssituationen): bau = Art der Planung, ganz = der Wunsch beschreibt die ganze Stunde,
// lage = was die App zur Einheit weiß (Tagebuch, Verlauf).
export async function vorschlagen(stunde, bk, wunsch, katalog = UNTERKATEGORIEN, extra = {}) {
  const auftrag = wunsch && extra.ganz
    ? `DIE LEHRKRAFT BESCHREIBT DIE STUNDE: ${wunsch}\nPlane daraus den vollständigen Ablauf (so viele Bausteine wie nötig, meist 3 bis 7).`
    : wunsch
      ? `WUNSCH DER LEHRKRAFT: ${wunsch}\nSchlage 1 bis 3 Bausteine vor, die diesen Wunsch erfüllen.`
      : 'Schlage einen vollständigen, schlüssigen Stundenablauf mit 4 bis 7 Bausteinen vor. Denke an eine ganz normale Lehrkraft mit wenig Zeit: ein klarer Einstieg, eine Erarbeitung, eine Übung, eine Sicherung, ein Abschluss. Methoden nur, wo sie wirklich helfen.';
  const lage = extra.lage || {};
  const methoden = await base44.entities.MethodenKatalog.filter({ quelle: 'methode', ist_aktiv: true }, 'name', 300);
  const namen = methoden.map((m) => m.name);
  const r = await base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Du bist ein erfahrener Unterrichtsplaner und planst mit einer Lehrkraft GROB eine Stunde. Fach ${stunde.fach || ''}, Jahrgang ${stunde.jahrgangsstufe || ''}.
STUNDENFUNDAMENT:
${fundamentText(bk.fundament)}
BISHERIGER ABLAUF: ${(bk.bausteine || []).map((b, i) => `${i + 1}. ${b.titel}`).join(' · ') || 'leer'}
PHASEN BISHER: ${(bk.phasenfolge || []).map((p) => p.name).filter(Boolean).join(', ') || 'keine'}
${lage.zuletzt ? `ZULETZT IM UNTERRICHTSTAGEBUCH: ${lage.zuletzt}${lage.offen ? ` (offen: ${lage.offen})` : ''}\n` : ''}${extra.bau ? `ART DER PLANUNG: ${extra.bau}\n` : ''}${auftrag}
Jeder Baustein bekommt:
- "phase": Name der Phase (z. B. Einstieg, Erarbeitung, Übung, Sicherung, Abschluss); vorhandene Phasennamen wiederverwenden.
- "kategorie" und "unterkategorie" aus dem BAUSTEINKATALOG unten (Schlüssel exakt übernehmen) ODER kategorie "methode" mit "methode" = Name aus der Methodenliste (exakt).
- "titel": kurz, was hier passiert (z. B. „Aufgaben im Buch“).
- "auftrag": EIN Satz, was die Schüler hier tun und lernen (konkret zum Thema, z. B. Buchseite oder Leitfrage, wenn bekannt).
- "minuten": grober Richtwert.
KEINE Folien, keine ausformulierten Inhalte – das kommt später beim Ausarbeiten.
BAUSTEINKATALOG:
${katalogText(katalog)}
METHODEN: ${namen.join(', ')}`,
    response_json_schema: { type: 'object', properties: { bausteine: { type: 'array', items: grobBaustein } } },
  });
  const finde = (k, s) => katalog.find((x) => x.kategorie === k && x.schluessel === s) || null;
  const liste = await Promise.all((r.bausteine || []).map(async (x) => {
    const daten = { titel: x.titel || '', beschreibung: x.auftrag || '', minuten: x.minuten || null };
    if (x.kategorie === 'methode' && namen.includes(x.methode)) {
      const teile = amEinschubTeilen(await mitVorlage(neuerBaustein('methode', { ...daten, methode: x.methode }), stunde.fach));
      return teile.map((t, i) => ({ ...t, zustand: 'geplant', phase_name: i === 0 ? x.phase || '' : '' }));
    }
    const k = KATEGORIEN[x.kategorie] && x.kategorie !== 'methode' ? x.kategorie : 'frei';
    const b = mitKategorie(neuerBaustein('inhalt', daten), k, finde(k, x.unterkategorie), false);
    return [{ ...b, titel: daten.titel || b.titel, titel_auto: !daten.titel, zustand: 'geplant', phase_name: x.phase || '' }];
  }));
  return liste.flat();
}

/** Standardstunde als Vorschlagsliste (geplante Karten mit phase_name). finde(kategorie, schluessel) aus dem Katalog. */
export function standardstunde(finde) {
  return STANDARDSTUNDE.map((s) => {
    const b = mitKategorie(neuerBaustein('inhalt', { titel: s.titel, beschreibung: s.auftrag, minuten: s.minuten }), s.kategorie, finde(s.kategorie, s.unterkategorie), false);
    return { ...b, titel: s.titel, titel_auto: false, zustand: 'geplant', phase_name: s.phase };
  });
}

const kartenText = (b, uk) => [
  `Karte: „${b.titel || 'ohne Titel'}“, Kategorie ${KATEGORIEN[b.kategorie]?.label || b.kategorie || 'frei'}${uk ? ` · ${uk.name}` : ''}, ${b.minuten || '?'} Min.`,
  b.beschreibung && `Auftrag aus der Grobplanung: ${b.beschreibung}`,
  uk && `Passt, wenn ${uk.passt}. Erzeugt: ${uk.erzeugt}`,
].filter(Boolean).join('\n');

const stundenText = (s) => `Stunde: ${s.arbeitstitel || ''} (${s.fach || ''}, Jahrgang ${s.jahrgangsstufe || ''})
Thema: ${s.planer_stand?.v?.anker?.thema || ''}
Ziel: ${s.stundenziel || ''}
Ablauf: ${(s.planer_stand?.entwurf?.phasen || []).map((p, i) => `${i + 1}. ${p.name}`).join(' · ')}`;

/**
 * Werkstatt (2026-12-11): die Rückfragen zum Ausarbeiten einer geplanten Karte. Grundlage ist „braucht“
 * der Unterkategorie; zu jeder Frage ein fertiger Vorschlag. stundeKi = kiStunde(stunde, bk).
 */
export async function werkstattFragen(stundeKi, b, uk) {
  return base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Du bist der Werkstatt-Assistent. Die Lehrkraft will eine geplante Karte ihrer Stunde jetzt ausarbeiten.
${stundenText(stundeKi)}
${kartenText(b, uk)}
${uk ? `Was diese Karte braucht: ${uk.braucht}` : 'Für diese Karte ist noch keine Unterkategorie gewählt; frage, was hier konkret passieren soll.'}
Schreibe eine kurze "einleitung" (1 Satz, du-Form): was du gleich baust. Stelle dann 1 bis 4 "fragen" zu dem, was noch offen ist (nicht fragen, was schon im Auftrag steht). Mache zu JEDER Frage einen konkreten, fertigen "vorschlag" passend zur Stunde, damit die Lehrkraft nur zustimmen muss.`,
    response_json_schema: { type: 'object', properties: { einleitung: { type: 'string' }, fragen: { type: 'array', items: { type: 'object', properties: { frage: { type: 'string' }, vorschlag: { type: 'string' } } } } } },
  });
}

/**
 * Arbeitet eine geplante Karte aus: legt die Folien der Unterkategorie an (falls noch keine da sind) und füllt sie;
 * gibt es kein Folienrezept, baut der Assistent eine passende Folie. Die Karte bleibt „geplant“, bis die Lehrkraft
 * sie nach Prüfung auf „fertig“ setzt.
 */
export async function ausarbeitenKarte(stundeKi, b, uk, entscheidungen) {
  const phase = alsPhase(b);
  const auftrag = [b.beschreibung, uk && `${uk.name}: ${uk.erzeugt}`, entscheidungen].filter(Boolean).join('\n');
  const vorhanden = (b.folien || []).length ? b.folien : folienAusRezept(uk?.folien || []);
  if (vorhanden.length) return { ...b, vorlage: false, folien: await fuelleVorlage(stundeKi, phase, vorhanden, auftrag) };
  const art = uk ? `${KATEGORIEN[b.kategorie]?.label} – ${uk.name}. Erzeugt: ${uk.erzeugt}` : 'Inhaltsfolie';
  return { ...b, vorlage: false, folien: [await folieAusWunsch(stundeKi, phase, art, auftrag || b.titel, [], true)] };
}

/**
 * Foto einer Buchseite oder eines Arbeitsblatts als Vorlage (2026-12-11, Etappe 3). Das Foto bleibt privat; der Assistent
 * baut daraus EIGENE Inhalte (kein Abschreiben, Quelle als „nach: …“): Aufgabe für die Tafel, Lösungen,
 * Zusatzaufgabe für Schnelle, Hausaufgabe. hinweis = was die Lehrkraft schon eingetragen hat (z. B. „Nr. 3–4“).
 */
export async function fotoAuswerten(stundeKi, b, fotoUrl, hinweis) {
  const r = await base44.integrations.Core.InvokeLLM({
    model: MODELL,
    file_urls: [fotoUrl],
    prompt: `Du bist der Stundenbau-Assistent. Die Lehrkraft hat ein Foto einer Buchseite oder eines Arbeitsblatts hochgeladen. Es ist nur deine Vorlage.
${stundenText(stundeKi)}
Karte: „${b.titel || ''}“. ${b.beschreibung || ''}
Was die Lehrkraft schon eingetragen hat: ${hinweis || '(nichts)'} – hat sie Aufgabennummern genannt, gelten nur diese.
Urheberrecht: Schreibe KEINE Texte aus der Vorlage ab. Formuliere alles selbst. Verweise auf Seite und Aufgabennummern statt Aufgaben abzuschreiben.
Liefere:
- "quelle": „nach: <Buchtitel oder Blatt>, S. <Seite>“, soweit erkennbar.
- "aufgabe": was an der Tafel steht, knapp (höchstens 160 Zeichen), z. B. „Buch S. 34, Nr. 3–4“, gern mit einem kurzen eigenen Hinweis.
- "loesungen": je Aufgabe bzw. Teilaufgabe ein knapper Punkt mit dem Ergebnis, z. B. „3a) 12 cm“.
- "zusatz": eine eigene, ähnliche Aufgabe für alle, die früh fertig sind (oder eine weitere Nummer der Seite).
- "hausaufgabe": eine passende Hausaufgabe, knapp (z. B. eine weitere Nummer der Seite oder eine eigene ähnliche Aufgabe); nicht dieselbe wie "zusatz".`,
    response_json_schema: { type: 'object', properties: { quelle: { type: 'string' }, aufgabe: { type: 'string' }, loesungen: { type: 'array', items: { type: 'string' } }, zusatz: { type: 'string' }, hausaufgabe: { type: 'string' } } },
  });
  return r || {};
}

/** Füllt einen Baustein ohne Rückfragen (für „Alles ausarbeiten“): Methoden über ihre Vorlage, sonst wie ausarbeitenKarte. */
export async function fuellen(stunde, bk, b, uk = null) {
  const s = kiStunde(stunde, bk);
  const phase = alsPhase(b);
  if (b.art === 'methode') {
    if (b.vorlage && b.folien.length) return { ...b, vorlage: false, folien: await fuelleVorlage(s, phase, b.folien, 'Entscheide alles selbst passend zum Stundenfundament.') };
    const r = await bauePhase(s, phase, [], '');
    return { ...b, vorlage: false, ...r };
  }
  return ausarbeitenKarte(s, b, uk, 'Entscheide alles selbst passend zum Stundenfundament.');
}
