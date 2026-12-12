import React from 'react';
import { toast } from 'sonner';
import { LayoutList, Wand2, ListPlus, Lightbulb, Trash2 } from 'lucide-react';
import { beraten } from '@/lib/kiAssistent';
import { situation as situationVon } from '@/lib/planungssituationen';
import SchwebenderAssistent, { Nachricht } from './SchwebenderAssistent';
import SituationsWahl, { SituationsSchild } from './SituationsWahl';

const Knopf = ({ icon: I, children, ...props }) => (
  <button {...props} className="flex w-full items-center gap-2 rounded-xl border bg-card px-3 py-2 text-left text-sm hover:border-primary hover:bg-primary/5 disabled:opacity-50">
    <I className="h-4 w-4 shrink-0 text-primary" /><span className="min-w-0 flex-1">{children}</span>
  </button>
);

/**
 * Assistent mit Fokus auf der Stunde oder einer Phase (Etappe 6, ersetzt die Leiste über der Arbeitsfläche).
 * Macher-Knöpfe (Standardstunde, ganzer Ablauf, Alles ausarbeiten) und ein Gespräch als Berater/Erklärer;
 * gebaut wird nur als Vorschlag auf der Arbeitsfläche. Das Gespräch liegt in bk.gespraech.
 * Etappe 8: Die Planungssituation (bk.situation) stellt sein Verhalten ein. Ohne Situation fragt er auf einer
 * leeren Stunde zuerst „Was brauchst du?“ oder erkennt sie aus der ersten Nachricht. „Schnell für morgen“ baut
 * auf einer leeren Stunde direkt eine fertige Stunde (onSchnell).
 */
export default function StundenAssistent({ schale, stunde, bk, fokus, aendern, laedt, lage, offeneKarten = 0, onVorschlag, onStandardstunde, onAllesAusarbeiten, onSituation, onSchnell }) {
  const [denkt, setDenkt] = React.useState(false);
  const [waehlt, setWaehlt] = React.useState(false);
  const gespraech = bk.gespraech || [];
  const leer = !(bk.bausteine || []).length;
  const sit = situationVon(bk.situation);
  const phase = fokus.ebene === 'phase' ? (bk.phasenfolge || []).find((p) => p.id === fokus.pid) : null;
  const phasenName = phase ? (phase.name || 'diese Phase') : '';
  const merken = (eintraege) => aendern((akt) => ({ gespraech: [...(akt.gespraech || []), ...eintraege].slice(-30) }));
  const vorschlagMitMeldung = async (wunsch, eigen, ganz = false) => {
    const n = await onVorschlag(wunsch, { ganz });
    if (n) merken([...(eigen ? [{ role: 'user', content: eigen }] : []), { role: 'assistant', content: `Ich habe dir ${n} Vorschlag${n === 1 ? '' : 'e'} auf die Arbeitsfläche gelegt. Übernimm oder verwirf sie dort.` }]);
  };

  const senden = async (frage) => {
    if (denkt || laedt) return false;
    // Schnell für morgen auf einer leeren Stunde: nicht beraten, sondern gleich die ganze Stunde bauen.
    if (bk.situation === 'schnell' && leer && !phase) { onSchnell(frage); return true; }
    setDenkt(true);
    try {
      const r = await beraten({ stunde, bk, fokus, frage, verlauf: gespraech, lage });
      await merken([{ role: 'user', content: frage }, { role: 'assistant', content: r.antwort }]);
      if (r.situation) {
        await onSituation(r.situation, false);
        if (r.situation === 'schnell' && leer) { setDenkt(false); onSchnell(frage, true); return true; }
      }
      if (r.bauen) {
        setDenkt(false);
        const s = situationVon(r.situation || bk.situation);
        // Beschreibt die Lehrkraft die ganze Stunde (z. B. „Ich weiß genau, was ich will“), zählt ihr eigener Text.
        const ganz = !!s?.ganz && !phase;
        const wunsch = ganz ? [frage, r.wunsch && `(Zusammengefasst: ${r.wunsch})`].filter(Boolean).join('\n') : r.wunsch || frage;
        await vorschlagMitMeldung(phase ? `Für die Phase „${phasenName}“: ${r.wunsch || frage}` : wunsch, null, ganz);
      }
      return true;
    } catch {
      toast.error('Der Assistent hat nicht geantwortet. Bitte noch einmal versuchen.');
      return false;
    } finally { setDenkt(false); }
  };

  const wahl = async (k) => { setWaehlt(false); await onSituation(k, true); };
  const fragtZuerst = (!sit && leer && !gespraech.length && !phase) || waehlt;

  return (
    <SchwebenderAssistent {...schale} denkt={denkt || laedt} onSenden={senden}
      platzhalter={phase ? `Frag mich etwas zur Phase „${phasenName}“ …` : sit?.platzhalter || 'z. B. „Wie wird die Stunde abwechslungsreicher?“'}>
      {fragtZuerst ? <SituationsWahl kompakt onWahl={wahl} /> : (
        <>
          {!phase && (sit
            ? <SituationsSchild k={bk.situation} onAendern={() => setWaehlt(true)} />
            : <button onClick={() => setWaehlt(true)} className="text-xs text-muted-foreground underline-offset-2 hover:text-foreground hover:underline">Was brauchst du? Planungssituation wählen</button>)}
          {!gespraech.length && (
            <p className="text-sm text-muted-foreground">
              {phase ? `Du planst die Phase „${phasenName}“. Frag mich nach Ideen, oder lass dir Bausteine vorschlagen.` : 'Du planst die Stunde. Frag mich etwas, oder lass mich etwas vorschlagen.'}
            </p>
          )}
          {/* In „Lass mich mal machen“ bietet der Assistent nichts von selbst an. */}
          {bk.situation !== 'selbst' && !(bk.situation === 'schnell' && leer) && (
            <div className="space-y-1.5">
              {phase ? (
                <Knopf icon={Lightbulb} disabled={laedt || denkt} onClick={() => vorschlagMitMeldung(`Für die Phase „${phasenName}“: 1 bis 3 passende Bausteine, abgestimmt auf das, was davor und danach kommt.`)}>
                  Bausteine für „{phasenName}“ vorschlagen
                </Knopf>
              ) : (
                <>
                  {leer && <Knopf icon={LayoutList} disabled={laedt || denkt} onClick={onStandardstunde}>Mit der Standardstunde beginnen</Knopf>}
                  <Knopf icon={ListPlus} disabled={laedt || denkt} onClick={() => vorschlagMitMeldung('')}>{leer ? 'Ganzen Ablauf vorschlagen' : 'Neuen Ablauf vorschlagen'}</Knopf>
                </>
              )}
              {offeneKarten > 0 && <Knopf icon={Wand2} disabled={laedt || denkt} onClick={onAllesAusarbeiten}>Alle {offeneKarten} geplanten Karten ausarbeiten</Knopf>}
            </div>
          )}
          {gespraech.slice(-12).map((m, j) => <Nachricht key={j} m={m} />)}
          {gespraech.length > 0 && (
            <button onClick={() => aendern({ gespraech: [] })} className="flex items-center gap-1 text-[11px] text-muted-foreground hover:text-foreground"><Trash2 className="h-3 w-3" /> Gespräch leeren</button>
          )}
        </>
      )}
    </SchwebenderAssistent>
  );
}
