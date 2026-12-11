// Stundenbaukasten (2026-10-25): Unterrichtsstunde.stundenbau = { version: 2, fundament, bausteine, vorschlaege, offen, phasen (Altbestand, bleibt erhalten) }.
// Baustein: { id, art: 'methode'|'inhalt'|'uebung', titel, methode, beschreibung, minuten, geraet: 'tafel'|'geraet', sozialform, folien, annahmen, vorlage }.

export const ARTEN = {
  methode: { label: 'Methode', farbe: 'bg-primary/10 text-primary border-primary/30' },
  inhalt: { label: 'Inhaltsfolie', farbe: 'bg-accent/10 text-accent border-accent/30' },
  uebung: { label: 'Übung', farbe: 'bg-chart-3/10 text-chart-3 border-chart-3/30' },
  standard: { label: 'Standardfolie', farbe: 'bg-chart-4/10 text-chart-4 border-chart-4/30' },
};

import { STANDARD_FOLIEN } from '@/lib/standardFolienBibliothek';
import { istFreieMethode } from '@/lib/freieMethode';
import { KATEGORIEN, ALT_TYP, kategorieAbleiten, zustand } from '@/lib/bausteinKatalog';

/** Echte Methode? Freie Methode = Kiste ohne Methode. */
export const hatMethode = (b) => b.art === 'methode' && !istFreieMethode(b);

// Folien, für die Schüler ihr Gerät brauchen.
const GERAETE_FOLIEN = ['kartenabfrage', 'abstimmung', 'positionierung', 'sammlung', 'sammlung_procontra', 'einzelphase', 'partnerphase', 'gruppenphase', 'lueckentext', 'partner'];
export const mitGeraeten = (b) => b.geraet === 'geraet' || (b.folien || []).some((f) => GERAETE_FOLIEN.includes(f.standard) || (f.vorlage && f.vorlage !== 'standard' && f.folientyp === 'aufgabe'));

// Folien, die eine Methode tragen.
const METHODEN_FOLIEN = { kartenabfrage: 'Digitale Kartenabfrage', abstimmung: 'Digitale Abstimmung', positionierung: 'Positionierung', sammlung_procontra: 'Pro-Contra-Sammlung' };

/** Angezeigter Methodenname: Katalogname, sonst aus den Folien abgeleitet; '' = keine Methode, null = Methode noch offen. */
export function methodeAnzeige(b, katalogNamen) {
  if (b.art !== 'methode' || istFreieMethode(b)) return '';
  const ausFolie = (b.folien || []).map((f) => METHODEN_FOLIEN[f.standard]).find(Boolean);
  if (ausFolie) return ausFolie;
  return katalogNamen.includes(b.methode) ? b.methode : null;
}

/** Indexbereich [von, bis] des Folienverbunds, zu dem Folie i gehört (zusammenhängende Folien mit gleichem `verbund`). */
export function verbundBereich(folien, i) {
  const v = folien[i]?.verbund;
  if (!v) return [i, i];
  let a = i; let z = i;
  while (a > 0 && folien[a - 1].verbund === v) a--;
  while (z < folien.length - 1 && folien[z + 1].verbund === v) z++;
  return [a, z];
}

/** Verschiebt Folie (samt ihrem Verbund) von Index `von` an Index `nach`; Verbünde werden nicht zerrissen. */
export function folieVerschieben(folien, von, nach) {
  const [a, z] = verbundBereich(folien, von);
  const block = folien.slice(a, z + 1);
  const rest = [...folien.slice(0, a), ...folien.slice(z + 1)];
  let ziel = nach > z ? nach - block.length + 1 : nach;
  ziel = Math.max(0, Math.min(rest.length, ziel));
  const [ra, rz] = ziel > 0 && ziel < rest.length && rest[ziel - 1].verbund && rest[ziel - 1].verbund === rest[ziel].verbund ? verbundBereich(rest, ziel) : [ziel, ziel - 1];
  if (rz >= ra) ziel = rz + 1; // nicht mitten in einen fremden Verbund
  rest.splice(ziel, 0, ...block);
  return rest;
}

