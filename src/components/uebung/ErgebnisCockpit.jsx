import React from 'react';
import { toast } from 'sonner';
import { Trash2, Clock, CheckCircle2, XCircle, LifeBuoy, AlertTriangle, RefreshCw } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { datumKurz } from '@/lib/speicherfristen';

const HAENGT_MS = 4 * 60 * 1000;
// Die Datenbank liefert Zeiten ohne Zeitzone; sie sind UTC.
const zeit = (s) => new Date(!s || /Z$|[+-]\d\d:?\d\d$/.test(s) ? s : `${s}Z`).getTime();

/**
 * Cockpit der Lehrkraft (Etappe 5): je Schüler eine Kachel mit Fortschritt, richtig/falsch, Hilfen, „hängt“
 * und „wird gelöscht am …“. Die Lehrkraft kann früher löschen. Schülerdaten gehen nicht an die KI.
 * filter = { uebung_id, stunde_id?, raum_id? }
 */
export default function ErgebnisCockpit({ filter, seiten = [], live = true, kompakt = false }) {
  const [liste, setListe] = React.useState([]);
  const [laedt, setLaedt] = React.useState(true);
  const laden = React.useCallback(async () => {
    const q = Object.fromEntries(Object.entries(filter).filter(([, v]) => v));
    const r = await base44.entities.UebungErgebnis.filter(q, '-updated_date', 200).catch(() => []);
    setListe(r); setLaedt(false);
  }, [JSON.stringify(filter)]);
  React.useEffect(() => {
    laden();
    if (!live) return undefined;
    const t = setInterval(laden, 5000);
    return () => clearInterval(t);
  }, [laden, live]);

  const loeschen = async (eintraege) => {
    if (!eintraege.length) return;
    if (!window.confirm(eintraege.length === 1 ? `Ergebnis von ${eintraege[0].schueler_name || 'diesem Schüler'} jetzt löschen?` : `Alle ${eintraege.length} Ergebnisse jetzt löschen?`)) return;
    await Promise.all(eintraege.map((e) => base44.entities.UebungErgebnis.delete(e.id).catch(() => null)));
    toast.success('Gelöscht.');
    laden();
  };
  const seitenName = (sid) => seiten.find((s) => s.id === sid)?.name;

  if (laedt) return <p className="text-xs text-muted-foreground">Ergebnisse werden geladen …</p>;
  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2 text-xs text-muted-foreground">
        <span>{liste.length ? `${liste.length} Ergebnis${liste.length === 1 ? '' : 'se'}` : 'Noch keine Ergebnisse. Sie erscheinen hier, sobald Schüler (oder dein Testlauf) die Übung bearbeiten.'}</span>
        <button onClick={laden} title="Aktualisieren" className="ml-auto rounded p-1 hover:bg-muted"><RefreshCw className="h-3.5 w-3.5" /></button>
        {liste.length > 1 && <button onClick={() => loeschen(liste)} className="flex items-center gap-1 rounded px-2 py-1 hover:bg-muted hover:text-destructive"><Trash2 className="h-3.5 w-3.5" />Alle löschen</button>}
      </div>
      <div className={`grid gap-2 ${kompakt ? '' : 'sm:grid-cols-2 lg:grid-cols-3'}`}>
        {liste.map((e) => {
          const richtig = (e.aufgaben || []).filter((a) => a.richtig).length;
          const falsch = (e.aufgaben || []).filter((a) => !a.richtig).length;
          const hilfen = (e.aufgaben || []).filter((a) => a.hilfe).length;
          const haengt = !e.fertig && Date.now() - zeit(e.updated_date || e.created_date) > HAENGT_MS;
          const anteil = e.schritte ? Math.min(1, (e.schritt || 0) / e.schritte) : e.fertig ? 1 : 0;
          return (
            <div key={e.id} className={`space-y-1.5 rounded-xl border bg-card p-3 ${haengt ? 'border-amber-400' : e.fertig ? 'border-emerald-400' : ''}`}>
              <div className="flex items-center gap-2">
                <span className="min-w-0 flex-1 truncate text-sm font-semibold">{e.schueler_name || 'ohne Namen'}</span>
                {e.fertig && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[11px] text-emerald-800">fertig</span>}
                {haengt && <span className="flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-[11px] text-amber-800"><AlertTriangle className="h-3 w-3" />hängt</span>}
              </div>
              {(e.gruppe || e.rolle || seitenName(e.seite_id)) && <p className="truncate text-[11px] text-muted-foreground">{[e.gruppe, e.rolle, seitenName(e.seite_id)].filter(Boolean).join(' · ')}</p>}
              <div className="h-1.5 overflow-hidden rounded bg-muted"><div className="h-full bg-primary" style={{ width: `${anteil * 100}%` }} /></div>
              <div className="flex flex-wrap items-center gap-3 text-xs">
                {e.schritte ? <span className="text-muted-foreground">Schritt {e.schritt || 0} von {e.schritte}</span> : null}
                <span className="flex items-center gap-1 text-emerald-700"><CheckCircle2 className="h-3.5 w-3.5" />{richtig}</span>
                <span className="flex items-center gap-1 text-red-700"><XCircle className="h-3.5 w-3.5" />{falsch}</span>
                <span className="flex items-center gap-1 text-muted-foreground"><LifeBuoy className="h-3.5 w-3.5" />{hilfen}</span>
              </div>
              {e.produkt && <p className="line-clamp-2 rounded bg-muted/60 px-2 py-1 text-xs">{e.produkt}</p>}
              <div className="flex items-center gap-1 text-[11px] text-muted-foreground">
                <Clock className="h-3 w-3" />wird gelöscht am {datumKurz(e.loeschen_am)}{e.art === 'test' ? ' (Testlauf)' : ''}
                <button onClick={() => loeschen([e])} title="Jetzt löschen" className="ml-auto rounded p-1 hover:bg-muted hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
