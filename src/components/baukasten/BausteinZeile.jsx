import React from 'react';
import { GripVertical, Trash2, Maximize2, Check, X, Clock, Square, Presentation, Megaphone, MessagesSquare, PencilLine, MonitorUp, PieChart, Shapes } from 'lucide-react';
import { ARTEN, methodeAnzeige, mitGeraeten, bausteinTyp, istOffen, BAUSTEIN_TYPEN } from '@/lib/stundenbaukasten';
import useMethodenNamen from '@/hooks/useMethodenNamen';
import { STANDARD_FOLIEN } from '@/lib/standardFolienBibliothek';
import { alsFolie } from './wahl/StandardfolieWahl';
import FolieHinzuButton from './FolieHinzuButton';
import FolienStreifen from './FolienStreifen';
import ZeitPopover, { zeitText } from './ZeitPopover';

export const TYP_ICONS = { leer: Square, zeigen: Presentation, regie: Megaphone, gespraech: MessagesSquare, bearbeiten: PencilLine, praesentieren: MonitorUp, plenum: PieChart, methode: Shapes };

/** Typ des Bausteins als Chip; ohne Methode per Auswahl änderbar. */
function TypChip({ b, onTyp }) {
  const typ = bausteinTyp(b);
  const Icon = TYP_ICONS[typ] || Square;
  if (typ === 'methode' || !onTyp) {
    return <span className="flex items-center gap-1 rounded-full border bg-card px-2 py-0.5 text-[11px] text-muted-foreground"><Icon className="h-3 w-3" />{typ === 'methode' ? 'Methode' : BAUSTEIN_TYPEN[typ]?.label}</span>;
  }
  return (
    <label className="relative flex items-center gap-1 rounded-full border bg-card px-2 py-0.5 text-[11px] text-muted-foreground hover:border-primary hover:text-foreground" title={BAUSTEIN_TYPEN[typ]?.hinweis}>
      <Icon className="h-3 w-3" />{BAUSTEIN_TYPEN[typ]?.label}
      <select value={typ} onChange={(e) => onTyp(e.target.value)} className="absolute inset-0 cursor-pointer opacity-0" aria-label="Bausteintyp wählen">
        {Object.entries(BAUSTEIN_TYPEN).map(([k, t]) => <option key={k} value={k}>{t.label}</option>)}
      </select>
    </label>
  );
}

/** Eine Karte der Arbeitsfläche: Kopf (Typ, Titel, Richtwert) + horizontaler Folienstreifen. Gestrichelt = noch offen, farbiger Rand = Teil einer Methode. */
export default function BausteinZeile({ b, nr, kopf, griff, farbe, aktiv, onOeffnen, onEntfernen, vorschlag, onUebernehmen, onFolieHinzu, onFolien, onBearbeiten, onTitel, onZeit, onTyp }) {
  const methode = methodeAnzeige(b, useMethodenNamen());
  const offen = istOffen(b);
  const [ueber, setUeber] = React.useState(false);
  const ablegen = (e) => {
    const key = e.dataTransfer.getData('text/standardfolie');
    setUeber(false);
    const s = STANDARD_FOLIEN.find((x) => x.key === key);
    if (s && onFolieHinzu) onFolieHinzu({ ...alsFolie(s), id: `${s.key}${Date.now()}` });
  };
  return (
    <div onDragOver={(e) => { if (onFolieHinzu && e.dataTransfer.types.includes('text/standardfolie')) { e.preventDefault(); setUeber(true); } }}
      onDragLeave={() => setUeber(false)} onDrop={ablegen}
      className={`rounded-xl border p-3 shadow-sm transition ${farbe ? `border-l-4 ${farbe.rand} ${farbe.bg}` : 'bg-card'} ${vorschlag ? 'border-dashed border-primary/50 bg-primary/[0.03]' : offen ? 'border-2 border-dashed border-muted-foreground/50' : ''} ${ueber ? 'ring-2 ring-chart-4' : aktiv ? 'ring-2 ring-primary' : ''}`}>
      <div className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 ${offen && !vorschlag ? '' : 'mb-3'}`}>
        {griff ? <span {...griff} className="cursor-grab text-muted-foreground"><GripVertical className="h-4 w-4" /></span> : null}
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">{nr}</span>
        {methode !== '' ? <span className={`rounded-full border px-2 py-0.5 text-[11px] font-semibold ${farbe ? farbe.chip : ARTEN.methode.farbe}`}>Methode</span> : <TypChip b={b} onTyp={vorschlag ? null : onTyp} />}
        <div className="min-w-[10rem] flex-1">
          <p className="flex min-w-0 items-baseline truncate font-display font-bold">
            {vorschlag || !onTitel ? (b.titel || 'Ohne Titel') : (
              <input defaultValue={b.titel || ''} key={b.titel} placeholder="Ohne Titel" size={Math.max((b.titel || '').length, 8)}
                onBlur={(e) => e.target.value.trim() !== (b.titel || '') && onTitel(e.target.value.trim())}
                onKeyDown={(e) => e.key === 'Enter' && e.currentTarget.blur()}
                className="min-w-0 max-w-full rounded bg-transparent px-1 -mx-1 outline-none hover:bg-muted focus:bg-muted" />
            )}
            {methode ? <span className="font-normal text-muted-foreground"> · {methode}</span> : methode === null ? <span className="font-normal italic text-accent"> · Methode noch offen</span> : ''}</p>
          {b.beschreibung && <p className="truncate text-xs text-muted-foreground">{b.beschreibung}</p>}
        </div>
        <span className="whitespace-nowrap text-[11px] text-muted-foreground">{mitGeraeten(b) ? 'Mit Geräten' : 'Nur Tafel'}</span>
        {vorschlag || !onZeit
          ? b.minuten > 0 && <span className="flex items-center gap-1 text-xs text-muted-foreground"><Clock className="h-3 w-3" />{zeitText(b)}</span>
          : <ZeitPopover b={b} onZeit={onZeit} />}
        {vorschlag ? (
          <>
            <button onClick={() => onUebernehmen(true)} className="flex items-center gap-1 rounded-md bg-primary px-2 py-1 text-xs text-primary-foreground"><Check className="h-3 w-3" /> Übernehmen</button>
            <button onClick={() => onUebernehmen(false)} className="rounded-md border p-1 text-muted-foreground hover:text-destructive"><X className="h-4 w-4" /></button>
          </>
        ) : (
          <>
            {onFolieHinzu && <FolieHinzuButton onFolie={onFolieHinzu} />}
            <button onClick={() => onOeffnen(0)} className="flex items-center gap-1 rounded-md border px-2 py-1 text-xs hover:border-primary hover:text-primary"><Maximize2 className="h-3 w-3" /> Öffnen</button>
            <button onClick={onEntfernen} className="rounded-md p-1 text-muted-foreground hover:text-destructive"><Trash2 className="h-4 w-4" /></button>
          </>
        )}
      </div>
      {offen && !vorschlag ? null : <FolienStreifen folien={b.folien} kopf={kopf} onFolie={vorschlag ? () => {} : onOeffnen} dropId={vorschlag ? null : `folien:${b.id}`} onFolien={vorschlag ? null : onFolien} onBearbeiten={vorschlag ? null : onBearbeiten} />}
    </div>
  );
}