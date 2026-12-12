import React from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import TutorialSlideshow from '@/components/onboarding/TutorialSlideshow';
import { cn } from '@/lib/utils';
import { useRBAC } from '@/hooks/useRBAC';
import { useSystemSettings } from '@/hooks/useSystemSettings';
import { ROLLEN } from '@/lib/rbac';
import WartungsBanner from '@/components/layout/WartungsBanner';
import WartungsSperre from '@/components/layout/WartungsSperre';
import { useQuery } from '@tanstack/react-query';
import { getAllEinheiten } from '@/services/EinheitenService';
import { usePresence } from '@/hooks/usePresence';
import { useRealtimeUpdates } from '@/hooks/useRealtimeUpdates';
import { useQueryClient } from '@tanstack/react-query';
import { handleRealtimeUpdate } from '@/utils/realtimeCacheManager';
import Navigationsmenue from '@/components/layout/Navigationsmenue';
import { KOPFLEISTE_ID } from '@/components/layout/Kopfleiste';

// Name des Bereichs, wenn die Seite selbst nichts in die Kopfleiste legt.
function bereichsName(pfad) {
  if (pfad === '/') return 'Mein Unterricht';
  if (pfad.startsWith('/uebungen')) return 'Übungen und Material';
  if (pfad.startsWith('/einheiten') || pfad === '/workspace') return 'Poolzeit';
  if (pfad.startsWith('/aktivitaetengalerie')) return 'Methodengalerie';
  if (pfad.startsWith('/praesentation')) return 'Präsentationsmodus';
  if (pfad.startsWith('/fachregister')) return 'Fachregister';
  if (pfad.startsWith('/folien-designer')) return 'Folien-Designer';
  if (pfad.startsWith('/docs')) return 'Hilfe und Assistent';
  if (pfad.startsWith('/export-center')) return 'Export-Center';
  if (pfad.startsWith('/import-center')) return 'Import-Center';
  if (pfad.startsWith('/mbk')) return 'MBK';
  if (pfad.startsWith('/benutzerverwaltung')) return 'Benutzerverwaltung';
  if (pfad.startsWith('/admin-settings')) return 'Einstellungen';
  if (pfad.startsWith('/unterricht')) return 'Mein Unterricht';
  return 'Mein Unterricht';
}

// ── Breadcrumb-Logik ─────────────────────────────────────────────────────────

// Liefert den aktuell aktiven Einheits-Datensatz, sofern wir uns auf einem
// Workspace-Pfad befinden (für die Header-Titel-Anzeige). Wir akzeptieren
// sowohl /workspace?einheit=… als auch /einheiten/:id und /einheit/…
function useActiveEinheit(location) {
  const urlParams = new URLSearchParams(location.search);
  const einheitFromQuery = urlParams.get('einheit');
  // /einheiten/:id  → letzten Pfad-Abschnitt nutzen
  const pathParts = location.pathname.split('/').filter(Boolean);
  const einheitFromPath =
    (pathParts[0] === 'einheiten' || pathParts[0] === 'basismodule') && pathParts[1] && pathParts[1] !== 'create'
      ? pathParts[1]
      : null;
  const einheitId = einheitFromQuery || einheitFromPath;

  const isWorkspace =
    location.pathname === '/workspace' ||
    location.pathname.startsWith('/einheiten/') ||
    location.pathname.startsWith('/einheit/') ||
    location.pathname.startsWith('/basismodule/');

  const { data: einheiten = [] } = useQuery({
    queryKey: ['einheiten'],
    queryFn: () => getAllEinheiten(),
    enabled: !!einheitId && isWorkspace,
  });

  if (!isWorkspace || !einheitId) return null;
  return einheiten.find((e) => e.id === einheitId) || null;
}

// ─────────────────────────────────────────────────────────────────────────────

