import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Loader2, Sparkles, Send, LayoutList, Wand2 } from 'lucide-react';

/**
 * Assistent der oberen Flughöhe („Du planst die Stunde“, 2026-12-11): ganzen Ablauf vorschlagen, gezielt nach
 * Bausteinen fragen, mit der Standardstunde beginnen (leere Stunde) oder alle geplanten Karten ausarbeiten.
 */
export default function AssistentLeiste({ laedt, leer, geplant = 0, onVorschlag, onStandardstunde, onAllesAusarbeiten }) {
  const [wunsch, setWunsch] = React.useState('');
  const senden = () => { if (!wunsch.trim()) return; onVorschlag(wunsch.trim()); setWunsch(''); };
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-2xl border bg-gradient-to-r from-primary/5 to-accent/5 p-3">
      <span className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground"><Sparkles className="h-4 w-4 text-accent" /> Du planst die Stunde</span>
      {leer && onStandardstunde && (
        <Button size="sm" disabled={laedt} onClick={onStandardstunde} title="Einstieg, Erklären, Übung, Vergleichen, Hausaufgabe als geplante Karten">
          <LayoutList className="h-4 w-4" /> Mit der Standardstunde beginnen
        </Button>
      )}
      <Button size="sm" variant="outline" disabled={laedt} onClick={() => onVorschlag('')}>
        {laedt ? <Loader2 className="h-4 w-4 animate-spin" /> : null} Ganzen Ablauf vorschlagen
      </Button>
      {geplant > 0 && onAllesAusarbeiten && (
        <Button size="sm" variant="outline" disabled={laedt} onClick={onAllesAusarbeiten} title="Der Assistent arbeitet alle geplanten Karten ohne Rückfragen aus">
          <Wand2 className="h-4 w-4" /> Alles ausarbeiten ({geplant})
        </Button>
      )}
      <div className="flex min-w-[260px] flex-1 items-center gap-2">
        <Input value={wunsch} onChange={(e) => setWunsch(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && senden()} disabled={laedt}
          placeholder="z. B. Hast du eine Methode für einen motivierenden Einstieg?" className="h-8 bg-card text-sm" />
        <Button size="sm" variant="ghost" disabled={laedt || !wunsch.trim()} onClick={senden}><Send className="h-4 w-4" /></Button>
      </div>
    </div>
  );
}