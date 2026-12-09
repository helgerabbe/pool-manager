import React from 'react';
import { Plus, ListChecks, LayoutTemplate, Shapes, Box } from 'lucide-react';
import { STANDARD_FOLIEN } from '@/lib/standardFolienBibliothek';
import { BAUSTEIN_TYPEN, PHASEN_KATALOG } from '@/lib/stundenbaukasten';
import { FAVORITEN, alsFolie } from './wahl/StandardfolieWahl';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import UebungWahl from './wahl/UebungWahl';
import StandardfolieWahl from './wahl/StandardfolieWahl';
import MethodeWahl from './wahl/MethodeWahl';
import { TYP_ICONS } from './BausteinZeile';

const KATALOG = [
  { k: 'methode', label: 'Methode', icon: Shapes, farbe: 'border-primary/40 hover:bg-primary/10 text-primary' },
  { k: 'uebung', label: 'Übung aus dem Fundament', icon: ListChecks, farbe: 'border-chart-3/40 hover:bg-chart-3/10 text-chart-3' },
  { k: 'standard', label: 'Standardfolie', icon: LayoutTemplate, farbe: 'border-chart-4/40 hover:bg-chart-4/10 text-chart-4' },
];

const Titel = ({ children }) => <p className="pb-1.5 pt-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground first:pt-0">{children}</p>;

/**
 * Bibliothek links (2026-12-09): Phasen, die sieben Bausteintypen und die Kataloge.
 * Neue Bausteine landen in der letzten Phase; von dort lassen sie sich in jede Phase ziehen.
 */
export default function BausteinPalette({ fundament, onHinzu, onTypHinzu, onPhaseHinzu }) {
  const [wahl, setWahl] = React.useState(null);
  const [alleKatalog, setAlleKatalog] = React.useState(false);
  const nehmen = (art, daten) => { onHinzu(art, daten); setWahl(null); };
  const aktiv = KATALOG.find((x) => x.k === wahl);
  const favoriten = STANDARD_FOLIEN.filter((s) => FAVORITEN.includes(s.key));
  const phasen = alleKatalog ? PHASEN_KATALOG : ['Einstieg', 'Erarbeitung', 'Übung', 'Sicherung'];
  return (
    <div>
      <Titel>Phasen</Titel>
      <div className="flex flex-wrap gap-1.5">
        <button onClick={() => onPhaseHinzu('')} className="flex items-center gap-1 rounded-full border border-dashed bg-card px-2.5 py-1 text-xs hover:border-primary"><Box className="h-3 w-3" /> Leere Phase</button>
        {phasen.map((n) => (
          <button key={n} onClick={() => onPhaseHinzu(n)} className="rounded-full border bg-card px-2.5 py-1 text-xs hover:border-primary hover:text-primary">{n}</button>
        ))}
        <button onClick={() => setAlleKatalog((v) => !v)} className="px-1 text-xs text-muted-foreground underline">{alleKatalog ? 'weniger' : 'alle'}</button>
      </div>

      <Titel>Bausteine</Titel>
      <div className="space-y-1">
        {Object.entries(BAUSTEIN_TYPEN).map(([k, t]) => {
          const Icon = TYP_ICONS[k];
          return (
            <button key={k} onClick={() => onTypHinzu(k)} title={t.hinweis}
              className={`flex w-full items-center gap-2 rounded-lg border bg-card px-2.5 py-2 text-left text-sm hover:border-primary ${k === 'leer' ? 'border-dashed' : ''}`}>
              <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
              <span className="min-w-0 flex-1"><span className="block font-medium">{t.label}</span><span className="block truncate text-[11px] text-muted-foreground">{t.hinweis}</span></span>
              <Plus className="h-3.5 w-3.5 text-muted-foreground" />
            </button>
          );
        })}
      </div>

      <Titel>Aus den Katalogen</Titel>
      <div className="space-y-1">
        {KATALOG.map(({ k, label, icon: Icon, farbe }) => (
          <button key={k} onClick={() => setWahl(k)} className={`flex w-full items-center gap-2 rounded-lg border bg-card px-2.5 py-2 text-sm font-medium transition ${farbe}`}>
            <Icon className="h-4 w-4" /> <span className="flex-1 text-left text-foreground">{label}</span> <Plus className="h-3.5 w-3.5" />
          </button>
        ))}
      </div>

      <Titel>★ Häufige Folien</Titel>
      <div className="flex flex-wrap gap-1.5">
        {favoriten.map((s) => (
          <button key={s.key} draggable onDragStart={(e) => e.dataTransfer.setData('text/standardfolie', s.key)} title="Auf eine Karte ziehen oder klicken für eine neue Karte" onClick={() => onHinzu('standard', { titel: s.name, folien: [{ ...alsFolie(s), id: `${s.key}${Date.now()}` }] })}
            className="cursor-grab rounded-full border bg-card px-2.5 py-1 text-xs hover:border-chart-4 hover:text-chart-4">{s.name}</button>
        ))}
      </div>
      <p className="pt-4 text-[11px] text-muted-foreground">Neues landet in der letzten Phase. Von dort kannst du es in jede Phase ziehen.</p>

      <Dialog open={!!wahl} onOpenChange={(o) => !o && setWahl(null)}>
        <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto">
          <DialogHeader><DialogTitle className="font-display">{aktiv?.label} hinzufügen</DialogTitle></DialogHeader>
          {wahl === 'uebung' && <UebungWahl fundament={fundament} onWahl={(d) => nehmen('uebung', d)} />}
          {wahl === 'standard' && <StandardfolieWahl onWahl={(d) => nehmen('standard', d)} />}
          {wahl === 'methode' && <MethodeWahl onWahl={(d) => nehmen('methode', d)} />}
        </DialogContent>
      </Dialog>
    </div>
  );
}
