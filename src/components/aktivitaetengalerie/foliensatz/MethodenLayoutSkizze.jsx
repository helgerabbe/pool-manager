import React from 'react';
import { Droplets, UserRound } from 'lucide-react';
import { CI_BOXEN, CI_ERGEBNIS, CI_GRUPPEN, CI_TEXTFELD } from '@/lib/folienCI';
import VorlageRahmen from './vorlagen/VorlageRahmen';

const karte = { background: CI_TEXTFELD.hg, borderColor: CI_TEXTFELD.rand, borderRadius: CI_TEXTFELD.ecke };
const beschriftung = 'text-xl font-semibold';

export default function MethodenLayoutSkizze({ muster, tablet }) {
  const folie = { vorlage: 'konzept', folientyp: muster.typ, sozialform: muster.sozialform };
  return <figure className="min-w-0 space-y-2">
    <figcaption className="text-xs font-semibold text-muted-foreground">{tablet ? 'Tablet' : 'Tafel'} · {muster.id === 'vergleich' ? (tablet ? 'Zweitwahl' : 'freigegebener Vergleich') : 'Layoutskizze'}</figcaption>
    <VorlageRahmen folie={folie} kopf="Layout-Konzept · Methodenbausteine" vorschau klein tablet={tablet}>
      <div className="space-y-6"><h5 className="pr-16 text-4xl font-bold">{muster.titel}</h5>
        {muster.id === 'stimmen' && <>
          <div className="flex items-center justify-center gap-3 rounded-xl border p-5 text-2xl" style={karte}><Droplets aria-hidden="true" /> Kaltes Glas mit Tropfen außen</div>
          <div className="grid grid-cols-2 gap-6">{['Wasser tritt durch das Glas.', 'Wasser aus der Luft sammelt sich am Glas.'].map((text, i) => <div key={text} className="flex flex-col">
            <p className="mb-3 flex items-center gap-2 text-xl font-semibold"><UserRound aria-hidden="true" /> Stimme {i ? 'B' : 'A'}</p>
            <p className="relative flex-1 rounded-xl border p-5 text-2xl" style={karte}><span aria-hidden="true" className="absolute -top-2 left-6 h-4 w-4 rotate-45 border-l border-t" style={{ background: karte.background, borderColor: karte.borderColor }} />{text}</p>
          </div>)}</div>
          {tablet && <div className="rounded-xl border p-5 text-2xl" style={karte}>Meine Vermutung und Begründung</div>}
        </>}
        {muster.id === 'gruppen' && (tablet ? <>
          <p className="w-fit rounded-full px-5 py-2 text-2xl font-semibold" style={{ background: CI_GRUPPEN[1].hg, color: CI_GRUPPEN[1].text }}>Expertengruppe B · Tisch 2</p>
          <div className="rounded-xl border p-5 text-2xl" style={karte}><p className={beschriftung}>Dein Material · Expertengruppe B</p><p>Dein Auftrag: Erkläre deiner Stammgruppe das Beispiel.</p></div>
        </> : <div className="grid grid-cols-3 gap-6">{['Stammgruppe', 'Expertengruppe', 'Zurück zur Stammgruppe'].map((text, i) => <div key={text} className="rounded-xl border p-5 text-2xl font-semibold" style={i === 1 ? { ...karte, background: CI_BOXEN.aufgabe.hg, borderColor: CI_BOXEN.aufgabe.rand } : karte}>{i + 1}. {text}{i === 1 && <p className="mt-3 text-xl font-normal">Jetzt: Material bearbeiten</p>}</div>)}</div>)}
        {muster.id === 'vergleich' && <><p className="text-2xl">Wann verdunstet Wasser schneller?</p>{tablet ?
          <div className="space-y-3"><p className={beschriftung}>Runde 2 · Nach dem Austausch</p>{['A · In bewegter Luft', 'B · In stiller Luft'].map((text) => <div key={text} className="rounded-xl border p-4 text-2xl" style={karte}>○ {text}</div>)}</div> :
          <div className="grid grid-cols-2 gap-6">{[[40, 60], [75, 25]].map((werte, r) => <div key={r} className="space-y-3 rounded-xl border p-5 text-xl" style={karte}><p className={beschriftung}>{r ? 'Nach' : 'Vor'} dem Austausch · 20 Stimmen</p>{werte.map((wert, i) => <div key={i}><p>{i ? 'B · In stiller Luft' : 'A · In bewegter Luft'} <b>{wert} %</b></p><div className="mt-1 h-3 rounded-full bg-secondary"><div className="h-full rounded-full" style={{ width: `${wert}%`, background: CI_ERGEBNIS.reihe[i] }} /></div></div>)}</div>)}</div>}</>}
        {muster.id === 'exponat' && <><div className="grid grid-cols-2 gap-6"><div className="rounded-xl border p-5 text-2xl" style={karte}><p className={beschriftung}>Stand A · Plakat</p><p className="mt-3">Unser Schulhof im Sommer</p></div><div className="rounded-xl border p-5 text-2xl" style={karte}><p className={beschriftung}>Worauf achten?</p><p>1. Ist der Vorschlag verständlich?</p><p>2. Wird er begründet?</p></div></div>{tablet && <div className="space-y-3">{['Das gelingt gut', 'Der nächste Schritt'].map((text) => <p key={text} className="rounded-xl border p-4 text-2xl" style={karte}>{text}</p>)}</div>}</>}
      </div>
    </VorlageRahmen>
  </figure>;
}