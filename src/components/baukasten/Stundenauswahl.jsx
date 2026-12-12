import React from 'react';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { ChevronDown, Plus, Check, Loader2 } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { stundenDerEinheit, leereStundeOeffnen, istLeereStunde } from '@/lib/stundeOeffnen';

/**
 * Stundenauswahl in der Kopfleiste (Etappe 6): alle Stunden der Einheit, dazu „Neue Stunde“.
 * Eine leere Stunde der Einheit wird wiederverwendet statt eine weitere anzulegen.
 */
export default function Stundenauswahl({ stunde, einheit }) {
  const navigate = useNavigate();
  const [offen, setOffen] = React.useState(false);
  const [liste, setListe] = React.useState(null);
  const [neu, setNeu] = React.useState(false);
  React.useEffect(() => { if (offen && stunde.unterrichtseinheit_id) stundenDerEinheit(stunde.unterrichtseinheit_id).then(setListe).catch(() => setListe([])); }, [offen, stunde.unterrichtseinheit_id]);
  const gehe = (id) => { setOffen(false); if (id !== stunde.id) navigate(`/unterrichtsstunde/${id}/stundenbau`); };
  const neueStunde = async () => {
    if (!einheit) return;
    setNeu(true);
    try { gehe(await leereStundeOeffnen(einheit)); } catch { toast.error('Die neue Stunde konnte nicht angelegt werden.'); } finally { setNeu(false); }
  };
  if (!stunde.unterrichtseinheit_id) return null;
  return (
    <Popover open={offen} onOpenChange={setOffen}>
      <PopoverTrigger asChild>
        <button title="Andere Stunde dieser Einheit öffnen" className={`rounded-md p-1 text-muted-foreground hover:bg-muted hover:text-foreground ${offen ? 'bg-muted' : ''}`}><ChevronDown className="h-4 w-4" /></button>
      </PopoverTrigger>
      <PopoverContent align="start" sideOffset={8} className="w-80 p-1.5">
        <p className="px-2.5 pb-1 pt-1 text-xs text-muted-foreground">Stunden in „{einheit?.titel || 'dieser Einheit'}“</p>
        {!liste ? <Loader2 className="mx-2.5 my-2 h-4 w-4 animate-spin" /> : (
          <div className="max-h-[50vh] overflow-y-auto">
            {liste.filter((s) => !istLeereStunde(s) || s.id === stunde.id).map((s, i) => (
              <button key={s.id} onClick={() => gehe(s.id)} className={`flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-sm hover:bg-muted ${s.id === stunde.id ? 'bg-primary/10 font-semibold text-primary' : ''}`}>
                <span className="w-14 shrink-0 text-xs text-muted-foreground">Stunde {i + 1}</span>
                <span className="min-w-0 flex-1 truncate">{s.arbeitstitel || 'ohne Titel'}</span>
                {s.id === stunde.id && <Check className="h-4 w-4" />}
              </button>
            ))}
          </div>
        )}
        <button onClick={neueStunde} disabled={neu} className="mt-1 flex w-full items-center gap-2 rounded-md border-t px-2.5 pb-1 pt-2 text-left text-sm hover:bg-muted">
          {neu ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}Neue Stunde
        </button>
      </PopoverContent>
    </Popover>
  );
}
