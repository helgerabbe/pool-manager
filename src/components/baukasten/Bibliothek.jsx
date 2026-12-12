import React from 'react';
import { Plus, ListChecks, LayoutTemplate, Shapes, Box, ChevronRight, ChevronsLeft, ChevronsRight, Layers, Blocks, GalleryHorizontalEnd, Star } from 'lucide-react';
import { STANDARD_FOLIEN } from '@/lib/standardFolienBibliothek';
import { PHASEN_KATALOG } from '@/lib/stundenbaukasten';
import { KATEGORIEN } from '@/lib/bausteinKatalog';
import useBausteinKatalog from '@/hooks/useBausteinKatalog';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { FAVORITEN, alsFolie } from './wahl/StandardfolieWahl';
import UebungWahl from './wahl/UebungWahl';
import StandardfolieWahl from './wahl/StandardfolieWahl';
import MethodeWahl from './wahl/MethodeWahl';
import { KATEGORIE_ICONS } from './KategorieWahl';

// Menüband der Bibliothek (Konzept „Benutzeroberfläche“): je Reiter nur, was gerade gebraucht wird – nichts scrollt.
const REITER = [
  { k: 'bausteine', label: 'Bausteine', icon: Blocks },
  { k: 'phasen', label: 'Phasen', icon: Layers },
  { k: 'methoden', label: 'Methoden', icon: Shapes },
  { k: 'folien', label: 'Folien', icon: GalleryHorizontalEnd },
];
const DIALOG_TITEL = { methode: 'Methode hinzufügen', uebung: 'Übung aus dem Fundament', standard: 'Standardfolie hinzufügen' };
const SPEICHER = 'stundenbau.bibliothek';
const lies = () => { try { return JSON.parse(localStorage.getItem(SPEICHER) || '{}'); } catch { return {}; } };
const schreib = (w) => { try { localStorage.setItem(SPEICHER, JSON.stringify(w)); } catch { /* egal */ } };

/** Eine Bausteinkategorie; ein Klick öffnet das Menü mit den Unterkategorien neben der Bibliothek. */
function KategorieZeile({ k, t, uks, onKategorieHinzu }) {
  const [offen, setOffen] = React.useState(false);
  const Icon = KATEGORIE_ICONS[k];
  const nimm = (uk) => { onKategorieHinzu(k, uk); setOffen(false); };
  if (k === 'frei') {
    return (
      <button onClick={() => nimm(null)} title={t.hinweis} className="flex w-full items-center gap-2 rounded-lg border border-dashed bg-card px-2.5 py-1.5 text-left text-sm hover:border-primary">
        <Icon className="h-4 w-4 shrink-0 text-muted-foreground" /><span className="flex-1 truncate font-medium">{t.label}</span><Plus className="h-3.5 w-3.5 text-muted-foreground" />
      </button>
    );
  }
  return (
    <Popover open={offen} onOpenChange={setOffen}>
      <PopoverTrigger asChild>
        <button title={t.hinweis} className={`flex w-full items-center gap-2 rounded-lg border bg-card px-2.5 py-1.5 text-left text-sm transition hover:border-primary/60 ${offen ? 'border-primary bg-primary/5' : ''}`}>
          <Icon className="h-4 w-4 shrink-0 text-muted-foreground" />
          <span className="min-w-0 flex-1"><span className="block truncate font-medium leading-tight">{t.label}</span><span className="block truncate text-[11px] leading-tight text-muted-foreground">{t.wer}</span></span>
          <ChevronRight className="h-3.5 w-3.5 text-muted-foreground" />
        </button>
      </PopoverTrigger>
      <PopoverContent side="right" align="start" sideOffset={10} className="w-72 p-2" onOpenAutoFocus={(e) => e.preventDefault()}>
        <p className="px-2 pb-1.5 pt-1 text-xs font-semibold">{t.label} <span className="font-normal text-muted-foreground">· {t.hinweis}</span></p>
        <div className="space-y-0.5">
          {uks.map((x) => (
            <button key={x.schluessel} onClick={() => nimm(x)} title={`Passt, wenn ${x.passt}. Braucht: ${x.braucht}`}
              className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted">
              <span className="min-w-0 flex-1"><span className="block truncate">{x.name}</span><span className="block truncate text-[11px] text-muted-foreground">passt, wenn {x.passt}</span></span>
              {x.neu && <span className="rounded-full border px-1.5 text-[9px] text-muted-foreground" title="Noch ohne eigene Folien; der Assistent baut sie">neu</span>}
            </button>
          ))}
        </div>
        <button onClick={() => nimm(null)} className="mt-1 w-full rounded-md border-t px-2 pt-2 text-left text-xs text-muted-foreground hover:text-foreground">Nur die Karte anlegen, Genaueres später</button>
      </PopoverContent>
    </Popover>
  );
}

