import React from 'react';
import { Trash2 } from 'lucide-react';
import { useLocation } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ElementPalette from '@/components/foliendesigner/ElementPalette';
import FolienArbeitsflaeche from '@/components/foliendesigner/FolienArbeitsflaeche';
import { FOLIEN_ELEMENT } from '@/lib/folienElemente';
import ElementEinstellungen from '@/components/foliendesigner/ElementEinstellungen';
import OrganisationDialog from '@/components/foliendesigner/organisation/OrganisationDialog';
import { ORGANISATION_START } from '@/lib/folienOrganisation';
import FolienKonzeptDialog from '@/components/foliendesigner/FolienKonzeptDialog';
import LayoutKonzeptDialog from '@/components/foliendesigner/LayoutKonzeptDialog';
import LehrerSteuerung from '@/components/foliendesigner/LehrerSteuerung';
import PlacematVorlagenEditor from '@/components/foliendesigner/PlacematVorlagenEditor';
import BlitzlichtRasterProbe from '@/components/foliendesigner/BlitzlichtRasterProbe';
import BrainDumpVorlagenEditor from '@/components/foliendesigner/BrainDumpVorlagenEditor';

/** Folien-Designer: Übersicht der Bausteine, auf die der Grafikassistent zurückgreifen kann (noch ohne Funktion). */
export default function FolienDesigner() {
  const location = useLocation();
  const [elemente, setElemente] = React.useState(location.state?.elemente || []);
  const [gewaehlt, setGewaehlt] = React.useState(null);
  const [organisation, setOrganisation] = React.useState(ORGANISATION_START);
  const [vorlagenmodus, setVorlagenmodus] = React.useState(!location.state?.elemente);
  const [muster, setMuster] = React.useState(['brain-dump', 'brainstorming-mindmap'].includes(location.state?.vorlage) ? location.state.vorlage : 'placemat');
  const gewaehltEl = elemente.find((e) => e.id === gewaehlt);
  const aktiv = FOLIEN_ELEMENT[gewaehltEl?.typ];

  return (
    <div className="flex h-full">
      {!vorlagenmodus && <ElementPalette />}
      <div className="flex flex-1 flex-col items-center gap-4 overflow-auto bg-muted/40 p-6">
        <div className="flex w-full max-w-5xl items-center justify-between">
          <div>
            <h1 className="font-display text-xl font-bold">Folien-Designer</h1>
            <p className="text-sm text-muted-foreground">
              {vorlagenmodus ? 'Inhalte bearbeiten und in Tafel- und Tabletansicht ausprobieren.' : aktiv?.label || 'Freie Gestaltung für Fachinhalte.'}
            </p>
          </div>
          <div className="flex flex-wrap gap-2"><FolienKonzeptDialog /><LayoutKonzeptDialog />
          {!vorlagenmodus && <><OrganisationDialog o={organisation} setO={setOrganisation} /><Button variant="outline" size="sm" disabled={!elemente.length} onClick={() => { setElemente([]); setGewaehlt(null); }}><Trash2 />Folie leeren</Button></>}</div>
        </div>
        <div className="flex w-full max-w-5xl gap-2" aria-label="Arbeitsmodus">
          <Button size="sm" variant={vorlagenmodus ? 'default' : 'outline'} aria-pressed={vorlagenmodus} onClick={() => setVorlagenmodus(true)}>Vorlage bearbeiten</Button>
          <Button size="sm" variant={!vorlagenmodus ? 'default' : 'outline'} aria-pressed={!vorlagenmodus} onClick={() => setVorlagenmodus(false)}>Freie Gestaltung</Button>
        </div>
        {vorlagenmodus ? <>
          <div className="flex w-full max-w-5xl flex-wrap gap-2" aria-label="Muster wählen">
            {[['placemat', 'Placemat digital'], ['blitzlicht', 'Blitzlicht · Gegenprobe'], ['brain-dump', 'Brain Dump'], ['brainstorming-mindmap', 'Brainstorming / Mindmap']].map(([k, label]) => <Button key={k} size="sm" variant={muster === k ? 'secondary' : 'ghost'} aria-pressed={muster === k} onClick={() => setMuster(k)}>{label}</Button>)}
          </div>
          {['brain-dump', 'brainstorming-mindmap'].includes(muster) ? <BrainDumpVorlagenEditor key={muster} vorlage={muster} kanal={muster === location.state?.vorlage ? location.state?.kanal : 'digital'} startIndex={muster === location.state?.vorlage ? location.state?.folienIndex : 0} /> : muster === 'blitzlicht' ? <BlitzlichtRasterProbe /> : <PlacematVorlagenEditor />}
        </> : <>
          <LehrerSteuerung o={organisation} />
          <FolienArbeitsflaeche elemente={elemente} setElemente={setElemente} gewaehlt={gewaehlt} setGewaehlt={setGewaehlt} />
        </>}
      </div>
      {!vorlagenmodus && gewaehltEl && <ElementEinstellungen el={gewaehltEl} setze={(p) => setElemente(elemente.map((e) => (e.id === gewaehlt ? { ...e, ...p } : e)))} />}
    </div>
  );
}