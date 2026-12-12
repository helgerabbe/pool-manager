import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { fachStand, planungStand, umfangStunden } from '@/lib/einheitStand';

const zaehle = (liste) => liste.reduce((m, x) => ({ ...m, [x.unterrichtseinheit_id]: (m[x.unterrichtseinheit_id] || 0) + 1 }), {});

/** Stand je Unterrichtseinheit für die Startseite: Ampeln, Umfang, gebaute und gehaltene Stunden, zuletzt bearbeitet. */
export function useEinheitenStand(email, einheiten, stunden) {
  const opts = { enabled: !!email };
  const { data: planungen = [] } = useQuery({ ...opts, queryKey: ['unterrichtsplanungen', email], queryFn: () => base44.entities.UnterrichtsPlanung.filter({ besitzer_email: email }, '-updated_date', 500) });
  const { data: quellen = [] } = useQuery({ ...opts, queryKey: ['fachinhalt-quellen', email], queryFn: () => base44.entities.FachinhaltQuelle.filter({ besitzer_email: email }, '-created_date', 1000) });
  const { data: tagebuch = [] } = useQuery({ ...opts, queryKey: ['unterrichtstagebuch', email], queryFn: () => base44.entities.UnterrichtsTagebuch.filter({ besitzer_email: email }, '-created_date', 1000) });

  return React.useMemo(() => {
    const gebaut = zaehle(stunden.filter((s) => s.unterrichtseinheit_id && (s.stundenbau?.bausteine?.length || s.arbeitstitel !== 'Neue Stunde')));
    const quellenJe = zaehle(quellen);
    const gehalten = zaehle(tagebuch);
    const stand = {};
    einheiten.forEach((ue) => {
      const planung = planungen.find((p) => p.unterrichtseinheit_id === ue.id);
      const daten = [ue.updated_date, planung?.updated_date, ...stunden.filter((s) => s.unterrichtseinheit_id === ue.id).map((s) => s.updated_date)].filter(Boolean).sort();
      stand[ue.id] = {
        fach: fachStand(ue, quellenJe[ue.id] || 0),
        planung: planungStand(planung, gebaut[ue.id] || 0),
        umfang: umfangStunden(planung),
        gebaut: gebaut[ue.id] || 0,
        gehalten: gehalten[ue.id] || 0,
        zuletzt: daten[daten.length - 1] || null,
      };
    });
    return stand;
  }, [einheiten, stunden, planungen, quellen, tagebuch]);
}