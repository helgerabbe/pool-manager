import React from 'react';
import { Plus, ListChecks, LayoutTemplate, Shapes, Box, ChevronRight } from 'lucide-react';
import { STANDARD_FOLIEN } from '@/lib/standardFolienBibliothek';
import { PHASEN_KATALOG } from '@/lib/stundenbaukasten';
import { KATEGORIEN } from '@/lib/bausteinKatalog';
import useBausteinKatalog from '@/hooks/useBausteinKatalog';
import { FAVORITEN, alsFolie } from './wahl/StandardfolieWahl';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import UebungWahl from './wahl/UebungWahl';
import StandardfolieWahl from './wahl/StandardfolieWahl';
import MethodeWahl from './wahl/MethodeWahl';
import { KATEGORIE_ICONS } from './KategorieWahl';

const KATALOG = [
  { k: 'methode', label: 'Methode', icon: Shapes, farbe: 'border-primary/40 hover:bg-primary/10 text-primary' },
  { k: 'uebung', label: 'Übung aus dem Fundament', icon: ListChecks, farbe: 'border-chart-3/40 hover:bg-chart-3/10 text-chart-3' },
  { k: 'standard', label: 'Standardfolie', icon: LayoutTemplate, farbe: 'border-chart-4/40 hover:bg-chart-4/10 text-chart-4' },
];

const Titel = ({ children }) => <p className="pb-1.5 pt-4 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground first:pt-0">{children}</p>;

/**
 * Bibliothek links (2026-12-09, Kategorien seit 2026-12-11): Phasen, die Bausteinkategorien mit ihren
 * Unterkategorien und die Kataloge. Neue Bausteine landen in der letzten Phase; von dort lassen sie sich ziehen.
 * onKategorieHinzu(kategorie, unterkategorie | null)
 */
export default function BausteinPalette({ fundament, onHinzu, onKategorieHinzu, onPhaseHinzu }) {
  const [wahl, setWahl] = React.useState(null);
  const [alleKatalog, setAlleKatalog] = React.useState(false);
  const [auf, setAuf] = React.useState(null);
  const { nachKategorie } = useBausteinKatalog();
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
        {Object.entries(KATEGORIEN).map(([k, t]) => {
          const Icon = KATEGORIE_ICONS[k];
          const offen = auf === k;
          const uks = nachKategorie[k] || [];
          return (
            <div key={k} className={`rounded-lg border bg-card ${k === 'frei' ? 'border-dashed' : ''} ${offen ? 'border-primary/50' : ''}`}>
              <div className="flex items-center">
                <button onClick={() => (k === 'frei' ? onKategorieHinzu(k, null) : setAuf(offen ? null : k))} title={t.hinweis}
                  className="flex min-w-0 flex-1 items-center gap-2 px-2.5 py-2 text-left text-sm">
                  <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
                  <span className="min-w-0 flex-1"><span className="block truncate font-medium">{t.label}</span><span className="block truncate text-[11px] text-muted-foreground">{t.wer}</span></span>
                  {k !== 'frei' && <ChevronRight className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${offen ? 'rotate-90' : ''}`} />}
                </button>
                <button onClick={() => onKategorieHinzu(k, null)} title={`Karte „${t.label}“ anlegen, Genaueres später`} className="px-2 py-2 text-muted-foreground hover:text-primary"><Plus className="h-3.5 w-3.5" /></button>
              </div>
              {offen && (
                <div className="space-y-0.5 border-t px-1.5 py-1.5">
                  {uks.map((x) => (
                    <button key={x.schluessel} onClick={() => onKategorieHinzu(k, x)} title={`Passt, wenn ${x.passt}. Braucht: ${x.braucht}`}
                      className="flex w-full items-center gap-1.5 rounded-md px-2 py-1 text-left text-xs hover:bg-muted">
                      <span className="min-w-0 flex-1 truncate">{x.name}</span>
                      {x.neu && <span className="rounded-full border px-1.5 text-[9px] text-muted-foreground" title="Noch ohne eigene Folien; der Assistent baut sie">neu</span>}
                    </button>
                  ))}
                </div>
              )}
            </div>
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
