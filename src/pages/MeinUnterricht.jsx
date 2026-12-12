import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { Plus, Folder, MoreHorizontal, Loader2, ListTree, Pencil, Users } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useRBAC } from '@/hooks/useRBAC';
import { useLerngruppen, lerngruppeTitel } from '@/hooks/useLerngruppen';
import { getFachFarbe } from '@/lib/fachFarben';
import { AKTUELLES_SCHULJAHR } from '@/lib/schuljahre';
import { leereStundeOeffnen } from '@/lib/stundeOeffnen';
import KachelDialog from '@/components/unterricht/KachelDialog';

const Menue = ({ children }) => (
  <Popover>
    <PopoverTrigger asChild>
      <button onClick={(e) => e.stopPropagation()} title="Mehr" className="rounded-md p-1 text-muted-foreground hover:bg-black/5 hover:text-foreground"><MoreHorizontal className="h-4 w-4" /></button>
    </PopoverTrigger>
    <PopoverContent align="end" className="w-56 p-1">{children}</PopoverContent>
  </Popover>
);
const MenuePunkt = ({ icon: Icon, onClick, children }) => (
  <button onClick={onClick} className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-left text-sm hover:bg-muted"><Icon className="h-4 w-4 text-muted-foreground" />{children}</button>
);

/** Ein Container: Lerngruppe mit Fach in der Fachfarbe, darin ihre Einheiten. */
function LerngruppeKasten({ lg, einheiten, stundenJe, farbe, oeffnet, onOeffnen, onBearbeiten }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [neu, setNeu] = React.useState(null);
  const anlegen = useMutation({
    mutationFn: (titel) => base44.entities.Unterrichtseinheit.create({ besitzer_email: lg.besitzer_email, lerngruppe_id: lg.id, fach: lg.fach, jahrgangsstufe: String(lg.jahrgangsstufe || ''), titel, reihenfolge: einheiten.length }),
    onSuccess: () => { queryClient.invalidateQueries({ queryKey: ['unterrichtseinheiten'] }); setNeu(null); },
    onError: () => toast.error('Die Einheit konnte nicht angelegt werden.'),
  });
  return (
    <div className="flex flex-col rounded-2xl border p-3" style={{ background: `${farbe}12`, borderColor: `${farbe}40` }}>
      <div className="mb-2 flex items-center gap-2">
        <span className="h-3 w-3 shrink-0 rounded-full" style={{ background: farbe }} />
        <p className="min-w-0 flex-1 truncate font-display text-lg font-bold">{lerngruppeTitel(lg)}</p>
        {lg.jahrgangsstufe && <span className="text-xs text-muted-foreground">Jg. {lg.jahrgangsstufe}</span>}
        <Menue>
          <MenuePunkt icon={Pencil} onClick={onBearbeiten}>Lerngruppe bearbeiten</MenuePunkt>
          <MenuePunkt icon={Users} onClick={() => navigate(`/unterricht?lg=${lg.id}`)}>Alle Einheiten und Stunden</MenuePunkt>
        </Menue>
      </div>
      <div className="space-y-1.5">
        {einheiten.map((ue) => (
          <div key={ue.id} role="button" tabIndex={0} onClick={() => onOeffnen(ue)} onKeyDown={(e) => e.key === 'Enter' && onOeffnen(ue)}
            className="group flex cursor-pointer items-center gap-2 rounded-xl border bg-card px-3 py-2 transition hover:-translate-y-0.5 hover:shadow-md" title="Öffnen: eine neue Stunde in dieser Einheit bauen">
            {oeffnet === ue.id ? <Loader2 className="h-4 w-4 shrink-0 animate-spin text-muted-foreground" /> : <Folder className="h-4 w-4 shrink-0" style={{ color: farbe }} />}
            <span className="min-w-0 flex-1 truncate text-sm font-medium">{ue.titel || 'Einheit ohne Titel'}</span>
            <span className="text-xs text-muted-foreground">{stundenJe[ue.id] ? `${stundenJe[ue.id]} Std.` : 'noch leer'}</span>
            <Menue>
              <MenuePunkt icon={ListTree} onClick={() => navigate(`/unterrichtseinheit/${ue.id}/struktur`)}>Einheit planen</MenuePunkt>
              <MenuePunkt icon={Users} onClick={() => navigate(`/unterricht?lg=${lg.id}`)}>Stunden der Einheit</MenuePunkt>
            </Menue>
          </div>
        ))}
      </div>
      {neu === null ? (
        <button onClick={() => setNeu('')} className="mt-2 flex items-center gap-1.5 self-start rounded-lg px-2 py-1 text-sm text-muted-foreground hover:bg-black/5 hover:text-foreground"><Plus className="h-4 w-4" />Einheit</button>
      ) : (
        <form className="mt-2 flex gap-1.5" onSubmit={(e) => { e.preventDefault(); if (neu.trim()) anlegen.mutate(neu.trim()); }}>
          <Input autoFocus value={neu} onChange={(e) => setNeu(e.target.value)} onBlur={() => !neu.trim() && setNeu(null)} placeholder="Name der Einheit, z. B. Prozentrechnung" className="h-8 bg-card text-sm" />
          <Button size="sm" type="submit" disabled={anlegen.isPending}>Anlegen</Button>
        </form>
      )}
    </div>
  );
}

