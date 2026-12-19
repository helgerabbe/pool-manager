import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useInfiniteQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { base44 } from '@/api/base44Client';
import { useRBAC } from '@/hooks/useRBAC';
import { placematUebernehmen } from '@/lib/placematUebernahme';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from '@/components/ui/dialog';

export default function PlacematUebernehmenDialog({ folien }) {
  const [offen, setOffen] = React.useState(false);
  const [id, setId] = React.useState('');
  const { authUser } = useRBAC();
  const email = authUser?.email;
  const navigate = useNavigate();
  const qc = useQueryClient();
  const liste = useInfiniteQuery({
    queryKey: ['placemat-zielstunden', email], enabled: offen && !!email,
    initialPageParam: undefined,
    queryFn: ({ pageParam }) => base44.entities.Unterrichtsstunde.filter({ besitzer_email: email }, { sort: '-updated_date', limit: 50, cursor: pageParam }),
    getNextPageParam: (page) => page.has_more ? page.next_cursor : undefined,
  });
  const speichern = useMutation({ mutationFn: () => placematUebernehmen(id, email, folien), onSuccess: () => {
    qc.invalidateQueries({ queryKey: ['unterrichtsstunden', email] });
    qc.invalidateQueries({ queryKey: ['unterrichtsstunde', id] });
    toast.success('Placemat wurde als neue Phase übernommen.');
    navigate(`/unterrichtsstunde/${id}/stundenbau`);
  } });
  const stunden = liste.data?.pages.flatMap((seite) => seite.items) || [];
  const dialogSetzen = (wert) => {
    if (speichern.isPending) return;
    setOffen(wert);
    if (!wert) { setId(''); speichern.reset(); }
  };
  return <Dialog open={offen} onOpenChange={dialogSetzen}>
    <DialogTrigger asChild><Button type="button" size="sm" variant="outline" disabled={!email}>In meine Stunde übernehmen</Button></DialogTrigger>
    <DialogContent>
      <DialogTitle>In meine Stunde übernehmen</DialogTitle>
      <DialogDescription>Alle drei bearbeiteten Folien werden als neue Phase am Ende der Stunde eingefügt. Die Vorlage bleibt unverändert.</DialogDescription>
      {liste.isPending ? <p role="status">Stunden werden geladen …</p> : liste.isError && !stunden.length ? <Button variant="outline" onClick={() => liste.refetch()}>Stunden erneut laden</Button> : !stunden.length ? <p>Du hast noch keine eigene Unterrichtsstunde angelegt.</p> : <label className="grid gap-1 text-sm font-medium">Unterrichtsstunde
        <select className="min-w-0 rounded-md border border-input bg-background p-2 text-foreground" value={id} disabled={speichern.isPending} onChange={(e) => { setId(e.target.value); speichern.reset(); }}>
          <option value="">Stunde auswählen</option>
          {stunden.map((s) => <option key={s.id} value={s.id}>{[s.arbeitstitel, s.fach, s.jahrgangsstufe, s.datum].filter(Boolean).join(' · ')}</option>)}
        </select>
      </label>}
      {liste.hasNextPage && <Button variant="outline" disabled={liste.isFetchingNextPage || speichern.isPending} onClick={() => liste.fetchNextPage()}>{liste.isFetchingNextPage ? 'Wird geladen …' : 'Weitere Stunden laden'}</Button>}
      {speichern.isError && <p role="alert" className="text-sm text-destructive">{speichern.error?.message || 'Die Folien konnten nicht übernommen werden.'}</p>}
      <Button disabled={!id || speichern.isPending} onClick={() => speichern.mutate()}>{speichern.isPending ? 'Wird übernommen …' : 'Folien übernehmen'}</Button>
    </DialogContent>
  </Dialog>;
}