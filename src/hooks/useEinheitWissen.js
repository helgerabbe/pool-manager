import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const seite = (p) => p.items;
// Ein Teil, den die Lehrkraft nicht lesen darf (z. B. fremde Lerngruppe), soll nicht alles andere verschwinden lassen.
const oderLeer = (promise, leer) => promise.catch(() => leer);

/** Alles, was die App zu einer Unterrichtseinheit weiß: Planung, Lerngruppe, Fachregister, Tagebuch, Fachinhalt-Quellen. */
export default function useEinheitWissen(einheitId) {
  return useQuery({
    queryKey: ['einheitWissen', einheitId],
    enabled: !!einheitId,
    queryFn: async () => {
      const einheit = await base44.entities.Unterrichtseinheit.get(einheitId);
      const [planungen, lerngruppe, fachregister, tagebuch, quellen] = await Promise.all([
        oderLeer(base44.entities.UnterrichtsPlanung.filter({ unterrichtseinheit_id: einheitId }), []),
        einheit.lerngruppe_id ? oderLeer(base44.entities.Lerngruppe.get(einheit.lerngruppe_id), null) : null,
        oderLeer(base44.entities.FachregisterEinheit.filter({ fach: einheit.fach, jahrgangsstufe: einheit.jahrgangsstufe }), []),
        oderLeer(base44.entities.UnterrichtsTagebuch.filter({ unterrichtseinheit_id: einheitId }, { sort: '-datum', limit: 200 }).then(seite), []),
        oderLeer(base44.entities.FachinhaltQuelle.filter({ unterrichtseinheit_id: einheitId }, { sort: '-created_date', limit: 200 }).then(seite), []),
      ]);
      return { einheit, planung: planungen[0] || null, lerngruppe, fachregister, tagebuch, quellen };
    },
  });
}