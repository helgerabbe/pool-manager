// Stunden einer Unterrichtseinheit öffnen (2026-12-12, Etappe 6, Konzept „Benutzeroberfläche“).
// Ein Klick auf eine Einheit öffnet eine leere neue Stunde. Damit sich keine leeren Stunden ansammeln,
// wird eine vorhandene leere Stunde der Einheit wiederverwendet: höchstens eine je Einheit.
import { base44 } from '@/api/base44Client';

export const NEUE_STUNDE = 'Neue Stunde';

/** Leer = noch nichts hineingelegt und noch nicht umbenannt. */
export const istLeereStunde = (s) => !(s.stundenbau?.bausteine || []).length && !(s.planer_stand?.entwurf?.phasen || []).length
  && (!s.arbeitstitel || s.arbeitstitel === NEUE_STUNDE);

/** Stunden der Einheit, älteste zuerst (so wie sie gehalten werden). */
export async function stundenDerEinheit(ueId) {
  return base44.entities.Unterrichtsstunde.filter({ unterrichtseinheit_id: ueId }, 'created_date', 200);
}

/** Legt eine neue, leere Stunde in der Einheit an und liefert ihre ID. */
export async function neueStunde(ue) {
  const me = await base44.auth.me();
  const s = await base44.entities.Unterrichtsstunde.create({
    unterrichtseinheit_id: ue.id, fach: ue.fach, jahrgangsstufe: ue.jahrgangsstufe ? String(ue.jahrgangsstufe) : undefined,
    arbeitstitel: NEUE_STUNDE, besitzer_email: me.email,
  });
  return s.id;
}

/** Leere Stunde der Einheit (wiederverwendet oder neu) – ihre ID. */
export async function leereStundeOeffnen(ue) {
  const leer = (await stundenDerEinheit(ue.id)).find(istLeereStunde);
  return leer ? leer.id : neueStunde(ue);
}
