import React from 'react';
import { Square, Presentation, Megaphone, MessagesSquare, PencilLine, MonitorUp, PieChart, Shapes, DoorOpen, Gamepad2, Flag, Check, CircleDashed, CheckCircle2 } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { KATEGORIEN, zustand } from '@/lib/bausteinKatalog';
import { bausteinTyp } from '@/lib/stundenbaukasten';
import useBausteinKatalog from '@/hooks/useBausteinKatalog';

export const KATEGORIE_ICONS = {
  einsteigen: DoorOpen, zeigen: Presentation, organisieren: Megaphone, gespraech: MessagesSquare, arbeiten: PencilLine,
  vorstellen: MonitorUp, live: PieChart, spielen: Gamepad2, beenden: Flag, frei: Square, methode: Shapes,
};

/** Kurzer Text für den Chip: „Arbeiten und üben · Im Buch“. */
export function kategorieText(b, finde) {
  const k = bausteinTyp(b);
  if (k === 'methode') return 'Methode';
  const uk = b.unterkategorie ? finde(k, b.unterkategorie) : null;
  return uk ? `${KATEGORIEN[k].label} · ${uk.name}` : KATEGORIEN[k]?.label || '';
}

/** Liste zum Wählen: links die Kategorien, rechts deren Unterkategorien. onWahl({ kategorie, unterkategorie }) */
export function KategorieListe({ aktiv, aktivUk, onWahl }) {
  const { nachKategorie } = useBausteinKatalog();
  const [k, setK] = React.useState(aktiv && KATEGORIEN[aktiv] ? aktiv : 'arbeiten');
  const uks = nachKategorie[k] || [];
  return (
    <div className="flex gap-3">
      <div className="w-44 shrink-0 space-y-0.5">
        {Object.entries(KATEGORIEN).map(([key, kat]) => {
          const Icon = KATEGORIE_ICONS[key];
          return (
            <button key={key} onMouseEnter={() => setK(key)} onFocus={() => setK(key)} onClick={() => (key === 'frei' ? onWahl({ kategorie: key, unterkategorie: null }) : setK(key))}
              className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs ${k === key ? 'bg-muted font-semibold' : 'hover:bg-muted/60'}`}>
              <Icon className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1"><span className="block truncate">{kat.label}</span><span className="block truncate text-[10px] font-normal text-muted-foreground">{kat.wer}</span></span>
              {aktiv === key && <Check className="h-3 w-3 text-primary" />}
            </button>
          );
        })}
      </div>
      <div className="min-w-0 flex-1 space-y-0.5 border-l pl-3">
        <p className="pb-1 text-[11px] text-muted-foreground">{KATEGORIEN[k]?.hinweis}</p>
        {k !== 'frei' && (
          <button onClick={() => onWahl({ kategorie: k, unterkategorie: null })} className="w-full rounded-md px-2 py-1.5 text-left text-xs italic text-muted-foreground hover:bg-muted/60">Nur die Kategorie, Genaueres später</button>
        )}
        {uks.map((x) => (
          <button key={x.schluessel} onClick={() => onWahl({ kategorie: k, unterkategorie: x.schluessel })} title={`Passt, wenn ${x.passt}. Braucht: ${x.braucht}`}
            className={`flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-xs hover:bg-muted/60 ${aktiv === k && aktivUk === x.schluessel ? 'bg-primary/10 font-semibold' : ''}`}>
            <span className="min-w-0 flex-1"><span className="block">{x.name}</span><span className="block truncate text-[10px] text-muted-foreground">passt, wenn {x.passt}</span></span>
            {x.neu ? <span className="rounded-full border px-1.5 text-[9px] text-muted-foreground" title="Noch ohne eigene Folien; der Assistent baut sie">neu</span> : x.folien?.length ? <span className="text-[9px] text-muted-foreground">{x.folien.length} Folie{x.folien.length > 1 ? 'n' : ''}</span> : null}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Chip auf der Karte bzw. im Editor: zeigt Kategorie und Unterkategorie, Klick öffnet die Wahl. */
export function KategorieChip({ b, onWahl, gross = false }) {
  const { finde } = useBausteinKatalog();
  const [offen, setOffen] = React.useState(false);
  const k = bausteinTyp(b);
  const Icon = KATEGORIE_ICONS[k] || Square;
  const text = kategorieText(b, finde);
  const klasse = `flex max-w-full items-center gap-1 rounded-full border bg-card ${gross ? 'h-8 px-3 text-xs' : 'px-2 py-0.5 text-[11px]'} text-muted-foreground`;
  if (k === 'methode' || !onWahl) return <span className={klasse}><Icon className="h-3 w-3 shrink-0" /><span className="truncate">{text}</span></span>;
  return (
    <Popover open={offen} onOpenChange={setOffen}>
      <PopoverTrigger asChild>
        <button className={`${klasse} hover:border-primary hover:text-foreground`} title="Kategorie und Unterkategorie wählen"><Icon className="h-3 w-3 shrink-0" /><span className="truncate">{text}</span></button>
      </PopoverTrigger>
      <PopoverContent align="start" className="w-[34rem] max-w-[90vw]" onOpenAutoFocus={(e) => e.preventDefault()}>
        <KategorieListe aktiv={k} aktivUk={b.unterkategorie} onWahl={(w) => { setOffen(false); onWahl(w); }} />
      </PopoverContent>
    </Popover>
  );
}

/** Zustand der Karte: geplant (gestrichelt), ausgearbeitet und noch zu prüfen, oder fertig. Klick schaltet um. */
export function ZustandChip({ b, onZustand }) {
  const z = zustand(b);
  const Icon = z === 'fertig' ? CheckCircle2 : CircleDashed;
  const text = z === 'fertig' ? 'fertig' : b.ausgearbeitet ? 'zu prüfen' : 'geplant';
  const klasse = `flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-0.5 text-[11px] ${z === 'fertig' ? 'bg-chart-2/15 text-chart-2' : 'border border-dashed text-muted-foreground'}`;
  if (!onZustand) return <span className={klasse}><Icon className="h-3 w-3" />{text}</span>;
  return (
    <button onClick={() => onZustand(z === 'fertig' ? 'geplant' : 'fertig')} title={z === 'fertig' ? 'Wieder als geplant markieren' : 'Als fertig markieren'} className={`${klasse} hover:ring-1 hover:ring-primary`}>
      <Icon className="h-3 w-3" />{text}
    </button>
  );
}
