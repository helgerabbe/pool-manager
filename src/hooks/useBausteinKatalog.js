import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { UNTERKATEGORIEN } from '@/lib/bausteinKatalog';

/**
 * Unterkategorien des Bausteinkatalogs (Datensatz StundenBaustein), nach Kategorie gruppiert.
 * Fehlt der Datensatz oder ist er nicht erreichbar, gilt die Vorgabe aus dem Code.
 * Rückgabe: { liste, nachKategorie: { kategorie: [...] }, finde(kategorie, schluessel) }
 */
export default function useBausteinKatalog() {
  const { data } = useQuery({
    queryKey: ['stundenBausteine'],
    queryFn: async () => {
      try {
        const l = await base44.entities.StundenBaustein.list('reihenfolge');
        return l.length ? l : UNTERKATEGORIEN;
      } catch { return UNTERKATEGORIEN; }
    },
    staleTime: 600000,
  });
  const liste = (data || UNTERKATEGORIEN).filter((x) => x.ist_aktiv !== false);
  const nachKategorie = {};
  liste.forEach((x) => { (nachKategorie[x.kategorie] = nachKategorie[x.kategorie] || []).push(x); });
  const finde = (kategorie, schluessel) => liste.find((x) => x.kategorie === kategorie && x.schluessel === schluessel) || null;
  return { liste, nachKategorie, finde };
}
