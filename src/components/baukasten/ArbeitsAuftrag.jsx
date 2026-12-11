import React from 'react';
import { toast } from 'sonner';
import { BookOpen, FileText, Tablet, Shapes, FlaskConical, LayoutGrid, Presentation, Users, Camera, Loader2, Wand2, ChevronDown } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import useBausteinKatalog from '@/hooks/useBausteinKatalog';
import { folienAusRezept } from '@/lib/bausteinKatalog';
import { istBefuellbar } from '@/lib/befuellbareStandardfolien';
import { uploadPrivateFile, createSignedUrl } from '@/services/FileService';
import { fotoAuswerten } from '@/lib/kiBaukasten';

const KACHEL_ICONS = { buch: BookOpen, arbeitsblatt: FileText, geraet: Tablet, material: Shapes, experiment: FlaskConical, stationen: LayoutGrid, gemeinsam: Presentation, team: Users };
const MIT_FOTO = ['buch', 'arbeitsblatt', 'material'];
const DANACH = [['', 'nichts'], ['vergleichen', 'vergleichen'], ['loesung', 'Lösung zeigen'], ['einsammeln', 'einsammeln']];
// Zusammenarbeit (Konzept „Arbeiten und üben“): ein Schalter, keine Methode.
const ANALOG = [['allein', 'allein', { sozialform: 'EA', nachbar: false }], ['nachbar', 'Nachbar erlaubt', { sozialform: 'EA', nachbar: true }], ['zweit', 'zu zweit', { sozialform: 'PA', nachbar: false }], ['gruppe', 'in Gruppen', { sozialform: 'GA', nachbar: false }]];
const DIGITAL = [['allein', 'allein', 'einzelphase'], ['zweit', 'zu zweit', 'partnerphase'], ['gruppe', 'in Gruppen', 'gruppenphase']];

// Übung am Gerät oder Teamarbeit aus der Übungswerkstatt (Etappe 5): die Karte verweist nur auf die Übung (uebung_id).
const UebungBlock = ({ b, team, onUebung }) => (
  <div className="flex flex-wrap items-center gap-2 rounded-lg border border-primary/30 bg-primary/5 p-2">
    <Tablet className="h-4 w-4 text-primary" />
    <span className="min-w-0 flex-1 text-xs">{b.uebung_id ? <>{team ? 'Teamarbeit' : 'Übung'}: <b>{b.uebung_titel || 'ohne Titel'}</b></> : team ? 'Die Gruppen arbeiten auf eigenen Seiten am Gerät (Einstieg, Seite je Gruppe oder Rolle, Abschluss).' : 'Die Schüler arbeiten an einer Übung am Gerät; du siehst live, wie weit jeder ist.'}</span>
    <Button size="sm" onClick={() => onUebung?.(team ? 'team' : 'uebung')} className="gap-1"><Wand2 className="h-4 w-4" />{b.uebung_id ? 'In der Werkstatt öffnen' : team ? 'Teamarbeit bauen' : 'Übung bauen'}</Button>
  </div>
);

const Knopf = ({ an, onClick, children }) => (
  <button onClick={onClick} className={`rounded-md px-2 py-1 ${an ? 'bg-primary text-primary-foreground' : 'text-muted-foreground hover:text-foreground'}`}>{children}</button>
);

/**
 * Arbeitsauftrag in der Alltagsform (2026-12-11, Etappe 3) für Karten „Arbeiten und üben“:
 * ohne Unterkategorie die acht Kacheln „Woran arbeiten die Schüler?“, sonst Aufgabe, Zusammenarbeit, Zeit,
 * „Wer fertig ist“, „Danach“ und – bei Buch, Arbeitsblatt, Material – ein Foto als Vorlage für den Assistenten.
 * Alles schreibt direkt in die erste befüllbare Standardfolie der Karte.
 */
