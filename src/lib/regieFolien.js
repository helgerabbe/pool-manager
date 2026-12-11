// Regiefolien (2026-12-11, Etappe 4): Raum/Gruppen/Rollen, Runden und Timer, Zufall, Stundenüberblick.
// Aussehen ist im Code gebaut; die Lehrkraft (oder der Assistent) stellt nur wenige Felder ein.

export const AUFSTELLUNGEN = {
  tische: { name: 'Gruppentische', satz: 'Jede Gruppe sitzt an ihrem Tisch.' },
  kreis: { name: 'Sitzkreis', satz: 'Wir sitzen im Kreis und sehen uns an.' },
  innenaussen: { name: 'Innen- und Außenkreis', satz: 'Innen und außen sitzen sich Paare gegenüber.' },
  fishbowl: { name: 'Fishbowl', satz: 'Innen wird gesprochen, außen wird beobachtet. Ein Stuhl bleibt frei.' },
  podium: { name: 'Podium', satz: 'Vorne sitzt das Podium, die Klasse hört zu und fragt nach.' },
  linie: { name: 'Linie', satz: 'Stell dich auf die Linie: je nachdem, wie sehr du zustimmst.' },
  ecken: { name: 'Vier Ecken', satz: 'Geh in die Ecke, die zu deiner Antwort passt.' },
  staende: { name: 'Stände', satz: 'An jedem Stand stellt eine Gruppe aus, die anderen gehen herum.' },
};

export const BILDUNG = { tisch: 'nach Tischen', zufall: 'per Zufall', lehrkraft: 'eingeteilt' };

export const ROLLEN_VORSCHLAEGE = ['Zeitwächter', 'Schreiber', 'Sprecher', 'Materialchef', 'Fragensteller'];

export const ZIEHUNGEN = {
  name: { name: 'Name', frage: 'Wer ist dran?' },
  zahl: { name: 'Nummer', frage: 'Welche Nummer ist dran?' },
  zettel: { name: 'Zettel', frage: 'Was steht auf dem Zettel?' },
  begriff: { name: 'Begriff', frage: 'Welcher Begriff?' },
  wuerfel: { name: 'Würfel', frage: 'Gewürfelt!' },
};

/** Vorlagen, die im Editor als „Regie“ mit eigenen Feldern erscheinen. */
export const REGIE_VORLAGEN = ['raum', 'runden', 'zufall', 'ablauf'];
export const istRegie = (f) => REGIE_VORLAGEN.includes(f?.vorlage);

/** Startwerte neuer Regiefolien. */
export const REGIE_START = {
  raum: { titel: 'So arbeiten wir', aufstellung: 'tische', gruppen: 4, bildung: 'tisch', rollen: [] },
  runden: { titel: 'Runde für Runde', runden: 3, rundenzeit: 3, wechsel: 'Beim Signal wechselt ihr.', fragen: [] },
  zufall: { titel: 'Wer ist dran?', ziehung: 'zahl', bis: 28, eintraege: [] },
  ablauf: { titel: 'Unsere Stunde', ziel: '', schritte: [] },
};

/** Stundenüberblick aus der Planung: Thema, Ziel und die Karten in Ablauf-Reihenfolge (ohne Regie- und Abschlusskarten). */
export function ablaufAusPlanung(bk) {
  const karten = (bk?.bausteine || []).filter((b) => b.kategorie !== 'organisieren' && b.unterkategorie !== 'informieren' && b.titel);
  const schritte = karten.map((b) => b.titel.trim()).filter((t, i, a) => t && a.indexOf(t) === i).slice(0, 6);
  return { titel: bk?.fundament?.thema && bk.fundament.thema !== 'Neue Stunde' ? bk.fundament.thema : 'Unsere Stunde', ziel: bk?.fundament?.ziel || '', schritte };
}

/** Kurzer Gong als Wechselsignal (zwei Töne). Still, wenn der Browser keinen Ton erlaubt. */
export function wechselsignal() {
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    const ctx = new Ctx();
    [[880, 0], [660, 0.35]].forEach(([hz, ab]) => {
      const o = ctx.createOscillator(); const g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = hz;
      g.gain.setValueAtTime(0.0001, ctx.currentTime + ab);
      g.gain.exponentialRampToValueAtTime(0.3, ctx.currentTime + ab + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + ab + 0.9);
      o.connect(g).connect(ctx.destination); o.start(ctx.currentTime + ab); o.stop(ctx.currentTime + ab + 1);
    });
    setTimeout(() => ctx.close(), 1600);
  } catch { /* kein Ton möglich */ }
}