/** Verbindet bzw. trennt Folie i und i+1. */
export function verbundUmschalten(folien, i) {
  const l = folien.map((f) => ({ ...f }));
  const a = l[i]; const b = l[i + 1];
  if (a.verbund && a.verbund === b.verbund) {
    const neu = `v${Date.now()}`;
    for (let j = i + 1; j < l.length && l[j].verbund === a.verbund; j++) l[j].verbund = neu;
    [i, i + 1].forEach((k) => { const [x, y] = verbundBereich(l, k); if (x === y) delete l[k].verbund; });
    return l;
  }
  const v = a.verbund || b.verbund || `v${Date.now()}`;
  const alt = b.verbund;
  for (let j = i + 1; j < l.length && (j === i + 1 || (alt && l[j].verbund === alt)); j++) l[j].verbund = v;
  for (let j = i; j >= 0 && (j === i || (a.verbund && l[j].verbund === a.verbund)); j--) l[j].verbund = v;
  return l;
}

/** Name der Standardfolie, sonst der Folientitel. */
export const folienName = (f) => {
  const s = STANDARD_FOLIEN.find((x) => (f.vorlage === 'standard' ? x.key === f.standard : !x.ci && x.folie?.vorlage === f.vorlage));
  return s?.name || f.titel || '';
};

/** Methoden mit Einschub-Platzhalter werden zu zwei Blöcken: davor und danach. */
export const amEinschubTeilen = (b) => {
  const i = b.folien.findIndex((f) => f.standard === 'einschub');
  if (i < 0) return [b];
  return [{ ...b, folien: b.folien.slice(0, i) }, { ...b, id: neueId(), titel: `${b.titel} – Abschluss`, minuten: null, folien: b.folien.slice(i + 1) }];
};

