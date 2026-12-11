/**
 * ergebnisseLoeschen (2026-12-11, Etappe 5, Konzept „Speicherung der Schülerergebnisse“)
 *
 * Löscht jede Nacht:
 *   - UebungErgebnis mit loeschen_am in der Vergangenheit (Löschdatum steht beim Anlegen fest,
 *     siehe src/lib/speicherfristen.js; ausgenommen Einträge mit behalten_grund),
 *   - LiveMeldung (Beitritt, fertig, Meldehand mit Schülernamen), die älter als 24 Stunden ist:
 *     Live-Beiträge werden nach der Stunde gelöscht.
 *
 * Aufruf: Workflow „Schülerergebnisse löschen (Speicherfristen)“ mit AUTOMATION_SECRET,
 * oder eine angemeldete Admin-Person (zum Testen).
 */

import { createClientFromRequest } from 'npm:@base44/sdk@0.8.44';
import { istAutomationAufruf, holeAngemeldetenNutzer, ausweisFehler } from '../../shared/automationAuth.js';

const SEITE = 200;
const STAPEL = 25;

async function alleFaelligen(entity, filter) {
  const alle = [];
  for (let skip = 0; ; skip += SEITE) {
    const seite = await entity.filter(filter, 'created_date', SEITE, skip);
    if (!seite?.length) break;
    alle.push(...seite);
    if (seite.length < SEITE) break;
  }
  return alle;
}

async function loeschen(entity, liste) {
  let n = 0;
  for (let i = 0; i < liste.length; i += STAPEL) {
    const r = await Promise.allSettled(liste.slice(i, i + STAPEL).map((x) => entity.delete(x.id)));
    n += r.filter((x) => x.status === 'fulfilled').length;
  }
  return n;
}

export default async function (req) {
  try {
    const base44 = createClientFromRequest(req);
    if (!istAutomationAufruf(req)) {
      const user = await holeAngemeldetenNutzer(base44);
      if (!user) return ausweisFehler();
      if (user.role !== 'admin') return Response.json({ error: 'Nur für Administratoren.' }, { status: 403 });
    }
    const e = base44.asServiceRole.entities;
    const jetzt = new Date().toISOString();
    const gestern = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();

    const ergebnisse = (await alleFaelligen(e.UebungErgebnis, { loeschen_am: { $lt: jetzt } })).filter((x) => !x.behalten_grund);
    const meldungen = await alleFaelligen(e.LiveMeldung, { created_date: { $lt: gestern } });

    const geloescht = { ergebnisse: await loeschen(e.UebungErgebnis, ergebnisse), live_meldungen: await loeschen(e.LiveMeldung, meldungen) };
    console.log('[ergebnisseLoeschen]', JSON.stringify(geloescht));
    return Response.json({ ok: true, geloescht });
  } catch (err) {
    console.error('[ergebnisseLoeschen]', err);
    return Response.json({ error: String(err?.message || err) }, { status: 500 });
  }
}
