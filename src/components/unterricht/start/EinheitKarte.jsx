import React from 'react';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { Folder, Loader2, ListTree, Users, Clock, Hammer, CalendarCheck, History } from 'lucide-react';
import { Menue, MenuePunkt } from '@/components/unterricht/start/StartMenue';
import AmpelZeile from '@/components/unterricht/start/AmpelZeile';

const Info = ({ icon: Icon, children }) => (
  <span className="flex items-center gap-1"><Icon className="h-3.5 w-3.5" />{children}</span>
);

/** Einheit auf der Startseite: Titel, zwei Ampeln (Fachhintergrund, Planung) und Eckdaten. */
export default function EinheitKarte({ ue, lg, stand, farbe, laedt, onOeffnen }) {
  const navigate = useNavigate();
  return (
    <div role="button" tabIndex={0} onClick={() => onOeffnen(ue)} onKeyDown={(e) => e.key === 'Enter' && onOeffnen(ue)}
      className="group cursor-pointer space-y-2.5 rounded-xl border bg-card p-3.5 transition hover:-translate-y-0.5 hover:shadow-md" title="Öffnen: eine neue Stunde in dieser Einheit bauen">
      <div className="flex items-start gap-2">
        {laedt ? <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-muted-foreground" /> : <Folder className="mt-0.5 h-4 w-4 shrink-0" style={{ color: farbe }} />}
        <span className="line-clamp-2 min-w-0 flex-1 font-semibold leading-snug">{ue.titel || 'Einheit ohne Titel'}</span>
        <Menue>
          <MenuePunkt icon={ListTree} onClick={() => navigate(`/unterrichtseinheit/${ue.id}/struktur`)}>Einheit planen</MenuePunkt>
          <MenuePunkt icon={Users} onClick={() => navigate(`/unterricht?lg=${lg.id}`)}>Stunden der Einheit</MenuePunkt>
        </Menue>
      </div>
      <div className="space-y-1.5">
        <AmpelZeile label="Fachlicher Hintergrund" stand={stand.fach} erklaerung="Rot: nichts hinterlegt · Gelb: Material da, noch nicht ausgearbeitet · Grün: weitgehend vollständig" />
        <AmpelZeile label="Einheitenplanung" stand={stand.planung} erklaerung="Rot: noch nicht geplant · Gelb: begonnen, noch unvollständig · Grün: Verlauf der ganzen Einheit steht" />
      </div>
      <div className="flex flex-wrap gap-x-3 gap-y-1 border-t pt-2 text-xs text-muted-foreground">
        <Info icon={Clock}>{stand.umfang ? `ca. ${stand.umfang} Std.` : 'Umfang offen'}</Info>
        <Info icon={Hammer}>{stand.gebaut} gebaut</Info>
        <Info icon={CalendarCheck}>{stand.gehalten} gehalten</Info>
        {stand.zuletzt && <Info icon={History}>zuletzt {format(new Date(stand.zuletzt), 'dd.MM.')}</Info>}
      </div>
    </div>
  );
}