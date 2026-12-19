import React from 'react';
import { RotateCcw, Tablet, Monitor, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { base44 } from '@/api/base44Client';
import FolieAnzeige from '@/components/aktivitaetengalerie/foliensatz/FolieAnzeige';
import { ProbeKanal } from '@/components/aktivitaetengalerie/foliensatz/live/Kanal';
import UebungRahmen from '@/components/uebung/UebungRahmen';
import ErgebnisCockpit from '@/components/uebung/ErgebnisCockpit';
import useErgebnisMelden from '@/hooks/useErgebnisMelden';
import { useEinpassen } from './FolienLeinwand';

const SCHUELER = ['Schüler 1', 'Schüler 2', 'Schüler 3'];
// Standardfolien, auf denen Schüler etwas tun, das an der Tafel ankommt.
const MIT_ROLLE = ['kartenabfrage', 'abstimmung', 'positionierung', 'reflexion', 'lernort', 'sammlung', 'begruessung', 'partner'];

/** Lohnt der Probelauf? Folien mit Funktionen für Schüler oder eine Karte mit Übung. */
export const kannAusprobieren = (f, b) => !!b?.uebung_id || (f?.vorlage === 'standard' && MIT_ROLLE.includes(f.standard))
  || ['abruf', 'abgleich'].includes(f?.brain_dump_tablet)
  || (f?.vorlage ? f.ebene?.schueler : f?.schueler_wie_tafel ? [] : f?.schueler)?.some((el) => el.typ === 'schreibflaeche');

function Eingepasst({ children }) {
  const [platz, breite] = useEinpassen();
  return <div ref={platz} className="flex min-h-0 flex-1 items-start justify-center"><div style={{ width: breite }}>{children}</div></div>;
}

/** Schülergerät einer Karte mit Übung: die echte Übung; Ergebnisse gehen als Testlauf ins Cockpit (morgen gelöscht). */
function ProbeUebung({ uebungId, stundeId, ich }) {
  const [u, setU] = React.useState(null);
  const [nr, setNr] = React.useState(0);
  const [mail, setMail] = React.useState('');
  React.useEffect(() => { base44.entities.Uebung.get(uebungId).then(setU).catch(() => setU(null)); }, [uebungId]);
  React.useEffect(() => { base44.auth.me().then((m) => setMail(m?.email || '')).catch(() => {}); }, []);
  const seite = u?.seiten?.[nr];
  const melden = useErgebnisMelden({ uebung_id: uebungId, seite_id: seite?.id, stunde_id: stundeId || '', lehrer_email: mail, schueler_name: ich, gruppe: seite?.fuer || '', art: 'test' }, { aktiv: !!seite });
  if (!u) return <p className="text-sm text-muted-foreground">Übung wird geladen …</p>;
  return (
    <div className="flex min-h-0 flex-1 flex-col gap-1.5">
      {u.seiten.length > 1 && (
        <div className="flex flex-wrap gap-1">
          {u.seiten.map((s, i) => <button key={s.id} onClick={() => setNr(i)} className={`rounded-full border px-2 py-0.5 text-[11px] ${i === nr ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>{s.name}</button>)}
        </div>
      )}
      <div className="min-h-0 flex-1"><UebungRahmen seite={seite} neustart={`${nr}${ich}`} schueler={{ name: ich, gruppe: seite?.fuer || '' }} onEreignis={melden} className="h-full" /></div>
    </div>
  );
}

/**
 * Ausprobieren (Etappe 7, Konzept „Folien“): Probelauf einer Folie mit Schülergerät und Tafel nebeneinander.
 * Die Lehrkraft spielt nacheinander mehrere Schüler; was sie dort tut, erscheint an der Tafel. Nichts wird gespeichert
 * (Ausnahme Übungen: Testlauf-Ergebnisse, die am nächsten Morgen gelöscht werden).
 */
export default function Probelauf({ f, b, kopf, stundeId, onEnde }) {
  const [ich, setIch] = React.useState(SCHUELER[0]);
  const [meldungen, setMeldungen] = React.useState([]);
  const [runde, setRunde] = React.useState(0);
  const neu = () => { setMeldungen([]); setIch(SCHUELER[0]); setRunde((r) => r + 1); };
  return (
    <ProbeKanal ich={ich} teilnehmer={SCHUELER} meldungen={meldungen} setMeldungen={setMeldungen}>
      <div className="flex min-h-0 flex-1 flex-col">
        <div className="flex flex-wrap items-center gap-2 border-b bg-amber-50 px-4 py-2 text-sm">
          <span className="font-semibold text-amber-900">Probelauf</span>
          <span className="text-xs text-amber-800">Nichts wird gespeichert. Du spielst:</span>
          <div className="flex rounded-lg border bg-white p-0.5 text-xs">
            {SCHUELER.map((s) => <button key={s} onClick={() => setIch(s)} className={`rounded-md px-2 py-1 ${ich === s ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>{s}</button>)}
          </div>
          <Button size="sm" variant="ghost" className="gap-1" onClick={neu}><RotateCcw className="h-4 w-4" /> Neu starten</Button>
          <Button size="sm" variant="outline" className="ml-auto gap-1" onClick={onEnde}><X className="h-4 w-4" /> Probelauf beenden</Button>
        </div>
        <div key={runde} className="grid min-h-0 flex-1 grid-cols-[2fr_3fr] gap-5 bg-muted/40 p-5">
          <section className="flex min-h-0 flex-col gap-2">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Tablet className="h-4 w-4" /> Schülergerät · {ich}</p>
            {/* key = Schüler: jeder Schüler beginnt mit einem eigenen, leeren Gerät. */}
            <div key={ich} className="flex min-h-0 flex-1 flex-col">
              {b?.uebung_id ? <ProbeUebung uebungId={b.uebung_id} stundeId={stundeId} ich={ich} /> : <Eingepasst><FolieAnzeige folie={f} ansicht="schueler" kopf={kopf} /></Eingepasst>}
            </div>
          </section>
          <section className="flex min-h-0 flex-col gap-2">
            <p className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Monitor className="h-4 w-4" /> Tafel</p>
            <Eingepasst><FolieAnzeige folie={f} ansicht="lehrer" kopf={kopf} /></Eingepasst>
            {b?.uebung_id && <div className="max-h-[40%] overflow-y-auto"><ErgebnisCockpit filter={{ uebung_id: b.uebung_id, art: 'test' }} kompakt /></div>}
          </section>
        </div>
      </div>
    </ProbeKanal>
  );
}