function WorkspaceAwareContent({ location }) {
  const isFullScreen =
    location.pathname === '/workspace' ||
    location.pathname.startsWith('/lernen') ||
    location.pathname.startsWith('/einheiten/') ||
    location.pathname.endsWith('/stundenbau') ||
    (location.pathname.startsWith('/einheit/') && location.pathname !== '/einheit/create');

  if (isFullScreen) {
    return (
      <div className="h-full w-full overflow-hidden overflow-x-hidden">
        <Outlet />
      </div>
    );
  }

  return (
    <div className="h-full overflow-y-auto overflow-x-hidden">
      <div className="px-4 sm:px-6 lg:px-8 py-8 max-w-full">
        <Outlet />
      </div>
    </div>
  );
}

// Globaler Presence-Hook: läuft unabhängig von der aktuellen Seite
function GlobalPresenceHeartbeat() {
  usePresence('app');
  return null;
}

// Globaler SSE-Hook: baut beim Mount eine authentifizierte Echtzeit-Verbindung auf.
// Phase 2: Eingehende Payloads patchen direkt den React Query Cache → Zero-Latency-UI-Updates.
function GlobalRealtimeUpdates() {
  const queryClient = useQueryClient();
  useRealtimeUpdates((payload) => {
    handleRealtimeUpdate(queryClient, payload);
  });
  return null;
}

export default function AppLayout() {
  const location = useLocation();
  const { realRolle } = useRBAC();
  const { wartungsmodus } = useSystemSettings();
  const activeEinheit = useActiveEinheit(location);

  // Globaler Wartungsmodus: Nicht-Admins werden komplett ausgesperrt
  // (Vollbild-Sperre statt App). Admins behalten Zugriff, um die Wartung
  // durchzuführen und den Modus wieder zu deaktivieren.
  if (wartungsmodus && realRolle !== ROLLEN.ADMIN) {
    return <WartungsSperre />;
  }

  // Schüleransicht (/lernen): KEINE globale Top-Bar – die volle Höhe gehört
  // dem Cockpit. Stattdessen ein dezenter schwebender Button zum Verlassen
  // (Lehrkraft/Admin) bzw. Abmelden (Schüler).
  const istSchuelerAnsicht = location.pathname.startsWith('/lernen');

  return (
    <div className="h-[100dvh] w-full flex flex-col overflow-hidden overflow-x-hidden bg-background">
      <GlobalPresenceHeartbeat />
      <GlobalRealtimeUpdates />
      <TutorialSlideshow />
      <WartungsBanner />
      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {/* ──────────────────── GLOBALE TOP BAR (immer sichtbar) ──────────────────── */}
      {/* ═══════════════════════════════════════════════════════════════════════════ */}
      {!istSchuelerAnsicht && (
      <header className="shrink-0 bg-card/80 backdrop-blur-xl border-b border-border z-50">
        {/* Eine Kopfleiste (Konzept „Benutzeroberfläche“): links das App-Symbol mit dem Navigationsmenü,
            daneben legt die Seite ihren Pfad, ihre Schubladen-Knöpfe und Aktionen ab (Komponente Kopfleiste).
            Legt die Seite nichts ab, steht hier der Name des Bereichs bzw. der aktiven Poolzeit-Einheit. */}
        <div className="flex min-h-12 items-center gap-3 px-4 py-1.5 sm:px-6">
          <Navigationsmenue einheit={activeEinheit} />
          <div id={KOPFLEISTE_ID} className="peer flex min-w-0 flex-1 flex-wrap items-center gap-2 empty:hidden" />
          <div className="hidden min-w-0 flex-1 items-center peer-empty:flex">
            {activeEinheit ? (
              <h1 className="truncate text-lg font-extrabold tracking-tight text-red-800" title={activeEinheit.titel_der_einheit}>{activeEinheit.titel_der_einheit}</h1>
            ) : (
              <span className="truncate font-display text-base font-bold tracking-tight">{bereichsName(location.pathname)}</span>
            )}
          </div>
        </div>
      </header>
      )}

      {/* Main Content */}
      <main className="flex-1 overflow-hidden overflow-x-hidden min-h-0">
        <WorkspaceAwareContent location={location} />
      </main>
    </div>
  );
}