export const neueId = () => `b${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

export const neuerBaustein = (art, daten = {}) => ({ id: neueId(), art, titel: '', beschreibung: '', minuten: null, geraet: 'tafel', folien: [], annahmen: [], ...daten });

export const summeMinuten = (bausteine) => (bausteine || []).reduce((s, b) => s + (Number(b.minuten) || 0), 0);

/** Fundament aus der bisherigen Planung (Thema, Ziel, Kernaufgaben). */
export function fundamentAusPlanung(stunde) {
  const v = stunde.planer_stand?.v || {};
  const u = v.uebungen || {};
  const aufgabe = (x) => ({ titel: x.titel || '', text: x.text || x.aufgabe || x.beschreibung || '' });
  return {
    thema: v.anker?.thema || stunde.arbeitstitel || '',
    ziel: v.ziel?.haupt || stunde.stundenziel || '',
    kernaufgaben: (u.kern || []).map(aufgabe),
    teilaufgaben: (u.vorstufen || []).map(aufgabe),
    materialien: [],
    leitplanken: '',
  };
}

/** Überführt eine Stunde ins neue Modell. Nichts geht verloren: Altphasen bleiben unter `phasen`, Unzuordenbares landet in `offen`. */
export function ueberfuehren(stunde) {
  const alt = stunde.stundenbau || {};
  const phasen = stunde.planer_stand?.entwurf?.phasen || [];
  const staende = alt.phasen || {};
  const bausteine = phasen.map((p, i) => neuerBaustein(p.methode ? 'methode' : 'inhalt', {
    titel: p.name || `Abschnitt ${i + 1}`, methode: p.methode || '', beschreibung: p.aktivitaet || '',
    minuten: p.minuten || null, sozialform: p.sozialform || '', geraet: p.umsetzung === 'analog' ? 'tafel' : p.umsetzung ? 'geraet' : 'tafel',
    folien: staende[i]?.folien || [], annahmen: staende[i]?.annahmen || [], vorlage: !!staende[i]?.vorlage,
  }));
  const offen = Object.entries(staende).filter(([i, s]) => Number(i) >= phasen.length && s?.folien?.length)
    .map(([i, s]) => ({ titel: `Alte Phase ${Number(i) + 1}`, folien: s.folien }));
  return { ...alt, version: 2, fundament: fundamentAusPlanung(stunde), bausteine, vorschlaege: [], offen, ueberfuehrt_am: new Date().toISOString() };
}

/** Baustein als „Phase“ für die bestehende KI-Logik (kiStundenbau). */
export const alsPhase = (b) => ({ name: b.titel, methode: b.art === 'methode' ? b.methode : '', minuten: b.minuten, sozialform: b.sozialform, aktivitaet: b.beschreibung, umsetzung: b.geraet === 'geraet' ? 'digital' : 'analog' });

/** Stunde mit dem aktuellen Fundament und Ablauf als Kontext für die KI. */
export function kiStunde(stunde, bk) {
  const ps = stunde.planer_stand || {};
  const v = ps.v || {};
  return { ...stunde, stundenziel: bk.fundament.ziel, planer_stand: { ...ps, v: { ...v, anker: { ...(v.anker || {}), thema: bk.fundament.thema }, ziel: { ...(v.ziel || {}), haupt: bk.fundament.ziel } }, entwurf: { phasen: bk.bausteine.map(alsPhase) } } };
}

// ---------------------------------------------------------------------------
// ARBEITSFLÄCHE (2026-12-09, Konzept „Grafische Unterrichtsplanung“):
// bk.phasenfolge = [{ id, name }] sind die Phasen-Container (dürfen leer sein, Name frei).
// Baustein: phase_id (Container), kategorie + unterkategorie (Bausteinkatalog, 2026-12-11; ersetzt das alte Feld typ),
// zustand ('geplant' | 'fertig', sonst abgeleitet), methode_gruppe (verbindet Teile EINER Methode, z. B. vor und nach dem Einschub).
// bk.bausteine bleibt eine flache Liste in Ablauf-Reihenfolge (Live-Raum und KI lesen sie unverändert).
// ---------------------------------------------------------------------------

export const PHASEN_KATALOG = ['Ankommen', 'Einstieg', 'Vorwissen aktivieren', 'Problemstellung', 'Input', 'Erarbeitung', 'Präsentation', 'Sicherung', 'Übung', 'Anwendung', 'Vertiefung', 'Lernkontrolle', 'Reflexion', 'Hausaufgabe', 'Abschluss'];

/** Bausteinkategorien (2026-12-11). Alter Name bleibt als Verweis für ältere Importe. */
export const BAUSTEIN_TYPEN = KATEGORIEN;

/** Kategorie eines Bausteins; 'methode' = Teil einer Methode. */
export function bausteinTyp(b) {
  if (hatMethode(b)) return 'methode';
  return kategorieAbleiten(b);
}

/** Geplant = noch nicht ausgearbeitet (gestrichelt dargestellt). */
export const istOffen = (b) => zustand(b) === 'geplant';

export const neuePhase = (name = '') => ({ id: `p${Date.now().toString(36)}${Math.random().toString(36).slice(2, 5)}`, name });

/**
 * Bringt einen Baukasten in die Container-Form: legt bei Bedarf die Phasenfolge aus den alten
 * Phasen-Überschriften (b.phase) an, ordnet jedem Baustein einen Container zu, verbindet
 * geteilte Methoden und sortiert die flache Liste nach Containern. Ändert nichts Inhaltliches.
 */
export function normalisieren(bk) {
  let phasenfolge = Array.isArray(bk.phasenfolge) ? [...bk.phasenfolge] : null;
  let bausteine = (bk.bausteine || []).map((b) => {
    // Alte Bausteintypen (bis 2026-12-10) in Kategorien übersetzen.
    if (!b.typ) return { ...b };
    const { typ, ...rest } = b;
    return { ...rest, kategorie: rest.kategorie || ALT_TYP[typ] || undefined };
  });
  if (!phasenfolge) {
    phasenfolge = [];
    let aktuell = null;
    bausteine.forEach((b) => {
      if (!aktuell || b.phase) { aktuell = neuePhase(b.phase || ''); phasenfolge.push(aktuell); }
      b.phase_id = aktuell.id;
    });
  }
  if (!phasenfolge.length) phasenfolge.push(neuePhase(''));
  const ids = phasenfolge.map((p) => p.id);
  const letzte = ids[ids.length - 1];
  bausteine.forEach((b) => { if (!ids.includes(b.phase_id)) b.phase_id = letzte; });
  // Alte geteilte Methoden („… – Abschluss“) mit ihrem ersten Teil verbinden.
  bausteine.forEach((b, i) => {
    if (b.methode_gruppe || b.art !== 'methode' || !/– Abschluss$/.test(b.titel || '')) return;
    const vorn = bausteine.slice(0, i).reverse().find((x) => x.art === 'methode' && x.methode === b.methode);
    if (vorn) { vorn.methode_gruppe = vorn.methode_gruppe || vorn.id; b.methode_gruppe = vorn.methode_gruppe; }
  });
  bausteine = phasenfolge.flatMap((p) => bausteine.filter((b) => b.phase_id === p.id));
  // Phasenname zusätzlich am ersten Baustein (Altfeld, z. B. für ältere Ansichten).
  bausteine.forEach((b, i) => { const p = phasenfolge.find((x) => x.id === b.phase_id); b.phase = i === 0 || bausteine[i - 1].phase_id !== b.phase_id ? (p?.name || '') : ''; });
  return { ...bk, phasenfolge, bausteine };
}

/** Methodenfarben: jede Methode der Stunde bekommt ihre eigene, Teile einer Methode dieselbe. */
export const METHODEN_FARBEN = [
  { rand: 'border-l-violet-500', bg: 'bg-violet-50', chip: 'bg-violet-100 text-violet-900 border-violet-200' },
  { rand: 'border-l-teal-500', bg: 'bg-teal-50', chip: 'bg-teal-100 text-teal-900 border-teal-200' },
  { rand: 'border-l-rose-500', bg: 'bg-rose-50', chip: 'bg-rose-100 text-rose-900 border-rose-200' },
  { rand: 'border-l-amber-500', bg: 'bg-amber-50', chip: 'bg-amber-100 text-amber-900 border-amber-200' },
  { rand: 'border-l-sky-500', bg: 'bg-sky-50', chip: 'bg-sky-100 text-sky-900 border-sky-200' },
  { rand: 'border-l-lime-600', bg: 'bg-lime-50', chip: 'bg-lime-100 text-lime-900 border-lime-200' },
];

/** Karte Baustein-ID -> Farbe (nur für Methodenteile). */
export function methodenFarben(bausteine) {
  const gruppen = [];
  const karte = {};
  (bausteine || []).forEach((b) => {
    if (!hatMethode(b)) return;
    const g = b.methode_gruppe || b.id;
    if (!gruppen.includes(g)) gruppen.push(g);
    karte[b.id] = METHODEN_FARBEN[gruppen.indexOf(g) % METHODEN_FARBEN.length];
  });
  return karte;
}

/**
 * Fügt neue Bausteine ein. Der erste Teil landet in der Zielphase; der Abschluss einer geteilten
 * Methode in der letzten Phase, falls diese nach der Zielphase liegt, sonst in einer neuen Phase
 * „Abschluss“ am Ende. Gibt { patch: { phasenfolge, bausteine }, meldung } zurück.
 */
export function einfuegen(bk, neue, zielPhaseId) {
  const phasenfolge = [...(bk.phasenfolge || [])];
  const ziel = phasenfolge.find((p) => p.id === zielPhaseId) || phasenfolge[phasenfolge.length - 1];
  const gruppe = neue.length > 1 ? neue[0].id : null;
  let meldung = '';
  const gesetzt = neue.map((b, i) => {
    const x = { ...b, ...(gruppe ? { methode_gruppe: gruppe } : {}) };
    if (i === 0) return { ...x, phase_id: ziel.id };
    let letzte = phasenfolge[phasenfolge.length - 1];
    if (letzte.id === ziel.id) { letzte = neuePhase('Abschluss'); phasenfolge.push(letzte); meldung = `„${b.titel}“ liegt in einer neuen Phase „Abschluss“ am Ende der Stunde.`; }
    else meldung = `„${b.titel}“ liegt am Ende der Stunde in „${letzte.name || 'letzte Phase'}“.`;
    return { ...x, phase_id: letzte.id };
  });
  const n = normalisieren({ ...bk, phasenfolge, bausteine: [...(bk.bausteine || []), ...gesetzt] });
  return { patch: { phasenfolge: n.phasenfolge, bausteine: n.bausteine }, meldung };
}

/**
 * Ordnet Vorschläge der Grobplanung (2026-12-11) in die Phasen ein. Jeder Vorschlag trägt `phase_name`:
 * gleichnamige Phasen werden wiederverwendet, sonst neu angelegt. Der Abschluss einer geteilten Methode
 * („… – Abschluss“ ohne eigenen Phasennamen) landet in der letzten Phase. ersetzen = bisherigen Ablauf verwerfen.
 * Gibt { phasenfolge, bausteine } zurück.
 */
export function vorschlaegeEinordnen(bk, liste, ersetzen = false) {
  let phasenfolge = ersetzen ? [] : [...(bk.phasenfolge || [])];
  const alt = ersetzen ? [] : [...(bk.bausteine || [])];
  // Leere, unbenannte Phasen (z. B. die erste Phase einer neuen Stunde) weichen benannten Phasen der Vorschläge.
  if (liste.some((v) => v.phase_name)) phasenfolge = phasenfolge.filter((p) => (p.name || '').trim() || alt.some((b) => b.phase_id === p.id));
  if (!phasenfolge.length && !liste.some((v) => v.phase_name)) phasenfolge = [neuePhase('')];
  const phaseFuer = (name) => {
    const n = (name || '').trim();
    let p = phasenfolge.find((x) => (x.name || '').trim().toLowerCase() === n.toLowerCase());
    if (!p) { p = neuePhase(n); phasenfolge.push(p); }
    return p.id;
  };
  const neu = liste.map((v) => {
    const { phase_name: name, ...b } = v;
    if (!name && /– Abschluss$/.test(b.titel || '')) return { ...b, phase_id: null };
    return { ...b, phase_id: name || !phasenfolge.length ? phaseFuer(name) : phasenfolge[phasenfolge.length - 1].id };
  });
  const letzte = phasenfolge[phasenfolge.length - 1]?.id;
  const n = normalisieren({ ...bk, phasenfolge, bausteine: [...alt, ...neu.map((b) => (b.phase_id ? b : { ...b, phase_id: letzte }))] });
  return { phasenfolge: n.phasenfolge, bausteine: n.bausteine };
}

export const fundamentText = (f) => [
  `Thema: ${f.thema}`, f.ziel && `Ziel: ${f.ziel}`,
  f.kernaufgaben?.length && `Kernaufgaben: ${f.kernaufgaben.map((a) => a.titel).join('; ')}`,
  f.teilaufgaben?.length && `Mögliche Teilaufgaben: ${f.teilaufgaben.map((a) => a.titel).join('; ')}`,
  f.materialien?.length && `Materialien: ${f.materialien.map((m) => m.name).join(', ')}`,
  f.leitplanken && `Didaktische Leitplanken: ${f.leitplanken}`,
].filter(Boolean).join('\n');