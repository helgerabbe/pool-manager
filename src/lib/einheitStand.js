/**
 * Stand einer Unterrichtseinheit für die Startseite „Mein Unterricht" (2026-12-12):
 * zwei Ampeln (fachlicher Hintergrund, Einheitenplanung) und der ungefähre Umfang.
 * Ampelwerte: 'rot' | 'gelb' | 'gruen'.
 */

/** Fachlicher Hintergrund: Exposé (Unterrichtseinheit.fachinhalt) und Rohmaterial (FachinhaltQuelle). */
export function fachStand(ue, quellen = 0) {
  const kapitel = ue.fachinhalt?.kapitel || [];
  const abschnitte = kapitel.flatMap((k) => k.abschnitte || []).filter((a) => (a.text || '').trim()).length;
  if (kapitel.length >= 3 && abschnitte >= 4) return { ampel: 'gruen', text: `Ausgearbeitet (${kapitel.length} Kapitel)` };
  if (kapitel.length) return { ampel: 'gelb', text: 'Begonnen, noch lückenhaft' };
  if (quellen) return { ampel: 'gelb', text: `${quellen} ${quellen === 1 ? 'Quelle' : 'Quellen'}, noch nicht ausgearbeitet` };
  return { ampel: 'rot', text: 'Noch nichts hinterlegt' };
}

/** Einheitenplanung: Verlauf aus der Struktur (UnterrichtsPlanung) oder schon gebaute Stunden. */
export function planungStand(planung, gebaut = 0) {
  const verlauf = planung?.verlauf || [];
  if (verlauf.length) return { ampel: 'gruen', text: 'Komplett geplant' };
  if (planung?.inhalte?.length) return { ampel: 'gelb', text: 'Inhalte gewählt, Verlauf fehlt' };
  if (gebaut) return { ampel: 'gelb', text: `${gebaut} ${gebaut === 1 ? 'Stunde' : 'Stunden'} da, kein Gesamtplan` };
  if (planung?.fundament && Object.keys(planung.fundament).length) return { ampel: 'gelb', text: 'Recherche begonnen' };
  return { ampel: 'rot', text: 'Noch nicht geplant' };
}

/** Ungefährer Umfang in Unterrichtsstunden (Doppelstunde = 2), sonst aus den Minuten des Verlaufs. */
export function umfangStunden(planung) {
  const angabe = (planung?.einzelstunden || 0) + 2 * (planung?.doppelstunden || 0);
  if (angabe) return angabe;
  const minuten = (planung?.verlauf || []).reduce((n, v) => n + (v.minuten || 0), 0);
  return minuten ? Math.max(1, Math.round(minuten / 45)) : null;
}