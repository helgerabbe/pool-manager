// Befüllbare Standardfolien (2026-12-11, Umsetzungsplan Etappe 1): Diese CI-Standardfolien zeigten bisher nur
// Beispieltext („Hier steht die Aufgabe“). Jetzt lesen sie Felder der Folie: inhalt (Aufgabentext), sozialform, minuten.
// Fehlt ein Feld, bleibt die bisherige Darstellung. Weitere Standardfolien können hier ergänzt werden.

/** Standardfolie → Felder, die sie anzeigt. */
// zusatz = „Wer fertig ist“ (Zusatzaufgabe für Schnelle), nachbar = „Mit dem Nachbarn erlaubt“ (2026-12-11, Etappe 3).
export const BEFUELLBARE_STANDARDS = {
  arbeitsphase_analog: ['inhalt', 'sozialform', 'minuten', 'zusatz', 'nachbar'],
  einzelphase: ['inhalt', 'minuten', 'zusatz'],
  partnerphase: ['inhalt', 'minuten', 'zusatz'],
  gruppenphase: ['inhalt', 'minuten', 'zusatz'],
  aufgabenerklaerung: ['inhalt'],
  klassenmodus: ['inhalt'],
};

export const FELD_NAMEN = { inhalt: 'Aufgabe', sozialform: 'Sozialform', minuten: 'Minuten', zusatz: 'Wer fertig ist', nachbar: 'Mit dem Nachbarn erlaubt' };

/** Ist die Folie eine befüllbare Standardfolie? */
export const istBefuellbar = (f) => f?.vorlage === 'standard' && !!BEFUELLBARE_STANDARDS[f.standard];

/** Beschreibung für die KI: was jede befüllbare Standardfolie zeigt. */
export const BEFUELLBAR_HINWEIS = {
  arbeitsphase_analog: 'Tafel während analoger Arbeit (ohne Geräte): zeigt die Aufgabe groß, dazu Sozialform und Timer. Bei Buch-Aufgaben Seite und Nummern nennen, z. B. „Buch S. 34, Nr. 3–4“.',
  einzelphase: 'Tafel während Einzelarbeit am Gerät: Sozialform, Lautstärke, Timer; die Aufgabe steht klein darunter und groß auf den Geräten.',
  partnerphase: 'Tafel während Partnerarbeit am Gerät: wie Einzelarbeit, für Paare.',
  gruppenphase: 'Tafel während Gruppenarbeit: wie Einzelarbeit, für Gruppen.',
  aufgabenerklaerung: 'Tafel, an der die Lehrkraft die Aufgabe erklärt; die Schülergeräte bitten, nach vorne zu schauen.',
  klassenmodus: 'Die Klasse löst eine Aufgabe gemeinsam an der Tafel; die Aufgabe steht groß an der Tafel.',
};

/** Schriftgröße für einen Aufgabentext, der in eine feste Fläche passen muss. */
export const aufgabeGroesse = (t = '') => (t.length <= 60 ? 'text-4xl' : t.length <= 160 ? 'text-2xl' : 'text-lg');
