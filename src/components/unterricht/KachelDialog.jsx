/**
 * KachelDialog.jsx
 *
 * Ein Dialog für zwei nahe verwandte Aufgaben: eine neue Unterrichts-Kachel
 * anlegen (Fach + Jahrgang wählen) oder eine bestehende benennen.
 */
import React, { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import LerngruppenProfil from './LerngruppenProfil';
import { AKTUELLES_SCHULJAHR, SCHULJAHRE } from '@/lib/schuljahre';
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle,
} from '@/components/ui/dialog';

const selectClass =
  'flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring';

export default function KachelDialog({ open, onOpenChange, kachel, faecher = [], onSpeichern, busy }) {
  const istBearbeiten = !!kachel;
  const [fach, setFach] = useState('');
  const [jahrgang, setJahrgang] = useState('');
  const [name, setName] = useState('');
  const [schuljahr, setSchuljahr] = useState(AKTUELLES_SCHULJAHR);
  const [profil, setProfil] = useState({ fit: 3, stark: 3, leistung: 3 });

  const { data: jahrgaenge = [] } = useQuery({
    queryKey: ['lookup-jahrgaenge'],
    queryFn: async () => {
      const all = await base44.entities.LookupJahrgaenge.list();
      return all.filter((j) => j.ist_aktiv).sort((a, b) => (a.reihenfolge || 0) - (b.reihenfolge || 0));
    },
    enabled: open,
  });

  useEffect(() => {
    if (!open) return;
    setFach(kachel?.fach || '');
    setJahrgang(kachel?.jahrgangsstufe || '');
    setName(kachel?.name || '');
    setSchuljahr(kachel?.schuljahr || AKTUELLES_SCHULJAHR);
    setProfil({ fit: 3, stark: 3, leistung: 3, ...(kachel?.profil || {}) });
  }, [open, kachel]);

  const gueltig = fach && jahrgang;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="w-[95%] sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{istBearbeiten ? 'Lerngruppe bearbeiten' : 'Lerngruppe hinzufügen'}</DialogTitle>
        </DialogHeader>
        <div className="space-y-4 py-2">
          <div className="space-y-2">
            <Label>Schuljahr</Label>
            <select className={selectClass} value={schuljahr} onChange={(e) => setSchuljahr(e.target.value)}>
              {SCHULJAHRE.map((s) => <option key={s} value={s}>{s}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <Label>Fach</Label>
            <select
              className={selectClass}
              value={fach}
              onChange={(e) => setFach(e.target.value)}
              disabled={istBearbeiten}
            >
              <option value="" disabled>Fach auswählen…</option>
              {faecher.map((f) => <option key={f.id || f.name} value={f.name}>{f.name}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <Label>Jahrgangsstufe</Label>
            <select
              className={selectClass}
              value={jahrgang}
              onChange={(e) => setJahrgang(e.target.value)}
              disabled={istBearbeiten}
            >
              <option value="" disabled>Jahrgang auswählen…</option>
              {jahrgaenge.map((j) => <option key={j.id} value={j.bezeichnung}>{j.bezeichnung}</option>)}
            </select>
          </div>
          <div className="space-y-2">
            <Label>Klasse oder Kurs</Label>
            <Input
              placeholder="z. B. 9a oder 9amber"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <p className="text-xs text-muted-foreground">
              Nur die Klasse oder den Kurs eintragen, das Fach steht schon oben. Mehrere Lerngruppen im selben Fach und Jahrgang sind möglich (z. B. 9a, 9b).
            </p>
          </div>
          <LerngruppenProfil profil={profil} setProfil={setProfil} />
        </div>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>Abbrechen</Button>
          <Button
            disabled={!gueltig || busy}
            onClick={() => onSpeichern({ schuljahr, fach, jahrgangsstufe: jahrgang, name: name.trim(), profil })}
          >
            {istBearbeiten ? 'Speichern' : 'Hinzufügen'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}