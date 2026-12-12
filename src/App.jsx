import React, { Suspense } from 'react';
import lazyWithRetry from '@/lib/lazyWithRetry';
import { Toaster } from "@/components/ui/toaster"
import { Toaster as SonnerToaster } from "@/components/ui/sonner"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import { isSupabase } from '@/services/schueler/backend';
import SchuelerOnlyLayout from '@/components/schueler/SchuelerOnlyLayout';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import { RoleProvider } from '@/lib/RoleContext';
import ErrorBoundary from '@/components/ui/ErrorBoundary';

import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import ProtectedRoute from '@/lib/ProtectedRoute';
// Lehrer-/Admin-Bereich: Lazy Loading, damit der Schüler-Build (GitHub Pages)
// diesen Code beim ersten Öffnen NICHT mit herunterladen muss.
const AppLayout = lazyWithRetry(() => import('@/components/layout/AppLayout'));
const EinheitenListe = lazyWithRetry(() => import('@/pages/EinheitenListe'));
const Benutzerverwaltung = lazyWithRetry(() => import('@/pages/Personenverwaltung'));
const MoodleExport = lazyWithRetry(() => import('@/pages/MoodleExport'));
const Workspace = lazyWithRetry(() => import('@/pages/Workspace'));
const AdminSettings = lazyWithRetry(() => import('@/pages/AdminSettings'));
const EinheitCreateWizard = lazyWithRetry(() => import('@/pages/EinheitCreateWizard'));
const EinheitenCoach = lazyWithRetry(() => import('@/pages/EinheitenCoach'));
const ExportCenter = lazyWithRetry(() => import('@/pages/ExportCenter'));
const MBKConsole = lazyWithRetry(() => import('@/pages/MBKConsole'));
const ImportCenterRoute = lazyWithRetry(() => import('@/components/importcenter/ImportCenterRoute'));
const UnterrichtseinheitStruktur = lazyWithRetry(() => import('@/pages/UnterrichtseinheitStruktur'));
const StundenplanerVorschau = lazyWithRetry(() => import('@/pages/StundenplanerVorschau'));
const EinheitViewManager = lazyWithRetry(() => import('@/components/workspace/EinheitViewManager'));
const Aktivitaetengalerie = lazyWithRetry(() => import('@/pages/Aktivitaetengalerie'));
const Fachregister = lazyWithRetry(() => import('@/pages/Fachregister'));
const FachregisterEinheitDetail = lazyWithRetry(() => import('@/pages/FachregisterEinheitDetail'));
const FolienDesigner = lazyWithRetry(() => import('@/pages/FolienDesigner'));
const Praesentationsmodus = lazyWithRetry(() => import('@/pages/Praesentationsmodus'));
const PraesentationTafel = lazyWithRetry(() => import('@/pages/PraesentationTafel'));
const LiveMitmachen = lazyWithRetry(() => import('@/pages/LiveMitmachen'));
const UebungenBibliothek = lazyWithRetry(() => import('@/pages/UebungenBibliothek'));
const MeinUnterricht = lazyWithRetry(() => import('@/pages/MeinUnterricht'));
const StundenbauAssistent = lazyWithRetry(() => import('@/pages/StundenbauAssistent'));
const BasismoduleListe = lazyWithRetry(() => import('@/pages/BasismoduleListe'));
const StundenPlayerLehrer = lazyWithRetry(() => import('@/pages/StundenPlayerLehrer'));
const StundenEditor = lazyWithRetry(() => import('@/pages/StundenEditor'));
const UnterrichtsstundeDetail = lazyWithRetry(() => import('@/pages/UnterrichtsstundeDetail'));
const UnterrichtFachSeite = lazyWithRetry(() => import('@/pages/UnterrichtFachSeite'));
const BasismodulViewManager = lazyWithRetry(() => import('@/components/basismodule/BasismodulViewManager'));
const DocsLayout = lazyWithRetry(() => import('@/components/docs/DocsLayout'));
const DocsIndex = lazyWithRetry(() => import('@/pages/DocsIndex'));
const DocsAssistent = lazyWithRetry(() => import('@/pages/DocsAssistent'));
const DocViewer = lazyWithRetry(() => import('@/pages/DocViewer'));
import StudentArea from '@/pages/StudentArea';
import PoolzeitStart from '@/pages/schueler/PoolzeitStart';
import Lerntagebuch from '@/pages/schueler/Lerntagebuch';
import FachSeite from '@/pages/schueler/FachSeite';
import EinheitOnboarding from '@/pages/schueler/EinheitOnboarding';
import EinheitOnboardingQuiz from '@/pages/schueler/EinheitOnboardingQuiz';
import EinheitDashboard from '@/pages/schueler/EinheitDashboard';
import SupabaseLoginGate from '@/components/schueler/auth/SupabaseLoginGate';
import MoodleEinstieg from '@/pages/schueler/MoodleEinstieg';
import MoodleStunde from '@/pages/schueler/MoodleStunde';
import { hatGueltigeLtiSession, getLtiSession } from '@/lib/ltiSession';
import MoodleKeineEinheit from '@/components/schueler/MoodleKeineEinheit';
import { hasToken } from '@/services/AuthService';
import ExternesThemeGate from '@/components/schueler/ExternesThemeGate';
import RollenWeiche from '@/components/schueler/auth/RollenWeiche';

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  // ── Supabase-Build (GitHub Pages): NUR der Schülerbereich existiert. ──
  // Alle Lehrer-/Admin-Routen sind nicht registriert; jede andere URL
  // leitet auf /lernen um. Base44-Auth/-Layout werden komplett umgangen.
  if (isSupabase()) {
    return (
      <ErrorBoundary fallback="Die Schüler-App konnte nicht geladen werden.">
        <Routes>
          <Route element={<SchuelerOnlyLayout />}>
            <Route element={<SupabaseLoginGate />}>
              <Route path="/lernen" element={<StudentArea />} />
              <Route path="/lernen/poolzeit" element={<PoolzeitStart />} />
              <Route path="/lernen/lerntagebuch" element={<Lerntagebuch />} />
              <Route path="/lernen/fach" element={<FachSeite />} />
              <Route path="/lernen/einheit" element={<EinheitOnboarding />} />
              <Route path="/lernen/onboarding" element={<EinheitOnboardingQuiz />} />
              <Route path="/lernen/dashboard" element={<EinheitDashboard />} />
            </Route>
          </Route>
          <Route path="*" element={<Navigate to="/lernen" replace />} />
        </Routes>
      </ErrorBoundary>
    );
  }

  // ── Moodle-LTI-Einstieg (Etappe 1): Schüler kommen signiert aus Moodle,
  // OHNE Base44-Konto. Diese Route muss VOR jeder Auth-Prüfung gerendert
  // werden, sonst würden die Schüler zum Login umgeleitet.
  if (window.location.pathname.includes('/lernen/moodle')) {
    return <MoodleEinstieg />;
  }

  // ── Moodle-Schüler-Sitzung (Etappe 2): Schüler mit gültiger LTI-Sitzung,
  // aber OHNE Base44-Login, sehen AUSSCHLIESSLICH die verknüpfte Einheit
  // (Inhaltscontainer) — keine Übersicht, keine Poolzeit, kein Lerntagebuch.
  // Die Daten laufen über die geprüfte ltiApi (SchuelerDataService → ltiAdapter).
  if (!hasToken() && hatGueltigeLtiSession() && window.location.pathname.startsWith('/lernen')) {
    const ltiSession = getLtiSession() || {};
    const ltiEinheitId = ltiSession.einheit || '';
    const ltiStundeId = ltiSession.stunde || '';
    return (
      <ErrorBoundary fallback="Der Schülerbereich konnte nicht geladen werden.">
        <Routes>
          <Route element={<SchuelerOnlyLayout />}>
            <Route path="/lernen/stunde" element={<MoodleStunde />} />
            <Route path="/lernen/einheit" element={<EinheitOnboarding />} />
            <Route path="/lernen/onboarding" element={<EinheitOnboardingQuiz />} />
            <Route path="/lernen/dashboard" element={<EinheitDashboard />} />
          </Route>
          <Route
            path="*"
            element={
              ltiStundeId ? (
                <Navigate to={`/lernen/stunde?id=${ltiStundeId}`} replace />
              ) : ltiEinheitId ? (
                <Navigate to={`/lernen/einheit?id=${ltiEinheitId}`} replace />
              ) : (
                <MoodleKeineEinheit />
              )
            }
          />
        </Routes>
      </ErrorBoundary>
    );
  }

  // Show loading spinner while checking app public settings or auth
  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  // Handle authentication errors
  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      // Redirect to login automatically
      navigateToLogin();
      return null;
    }
  }

  // Render the main app
  return (
    <ErrorBoundary fallback="Die Navigation konnte nicht geladen werden.">
      <RollenWeiche>
      <Suspense
        fallback={
          <div className="fixed inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
          </div>
        }
      >
      <Routes>
        <Route element={<AppLayout />}>
          {/* Startseite = Einheiten-Arbeitsbereich (das eigentliche Dashboard) */}
          {/* Start: Mein Unterricht (2026-12-12). Die bisherige Startseite (Poolzeit-Einheiten) liegt unter /einheiten. */}
          <Route path="/" element={<ErrorBoundary fallback="Mein Unterricht konnte nicht geladen werden."><MeinUnterricht /></ErrorBoundary>} />
          <Route path="/einheiten" element={<ErrorBoundary fallback="Einheitenliste konnte nicht geladen werden."><EinheitenListe /></ErrorBoundary>} />
          <Route path="/einheiten/:id" element={<ErrorBoundary fallback="Einheitansicht konnte nicht geladen werden."><EinheitViewManager /></ErrorBoundary>} />
          <Route path="/unterricht" element={<ErrorBoundary fallback="Der Fach-Bereich konnte nicht geladen werden."><UnterrichtFachSeite /></ErrorBoundary>} />
          <Route path="/unterrichtseinheit/:id/struktur" element={<ErrorBoundary fallback="Die Struktur konnte nicht geladen werden."><UnterrichtseinheitStruktur /></ErrorBoundary>} />
          <Route path="/unterrichtseinheit/:id/stundenplaner" element={<ErrorBoundary fallback="Der Stundenplaner konnte nicht geladen werden."><StundenplanerVorschau /></ErrorBoundary>} />
          <Route path="/unterrichtsstunde/:id/start" element={<ErrorBoundary fallback="Die Stunde konnte nicht gestartet werden."><StundenPlayerLehrer /></ErrorBoundary>} />
          <Route path="/unterrichtsstunde/:id/stundenbau" element={<ErrorBoundary fallback="Der Stundenbau-Assistent konnte nicht geladen werden."><StundenbauAssistent /></ErrorBoundary>} />
          <Route path="/unterrichtsstunde/:id/editor" element={<ErrorBoundary fallback="Der Editor konnte nicht geladen werden."><StundenEditor /></ErrorBoundary>} />
          <Route path="/unterrichtsstunde/:id" element={<ErrorBoundary fallback="Unterrichtsstunde konnte nicht geladen werden."><UnterrichtsstundeDetail /></ErrorBoundary>} />
          <Route path="/aktivitaetengalerie" element={<ErrorBoundary fallback="Die Methodengalerie konnte nicht geladen werden."><Aktivitaetengalerie /></ErrorBoundary>} />
          <Route path="/fachregister" element={<ErrorBoundary fallback="Das Fachregister konnte nicht geladen werden."><Fachregister /></ErrorBoundary>} />
          <Route path="/fachregister/:id" element={<ErrorBoundary fallback="Die Einheit konnte nicht geladen werden."><FachregisterEinheitDetail /></ErrorBoundary>} />
          <Route path="/folien-designer" element={<ErrorBoundary fallback="Der Folien-Designer konnte nicht geladen werden."><FolienDesigner /></ErrorBoundary>} />
          <Route path="/praesentation" element={<ErrorBoundary fallback="Der Präsentationsmodus konnte nicht geladen werden."><Praesentationsmodus /></ErrorBoundary>} />
          <Route path="/praesentation/:id" element={<ErrorBoundary fallback="Die Tafel konnte nicht geladen werden."><PraesentationTafel /></ErrorBoundary>} />
          <Route path="/mitmachen" element={<ErrorBoundary fallback="Mitmachen konnte nicht geladen werden."><LiveMitmachen /></ErrorBoundary>} />
          <Route path="/uebungen" element={<ErrorBoundary fallback="Die Übungen konnten nicht geladen werden."><UebungenBibliothek /></ErrorBoundary>} />
          <Route path="/basismodule" element={<ErrorBoundary fallback="Basismodule konnte nicht geladen werden."><BasismoduleListe /></ErrorBoundary>} />
          <Route path="/basismodule/:id" element={<ErrorBoundary fallback="Basismodul konnte nicht geladen werden."><BasismodulViewManager /></ErrorBoundary>} />
          <Route path="/docs" element={<ErrorBoundary fallback="Dokumentation konnte nicht geladen werden."><DocsLayout /></ErrorBoundary>}>
            <Route index element={<DocsAssistent />} />
            <Route path="uebersicht" element={<DocsIndex />} />
            <Route path=":slug" element={<DocViewer />} />
          </Route>

          {/* Schülerbereich: Im Supabase-Modus durch Login-Gate geschützt,
              im Base44-Modus rendert das Gate transparent durch.
              ExternesThemeGate lädt das zentrale CSS aus dem GitHub-CSS-Connector. */}
          <Route element={<ExternesThemeGate />}>
            <Route element={<SupabaseLoginGate />}>
              <Route path="/lernen" element={<StudentArea />} />
              <Route path="/lernen/poolzeit" element={<PoolzeitStart />} />
              <Route path="/lernen/lerntagebuch" element={<Lerntagebuch />} />
              <Route path="/lernen/fach" element={<FachSeite />} />
              <Route path="/lernen/einheit" element={<EinheitOnboarding />} />
              <Route path="/lernen/onboarding" element={<EinheitOnboardingQuiz />} />
              <Route path="/lernen/dashboard" element={<EinheitDashboard />} />
              {/* Stunden-Player: auch für eingeloggte Lehrkräfte erreichbar
                  (Test des Moodle-Einstiegs aus dem eigenen Konto heraus). */}
              <Route path="/lernen/stunde" element={<MoodleStunde />} />
            </Route>
          </Route>
          
          
          {/* ✅ GESCHÜTZT: Admin-Bereich */}
          <Route
            path="/benutzerverwaltung"
            element={
              <ErrorBoundary fallback="Benutzerverwaltung konnte nicht geladen werden.">
                <ProtectedRoute
                  component={Benutzerverwaltung}
                  requiredPermission="kannBenutzerVerwalten"
                  redirectTo="/"
                />
              </ErrorBoundary>
            }
          />
          
          {/* ✅ GESCHÜTZT: Export mit Leseberechtigung */}
          <Route
            path="/moodle-export"
            element={
              <ErrorBoundary fallback="Moodle-Export konnte nicht geladen werden.">
                <ProtectedRoute
                  component={MoodleExport}
                  requiredPermission="kannExportLesen"
                  redirectTo="/"
                />
              </ErrorBoundary>
            }
          />
          
          <Route path="/workspace" element={<ErrorBoundary fallback="Workspace konnte nicht geladen werden."><Workspace /></ErrorBoundary>} />
          <Route path="/einheit/create" element={<ErrorBoundary fallback="Erstellungsassistent konnte nicht geladen werden."><EinheitCreateWizard /></ErrorBoundary>} />
          <Route path="/einheit/coach" element={<ErrorBoundary fallback="Einheiten-Coach konnte nicht geladen werden."><EinheitenCoach /></ErrorBoundary>} />
          <Route path="/einheit/export" element={<ErrorBoundary fallback="Export-Center konnte nicht geladen werden."><ExportCenter /></ErrorBoundary>} />
          {/* Phase G: Eigenständiges Export-Center auf Hauptmenü-Ebene */}
          <Route
            path="/export-center"
            element={
              <ErrorBoundary fallback="Export-Center konnte nicht geladen werden.">
                <ProtectedRoute
                  component={ExportCenter}
                  requiredPermission="kannExportBedienen"
                  redirectTo="/"
                />
              </ErrorBoundary>
            }
          />

          {/* Import-Center: Auftrags-Posteingang (Spiegel zum Export-Center) */}
          <Route
            path="/import-center"
            element={
              <ErrorBoundary fallback="Import-Center konnte nicht geladen werden.">
                <ImportCenterRoute />
              </ErrorBoundary>
            }
          />


          {/* Interne MBK-Konsole (Proof-of-Concept, Stufe 1: Architekt) */}
          <Route
            path="/mbk"
            element={
              <ErrorBoundary fallback="MBK-Konsole konnte nicht geladen werden.">
                <ProtectedRoute
                  component={MBKConsole}
                  requiredPermission="kannExportBedienen"
                  redirectTo="/"
                />
              </ErrorBoundary>
            }
          />
          
          {/* ✅ GESCHÜTZT: Admin-Einstellungen */}
          <Route
            path="/admin-settings"
            element={
              <ErrorBoundary fallback="Admin-Einstellungen konnte nicht geladen werden.">
                <ProtectedRoute
                  component={AdminSettings}
                  requiredPermission="kannBenutzerVerwalten"
                  redirectTo="/"
                />
              </ErrorBoundary>
            }
          />
        </Route>
        <Route path="*" element={<PageNotFound />} />
      </Routes>
      </Suspense>
      </RollenWeiche>
    </ErrorBoundary>
  );
};


function App() {

  return (
    <AuthProvider>
      <RoleProvider>
        <QueryClientProvider client={queryClientInstance}>
          {/* basename: auf Base44 ist BASE_URL "/" (kein Effekt); im GitHub-Pages-Build
              läuft die App unter /<repo>/ – Vite setzt BASE_URL entsprechend. */}
          <Router basename={import.meta.env.BASE_URL}>
            <AuthenticatedApp />
          </Router>
          <Toaster />
          {/* Sonner-Toasts: werden u. a. für Lock-/Bearbeitungs-Meldungen genutzt */}
          <SonnerToaster position="top-center" richColors closeButton />
        </QueryClientProvider>
      </RoleProvider>
    </AuthProvider>
  )
}

export default App