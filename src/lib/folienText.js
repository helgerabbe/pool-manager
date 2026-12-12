import { UEBERSCHRIFT_GROESSEN } from '@/lib/folienStil';
import { FOLIE_B } from '@/lib/kiFoliensatz';

// Textformate des Folienfensters (Konzept „Folien“, 2026-12-12): Schrift wächst mit dem Kasten; S/M/L sind feste
// Größen, damit z. B. alle Überschriften einer Stunde gleich groß sind. Größen in Folienkoordinaten (1024 breit).
export const FORMATE = [['S', 24, 'Text'], ['M', 36, 'Zwischenüberschrift'], ['L', 52, 'Überschrift']];

export const istText = (el) => el?.typ === 'ueberschrift' || el?.typ === 'text';

/** Schriftgröße eines Textelements; ältere Überschriften kennen nur eine Stufe. */
export function schriftGroesse(el) {
  if (el.groesse) return el.groesse;
  if (el.typ === 'ueberschrift') return UEBERSCHRIFT_GROESSEN[el.stufe ?? 2] || 44;
  return 18;
}

const runden = (v) => Math.round(v * 10) / 10;

/** Ecke ziehen: Kasten und Schrift wachsen gemeinsam, gleichmäßig (kein Verzerren). Verlässt das Format. */
export function skalieren(el, breite) {
  const b = Math.min(Math.max(breite, 40), FOLIE_B);
  const f = b / el.b;
  return { b: runden(b), h: runden(el.h * f), groesse: runden(Math.max(8, schriftGroesse(el) * f)), format: null };
}

/** Format S/M/L wählen: Schrift auf die feste Größe, der Kasten wächst im selben Verhältnis mit (Umbruch bleibt). */
export function formatSetzen(el, k) {
  const g = FORMATE.find((x) => x[0] === k)?.[1];
  if (!g) return {};
  const f = g / schriftGroesse(el);
  return { groesse: g, format: k, b: runden(Math.min(el.b * f, FOLIE_B)), h: runden(el.h * f) };
}
