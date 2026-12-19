import React from 'react';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ChevronDown } from 'lucide-react';
import { BEFUELLBARE_STANDARDS } from '@/lib/befuellbareStandardfolien';
import { folienName } from '@/lib/stundenbaukasten';
import { istRegie } from '@/lib/regieFolien';
import RegieFelder from './RegieFelder';
import LernFunktionsFeld from '@/components/foliendesigner/LernFunktionsFeld';

const SOZIALFORMEN = [['EA', 'allein'], ['PA', 'zu zweit'], ['GA', 'in Gruppen']];

/** Felder einer befüllbaren Standardfolie (Aufgabe, Sozialform, Minuten). */
function StandardFelder({ f, setze }) {
  const felder = BEFUELLBARE_STANDARDS[f.standard];
  return (
    <div className="space-y-1.5">
      <p className="text-[11px] text-muted-foreground">Standardfolie „{folienName(f)}“</p>
      {felder.includes('inhalt') && (
        <Textarea rows={2} value={f.inhalt || ''} onChange={(e) => setze('inhalt', e.target.value)} placeholder="Aufgabe, z. B. „Buch S. 34, Nr. 3–4“" className="text-sm" />
      )}
      <div className="flex flex-wrap items-center gap-2">
        {felder.includes('sozialform') && (
          <div className="flex rounded-lg border p-0.5 text-xs">
            {SOZIALFORMEN.map(([k, l]) => (
              <button key={k} onClick={() => setze('sozialform', k)} className={`rounded-md px-2 py-1 ${(f.sozialform || 'EA') === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>{l}</button>
            ))}
          </div>
        )}
        {felder.includes('minuten') && (
          <label className="flex items-center gap-1 text-xs text-muted-foreground">
            <Input type="number" min={1} value={f.minuten || ''} onChange={(e) => setze('minuten', Number(e.target.value) || null)} placeholder="8" className="h-8 w-16 text-sm" /> Minuten auf dem Timer
          </label>
        )}
        {felder.includes('nachbar') && (
          <label className="flex items-center gap-1.5 text-xs text-muted-foreground"><input type="checkbox" checked={!!f.nachbar} onChange={(e) => setze('nachbar', e.target.checked)} /> Mit dem Nachbarn erlaubt</label>
        )}
      </div>
      {felder.includes('zusatz') && (
        <Input value={f.zusatz || ''} onChange={(e) => setze('zusatz', e.target.value)} placeholder="Wer fertig ist: z. B. „Nr. 5“" className="h-8 text-sm" />
      )}
    </div>
  );
}

/** Texte einzelner Folien direkt korrigieren (Titel, Satz, Bild-Adresse; bei befüllbaren Standardfolien Aufgabe, Sozialform, Minuten). */
export default function FolienTexte({ folien, onFolien, planung }) {
  const [offen, setOffen] = React.useState(false);
  if (!folien.length) return null;
  const setze = (i, k, w) => onFolien(folien.map((f, j) => (j === i ? { ...f, [k]: w } : f)));
  const patch = (i, p) => onFolien(folien.map((f, j) => (j === i ? { ...f, ...p } : f)));
  return (
    <div className="rounded-xl border bg-card">
      <button onClick={() => setOffen(!offen)} className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-semibold">
        Texte und Bilder der Folien bearbeiten <ChevronDown className={`ml-auto h-4 w-4 transition-transform ${offen ? 'rotate-180' : ''}`} />
      </button>
      {offen && (
        <div className="space-y-3 border-t p-3">
          {folien.map((f, i) => (
            <div key={f.id || i} className="grid gap-2 sm:grid-cols-[2rem_1fr]">
              <span className="text-xs font-bold text-muted-foreground">{i + 1}</span>
              <div className="min-w-0 space-y-2">
              {f.vorlage && <LernFunktionsFeld folie={f} onAendern={(p) => patch(i, p)} />}
              {istRegie(f) ? (
                <RegieFelder f={f} aendern={(p) => patch(i, p)} planung={planung} />
              ) : f.vorlage === 'standard' && BEFUELLBARE_STANDARDS[f.standard] ? (
                <StandardFelder f={f} setze={(k, w) => setze(i, k, w)} />
              ) : f.vorlage === 'standard' && f.standard !== 'ankuendigung' ? (
                <p className="text-xs text-muted-foreground">Standardfolie „{folienName(f)}“: feste Grafik, ihre Texte lassen sich noch nicht ändern.</p>
              ) : (
                <div className="space-y-1.5">
                  <Input value={f.titel || ''} onChange={(e) => setze(i, 'titel', e.target.value)} placeholder="Titel" className="h-8 text-sm" />
                  {Array.isArray(f.punkte) ? (
                    <Textarea rows={3} value={f.punkte.join('\n')} onChange={(e) => setze(i, 'punkte', e.target.value.split('\n'))} placeholder="Ein Punkt je Zeile" className="text-sm" />
                  ) : (
                    <Textarea rows={2} value={f.satz ?? f.text ?? ''} onChange={(e) => setze(i, f.satz !== undefined ? 'satz' : 'text', e.target.value)} placeholder="Text" className="text-sm" />
                  )}
                  <Input value={f.bild || ''} onChange={(e) => setze(i, 'bild', e.target.value)} placeholder="Bild-Adresse (optional)" className="h-8 text-xs" />
                </div>
              )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}