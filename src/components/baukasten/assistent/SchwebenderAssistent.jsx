import React from 'react';
import { Sparkles, X, Maximize2, Minimize2, Send, Loader2, ChevronRight } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import SpeechInputButton from '@/components/ui/SpeechInputButton';

/**
 * Der schwebende Assistent (Konzept „Der Assistent“, Etappe 6). Geschlossen ein Knopf unten rechts;
 * offen klein als Gesprächsfeld oder groß als Schublade. Oben der Fokus-Pfad (Stunde › Phase › Karte › Folie),
 * jedes Glied anklickbar. Er öffnet sich nie von selbst.
 * rechts = CSS-Abstand vom rechten Rand (links neben einer offenen Karten-Schublade).
 */
export default function SchwebenderAssistent({ offen, gross, rechts = '1rem', onOeffnen, onSchliessen, onGross, pfad = [], denkt, platzhalter, onSenden, children }) {
  const [text, setText] = React.useState('');
  const scroller = React.useRef(null);
  const feld = React.useRef(null);
  // Beim Öffnen gleich ins Eingabefeld.
  React.useEffect(() => { if (offen) setTimeout(() => feld.current?.focus(), 50); }, [offen]);
  // Neue Nachrichten (Kinder ändern sich) → ans Ende scrollen.
  React.useEffect(() => { const el = scroller.current; if (el) el.scrollTop = el.scrollHeight; });

  const senden = async () => {
    const t = text.trim();
    if (!t || denkt) return;
    setText('');
    const ok = await onSenden(t);
    if (ok === false) setText(t);
  };

  if (!offen) {
    return (
      <button onClick={onOeffnen} style={{ right: rechts }} title="Assistent öffnen"
        className="absolute bottom-4 z-40 flex items-center gap-2 rounded-full bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground shadow-lg transition hover:scale-105 hover:shadow-xl">
        <Sparkles className="h-4 w-4" /> Assistent
      </button>
    );
  }

  const form = gross
    ? 'inset-y-0 w-[min(30rem,45vw)] rounded-none border-l animate-in slide-in-from-right'
    : 'bottom-4 h-[min(34rem,calc(100%-2rem))] w-[min(24rem,calc(100%-2rem))] rounded-2xl border animate-in fade-in zoom-in-95';
  return (
    <section style={{ right: gross ? `calc(${rechts} - 1rem)` : rechts }} className={`absolute z-40 flex flex-col bg-background shadow-2xl duration-150 ${form}`} aria-label="Assistent">
      <header className="flex items-start gap-2 border-b px-3 py-2">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
        {/* Fokus-Pfad: worauf sich der Assistent gerade bezieht */}
        <nav className="flex min-w-0 flex-1 flex-wrap items-center gap-x-0.5 text-xs">
          {pfad.map((p, j) => (
            <React.Fragment key={j}>
              {j > 0 && <ChevronRight className="h-3 w-3 shrink-0 text-muted-foreground" />}
              {p.onClick && !p.aktiv ? (
                <button onClick={p.onClick} title={p.titel} className="max-w-[10rem] truncate rounded px-1 text-muted-foreground hover:bg-muted hover:text-foreground">{p.label}</button>
              ) : (
                <span title={p.titel} className={`max-w-[12rem] truncate px-1 ${p.aktiv ? 'font-semibold text-foreground' : 'text-muted-foreground'}`}>{p.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
        <button onClick={onGross} title={gross ? 'Kleiner (Gesprächsfeld)' : 'Größer (Schublade)'} className="rounded p-1 text-muted-foreground hover:bg-muted">{gross ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}</button>
        <button onClick={onSchliessen} title="Assistent schließen" className="rounded p-1 text-muted-foreground hover:bg-muted"><X className="h-4 w-4" /></button>
      </header>
      <div ref={scroller} className="min-h-0 flex-1 space-y-2 overflow-y-auto p-3">
        {children}
        {denkt && <p className="flex items-center gap-2 text-sm text-muted-foreground"><Loader2 className="h-4 w-4 animate-spin" /> Der Assistent arbeitet …</p>}
      </div>
      <div className="border-t p-2">
        <div className="relative">
          <Textarea ref={feld} rows={gross ? 3 : 2} value={text} onChange={(e) => setText(e.target.value)} placeholder={platzhalter}
            onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); senden(); } }}
            className="resize-none pr-20 text-sm" />
          <div className="absolute bottom-1.5 right-1.5 flex items-center gap-1">
            <SpeechInputButton value={text} onResult={setText} maxSeconds={60} />
            <Button size="icon" className="h-8 w-8" disabled={denkt || !text.trim()} onClick={senden} title="Senden (Enter)"><Send className="h-4 w-4" /></Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Eine Gesprächszeile; „- “-Zeilen werden zur Liste. */
export function Nachricht({ m }) {
  const zeilen = String(m.content || '').split('\n').filter((z) => z.trim());
  const liste = zeilen.length > 1 && zeilen.every((z) => /^\s*[-•]\s/.test(z) || !/^\s*[-•]\s/.test(zeilen[1]));
  return (
    <div className={`rounded-xl px-3 py-2 text-sm ${m.role === 'user' ? 'ml-8 bg-muted' : 'mr-6 border bg-card'}`}>
      {liste ? zeilen.map((z, j) => <p key={j} className={/^\s*[-•]\s/.test(z) ? 'pl-3 -indent-3' : 'mb-1'}>{z.replace(/^\s*[-•]\s/, '• ')}</p>) : m.content}
    </div>
  );
}
