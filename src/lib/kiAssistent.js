import { base44 } from '@/api/base44Client';
import { fundamentText } from '@/lib/stundenbaukasten';
import { KATEGORIEN } from '@/lib/bausteinKatalog';
import { SITUATIONEN, situation as situationVon } from '@/lib/planungssituationen';

const MODELL = 'claude_sonnet_4_6';

// Was der Assistent als Erklärer über die App weiß (Konzept „Benutzeroberfläche“, 2026-12-12).
const APP_WISSEN = `So funktioniert die App:
- Die Arbeitsfläche zeigt die Stunde als Phasen (z. B. Einstieg, Erarbeitung) mit Karten darin. Phasen lassen sich benennen, verschieben, einfügen und auflösen; Karten zieht man zwischen Phasen.
- Links liegt die Bibliothek (Bausteine nach Kategorie, Phasen, Methoden, Standardfolien). Ein Klick legt eine Karte in die letzte Phase.
- Eine Karte ist zuerst „geplant“ (Titel, ein Satz Auftrag). „Ausarbeiten“ stellt ein paar Rückfragen und baut dann die Folien. Danach prüft die Lehrkraft und setzt die Karte auf „fertig“.
- Ein Klick auf eine Folie öffnet die Großansicht, „Öffnen“ die Karte in einer Schublade (Folien, Vorschau Tafel/Schülergerät, Texte, Arbeitsauftrag).
- Bei „Arbeiten und üben“ kann man ein Foto einer Buchseite hochladen; daraus entstehen Aufgabenfolie, Lösungsfolie, Zusatzaufgabe und Hausaufgabe. Für Schülergeräte baut die Übungswerkstatt interaktive Übungen und Teamarbeiten.
- Oben in der Kopfleiste: Schubladen für Fundament, Fachinhalt, Materialien, Lerngruppe und Einheit; „Vorschau“ klickt alle Folien durch; „Unterricht starten“ steuert Tafel und Schülergeräte live.
- Der Assistent ändert nie etwas eigenmächtig. Vorschläge erscheinen auf der Arbeitsfläche und werden dort übernommen oder verworfen.`;

const kartenZeile = (b, i) => `${i + 1}. ${b.titel || 'ohne Titel'} (${KATEGORIEN[b.kategorie]?.label || b.methode || b.art || 'frei'}${b.minuten ? `, ${b.minuten} Min.` : ''}, ${b.zustand === 'fertig' ? 'fertig' : b.ausgearbeitet ? 'ausgearbeitet' : 'geplant'})${b.beschreibung ? `: ${b.beschreibung}` : ''}`;

function ablaufText(bk) {
  const bausteine = bk.bausteine || [];
  return (bk.phasenfolge || []).map((p, i) => {
    const drin = bausteine.filter((b) => b.phase_id === p.id);
    return `PHASE ${i + 1} „${p.name || 'ohne Namen'}“:\n${drin.length ? drin.map((b) => `  ${kartenZeile(b, bausteine.indexOf(b))}`).join('\n') : '  (leer)'}`;
  }).join('\n');
}

// Was auf einer Folie steht (nur Textfelder mit Inhalt), damit der Assistent über die echte Folie spricht.
const FOLIEN_FELDER = ['titel', 'untertitel', 'satz', 'inhalt', 'frage', 'auftrag', 'hinweis', 'methodisch'];
function folieText(f) {
  if (!f) return '(keine Folie)';
  const teile = FOLIEN_FELDER.filter((k) => typeof f[k] === 'string' && f[k].trim()).map((k) => `${k}: ${f[k].trim()}`);
  ['punkte', 'satzimpulse'].forEach((k) => { if (Array.isArray(f[k]) && f[k].length) teile.push(`${k}: ${f[k].join(' | ')}`); });
  return `Vorlage ${f.standard || f.vorlage || f.folientyp || 'frei'}; ${teile.join('; ') || 'ohne Text'}`;
}

function fokusText(bk, fokus) {
  if (fokus.ebene === 'phase') {
    const p = (bk.phasenfolge || []).find((x) => x.id === fokus.pid);
    return `Die Lehrkraft schaut gerade auf die Phase „${p?.name || 'ohne Namen'}“. Beziehe dich auf diese Phase, behalte aber die ganze Stunde im Blick.`;
  }
  if (fokus.ebene === 'karte' || fokus.ebene === 'folie') {
    const b = (bk.bausteine || []).find((x) => x.id === fokus.bid);
    const folien = b?.folien || [];
    const karte = `Die Lehrkraft schaut gerade auf die Karte „${b?.titel || 'ohne Titel'}“ (${b?.beschreibung || 'ohne Beschreibung'}). Sie hat ${folien.length} Folie(n): ${folien.map((f, j) => `${j + 1}. ${f.titel || f.standard || 'Folie'}`).join(', ') || 'noch keine'}.`;
    if (fokus.ebene !== 'folie') return karte;
    return `${karte}\nIm Fokus ist Folie ${(fokus.folie || 0) + 1}. Dort steht tatsächlich: ${folieText(folien[fokus.folie || 0])}\nBeurteile die Folie nach diesem Inhalt, nicht nach dem Kartentitel.`;
  }
  return 'Die Lehrkraft schaut auf die ganze Stunde (Struktur, Methodenmix, Abwechslung, Zeit).';
}

/**
 * Gespräch mit dem Assistenten (Rollen Berater und Erklärer, Konzept „Der Assistent“): er antwortet kurz und
 * bezieht sich auf den Fokus. Will die Lehrkraft, dass etwas gebaut wird, sagt er das (bauen = true) und
 * formuliert den Wunsch für die Grobplanung (wunsch); gebaut wird erst danach, als Vorschlag.
 */
