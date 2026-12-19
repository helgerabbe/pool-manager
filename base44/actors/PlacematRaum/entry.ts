import { Actor } from 'base44:runtime/actors';

const MAX = 64;
const DAUER = 8 * 60 * 60 * 1000;
const STUFEN = ['EA', 'GA', 'PL'];
const episode = (raum) => {
  const nr = raum.aktueller_schritt;
  const folie = raum.schritte?.[nr]?.folie;
  if (!folie?.placemat) return null;
  const phase = STUFEN.indexOf(folie.sozialform);
  const start = nr - phase;
  if (phase < 0 || !STUFEN.every((s, i) => raum.schritte?.[start + i]?.folie?.placemat && raum.schritte[start + i].folie.sozialform === s)) return null;
  return { key: String(start), phase };
};

export default class PlacematRaum extends Actor {
  stand = { teilnehmer: [], runden: {}, zugang: {} };
  queue = Promise.resolve();

  async handleStart() {
    this.stand = (await this.storage.get('stand')) || this.stand;
    const ids = new Set(this.getConnections().map((c) => c.id));
    for (const id of Object.keys(this.stand.zugang)) if (!ids.has(id)) delete this.stand.zugang[id];
  }

  handleConnect(conn) {
    if (conn.identity?.type !== 'authenticated') { conn.reject(4003, 'Anmeldung erforderlich'); return; }
    conn.send({ type: 'neu_verbinden' });
  }

  handleMessage(conn, msg) {
    const arbeit = this.queue.then(() => this.verarbeiten(conn, msg));
    this.queue = arbeit.catch(() => {});
    return arbeit.catch(() => conn.send({ type: 'fehler', text: 'Die Placemat-Aktion konnte nicht gespeichert werden.' }));
  }

  handleClose(conn) {
    const arbeit = this.queue.then(() => { delete this.stand.zugang[conn.id]; });
    this.queue = arbeit.catch(() => {});
    return arbeit;
  }

  async handleWake(key) {
    if (key !== 'ablauf') return;
    this.stand = { teilnehmer: [], runden: {}, zugang: {} };
    await this.storage.delete('stand');
  }

