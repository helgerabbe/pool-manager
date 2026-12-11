// Speicherfristen der Schülerergebnisse (2026-12-11, Konzept „Speicherung der Schülerergebnisse“).
// So kurz wie möglich, automatisch gelöscht, spätestens zum Schuljahresende (31. Juli).
// Die nächtliche Funktion ergebnisseLoeschen entfernt alles mit loeschen_am in der Vergangenheit.

/** Ende des laufenden Schuljahres (31. Juli, 23:59 Uhr). */
export function schuljahresende(jetzt = new Date()) {
  const jahr = jetzt.getMonth() >= 7 ? jetzt.getFullYear() + 1 : jetzt.getFullYear(); // ab August: nächstes Jahr
  return new Date(jahr, 6, 31, 23, 59, 0);
}

const morgenFrueh = (jetzt) => new Date(jetzt.getFullYear(), jetzt.getMonth(), jetzt.getDate() + 1, 3, 0, 0);

/** Löschzeitpunkt je Art: uebung und exit bis Schuljahresende, live und foto nach der Stunde, test am nächsten Morgen. */
export function loeschDatum(art = 'uebung', jetzt = new Date()) {
  if (['live', 'foto', 'test'].includes(art)) return morgenFrueh(jetzt).toISOString();
  return schuljahresende(jetzt).toISOString();
}

export const FRIST_TEXT = {
  uebung: 'bis Ende der Einheit, spätestens zum Schuljahresende',
  exit: 'bis zum Schuljahresende',
  live: 'nach der Stunde',
  foto: 'nach der Stunde',
  test: 'am nächsten Morgen',
};

export const datumKurz = (iso) => (iso ? new Date(iso).toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' }) : '');
