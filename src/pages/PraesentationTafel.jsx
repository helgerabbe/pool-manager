import React from 'react';
import { Link, useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { ChevronLeft, ChevronRight, Hand, CheckCircle2, Users, X, Loader2 } from 'lucide-react';
import { useLiveRaum, useLiveMeldungen } from '@/hooks/useLiveRaum';
import LiveTafelSchritt from '@/components/praesentation/LiveTafelSchritt';
import LiveBeitrittCode from '@/components/praesentation/LiveBeitrittCode';
import PlacematLiveSteuerung from '@/components/praesentation/PlacematLiveSteuerung';
import usePlacematLive from '@/hooks/usePlacematLive';
import { KanalKontext } from '@/components/aktivitaetengalerie/foliensatz/live/Kanal';

/** Tafel der Lehrkraft im Präsentationsmodus: zeigt den Schritt und steuert alle Tablets. */
export default function PraesentationTafel() {
  const { id } = useParams();
  const navigate = useNavigate();
  const raum = useLiveRaum(id);
  const [params] = useSearchParams();
  const steuerung = params.get('steuerung') === 'placemat';
  const hatPlacemat = raum?.aktiv && raum.schritte.some((s) => s.folie?.placemat);
  const meldungen = useLiveMeldungen(steuerung ? null : id);
  const placemat = usePlacematLive(hatPlacemat ? id : null, steuerung ? 'steuerung' : 'tafel', undefined, raum?.aktueller_schritt);
  if (raum === undefined) return <div className="h-full flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin" /></div>;
  if (!raum) return <p className="p-6 text-sm">Dieser Raum existiert nicht mehr.</p>;

  if (steuerung) return <PlacematLiveSteuerung raum={raum} live={placemat} />;
  const nr = raum.aktueller_schritt;
  const schritt = raum.schritte[nr];
  const stand = placemat.stand;
  const freigabe = schritt?.folie?.placemat && stand?.phase === 2 && Number(stand.key) + 2 === nr ? stand.frei : '';
  const anzeige = freigabe ? { ...schritt, folie: { ...schritt.folie, vorlage: 'sicherung', folientyp: 'sicherung', punkte: [freigabe] } } : schritt;
  const gesamt = raum.schritte.length;
  const gehe = (n) => base44.entities.LiveRaum.update(raum.id, { aktueller_schritt: n });
  const beenden = async () => { await base44.entities.LiveRaum.update(raum.id, { aktiv: false }); navigate('/praesentation'); };
  const namen = new Set(meldungen.filter((m) => m.art === 'beitritt').map((m) => m.created_by_id || m.schueler_name));
  const fertig = new Set(meldungen.filter((m) => m.art === 'fertig' && m.schritt === nr).map((m) => m.created_by_id)).size;
  const meldend = meldungen.filter((m) => m.art === 'melden' && m.schritt === nr);
  // Kanal für die Live-Vorlagen der Tafel (Etappe 7): echte Teilnehmer; Meldungen des aktuellen Schritts.
  const kanal = {
    ich: null, senden: () => {},
    teilnehmer: [...new Set(meldungen.filter((m) => m.art === 'beitritt').map((m) => m.schueler_name).filter(Boolean))],
    meldungen: meldungen.filter((m) => m.art !== 'beitritt' && m.schritt === nr).map((m) => ({ id: m.id, typ: m.art, von: m.schueler_name, daten: m.daten || {}, zeit: m.created_date })).reverse(),
  };

  return (
    <div className="h-full flex flex-col bg-card">
      <div className="flex-1 min-h-0">
        {nr < 0 ? <LiveBeitrittCode raum={raum} anzahl={namen.size} /> : <KanalKontext.Provider value={kanal}><LiveTafelSchritt schritt={anzeige} nr={nr + 1} gesamt={gesamt} /></KanalKontext.Provider>}
      </div>
      <div className="border-t bg-muted/40 px-4 py-2 flex items-center gap-3 text-sm">
        <span className="font-mono font-bold text-primary">Code {raum.code}</span>
        <span className="flex items-center gap-1 text-muted-foreground"><Users className="w-4 h-4" /> {namen.size}</span>
        {nr >= 0 && <span className="flex items-center gap-1 text-muted-foreground"><CheckCircle2 className="w-4 h-4" /> {fertig} fertig</span>}
        {meldend.length > 0 && <span className="flex items-center gap-1 text-accent font-medium"><Hand className="w-4 h-4" /> {meldend.map((m) => m.schueler_name).join(', ')}</span>}
        <div className="ml-auto flex items-center gap-2">
          {hatPlacemat && <Button asChild size="sm" variant="outline"><Link to={`?steuerung=placemat`} target="_blank" rel="noopener noreferrer">Placemat-Steuerung öffnen</Link></Button>}
          <Button size="sm" variant="outline" disabled={nr < 0} onClick={() => gehe(nr - 1)}><ChevronLeft className="w-4 h-4" /> Zurück</Button>
          <span className="text-xs text-muted-foreground">{nr < 0 ? 'Beitritt' : `${nr + 1} / ${gesamt}`}</span>
          <Button size="sm" disabled={nr >= gesamt - 1} onClick={() => gehe(nr + 1)}>{nr < 0 ? 'Stunde beginnen' : 'Weiter'} <ChevronRight className="w-4 h-4" /></Button>
          <Button size="sm" variant="ghost" onClick={beenden}><X className="w-4 h-4" /> Beenden</Button>
        </div>
      </div>
    </div>
  );
}