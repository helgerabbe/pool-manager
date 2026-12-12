import React from 'react';
import { X } from 'lucide-react';

/**
 * Schublade (Konzept „Benutzeroberfläche“): fährt von rechts über die Arbeitsfläche, die grau wird.
 * So breit wie nötig (breite = Tailwind-Klasse), nie ganz bis zur anderen Seite. Schließen über X, Esc oder die graue Fläche.
 * Braucht einen Elternteil mit position: relative.
 */
export default function Schublade({ titel, untertitel, breite = 'w-[min(44rem,85vw)]', onSchliessen, children }) {
  React.useEffect(() => {
    const taste = (e) => { if (e.key === 'Escape') onSchliessen(); };
    window.addEventListener('keydown', taste);
    return () => window.removeEventListener('keydown', taste);
  }, [onSchliessen]);
  return (
    <>
      <div className="absolute inset-0 z-20 bg-black/25 animate-in fade-in duration-200" onClick={onSchliessen} />
      <aside className={`absolute inset-y-0 right-0 z-30 flex flex-col border-l bg-background shadow-2xl animate-in slide-in-from-right duration-200 ${breite}`}>
        <div className="flex items-center gap-3 border-b px-5 py-3">
          <div className="min-w-0 flex-1">
            <p className="truncate font-display text-lg font-bold">{titel}</p>
            {untertitel && <p className="truncate text-xs text-muted-foreground">{untertitel}</p>}
          </div>
          <button onClick={onSchliessen} title="Schublade schließen" className="rounded p-1.5 text-muted-foreground hover:bg-muted"><X className="h-5 w-5" /></button>
        </div>
        <div className="min-h-0 flex-1 overflow-y-auto p-5">{children}</div>
      </aside>
    </>
  );
}
