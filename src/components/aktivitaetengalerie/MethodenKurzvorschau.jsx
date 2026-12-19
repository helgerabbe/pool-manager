import React from 'react';
import { ListOrdered, Target } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import MethodenFragenProbe from './MethodenFragenProbe';
import { ablaufKurz, zweckKurz } from './methodenVorschauDaten';

export default function MethodenKurzvorschau({ open, onOpenChange, methode }) {
  const ablauf = ablaufKurz(methode);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[85dvh] max-w-2xl overflow-y-auto">
        <DialogHeader>
          <DialogTitle>{methode.name}</DialogTitle>
          <DialogDescription>Methode auf einen Blick</DialogDescription>
        </DialogHeader>
        <section className="rounded-xl border bg-primary/5 p-4">
          <h3 className="flex items-center gap-2 text-sm font-semibold text-primary"><Target className="size-4" /> Wofür ist die Methode gut?</h3>
          <p className="mt-2 text-sm leading-relaxed">{zweckKurz(methode) || 'Noch kein Zweck hinterlegt.'}</p>
        </section>
        <section>
          <h3 className="flex items-center gap-2 text-sm font-semibold"><ListOrdered className="size-4 text-primary" /> So läuft sie ab</h3>
          {ablauf.length ? <ol className="mt-2 grid gap-2 sm:grid-cols-2">
            {ablauf.map((text, i) => <li key={i} className="flex items-start gap-2 rounded-lg bg-muted/60 p-2.5 text-sm">
              <span className="flex size-5 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">{i + 1}</span>{text}
            </li>)}
          </ol> : <p className="mt-2 text-sm text-muted-foreground">Noch kein Ablauf hinterlegt.</p>}
        </section>
        {open && <MethodenFragenProbe text={methode.assistent_fragen} />}
      </DialogContent>
    </Dialog>
  );
}