// Planungssituation (Etappe 8): gewählt = Verhalten einstellen; noch keine = aus der Nachricht erkennen, wenn eindeutig.
function situationText(k, lage = {}) {
  const s = situationVon(k);
  const wissen = [lage.zuletzt && `Zuletzt im Unterrichtstagebuch: ${lage.zuletzt}${lage.offen ? ` (offen: ${lage.offen})` : ''}`,
    lage.verlauf && `Geplanter Verlauf der Einheit: ${lage.verlauf}`].filter(Boolean).join('\n');
  if (s) return `PLANUNGSSITUATION: „${s.titel}“. VERHALTEN: ${s.ki}${wissen ? `\n${wissen}` : ''}`;
  const liste = SITUATIONEN.map((x) => `${x.k} = ${x.titel} (${x.satz})`).join('; ');
  return `PLANUNGSSITUATION: noch nicht gewählt. Erkenne sie aus der Nachricht, wenn sie eindeutig ist, und setze "situation" auf den Schlüssel (${liste}); sonst "situation": "". Hast du eine erkannt, sag in der Antwort in einem Satz, wie du es verstanden hast (z. B. „Ich baue dir jetzt eine einfache Stunde, ohne viel nachzufragen.“).${wissen ? `\n${wissen}` : ''}`;
}

export async function beraten({ stunde, bk, fokus, frage, verlauf = [], lage = {} }) {
  const r = await base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Du bist der Assistent in einer App zur Unterrichtsplanung und sprichst mit einer Lehrkraft (duzen, freundlich, knapp, ohne Floskeln).
Deine Rollen: BERATER (Ideen und Einschätzungen zur Stunde, konkret zum Thema) und ERKLÄRER (wie die App oder eine Methode funktioniert).
Du änderst nie selbst etwas. Wenn die Lehrkraft ausdrücklich möchte, dass Bausteine/Karten angelegt oder vorgeschlagen werden („mach mir…“, „schlag vor…“, „bau ein…“, „füg … hinzu“), setze "bauen": true und formuliere in "wunsch" in einem Satz, welche Bausteine vorgeschlagen werden sollen. Sonst "bauen": false.
Antworte in "antwort" mit höchstens 6 kurzen Sätzen oder einer kurzen Liste (Zeilen mit „- “). Keine Überschriften. Wenn du baust, sag in der Antwort kurz, was du vorschlägst (die Vorschläge erscheinen auf der Arbeitsfläche).

STUNDE: Fach ${stunde.fach || '?'}, Jahrgang ${stunde.jahrgangsstufe || '?'}, Titel „${stunde.arbeitstitel || stunde.titel || ''}“.
FUNDAMENT:
${fundamentText(bk.fundament)}
ABLAUF:
${ablaufText(bk)}
FOKUS: ${fokusText(bk, fokus)}
${situationText(bk.situation, lage)}

${APP_WISSEN}

BISHERIGES GESPRÄCH:
${verlauf.slice(-6).map((m) => `${m.role === 'user' ? 'Lehrkraft' : 'Assistent'}: ${m.content}`).join('\n') || '(neu)'}

NEUE NACHRICHT DER LEHRKRAFT: ${frage}`,
    response_json_schema: {
      type: 'object',
      properties: { antwort: { type: 'string' }, bauen: { type: 'boolean' }, wunsch: { type: 'string' }, situation: { type: 'string' } },
      required: ['antwort'],
    },
  });
  const erkannt = !bk.situation && situationVon(r?.situation) ? r.situation : '';
  return { antwort: r?.antwort || 'Dazu fällt mir gerade nichts ein. Magst du es anders formulieren?', bauen: !!r?.bauen, wunsch: r?.wunsch || '', situation: erkannt };
}

/**
 * Schnell für morgen (Etappe 8): aus ein, zwei Sätzen der Lehrkraft Thema, Ziel und Titel der Stunde ableiten,
 * dazu ein Satz, wie der Assistent es verstanden hat. lage = was die App zur Einheit weiß.
 */
export async function stundeVerstehen({ stunde, einheit, text, lage = {} }) {
  const r = await base44.integrations.Core.InvokeLLM({
    model: MODELL,
    prompt: `Eine Lehrkraft braucht schnell eine Stunde. Fach ${stunde.fach || '?'}, Jahrgang ${stunde.jahrgangsstufe || '?'}, Einheit „${einheit || ''}“.
${lage.zuletzt ? `Zuletzt im Unterrichtstagebuch: ${lage.zuletzt}${lage.offen ? ` (offen: ${lage.offen})` : ''}\n` : ''}${lage.verlauf ? `Geplanter Verlauf der Einheit: ${lage.verlauf}\n` : ''}Was sie sagt: „${text}“
Leite daraus ab:
- "titel": kurzer Titel der Stunde (höchstens 6 Wörter),
- "thema": das Thema der Stunde, konkret,
- "ziel": ein Satz, was die Schüler am Ende können,
- "verstanden": ein Satz in du-Form, was du jetzt baust (z. B. „Ich baue dir eine einfache Stunde zum Kürzen von Brüchen: kurz erklären, dann üben.“).`,
    response_json_schema: { type: 'object', properties: { titel: { type: 'string' }, thema: { type: 'string' }, ziel: { type: 'string' }, verstanden: { type: 'string' } }, required: ['thema'] },
  });
  return r || {};
}

/** Eine Eingabe ist eine Frage (Erklärer/Berater) statt eines Bauauftrags, wenn sie mit „?“ endet. */
export const istFrage = (text) => /\?\s*$/.test(text.trim());