  async verarbeiten(conn, msg) {
    if (!msg || conn.identity?.type !== 'authenticated') return;
    const uid = conn.identity.userId;
    let zugang = Object.hasOwn(this.stand.zugang, conn.id) ? this.stand.zugang[conn.id] : null;
    if (msg.type !== 'verbinden' && zugang?.uid !== uid) return conn.send({ type: 'neu_verbinden' });
    const [raum] = await this.client.asServiceRole.entities.LiveRaum.filter({ id: this.instanceId, aktiv: true }, '-created_date', 1);
    const ablauf = Date.parse(raum?.created_date) + DAUER;
    if (!raum || !Number.isFinite(ablauf) || Date.now() >= ablauf || !raum.schritte?.some((s) => s.folie?.placemat)) {
      return conn.send({ type: 'fehler', text: 'Dieser Placemat-Raum ist nicht mehr aktiv.' });
    }
    const abschnitt = episode(raum);
    const fehler = (text) => conn.send({ type: 'fehler', text });
    const entwurf = structuredClone(this.stand);
    if (msg.type === 'verbinden') {
      const lehrer = raum.created_by_id === uid;
      if (msg.rolle === 'schueler' && typeof msg.code === 'string' && msg.code === raum.code && !lehrer) {
        if (!entwurf.teilnehmer.includes(uid)) {
          if (entwurf.teilnehmer.length >= MAX) return fehler('Die maximale Gruppengröße des Raums ist erreicht.');
          entwurf.teilnehmer.push(uid);
          for (const runde of Object.values(entwurf.runden)) {
            if (!runde.teams.length) continue;
            const team = runde.teams.reduce((a, b) => a.length <= b.length ? a : b);
            if (team.length < 4) team.push(uid); else runde.teams.push([uid]);
          }
        }
        zugang = { uid, rolle: 'schueler' };
      } else if (lehrer && (msg.rolle === 'tafel' || msg.rolle === 'steuerung')) zugang = { uid, rolle: msg.rolle };
      else return fehler('Für diese Ansicht bist du nicht zugelassen.');
      Object.defineProperty(entwurf.zugang, conn.id, { value: zugang, enumerable: true, configurable: true, writable: true });
      await this.schedule('ablauf', ablauf);
    } else if (msg.type === 'aktualisieren') {
      this.senden(entwurf, abschnitt, conn);
      return;
    } else {
      if (!abschnitt || msg.key !== abschnitt.key || msg.phase !== abschnitt.phase) return fehler('Die Placemat-Phase hat gewechselt.');
      const { key, phase } = abschnitt;
      const r = entwurf.runden[key] ||= { teams: [], ideen: {}, vorschlaege: {}, frei: null };
      const team = r.teams.findIndex((g) => g.includes(uid));
      const text = typeof msg.text === 'string' ? msg.text.trim() : '';
      if (msg.type === 'gruppen' && zugang.rolle === 'steuerung' && phase === 0 && !r.teams.length) {
        if (entwurf.teilnehmer.length < 2) return fehler('Es müssen mindestens zwei Lernende beigetreten sein.');
        r.teams = Array.from({ length: Math.ceil(entwurf.teilnehmer.length / 4) }, () => []);
        entwurf.teilnehmer.forEach((person, i) => r.teams[i % r.teams.length].push(person));
      } else if (msg.type === 'idee' && zugang.rolle === 'schueler' && phase === 0 && text && text.length <= 400) {
        r.ideen[uid] = text;
      } else if (msg.type === 'vorschlag' && zugang.rolle === 'schueler' && phase === 1 && r.teams[team]?.[0] === uid && text && text.length <= 160) {
        r.vorschlaege[team] = text;
      } else if (msg.type === 'freigabe' && zugang.rolle === 'steuerung' && phase === 2 && (msg.team === null || (Number.isInteger(msg.team) && r.vorschlaege[msg.team]))) {
        r.frei = msg.team;
      } else return fehler('Diese Aktion ist in deiner aktuellen Phase nicht verfügbar.');
    }
    await this.storage.put('stand', entwurf);
    this.stand = entwurf;
    this.senden(entwurf, abschnitt);
  }

  senden(stand, abschnitt, einzeln) {
    const r = stand.runden[abschnitt?.key];
    for (const c of einzeln ? [einzeln] : this.getConnections()) {
      const z = stand.zugang[c.id];
      if (!z || z.uid !== c.identity?.userId) continue;
      const phase = abschnitt?.phase;
      const frei = phase === 2 && r?.frei != null ? r.vorschlaege[r.frei] : '';
      const info = { type: 'stand', key: abschnitt?.key ?? null, phase: phase ?? null, frei };
      if (z.rolle === 'steuerung') Object.assign(info, { anzahl: stand.teilnehmer.length, gruppen: (r?.teams || []).map((g, i) => ({ nr: i, anzahl: g.length, vorschlag: phase === 2 ? r.vorschlaege[i] : undefined })), freiesTeam: phase === 2 ? r?.frei : null });
      if (z.rolle === 'schueler') {
        const team = r?.teams.findIndex((g) => g.includes(z.uid)) ?? -1;
        Object.assign(info, { team, idee: phase === 0 ? r?.ideen[z.uid] : undefined,
          schreiben: phase === 1 && team >= 0 && r.teams[team][0] === z.uid,
          ideen: phase === 1 && team >= 0 ? r.teams[team].map((id) => r.ideen[id]).filter(Boolean) : [],
          vorschlag: phase === 1 && team >= 0 ? r.vorschlaege[team] : undefined });
      }
      c.send(info);
    }
  }
}