/**
 * Startseite „Mein Unterricht“ (2026-12-12, Konzept „Benutzeroberfläche“): je Lerngruppe (Klasse und Fach) ein Container
 * in der Fachfarbe mit ihren Einheiten. Ein Klick auf eine Einheit öffnet sofort die Arbeitsfläche mit einer leeren
 * neuen Stunde; bestehende Stunden erreicht man dort über die Stundenauswahl in der Kopfleiste.
 */
export default function MeinUnterricht() {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const { authUser } = useRBAC();
  const email = authUser?.email;
  const [alle, setAlle] = React.useState(false);
  const [oeffnet, setOeffnet] = React.useState(null);
  const [dialog, setDialog] = React.useState(null); // null | { lg }

  const { data: stunden = [] } = useQuery({
    queryKey: ['unterrichtsstunden', email],
    queryFn: () => base44.entities.Unterrichtsstunde.filter({ besitzer_email: email }, '-updated_date', 500),
    enabled: !!email,
  });
  const { data: faecher = [] } = useQuery({ queryKey: ['lookup-faecher'], queryFn: () => base44.entities.LookupFaecher.list() });
  const { lerngruppen = [], unterrichtseinheiten = [], isLoading } = useLerngruppen(email, { stunden });

  const stundenJe = React.useMemo(() => {
    const m = {};
    stunden.forEach((s) => { if (s.unterrichtseinheit_id && (s.stundenbau?.bausteine?.length || s.arbeitstitel !== 'Neue Stunde')) m[s.unterrichtseinheit_id] = (m[s.unterrichtseinheit_id] || 0) + 1; });
    return m;
  }, [stunden]);
  const aktuell = lerngruppen.filter((l) => !l.schuljahr || l.schuljahr === AKTUELLES_SCHULJAHR);
  const sichtbar = [...(alle || !aktuell.length ? lerngruppen : aktuell)]
    .sort((a, b) => (a.reihenfolge ?? 100) - (b.reihenfolge ?? 100) || (a.name || '').localeCompare(b.name || '', 'de') || a.fach.localeCompare(b.fach, 'de'));

  const speichern = useMutation({
    mutationFn: ({ id, ...daten }) => (id ? base44.entities.Lerngruppe.update(id, daten) : base44.entities.Lerngruppe.create({ ...daten, besitzer_email: email })),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ['lerngruppen'] }),
    onError: () => toast.error('Die Lerngruppe konnte nicht gespeichert werden.'),
  });

  const oeffnen = async (ue) => {
    if (oeffnet) return;
    setOeffnet(ue.id);
    try { navigate(`/unterrichtsstunde/${await leereStundeOeffnen(ue)}/stundenbau`); }
    catch { toast.error('Die Stunde konnte nicht geöffnet werden.'); setOeffnet(null); }
  };

  return (
    <div className="mx-auto max-w-7xl space-y-5">
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-0 flex-1">
          <h1 className="font-display text-3xl font-bold">Mein Unterricht</h1>
          <p className="text-sm text-muted-foreground">Schuljahr {AKTUELLES_SCHULJAHR} · Klick auf eine Einheit, um eine Stunde zu bauen.</p>
        </div>
        {aktuell.length > 0 && aktuell.length < lerngruppen.length && (
          <button onClick={() => setAlle(!alle)} className="text-sm text-muted-foreground underline-offset-2 hover:underline">{alle ? 'Nur dieses Schuljahr' : 'Auch ältere Schuljahre'}</button>
        )}
        <Button onClick={() => setDialog({ lg: null })} className="gap-2"><Plus className="h-4 w-4" />Lerngruppe</Button>
      </div>

      {isLoading && !lerngruppen.length ? <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" /> : !sichtbar.length ? (
        <div className="rounded-2xl border border-dashed p-10 text-center">
          <p className="font-display text-xl font-bold">Leg deine erste Lerngruppe an</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">Eine Lerngruppe ist eine Klasse mit einem Fach, z. B. „9a · Deutsch“. Darin legst du deine Einheiten an und baust deine Stunden.</p>
          <Button onClick={() => setDialog({ lg: null })} className="mt-4 gap-2"><Plus className="h-4 w-4" />Lerngruppe anlegen</Button>
        </div>
      ) : (
        <div className="grid gap-4" style={{ gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))' }}>
          {sichtbar.map((lg) => (
            <LerngruppeKasten key={lg.id} lg={lg} farbe={getFachFarbe(lg.fach, faecher)} stundenJe={stundenJe} oeffnet={oeffnet}
              einheiten={unterrichtseinheiten.filter((u) => u.lerngruppe_id === lg.id).sort((a, b) => (a.reihenfolge ?? 100) - (b.reihenfolge ?? 100))}
              onOeffnen={oeffnen} onBearbeiten={() => setDialog({ lg })} />
          ))}
        </div>
      )}

      <KachelDialog open={!!dialog} onOpenChange={(o) => !o && setDialog(null)} kachel={dialog?.lg || null} faecher={faecher} busy={speichern.isPending}
        onSpeichern={(daten) => { speichern.mutate({ id: dialog?.lg?.id, ...daten }); setDialog(null); }} />
    </div>
  );
}
