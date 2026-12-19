import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import FolieAnzeige from '@/components/aktivitaetengalerie/foliensatz/FolieAnzeige';

const VORLAGEN = { 'brain-dump': 'Brain Dump', 'brainstorming-mindmap': 'Brainstorming / Mindmap' };
const FELDER = [['titel', 'Überschrift', 42], ['satz', 'Impuls oder Hinweis', 110], ['untertitel', 'Untertitel', 60], ['methodisch', 'Arbeitsweise', 110], ['inhalt', 'Fachauftrag', 140]];

export default function BrainDumpVorlagenEditor({ startIndex = 0, vorlage = 'brain-dump', kanal = 'digital' }) {
  const name = VORLAGEN[vorlage];
  const digital = kanal !== 'analog';
  const speicher = `pool-manager:${vorlage}-vorlagenentwurf${digital ? '' : '-analog'}`;
  const { data, isPending, isError } = useQuery({ queryKey: [`${vorlage}-vorlage`], queryFn: () => base44.entities.MethodenKatalog.filter({ name, quelle: 'methode' }, '-updated_date', 1) });
  const [auswahl, setIndex] = React.useState(startIndex);
  const [ansicht, setAnsicht] = React.useState('lehrer');
  const [entwurf, setEntwurf] = React.useState(() => {
    try { return JSON.parse(localStorage.getItem(speicher)) || {}; } catch { return {}; }
  });
  const [meldung, setMeldung] = React.useState('');
  if (isPending) return <p role="status">Vorlage wird geladen …</p>;
  if (isError) return <p role="alert">Die Vorlage für {name} konnte nicht geladen werden.</p>;
  const satz = data?.[0]?.grafik_vorlagen?.[digital ? 'Fächerübergreifend · digital' : 'Fächerübergreifend'];
  if (satz?.pilot !== (digital ? vorlage : `${vorlage}-analog`) || !satz.folien?.length) return <p>In der Methodengalerie ist noch keine passende Vorlage für {name} hinterlegt.</p>;
  const index = satz.folien[auswahl] ? auswahl : 0;
  const basis = satz.folien[index];
  const folie = { ...basis, ...entwurf[basis.id] };
  const setzen = (feld, wert) => { setEntwurf((e) => ({ ...e, [basis.id]: { ...e[basis.id], [feld]: wert } })); setMeldung(''); };
  const speichern = (wert) => {
    try { localStorage.setItem(speicher, JSON.stringify(wert)); setMeldung('Entwurf auf diesem Gerät gespeichert.'); }
    catch { setMeldung('Der Entwurf konnte nicht gespeichert werden.'); }
  };
  return <section className="w-full max-w-5xl space-y-4">
    <div><h2 className="font-display text-lg font-semibold">Vorlage: {name}{vorlage === 'brainstorming-mindmap' ? ` · ${digital ? 'Digital' : 'Analog'}` : ''}</h2><p className="text-sm text-muted-foreground">Das Raster und der Ablauf bleiben fest. Textänderungen werden als Entwurf auf diesem Gerät gespeichert.</p></div>
    <label className="flex items-center gap-2 text-sm font-medium">Folie<select className="rounded-md border bg-background p-2" value={index} onChange={(e) => setIndex(Number(e.target.value))}>{satz.folien.map((f, i) => <option key={f.id} value={i}>{i + 1}. {f.titel}</option>)}</select></label>
    <form className="space-y-3 rounded-xl border bg-card p-4" onSubmit={(e) => { e.preventDefault(); speichern(entwurf); }}>
      {FELDER.filter(([feld]) => typeof basis[feld] === 'string').map(([feld, label, max]) => <label key={feld} className="block space-y-1 text-sm font-medium"><span>{label}</span><Textarea rows={1} maxLength={max} value={folie[feld]} onChange={(e) => setzen(feld, e.target.value)} /></label>)}
      {(folie.punkte || []).map((punkt, i) => <label key={i} className="block space-y-1 text-sm font-medium"><span>Merksatz {i + 1}</span><Textarea rows={1} maxLength={65} value={punkt} onChange={(e) => setzen('punkte', folie.punkte.map((p, j) => j === i ? e.target.value : p))} /></label>)}
      <div className="flex flex-wrap items-center gap-2"><Button size="sm" type="submit">Entwurf speichern</Button><Button size="sm" type="button" variant="outline" onClick={() => { setEntwurf({}); speichern({}); }}>Muster wiederherstellen</Button><span role="status" className="text-sm text-muted-foreground">{meldung}</span></div>
    </form>
    <div className="flex gap-2" aria-label="Vorschau">
      {(digital ? [['lehrer', 'Tafel'], ['schueler', 'Tablet']] : [['lehrer', 'Tafel']]).map(([k, label]) => <Button key={k} size="sm" variant={ansicht === k ? 'default' : 'outline'} aria-pressed={ansicht === k} onClick={() => setAnsicht(k)}>{label}</Button>)}
    </div>
    <FolieAnzeige folie={folie} ansicht={ansicht} kopf={{ einheit: satz.fach, thema: satz.thema }} vorschau />
  </section>;
}