/**
 * Bibliothek (Etappe 6, Konzept „Benutzeroberfläche“): fester Bereich links, der als einziger die Arbeitsfläche schmaler macht.
 * Scrollt nie; ein Menüband wählt aus, was zu sehen ist. Zugeklappt bleibt eine schmale Symbolleiste.
 * Neue Karten landen in der letzten Phase.
 */
export default function Bibliothek({ fundament, onHinzu, onKategorieHinzu, onPhaseHinzu }) {
  const start = lies();
  const [auf, setAuf] = React.useState(start.auf !== false);
  const [reiter, setReiter] = React.useState(start.reiter || 'bausteine');
  const [wahl, setWahl] = React.useState(null);
  const { nachKategorie } = useBausteinKatalog();
  React.useEffect(() => { schreib({ auf, reiter }); }, [auf, reiter]);
  const nehmen = (art, daten) => { onHinzu(art, daten); setWahl(null); };
  const favoriten = STANDARD_FOLIEN.filter((s) => FAVORITEN.includes(s.key));

  if (!auf) {
    return (
      <aside className="flex w-14 shrink-0 flex-col items-center gap-1 border-r bg-card/60 py-3">
        <button onClick={() => setAuf(true)} title="Bibliothek aufklappen" className="mb-2 rounded-md p-2 text-muted-foreground hover:bg-muted hover:text-foreground"><ChevronsRight className="h-4 w-4" /></button>
        {REITER.map(({ k, label, icon: Icon }) => (
          <button key={k} onClick={() => { setReiter(k); setAuf(true); }} title={label} className="flex w-12 flex-col items-center gap-0.5 rounded-md py-2 text-[10px] text-muted-foreground hover:bg-muted hover:text-foreground">
            <Icon className="h-5 w-5" />{label}
          </button>
        ))}
      </aside>
    );
  }

  return (
    <aside className="flex w-64 shrink-0 flex-col overflow-hidden border-r bg-card/60">
      <div className="flex items-center gap-1 px-3 pt-3">
        <p className="flex-1 font-display font-bold">Bibliothek</p>
        <button onClick={() => setAuf(false)} title="Bibliothek zuklappen" className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"><ChevronsLeft className="h-4 w-4" /></button>
      </div>
      {/* Menüband */}
      <div className="mx-3 mt-2 grid grid-cols-4 rounded-lg bg-muted p-0.5">
        {REITER.map(({ k, label, icon: Icon }) => (
          <button key={k} onClick={() => setReiter(k)} title={label}
            className={`flex flex-col items-center gap-0.5 rounded-md py-1.5 text-[10px] transition ${reiter === k ? 'bg-background font-semibold text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}>
            <Icon className="h-4 w-4" />{label}
          </button>
        ))}
      </div>

      <div className="min-h-0 flex-1 overflow-hidden px-3 pb-3 pt-3">
        {reiter === 'bausteine' && (
          <div className="space-y-1">
            {Object.entries(KATEGORIEN).map(([k, t]) => <KategorieZeile key={k} k={k} t={t} uks={nachKategorie[k] || []} onKategorieHinzu={onKategorieHinzu} />)}
          </div>
        )}
        {reiter === 'phasen' && (
          <div className="space-y-3">
            <p className="text-xs text-muted-foreground">Eine Phase ist ein Rahmen für mehrere Karten. Sie kommt ans Ende der Stunde.</p>
            <div className="flex flex-wrap gap-1.5">
              <button onClick={() => onPhaseHinzu('')} className="flex items-center gap-1 rounded-full border border-dashed bg-card px-2.5 py-1 text-xs hover:border-primary"><Box className="h-3 w-3" /> Leere Phase</button>
              {PHASEN_KATALOG.map((n) => (
                <button key={n} onClick={() => onPhaseHinzu(n)} className="rounded-full border bg-card px-2.5 py-1 text-xs hover:border-primary hover:text-primary">{n}</button>
              ))}
            </div>
          </div>
        )}
        {reiter === 'methoden' && (
          <div className="space-y-2">
            <p className="text-xs text-muted-foreground">Eine Methode bringt ihren Ablauf mit, z. B. Think-Pair-Share; der Assistent füllt sie mit deinem Thema.</p>
            <button onClick={() => setWahl('methode')} className="flex w-full items-center gap-2 rounded-lg border border-primary/40 bg-card px-2.5 py-2 text-sm font-medium text-primary hover:bg-primary/10"><Shapes className="h-4 w-4" /><span className="flex-1 text-left text-foreground">Methode wählen</span><Plus className="h-3.5 w-3.5" /></button>
            <button onClick={() => setWahl('uebung')} className="flex w-full items-center gap-2 rounded-lg border border-chart-3/40 bg-card px-2.5 py-2 text-sm font-medium text-chart-3 hover:bg-chart-3/10"><ListChecks className="h-4 w-4" /><span className="flex-1 text-left text-foreground">Übung aus dem Fundament</span><Plus className="h-3.5 w-3.5" /></button>
          </div>
        )}
        {reiter === 'folien' && (
          <div className="space-y-3">
            <p className="flex items-center gap-1 text-xs text-muted-foreground"><Star className="h-3 w-3" /> Häufige Folien: auf eine Karte ziehen oder klicken für eine neue Karte.</p>
            <div className="flex flex-wrap gap-1.5">
              {favoriten.map((s) => (
                <button key={s.key} draggable onDragStart={(e) => e.dataTransfer.setData('text/standardfolie', s.key)} onClick={() => onHinzu('standard', { titel: s.name, folien: [{ ...alsFolie(s), id: `${s.key}${Date.now()}` }] })}
                  className="cursor-grab rounded-full border bg-card px-2.5 py-1 text-xs hover:border-chart-4 hover:text-chart-4">{s.name}</button>
              ))}
            </div>
            <button onClick={() => setWahl('standard')} className="flex w-full items-center gap-2 rounded-lg border border-chart-4/40 bg-card px-2.5 py-2 text-sm font-medium text-chart-4 hover:bg-chart-4/10"><LayoutTemplate className="h-4 w-4" /><span className="flex-1 text-left text-foreground">Alle Standardfolien</span><Plus className="h-3.5 w-3.5" /></button>
          </div>
        )}
      </div>
      <p className="border-t px-3 py-2 text-[11px] text-muted-foreground">Neues landet in der letzten Phase und lässt sich von dort verschieben.</p>

      <Dialog open={!!wahl} onOpenChange={(o) => !o && setWahl(null)}>
        <DialogContent className="max-h-[85vh] max-w-2xl overflow-y-auto">
          <DialogHeader><DialogTitle className="font-display">{DIALOG_TITEL[wahl]}</DialogTitle></DialogHeader>
          {wahl === 'uebung' && <UebungWahl fundament={fundament} onWahl={(d) => nehmen('uebung', d)} />}
          {wahl === 'standard' && <StandardfolieWahl onWahl={(d) => nehmen('standard', d)} />}
          {wahl === 'methode' && <MethodeWahl onWahl={(d) => nehmen('methode', d)} />}
        </DialogContent>
      </Dialog>
    </aside>
  );
}
