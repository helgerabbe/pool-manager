import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Puzzle, Users2, Shapes, MonitorPlay, BookOpen, Presentation, LifeBuoy, GraduationCap, Bug, Send, Inbox, Cpu, User, Settings, LogOut, ChevronDown } from 'lucide-react';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { useRBAC } from '@/hooks/useRBAC';
import { useImportCenterZugang } from '@/hooks/useImportCenterZugang';
import { logout } from '@/services/AuthService';
import ProblemMeldenDialog from '@/components/support/ProblemMeldenDialog';

const LOGO = 'https://media.base44.com/images/public/69cb7e99726da2a1d81bee50/84d10855a_image.png';

/**
 * Navigationsmenü hinter dem App-Symbol (Konzept „Benutzeroberfläche“): die Hauptsteuerung der App.
 * Alle Bereiche, die früher als Symbole in der Kopfleiste standen; ein Klick auf das Symbol öffnet das Menü.
 */
export default function Navigationsmenue({ einheit = null }) {
  const { permissions, realRolle } = useRBAC();
  const importZugang = useImportCenterZugang();
  const location = useLocation();
  const [offen, setOffen] = React.useState(false);
  const [problem, setProblem] = React.useState(false);
  React.useEffect(() => { setOffen(false); }, [location.pathname]);

  const gruppen = [
    [
      { to: '/', icon: Home, label: 'Mein Unterricht', aktiv: location.pathname === '/' },
      { to: '/uebungen', icon: Puzzle, label: 'Übungen und Material' },
      { to: '/einheiten', icon: Users2, label: 'Poolzeit', aktiv: location.pathname.startsWith('/einheiten') || location.pathname === '/workspace' },
    ],
    [
      permissions.kannBenutzerVerwalten && { to: '/aktivitaetengalerie', icon: Shapes, label: 'Methodengalerie' },
      { to: '/praesentation', icon: MonitorPlay, label: 'Präsentationsmodus' },
      { to: '/fachregister', icon: BookOpen, label: 'Fachregister' },
      { to: '/folien-designer', icon: Presentation, label: 'Folien-Designer' },
      { to: '/lernen', icon: GraduationCap, label: 'Schülerbereich' },
    ],
    [
      permissions.kannExportBedienen && { to: '/export-center', icon: Send, label: 'Export-Center' },
      importZugang.hatZugang && { to: '/import-center', icon: Inbox, label: 'Import-Center' },
      permissions.kannExportBedienen && { to: '/mbk', icon: Cpu, label: 'MBK – interne Builder-KI' },
      permissions.kannBenutzerVerwalten && { to: '/benutzerverwaltung', icon: User, label: 'Benutzerverwaltung' },
      permissions.kannBenutzerVerwalten && { to: '/admin-settings', icon: Settings, label: 'Einstellungen' },
    ],
    [
      { to: '/docs', icon: LifeBuoy, label: 'Hilfe und Assistent' },
      { aktion: () => { setOffen(false); setProblem(true); }, icon: Bug, label: 'Problem melden' },
      { aktion: () => logout(false), icon: LogOut, label: 'Abmelden', gefahr: true },
    ],
  ].map((g) => g.filter(Boolean)).filter((g) => g.length);

  const istAktiv = (e) => e.aktiv ?? (e.to && e.to !== '/' && location.pathname.startsWith(e.to));

  return (
    <>
      <Popover open={offen} onOpenChange={setOffen}>
        <PopoverTrigger asChild>
          <button title="Navigation" aria-label="Navigation öffnen" className={`flex shrink-0 items-center gap-1 rounded-lg p-0.5 pr-1.5 transition hover:bg-muted ${offen ? 'bg-muted' : ''}`}>
            <img src={LOGO} alt="" className="h-7 w-7 rounded-lg object-cover" />
            <ChevronDown className={`h-3.5 w-3.5 text-muted-foreground transition-transform ${offen ? 'rotate-180' : ''}`} />
          </button>
        </PopoverTrigger>
        <PopoverContent align="start" sideOffset={8} className="w-64 p-1.5">
          {gruppen.map((g, i) => (
            <div key={i} className={i ? 'mt-1 border-t pt-1' : ''}>
              {g.map((e) => {
                const Icon = e.icon;
                const klasse = `flex w-full items-center gap-2.5 rounded-md px-2.5 py-1.5 text-left text-sm transition ${istAktiv(e) ? 'bg-primary/10 font-semibold text-primary' : e.gefahr ? 'text-muted-foreground hover:bg-destructive/10 hover:text-destructive' : 'hover:bg-muted'}`;
                return e.to
                  ? <Link key={e.label} to={e.to} className={klasse}><Icon className="h-4 w-4 shrink-0" />{e.label}</Link>
                  : <button key={e.label} onClick={e.aktion} className={klasse}><Icon className="h-4 w-4 shrink-0" />{e.label}</button>;
              })}
            </div>
          ))}
          <p className="mt-1 border-t px-2.5 pt-1.5 text-[11px] text-muted-foreground">Angemeldet als {realRolle === 'Administrator' ? 'Admin' : realRolle}</p>
        </PopoverContent>
      </Popover>
      <ProblemMeldenDialog open={problem} onOpenChange={setProblem} einheit={einheit} />
    </>
  );
}
