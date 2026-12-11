import React from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ArrowLeft, Wand2, Library, CornerDownLeft, Trash2, Users, Tablet, Loader2, Search } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import useBausteinKatalog from '@/hooks/useBausteinKatalog';
import { neuerBaustein, normalisieren } from '@/lib/stundenbaukasten';
import { mitKategorie } from '@/lib/bausteinKatalog';
import UebungWerkstatt from '@/components/uebung/UebungWerkstatt';

/**
 * Übungen (Etappe 5, Konzept „Übung zuerst“): Übungen und Material ohne Stunde bauen, dann „In Stunde einbauen“
 * oder „In die Bibliothek legen“. Zeigt die eigenen Übungen und die der Bibliothek.
 */
export default function UebungenBibliothek() {
  const navigate = useNavigate();
  const { finde } = useBausteinKatalog();
  const [ich, setIch] = React.useState(null);
  const [liste, setListe] = React.useState(null);
  const [suche, setSuche] = React.useState('');
  const [werkstatt, setWerkstatt] = React.useState(null); // { id } | { neu: true }
  const [einbauen, setEinbauen] = React.useState(null); // Übung, die in eine Stunde soll
  const [stunden, setStunden] = React.useState(null);

  const laden = React.useCallback(async () => {
    const r = await base44.entities.Uebung.list('-updated_date', 200).catch(() => []);
    setListe(r);
  }, []);
  React.useEffect(() => { base44.auth.me().then(setIch).catch(() => {}); laden(); }, [laden]);

  const eigene = (liste || []).filter((u) => u.created_by === ich?.email || u.created_by_id === ich?.id);
  const fremde = (liste || []).filter((u) => !eigene.includes(u) && u.ort === 'bibliothek');
  const passt = (u) => !suche.trim() || `${u.titel} ${u.beschreibung} ${u.fach}`.toLowerCase().includes(suche.toLowerCase());

  const stundenLaden = async (u) => {
    setEinbauen(u); setStunden(null);
    const r = await base44.entities.Unterrichtsstunde.filter({ created_by: ich?.email }, '-updated_date', 40).catch(() => []);
    setStunden(r);
  };
  const inStunde = async (s) => {
    const u = einbauen;
    const bk = s.stundenbau;
    if (!bk?.bausteine) { toast.error('Diese Stunde ist noch nicht im Stundenbaukasten. Öffne sie dort einmal, dann geht es.'); return; }
    const team = u.art === 'team';
    const pf = bk.phasenfolge || [];
    const karte = { ...mitKategorie(neuerBaustein('inhalt', {}), 'arbeiten', finde('arbeiten', team ? 'team' : 'geraet'), true),
      titel: u.titel, titel_auto: false, uebung_id: u.id, uebung_titel: u.titel, geraet: 'geraet', phase_id: pf[pf.length - 1]?.id };
    const neu = normalisieren({ ...bk, bausteine: [...bk.bausteine, karte] });
    await base44.entities.Unterrichtsstunde.update(s.id, { stundenbau: neu });
    if (!(u.verwendet_in || []).includes(s.id)) await base44.entities.Uebung.update(u.id, { verwendet_in: [...(u.verwendet_in || []), s.id] });
    toast.success(`„${u.titel}“ steckt jetzt als Karte in „${s.arbeitstitel || s.titel || 'der Stunde'}“.`);
    navigate(`/unterrichtsstunde/${s.id}/stundenbau`);
  };
  const ort = async (u, wert) => { await base44.entities.Uebung.update(u.id, { ort: wert }); laden(); };
  const loeschen = async (u) => {
    if ((u.verwendet_in || []).length && !window.confirm(`„${u.titel}“ steckt in ${u.verwendet_in.length} Stunde(n). Trotzdem löschen? Die Karten zeigen dann keine Übung mehr.`)) return;
    if (!(u.verwendet_in || []).length && !window.confirm(`„${u.titel}“ löschen?`)) return;
    await base44.entities.Uebung.delete(u.id); laden();
  };

  const Kachel = ({ u, meine }) => (
    <div className="flex flex-col gap-2 rounded-xl border bg-card p-4">
      <div className="flex items-start gap-2">
        {u.art === 'team' ? <Users className="mt-0.5 h-4 w-4 text-primary" /> : <Tablet className="mt-0.5 h-4 w-4 text-primary" />}
        <div className="min-w-0 flex-1">
          <p className="truncate font-semibold">{u.titel}</p>
          <p className="line-clamp-2 text-xs text-muted-foreground">{u.beschreibung}</p>
        </div>
      </div>
      <p className="text-[11px] text-muted-foreground">{[u.fach, u.jahrgangsstufe && `Jg. ${u.jahrgangsstufe}`, `${(u.seiten || []).length} Seite${(u.seiten || []).length === 1 ? '' : 'n'}`, u.ort === 'bibliothek' ? 'in der Bibliothek' : 'Entwurf', (u.verwendet_in || []).length ? `in ${(u.verwendet_in || []).length} Stunde(n)` : ''].filter(Boolean).join(' · ')}</p>
      <div className="mt-auto flex flex-wrap gap-1.5">
        <Button size="sm" variant="outline" onClick={() => setWerkstatt({ id: u.id })} className="gap-1"><Wand2 className="h-3.5 w-3.5" />Öffnen</Button>
        <Button size="sm" onClick={() => stundenLaden(u)} className="gap-1"><CornerDownLeft className="h-3.5 w-3.5" />In Stunde einbauen</Button>
        {meine && (u.ort === 'bibliothek'
          ? <Button size="sm" variant="ghost" onClick={() => ort(u, 'entwurf')}>Aus der Bibliothek nehmen</Button>
          : <Button size="sm" variant="ghost" onClick={() => ort(u, 'bibliothek')} className="gap-1"><Library className="h-3.5 w-3.5" />In die Bibliothek</Button>)}
        {meine && <button onClick={() => loeschen(u)} title="Löschen" className="ml-auto rounded p-1.5 text-muted-foreground hover:bg-muted hover:text-destructive"><Trash2 className="h-4 w-4" /></button>}
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-6">
      <div className="flex flex-wrap items-center gap-3">
        <button onClick={() => navigate(-1)} className="rounded p-1.5 hover:bg-muted"><ArrowLeft className="h-5 w-5" /></button>
        <h1 className="font-display text-2xl font-bold">Übungen und Material</h1>
        <div className="relative ml-auto"><Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" /><Input value={suche} onChange={(e) => setSuche(e.target.value)} placeholder="Suchen …" className="w-56 pl-8" /></div>
        <Button onClick={() => setWerkstatt({ neu: true })} className="gap-1"><Wand2 className="h-4 w-4" />Übung oder Material bauen</Button>
      </div>
      {!liste ? <Loader2 className="h-5 w-5 animate-spin" /> : (
        <>
          <section className="space-y-2">
            <h2 className="text-sm font-semibold text-muted-foreground">Meine Übungen</h2>
            {eigene.filter(passt).length ? <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{eigene.filter(passt).map((u) => <Kachel key={u.id} u={u} meine />)}</div>
              : <p className="text-sm text-muted-foreground">Noch keine. Bau eine Übung ohne Stunde und bau sie später ein, oder starte in einer Stunde über eine Karte „Am Gerät“.</p>}
          </section>
          {fremde.filter(passt).length > 0 && (
            <section className="space-y-2">
              <h2 className="text-sm font-semibold text-muted-foreground">Aus der Bibliothek des Kollegiums</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{fremde.filter(passt).map((u) => <Kachel key={u.id} u={u} />)}</div>
            </section>
          )}
        </>
      )}

      {einbauen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4" onClick={() => setEinbauen(null)}>
          <div className="max-h-[80vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-background p-5 shadow-xl" onClick={(e) => e.stopPropagation()}>
            <p className="mb-3 font-semibold">„{einbauen.titel}“ in welche Stunde?</p>
            {!stunden ? <Loader2 className="h-5 w-5 animate-spin" /> : stunden.length ? (
              <div className="space-y-1">
                {stunden.map((s) => (
                  <button key={s.id} onClick={() => inStunde(s)} className="block w-full rounded-lg border px-3 py-2 text-left text-sm hover:bg-muted">
                    <span className="font-medium">{s.arbeitstitel || s.titel || 'Stunde ohne Titel'}</span>
                    <span className="ml-2 text-xs text-muted-foreground">{[s.fach, s.jahrgangsstufe && `Jg. ${s.jahrgangsstufe}`].filter(Boolean).join(' · ')}</span>
                  </button>
                ))}
              </div>
            ) : <p className="text-sm text-muted-foreground">Keine Stunden gefunden.</p>}
          </div>
        </div>
      )}
      {werkstatt && (
        <UebungWerkstatt uebungId={werkstatt.id} kontext={{}} onSchliessen={() => { setWerkstatt(null); laden(); }} />
      )}
    </div>
  );
}
