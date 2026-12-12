import React from 'react';
import { Link } from 'react-router-dom';
import { History } from 'lucide-react';
import { stundenDerEinheit, istLeereStunde } from '@/lib/stundeOeffnen';

const tag = (iso) => {
  if (!iso) return '';
  const d = new Date(/Z$|[+-]\d\d:?\d\d$/.test(iso) ? iso : `${iso}Z`);
  const tage = Math.floor((Date.now() - d.getTime()) / 86400000);
  return tage <= 0 ? 'heute' : tage === 1 ? 'gestern' : d.toLocaleDateString('de-DE', { weekday: 'long', day: 'numeric', month: 'numeric' });
};

/** Auf einer leeren Stunde (Etappe 6): die zuletzt bearbeiteten Stunden der Einheit, je ein Klick zum Weitermachen. */
export default function Weiterbearbeiten({ stunde }) {
  const [liste, setListe] = React.useState([]);
  React.useEffect(() => {
    if (!stunde.unterrichtseinheit_id) return;
    stundenDerEinheit(stunde.unterrichtseinheit_id).then((l) => {
      const nr = new Map(l.map((s, i) => [s.id, i + 1]));
      setListe(l.filter((s) => s.id !== stunde.id && !istLeereStunde(s))
        .sort((a, b) => String(b.updated_date).localeCompare(String(a.updated_date))).slice(0, 3)
        .map((s) => ({ ...s, nr: nr.get(s.id) })));
    }).catch(() => {});
  }, [stunde.id, stunde.unterrichtseinheit_id]);
  if (!liste.length) return null;
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm text-muted-foreground">
      <History className="h-4 w-4" /> Oder weiterbearbeiten:
      {liste.map((s) => (
        <Link key={s.id} to={`/unterrichtsstunde/${s.id}/stundenbau`} className="rounded-full border bg-card px-3 py-1 text-foreground hover:border-primary hover:text-primary">
          Stunde {s.nr} · {s.arbeitstitel || 'ohne Titel'} <span className="text-muted-foreground">({tag(s.updated_date)})</span>
        </Link>
      ))}
    </div>
  );
}
