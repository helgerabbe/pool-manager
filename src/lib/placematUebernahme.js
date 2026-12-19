import { base44 } from '@/api/base44Client';
import { neueId, neuePhase, neuerBaustein, normalisieren, ueberfuehren } from '@/lib/stundenbaukasten';

export async function placematUebernehmen(id, email, vorlagen) {
  const [stunde] = await base44.entities.Unterrichtsstunde.filter({ id, besitzer_email: email }, '-updated_date', 1);
  if (!stunde) throw new Error('Die ausgewählte Stunde ist nicht mehr verfügbar.');
  const aktuell = stunde.stundenbau;
  if (aktuell?.version !== 2 && !stunde.planer_stand?.entwurf?.phasen?.length) {
    const alt = await base44.entities.StundenSequenz.filter({ stunde_id: id }, 'reihenfolge', 1);
    if (alt.length) throw new Error('Diese Stunde verwendet noch das alte Regieblatt. Damit der Ablauf erhalten bleibt, wähle eine Stunde mit Stundenbaukasten.');
  }
  const bk = normalisieren(aktuell?.version === 2 ? aktuell : ueberfuehren(stunde));
  const phase = neuePhase('Placemat digital');
  const leer = bk.phasenfolge.length === 1 && !bk.phasenfolge[0].name && !bk.bausteine.length;
  const folien = vorlagen.map(({ vorlage, folientyp, kanal, freigabe, titel, sozialform, minuten, leise, methodisch, inhalt, lernfunktion, lernfunktion_zeigen }) => ({
    vorlage, folientyp, kanal, freigabe, titel, sozialform, minuten, leise, methodisch, inhalt, lernfunktion, lernfunktion_zeigen,
    id: neueId(), status: 'fertig', placemat: true,
  }));
  const baustein = neuerBaustein('methode', {
    phase_id: phase.id, titel: 'Placemat digital', methode: 'Placemat', geraet: 'geraet', kategorie: 'arbeiten', zustand: 'fertig',
    minuten: folien.reduce((summe, folie) => summe + folie.minuten, 0), folien,
    beschreibung: 'Einzelarbeit, Teamentscheidung und Plenum. Im Live-Raum Teams auf der ersten Folie bilden und ausgewählte Teamvorschläge im Plenum für die Tafel freigeben.',
  });
  const stundenbau = normalisieren({ ...bk, phasenfolge: [...(leer ? [] : bk.phasenfolge), phase], bausteine: [...bk.bausteine, baustein] });
  await base44.entities.Unterrichtsstunde.update(stunde.id, { stundenbau });
}