export default function ArbeitsAuftrag({ b, uk, stundeKi, onSetze, onKategorie, onDanach, onHausaufgabe, onUebung }) {
  const { nachKategorie } = useBausteinKatalog();
  const [offen, setOffen] = React.useState(true);
  const [laedt, setLaedt] = React.useState('');
  const datei = React.useRef(null);
  const folien = b.folien || [];
  const idx = folien.findIndex(istBefuellbar);
  const f = idx >= 0 ? folien[idx] : null;

  if (!uk) {
    return (
      <div className="rounded-xl border bg-card p-3">
        <p className="mb-2 text-sm font-semibold">Woran arbeiten die Schüler?</p>
        <div className="grid grid-cols-4 gap-1.5">
          {(nachKategorie.arbeiten || []).map((x) => {
            const Icon = KACHEL_ICONS[x.schluessel] || FileText;
            return (
              <button key={x.schluessel} onClick={() => onKategorie({ kategorie: 'arbeiten', unterkategorie: x.schluessel })} title={`Passt, wenn ${x.passt}`}
                className="flex flex-col items-center gap-1 rounded-lg border px-1 py-2 text-center text-[11px] hover:border-primary hover:bg-primary/5">
                <Icon className="h-5 w-5 text-muted-foreground" />{x.name}
              </button>
            );
          })}
        </div>
      </div>
    );
  }
  if (uk.schluessel === 'team') {
    return (
      <div className="space-y-2 rounded-xl border bg-card p-3">
        <UebungBlock b={b} team onUebung={onUebung} />
        <p className="text-xs text-muted-foreground">Ohne Geräte: Gruppen, Aufgabe, Rollen und Ergebnis klärt „Ausarbeiten“, oder beschreib unten, was die Gruppen tun.</p>
      </div>
    );
  }

  const setFolie = (patch, karte = {}) => onSetze({ ...karte, folien: folien.map((x, j) => (j === idx ? { ...x, ...patch } : x)) });
  const digital = f && f.standard !== 'arbeitsphase_analog';
  const zusammen = !f ? '' : digital
    ? (DIGITAL.find(([, , s]) => s === f.standard) || DIGITAL[0])[0]
    : f.nachbar ? 'nachbar' : f.sozialform === 'PA' ? 'zweit' : f.sozialform === 'GA' ? 'gruppe' : 'allein';
  const hatLoesung = folien.some((x) => x.rolle === 'loesung');

  const danachSetzen = (art) => {
    const patch = { danach: art };
    if (art === 'loesung' && !hatLoesung) patch.folien = [...folien, ...folienAusRezept(['vorlage:loesung'])];
    onSetze(patch);
    if (art === 'vergleichen') onDanach('vergleichen');
  };

  const fotoHochladen = async (file) => {
    if (!file) return;
    setLaedt('foto');
    try {
      const { file_uri } = await uploadPrivateFile(file);
      onSetze({ foto_uri: file_uri });
      toast.success('Foto gespeichert. Es bleibt privat und wird nicht geteilt.');
    } catch { toast.error('Das Foto konnte nicht hochgeladen werden.'); } finally { setLaedt(''); }
  };

  const ausFoto = async () => {
    setLaedt('ki');
    try {
      const { signed_url } = await createSignedUrl(b.foto_uri, 600);
      const r = await fotoAuswerten(stundeKi, b, signed_url, f?.inhalt || '');
      let neu = folien.map((x, j) => (j === idx ? { ...x, inhalt: r.aufgabe || x.inhalt, zusatz: r.zusatz || x.zusatz, minuten: x.minuten || b.minuten || undefined } : x));
      if (r.loesungen?.length) {
        if (!neu.some((x) => x.rolle === 'loesung')) neu = [...neu, ...folienAusRezept(['vorlage:loesung'])];
        neu = neu.map((x) => (x.rolle === 'loesung' ? { ...x, punkte: r.loesungen, quelle: r.quelle || '' } : x));
      }
      onSetze({ folien: neu, quelle: r.quelle || b.quelle || '', ausgearbeitet: true });
      if (r.hausaufgabe) onHausaufgabe(r.hausaufgabe);
      toast.success(`Aufgabe${r.loesungen?.length ? ', Lösungen' : ''}${r.zusatz ? ', Zusatzaufgabe' : ''}${r.hausaufgabe ? ' und Hausaufgabe' : ''} sind eingetragen.`);
    } catch { toast.error('Der Assistent konnte das Foto nicht auswerten. Bitte noch einmal versuchen.'); } finally { setLaedt(''); }
  };

  return (
    <div className="rounded-xl border bg-card">
      <button onClick={() => setOffen(!offen)} className="flex w-full items-center gap-2 px-3 py-2 text-left text-sm font-semibold">
        Arbeitsauftrag <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${offen ? 'rotate-180' : ''}`} />
      </button>
      {offen && (!f ? (
        <div className="border-t p-3">
          <Button size="sm" variant="outline" onClick={() => onSetze({ folien: [...folienAusRezept(uk.folien), ...folien] })}>Auftragsfolie anlegen</Button>
        </div>
      ) : (
        <div className="space-y-2.5 border-t p-3 text-xs">
          {uk.schluessel === 'geraet' && <UebungBlock b={b} onUebung={onUebung} />}
          <Textarea rows={2} value={f.inhalt || ''} onChange={(e) => setFolie({ inhalt: e.target.value })}
            placeholder={uk.schluessel === 'buch' ? 'Aufgabe, z. B. „Buch S. 34, Nr. 3–4“' : 'Was sollen die Schüler tun?'} className="text-sm" />
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <div className="flex rounded-lg border p-0.5">
              {digital
                ? DIGITAL.map(([k, l, s]) => <Knopf key={k} an={zusammen === k} onClick={() => setFolie({ standard: s })}>{l}</Knopf>)
                : ANALOG.map(([k, l, p]) => <Knopf key={k} an={zusammen === k} onClick={() => setFolie(p)}>{l}</Knopf>)}
            </div>
            <label className="flex items-center gap-1 text-muted-foreground">
              <Input type="number" min={1} value={f.minuten || b.minuten || ''} onChange={(e) => { const m = Number(e.target.value) || null; setFolie({ minuten: m }, { minuten: m }); }} className="h-8 w-14 text-sm" /> Min.
            </label>
          </div>
          <Input value={f.zusatz || ''} onChange={(e) => setFolie({ zusatz: e.target.value })} placeholder="Wer fertig ist … (z. B. „Nr. 5“)" className="h-8 text-sm" />
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-muted-foreground">Danach:</span>
            <div className="flex rounded-lg border p-0.5">
              {DANACH.map(([k, l]) => <Knopf key={k || 'nichts'} an={(b.danach || '') === k} onClick={() => danachSetzen(k)}>{l}</Knopf>)}
            </div>
          </div>
          {MIT_FOTO.includes(uk.schluessel) && (
            <div className="flex flex-wrap items-center gap-2 rounded-lg bg-muted/50 p-2">
              <input ref={datei} type="file" accept="image/*" capture="environment" className="hidden" onChange={(e) => fotoHochladen(e.target.files?.[0])} />
              <Button size="sm" variant="outline" disabled={!!laedt} onClick={() => datei.current?.click()}>
                {laedt === 'foto' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Camera className="h-4 w-4" />} {b.foto_uri ? 'Anderes Foto' : 'Foto der Seite'}
              </Button>
              {b.foto_uri && (
                <Button size="sm" disabled={!!laedt} onClick={ausFoto}>
                  {laedt === 'ki' ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />} Aus dem Foto ausarbeiten
                </Button>
              )}
              <span className="text-[11px] text-muted-foreground">{b.foto_uri ? 'Foto liegt vor (privat). ' : ''}Der Assistent baut daraus eigene Folien: Aufgabe, Lösungen, Zusatzaufgabe, Hausaufgabe.</span>
            </div>
          )}
          {b.quelle && <p className="text-[11px] text-muted-foreground">Quelle: {b.quelle}</p>}
        </div>
      ))}
    </div>
  );
}
