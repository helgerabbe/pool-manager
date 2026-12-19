import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Sparkles, Monitor, Tablet, RefreshCw, PenTool } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import useFoliensatz from '@/hooks/useFoliensatz';
import { ZIELE, hatZielWeiche } from '@/lib/standardFoliensaetze';
import FolienLeiste from './foliensatz/FolienLeiste';
import FolieAnzeige from './foliensatz/FolieAnzeige';
import FolieErklaerung from './foliensatz/FolieErklaerung';
import LehrerTutorial from './foliensatz/LehrerTutorial';
import GestaltungPlatzhalter from './foliensatz/GestaltungPlatzhalter';
import BauFortschrittLeiste from './foliensatz/BauFortschrittLeiste';
import StatusQuoButton from './foliensatz/StatusQuoButton';
import StandardFolienReiter from './foliensatz/StandardFolienReiter';
import UebungsformateReiter from './foliensatz/UebungsformateReiter';

const SCHRITTE = [['funktion', '1. Foliensatz der Methode'], ['standard', '2. Standardfolien'], ['formate', '3. Aufgabenformate'], ['gestaltung', '4. Layoutvorlagen'], ['tutorial', '5. Lehrer-Tutorial']];

/** Grafische Vorlage: Der Grafikassistent baut den Foliensatz Folie für Folie, hier wird er durchgeblättert. */
export default function GrafikVorlageDialog({ open, onOpenChange, methode, werte, setze, onGespeichert }) {
  const navigate = useNavigate();
  const fach = 'Fächerübergreifend';
  const [ansicht, setAnsicht] = React.useState('lehrer');
  const [aktivId, setAktivId] = React.useState(null);
  const [brainDumpKanal, setBrainDumpKanal] = React.useState('digital');
  const brainDumpVarianten = methode.grafik_vorlagen?.[`${fach} · digital`]?.pilot === 'brain-dump' && !!methode.grafik_vorlagen?.[fach]?.folien?.length;
  const kanal = brainDumpVarianten ? brainDumpKanal : 'digital';
  const [schritt, setSchritt] = React.useState('funktion');
  const [ziel, setZiel] = React.useState('divergierend');
  const { satz, planen, allesBauen, folieNeu, standardsBauen } = useFoliensatz(methode, werte, fach, kanal, ziel);
  const folien = satz?.folien || [];
  const folie = folien.find((f) => f.id === aktivId) || folien[0];
  const ansichtFehlt = ansicht === 'schueler' && (folie?.kanal === 'analog' || (!folie?.vorlage && !folie?.schueler?.length));
  const ansichtFolie = ansicht === 'schueler' && folie?.vorlage === 'entwurf' && folie.tablet_entwurf ? { ...folie, ...folie.tablet_entwurf } : folie;
  const istBrainDump = satz?.pilot === 'brain-dump';
  const kopf = { einheit: satz?.fach, thema: satz?.thema };
  const baut = planen || folien.some((f) => f.status === 'baut');

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="flex h-[90vh] max-w-7xl flex-col">
        <DialogHeader><DialogTitle>Grafische Vorlage · {methode.name}{satz?.thema ? ` · ${satz.thema}` : ''}</DialogTitle></DialogHeader>
        <div className="flex gap-2 border-b pb-2">
          {SCHRITTE.map(([k, l]) => <Button key={k} size="sm" variant={schritt === k ? 'secondary' : 'ghost'} onClick={() => setSchritt(k)}>{l}</Button>)}
        </div>
        {schritt === 'standard' && <StandardFolienReiter />}
        {schritt === 'formate' && <UebungsformateReiter />}
        {schritt === 'gestaltung' && <GestaltungPlatzhalter />}
        {brainDumpVarianten && ['funktion', 'tutorial'].includes(schritt) && <div className="flex gap-2" aria-label="Methodenvariante">
          {[['digital', 'Digital'], ['analog', 'Analog']].map(([k, label]) => <Button key={k} size="sm" variant={kanal === k ? 'default' : 'outline'} aria-pressed={kanal === k} disabled={baut} onClick={() => { if (k !== kanal) { setBrainDumpKanal(k); setAktivId(null); setAnsicht('lehrer'); } }}>{label}</Button>)}
        </div>}
        {schritt === 'tutorial' && <LehrerTutorial key={kanal + ziel + fach} folien={folien} kopf={istBrainDump ? kopf : undefined} ohneTablet={brainDumpVarianten && kanal === 'analog'} />}
        {schritt === 'funktion' && <>
        <div className="flex flex-wrap items-center gap-2">
          {hatZielWeiche(methode.name) && <span className="flex gap-1">
            {ZIELE.map(([k, l]) => <Button key={k} size="sm" variant={ziel === k ? 'secondary' : 'ghost'} disabled={baut} onClick={() => { setZiel(k); setAktivId(null); }}>{l}</Button>)}
          </span>}
          {setze && <span className="ml-auto"><StatusQuoButton methode={methode} folien={folien} setze={setze} onGespeichert={onGespeichert} disabled={baut || !folien.length || folien.some((f) => f.status !== 'fertig')} /></span>}
          {folien.some((f) => f.standard && f.vorlage === 'entwurf') && <Button size="sm" variant="outline" className={`${setze ? '' : 'ml-auto '}gap-2`} disabled={baut} onClick={standardsBauen}><Sparkles className="h-4 w-4" /> Standardfolien erstellen</Button>}
          <Button size="sm" className={`${setze ? '' : 'ml-auto '}gap-2`} disabled={baut || !werte.info_grafikassistent} onClick={allesBauen}>
            {baut ? <Loader2 className="h-4 w-4 animate-spin" /> : <Sparkles className="h-4 w-4" />} {satz ? 'Foliensatz neu bauen' : 'Foliensatz bauen'}
          </Button>
        </div>
        {baut && <BauFortschrittLeiste planen={planen} folien={planen ? [] : folien} />}
        {!folie ? (
          <p className="flex flex-1 items-center justify-center rounded-xl border border-dashed text-center text-sm text-muted-foreground">
            {planen ? 'Der Grafikassistent plant die Folienfolge …' : werte.info_grafikassistent ? 'Noch kein Foliensatz für dieses Fach.' : 'Befülle zuerst die Informationen für den Grafikassistenten.'}
          </p>
        ) : (
          <div className="flex min-h-0 flex-1 gap-4">
            <FolienLeiste folien={folien} aktiv={folie.id} setAktiv={setAktivId} />
            <div className="flex min-w-0 flex-1 flex-col gap-3 overflow-y-auto">
              <div className="flex flex-wrap items-center gap-2">
                <Button variant={ansicht === 'lehrer' ? 'default' : 'outline'} size="sm" onClick={() => setAnsicht('lehrer')}><Monitor /> Tafel</Button>
                {(!brainDumpVarianten || kanal === 'digital') && <Button variant={ansicht === 'schueler' ? 'default' : 'outline'} size="sm" disabled={folie.kanal === 'analog'} title={folie.kanal === 'analog' ? 'Analoge Folien haben keine Tablet-Ansicht' : undefined} onClick={() => setAnsicht('schueler')}><Tablet /> Tablet</Button>}
                <div className="ml-auto flex gap-2">
                  <Button variant="outline" size="sm" disabled={folie.status === 'baut' || planen} onClick={() => folieNeu(folie)}>{folie.vorlage === 'entwurf' ? <><Sparkles /> Folie nach Vorlagen erstellen</> : <><RefreshCw /> Folie neu erzeugen</>}</Button>
                  <Button variant="outline" size="sm" disabled={folie.status !== 'fertig' || (!!folie.vorlage && satz.pilot !== 'brain-dump')} title={folie.vorlage && satz.pilot !== 'brain-dump' ? 'Vorlagenfolien sind fest gestaltet' : undefined} onClick={() => navigate('/folien-designer', { state: satz.pilot === 'brain-dump' ? { vorlage: 'brain-dump', folienIndex: folien.indexOf(folie) } : { elemente: folie[ansicht] } })}><PenTool /> Im Folien-Designer öffnen</Button>
                </div>
              </div>
              {folie.status === 'fertig' ? (
                ansichtFehlt
                  ? <p className="flex aspect-video items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">Analoge Folie: keine Tablet-Ansicht.</p>
                  : <FolieAnzeige folie={ansichtFolie} ansicht={ansicht} kopf={kopf} vorschau={istBrainDump} />
              ) : (
                <div className="flex aspect-video items-center justify-center rounded-xl border border-dashed text-sm text-muted-foreground">
                  {folie.status === 'fehler' ? 'Diese Folie konnte nicht gebaut werden. Bitte neu erzeugen.' : <><Loader2 className="mr-2 h-4 w-4 animate-spin" /> Folie wird gebaut …</>}
                </div>
              )}
              <FolieErklaerung folie={folie} ansichtFolie={folie.status === 'fertig' && !ansichtFehlt ? ansichtFolie : null} ansicht={ansicht} vorschau={istBrainDump} />
            </div>
          </div>
        )}
        </>}
      </DialogContent>
    </Dialog>
  );
}