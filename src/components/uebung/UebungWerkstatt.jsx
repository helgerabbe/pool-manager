import React from 'react';
import { toast } from 'sonner';
import { Loader2, Wand2, X, Users, User, Library, CornerDownLeft, AlertTriangle, Plus, Trash2, PlayCircle, Save } from 'lucide-react';
import { base44 } from '@/api/base44Client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { bauplanEntwerfen, seiteBauen, seiteAendern, seiteReparieren, aenderungsArt, wasIchWeiss } from '@/lib/kiUebung';
import { ROLLEN_VORSCHLAEGE } from '@/lib/regieFolien';
import { FRIST_TEXT } from '@/lib/speicherfristen';
import useErgebnisMelden from '@/hooks/useErgebnisMelden';
import UebungRahmen from './UebungRahmen';
import ErgebnisCockpit from './ErgebnisCockpit';

const MAX_VERSIONEN = 15;
const ART_TEXT = { inhalt: 'Inhalt', struktur: 'Struktur', layout: 'Layout' };
const ART_HILFE = { inhalt: 'andere Zahlen oder Texte, Aufgaben streichen oder ergänzen', struktur: 'leichter oder schwerer, Reihenfolge, Element weg oder dazu', layout: 'Farben und Aussehen' };
const SEITEN_ART = { einstieg: 'Einstieg', arbeit: 'Arbeit', abschluss: 'Abschluss' };

/**
 * Übungswerkstatt (Etappe 5, Konzept „Übungen und Pakete“): Der Assistent sagt, was er weiß, die Lehrkraft beschreibt,
 * der Assistent baut Bauplan und HTML je Seite. Ändern nach Struktur, Layout oder Inhalt; jede Änderung ist eine Version.
 * Aufgaben lassen sich direkt in der Liste ändern (kein Neubau). Testlauf schreibt ein Ergebnis (art 'test') ins Cockpit.
 * props: uebungId | kontext, vorgabe { art: 'uebung'|'team', wunsch, team }, stundeId, onUebernehmen(uebung), onSchliessen
 */
export default function UebungWerkstatt({ uebungId, kontext = {}, vorgabe = {}, stundeId, onUebernehmen, onSchliessen }) {
  const [u, setU] = React.useState(null);
  const [laedt, setLaedt] = React.useState(!!uebungId);
  const [arbeit, setArbeit] = React.useState('');
  const [seiteNr, setSeiteNr] = React.useState(0);
  const [reiter, setReiter] = React.useState('aufgaben');
  const [neustart, setNeustart] = React.useState(0);
  const [fehler, setFehler] = React.useState('');
  const [test, setTest] = React.useState(false);
  const geprueft = React.useRef(false);
  const [ich, setIch] = React.useState(null);
  React.useEffect(() => { base44.auth.me().then(setIch).catch(() => {}); }, []);

  React.useEffect(() => {
    if (!uebungId) return;
    base44.entities.Uebung.get(uebungId).then(setU).catch(() => toast.error('Die Übung konnte nicht geladen werden.')).finally(() => setLaedt(false));
  }, [uebungId]);

  const seiten = u?.seiten || [];
  const seite = seiten[Math.min(seiteNr, Math.max(seiten.length - 1, 0))];
  // Ohne Stunde („Übung oder Material bauen“) fragt die Werkstatt Fach, Jahrgang und Thema selbst ab.
  const [frei, setFrei] = React.useState({ fach: '', jahrgang: '', thema: '' });
  const ohneStunde = !kontext.fach && !kontext.thema;
  const kontextVoll = { ...(ohneStunde ? Object.fromEntries(Object.entries(frei).filter(([, v]) => v)) : {}), ...(u?.kontext || {}), ...Object.fromEntries(Object.entries(kontext).filter(([, v]) => v)) };

  // Kopie oder Original? Einmal je Sitzung, wenn die Übung schon in anderen Stunden steckt.
  const vorAenderung = async () => {
    if (geprueft.current || !u) return u;
    geprueft.current = true;
    const andere = (u.verwendet_in || []).filter((x) => x !== stundeId);
    if (!andere.length) return u;
    if (!window.confirm(`Diese Übung wird schon in ${andere.length} anderen Stunde${andere.length === 1 ? '' : 'n'} benutzt.\n\nOK = Kopie anlegen und nur die Kopie ändern\nAbbrechen = Original ändern (gilt überall)`)) return u;
    const { id: _id, created_date: _c, updated_date: _u2, created_by: _cb, created_by_id: _cbi, ...rest } = u;
    const kopie = await base44.entities.Uebung.create({ ...rest, titel: `${u.titel} (Kopie)`, ort: 'entwurf', verwendet_in: stundeId ? [stundeId] : [], versionen: [] });
    if (stundeId) await base44.entities.Uebung.update(u.id, { verwendet_in: (u.verwendet_in || []).filter((x) => x !== stundeId) });
    setU(kopie);
    onUebernehmen?.(kopie, { still: true });
    toast.info('Kopie angelegt. Du änderst jetzt die Kopie.');
    return kopie;
  };

  // Neue Seiten sichern; der alte Stand geht als Version in die Liste („vor: …“ = Stand vor dieser Änderung).
  const sichern = async (neueSeiten, anlass, extra = {}) => {
    const basis = await vorAenderung();
    const versionen = [{ nr: (basis.versionen?.[0]?.nr || 0) + 1, am: new Date().toISOString(), anlass: `vor: ${anlass}`, seiten: basis.seiten }, ...(basis.versionen || [])].slice(0, MAX_VERSIONEN);
    const neu = await base44.entities.Uebung.update(basis.id, { seiten: neueSeiten, versionen, ...extra });
    setU({ ...basis, ...neu, seiten: neueSeiten, versionen, ...extra });
    setNeustart((n) => n + 1); setFehler('');
  };

  // ── Neu bauen ────────────────────────────────────────────────────────
  const [art, setArt] = React.useState(vorgabe.art || 'uebung');
  const [wunsch, setWunsch] = React.useState(vorgabe.wunsch || '');
  const [team, setTeam] = React.useState({ gruppen: 4, verteilung: 'gruppe', rollen: ['Zeitwächter', 'Schreiber', 'Sprecher'], einstieg: true, abschluss: true, ...(vorgabe.team || {}) });

  const bauen = async () => {
    setArbeit('Der Assistent entwirft den Bauplan …');
    try {
      const plan = await bauplanEntwerfen(kontextVoll, wunsch, art === 'team' ? team : null);
      let fertig = 0;
      setArbeit(`Bauplan steht: ${plan.seiten.length} Seite${plan.seiten.length === 1 ? '' : 'n'}. Die Seiten werden gebaut …`);
      const gebaut = await Promise.all(plan.seiten.map(async (s) => {
        const html = await seiteBauen(kontextVoll, s).catch(() => '');
        fertig += 1; setArbeit(`Seite ${fertig} von ${plan.seiten.length} ist gebaut …`);
        return { ...s, html };
      }));
      const neu = await base44.entities.Uebung.create({
        titel: plan.titel, beschreibung: plan.beschreibung, art, verteilung: art === 'team' ? team.verteilung : 'alle',
        fach: kontextVoll.fach || '', jahrgangsstufe: String(kontextVoll.jahrgang || ''), kontext: kontextVoll, quelle: kontextVoll.quelle || '',
        seiten: gebaut, versionen: [], ort: 'entwurf', verwendet_in: stundeId ? [stundeId] : [],
        gespraech: [{ role: 'user', content: wunsch || '(Vorschlag)' }, { role: 'assistant', content: `Entwurf gebaut: ${plan.beschreibung}` }],
      });
      setU(neu); setSeiteNr(0); geprueft.current = true;
      if (stundeId) onUebernehmen?.(neu, { still: true });
      toast.success('Der Entwurf steht. Schau ihn dir an und sag, was anders werden soll.');
    } catch {
      toast.error('Der Assistent konnte die Übung nicht bauen. Bitte noch einmal versuchen.');
    } finally { setArbeit(''); }
  };

  // ── Ändern im Gespräch ───────────────────────────────────────────────
  const [aenderung, setAenderung] = React.useState('');
  const [aArt, setAArt] = React.useState(null);
  const aendern = async () => {
    const text = aenderung.trim();
    if (!text || !seite) return;
    const welche = aArt || aenderungsArt(text);
    setArbeit(welche === 'inhalt' ? 'Der Assistent ändert die Aufgaben …' : 'Der Assistent baut die Seite neu …');
    try {
      const neu = await seiteAendern(kontextVoll, seite, text, welche);
      const gespraech = [...(u.gespraech || []), { role: 'user', content: `${seite.name}: ${text}` }, { role: 'assistant', content: `${ART_TEXT[welche]} geändert.` }].slice(-30);
      await sichern(seiten.map((s) => (s.id === seite.id ? neu : s)), `${ART_TEXT[welche]}: ${text.slice(0, 60)}`, { gespraech });
      setAenderung(''); setAArt(null);
      toast.success(`${ART_TEXT[welche]} geändert. Die vorige Fassung liegt in den Versionen.`);
    } catch { toast.error('Das hat nicht geklappt. Bitte noch einmal versuchen.'); } finally { setArbeit(''); }
  };
  const reparieren = async () => {
    setArbeit('Der Assistent repariert die Seite …');
    try { const neu = await seiteReparieren(kontextVoll, seite, fehler); await sichern(seiten.map((s) => (s.id === seite.id ? neu : s)), 'Fehler repariert'); }
    catch { toast.error('Die Reparatur hat nicht geklappt.'); } finally { setArbeit(''); }
  };
  const versionHolen = async (v) => {
    if (!window.confirm(`Version ${v.nr} („${v.anlass}“) wiederherstellen? Der jetzige Stand bleibt als Version erhalten.`)) return;
    await sichern(v.seiten, `zurück zu Version ${v.nr}`);
  };

  // ── Aufgaben direkt bearbeiten (Inhalt als Daten, kein Neubau) ────────
  const [entwurf, setEntwurf] = React.useState(null);
  React.useEffect(() => { setEntwurf(null); }, [seite?.id, u?.updated_date]);
  const aufgaben = entwurf ?? seite?.inhalt?.aufgaben ?? [];
  const setzeAufgabe = (i, k, w) => setEntwurf(aufgaben.map((a, j) => (j === i ? { ...a, [k]: w } : a)));
  const aufgabenSichern = async () => {
    const inhalt = { ...(seite.inhalt || {}), aufgaben: aufgaben.map((a, i) => ({ ...a, id: a.id || `a${i + 1}` })) };
    await sichern(seiten.map((s) => (s.id === seite.id ? { ...s, inhalt } : s)), 'Aufgaben bearbeitet');
    toast.success('Aufgaben gespeichert. Die Seite liest sie neu ein, ohne Neubau.');
  };

  // ── Testlauf: die Lehrkraft spielt Schüler, das Ergebnis landet im Cockpit ──
  const testKopf = { uebung_id: u?.id, seite_id: seite?.id, stunde_id: stundeId || '', lehrer_email: ich?.email || '', schueler_name: 'Testlauf', gruppe: seite?.fuer || '', art: 'test' };
  const melden = useErgebnisMelden(testKopf, { onFehler: setFehler, aktiv: test && !!u });
  const ereignis = (n) => (test ? melden(n) : n.typ === 'fehler' && setFehler(n.text));

  const inBibliothek = async () => {
    await base44.entities.Uebung.update(u.id, { ort: 'bibliothek' });
    setU({ ...u, ort: 'bibliothek' });
    toast.success('Die Übung liegt jetzt in der Bibliothek.');
  };

  return (
    <div className="fixed inset-0 z-50 flex bg-black/40 p-4">
      <div className="mx-auto flex h-full w-full max-w-[1400px] flex-col overflow-hidden rounded-2xl bg-background shadow-2xl">
        {/* Kopf */}
        <div className="flex items-center gap-3 border-b px-5 py-3">
          <Wand2 className="h-5 w-5 text-primary" />
          {u ? <Input value={u.titel || ''} onChange={(e) => setU({ ...u, titel: e.target.value })} onBlur={() => base44.entities.Uebung.update(u.id, { titel: u.titel })} className="h-9 max-w-md font-display font-bold" />
            : <span className="font-display text-lg font-bold">Übung bauen</span>}
          {u && <span className="rounded-full border px-2.5 py-0.5 text-xs text-muted-foreground">{u.art === 'team' ? `Teamarbeit · je ${u.verteilung === 'rolle' ? 'Rolle' : 'Gruppe'}` : 'Übung am Gerät'} · {u.ort === 'bibliothek' ? 'in der Bibliothek' : 'Entwurf'}</span>}
          <div className="ml-auto flex items-center gap-2">
            {u?.versionen?.length > 0 && (
              <select onChange={(e) => { const v = u.versionen.find((x) => String(x.nr) === e.target.value); if (v) versionHolen(v); e.target.value = ''; }} defaultValue="" className="h-9 rounded-md border bg-background px-2 text-xs" title="Frühere Fassungen">
                <option value="" disabled>Versionen ({u.versionen.length})</option>
                {u.versionen.map((v) => <option key={v.nr} value={v.nr}>{`Version ${v.nr}: ${v.anlass}`}</option>)}
              </select>
            )}
            {u && u.ort !== 'bibliothek' && <Button size="sm" variant="outline" onClick={inBibliothek} className="gap-1"><Library className="h-4 w-4" />In die Bibliothek legen</Button>}
            {u && onUebernehmen && <Button size="sm" onClick={() => { onUebernehmen(u); onSchliessen(); }} className="gap-1"><CornerDownLeft className="h-4 w-4" />In die Stunde übernehmen</Button>}
            <button onClick={onSchliessen} title="Schließen" className="rounded p-1.5 text-muted-foreground hover:bg-muted"><X className="h-5 w-5" /></button>
          </div>
        </div>

        {laedt ? <div className="flex flex-1 items-center justify-center"><Loader2 className="h-6 w-6 animate-spin" /></div> : !u ? (
          /* ── Start: beschreiben ── */
          <div className="mx-auto w-full max-w-2xl flex-1 space-y-4 overflow-y-auto p-6">
            {ohneStunde && (
              <div className="grid grid-cols-[1fr_6rem_2fr] gap-2">
                <Input value={frei.fach} onChange={(e) => setFrei({ ...frei, fach: e.target.value })} placeholder="Fach" />
                <Input value={frei.jahrgang} onChange={(e) => setFrei({ ...frei, jahrgang: e.target.value })} placeholder="Jahrgang" />
                <Input value={frei.thema} onChange={(e) => setFrei({ ...frei, thema: e.target.value })} placeholder="Thema, z. B. Prozentrechnung" />
              </div>
            )}
            <p className="rounded-xl bg-muted/60 p-3 text-sm">{wasIchWeiss(kontextVoll)} Beschreib, was die Übung können soll. Ich baue dann einen Entwurf, den du so oft überarbeiten lassen kannst, wie du willst.</p>
            <div className="flex w-fit rounded-lg border p-0.5 text-sm">
              {[['uebung', 'Übung für alle', User], ['team', 'Teamarbeit (Seiten je Gruppe oder Rolle)', Users]].map(([k, l, Icon]) => (
                <button key={k} onClick={() => setArt(k)} className={`flex items-center gap-1.5 rounded-md px-3 py-1.5 ${art === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}><Icon className="h-4 w-4" />{l}</button>
              ))}
            </div>
            <Textarea rows={4} value={wunsch} onChange={(e) => setWunsch(e.target.value)} placeholder={art === 'team' ? 'z. B. „Gruppenpuzzle zu den vier Prozentaufgaben: jede Gruppe wird Experte für einen Aufgabentyp und erklärt ihn danach den anderen“' : 'z. B. „Zehn Aufgaben zum Prozentwert, erst leicht, dann schwerer, mit Tipps“'} />
            {art === 'team' && (
              <div className="space-y-3 rounded-xl border p-3 text-sm">
                <div className="flex flex-wrap items-center gap-3">
                  <div className="flex rounded-lg border p-0.5 text-xs">
                    {[['gruppe', 'je Gruppe'], ['rolle', 'je Rolle']].map(([k, l]) => <button key={k} onClick={() => setTeam({ ...team, verteilung: k })} className={`rounded-md px-2.5 py-1 ${team.verteilung === k ? 'bg-primary text-primary-foreground' : 'text-muted-foreground'}`}>{l}</button>)}
                  </div>
                  {team.verteilung === 'gruppe' && <label className="flex items-center gap-1 text-xs text-muted-foreground"><Input type="number" min={2} max={8} value={team.gruppen} onChange={(e) => setTeam({ ...team, gruppen: Math.max(2, Math.min(8, Number(e.target.value) || 2)) })} className="h-8 w-16" />Gruppen</label>}
                  <label className="flex items-center gap-1.5 text-xs"><input type="checkbox" checked={team.einstieg} onChange={(e) => setTeam({ ...team, einstieg: e.target.checked })} />Einstiegsseite für alle</label>
                  <label className="flex items-center gap-1.5 text-xs"><input type="checkbox" checked={team.abschluss} onChange={(e) => setTeam({ ...team, abschluss: e.target.checked })} />Gemeinsame Abschlussseite</label>
                </div>
                {team.verteilung === 'rolle' && (
                  <div className="flex flex-wrap gap-1">
                    {ROLLEN_VORSCHLAEGE.map((r) => { const an = team.rollen.includes(r); return <button key={r} onClick={() => setTeam({ ...team, rollen: an ? team.rollen.filter((x) => x !== r) : [...team.rollen, r] })} className={`rounded-full border px-2.5 py-1 text-xs ${an ? 'border-primary bg-primary/10 text-primary' : 'text-muted-foreground'}`}>{r}</button>; })}
                  </div>
                )}
              </div>
            )}
            <Button onClick={bauen} disabled={!!arbeit} className="gap-2">{arbeit ? <Loader2 className="h-4 w-4 animate-spin" /> : <Wand2 className="h-4 w-4" />}Entwurf bauen</Button>
            {arbeit && <p className="text-sm text-muted-foreground">{arbeit} {art === 'team' ? 'Eine Teamarbeit mit mehreren Seiten dauert zwei bis drei Minuten.' : 'Das dauert etwa eine Minute.'}</p>}
          </div>
        ) : (
          /* ── Bauen und ändern ── */
          <div className="flex min-h-0 flex-1">
            <div className="flex min-w-0 flex-1 flex-col gap-2 p-4">
              <div className="flex flex-wrap items-center gap-1.5">
                {seiten.map((s, i) => (
                  <button key={s.id} onClick={() => { setSeiteNr(i); setFehler(''); }} className={`rounded-full border px-3 py-1 text-xs ${i === seiteNr ? 'border-primary bg-primary text-primary-foreground' : 'text-muted-foreground hover:bg-muted'}`}>
                    {s.name || `Seite ${i + 1}`}{s.art !== 'arbeit' ? ` · ${SEITEN_ART[s.art]}` : ''}
                  </button>
                ))}
                <label className={`ml-auto flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1 text-xs ${test ? 'border-emerald-500 bg-emerald-50 text-emerald-800' : 'text-muted-foreground'}`} title="Du spielst Schüler; dein Ergebnis erscheint im Cockpit und wird am nächsten Morgen gelöscht.">
                  <input type="checkbox" checked={test} onChange={(e) => { setTest(e.target.checked); setNeustart((n) => n + 1); if (e.target.checked) setReiter('ergebnisse'); }} /><PlayCircle className="h-3.5 w-3.5" />Testlauf
                </label>
              </div>
              {fehler && (
                <div className="flex items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
                  <AlertTriangle className="h-4 w-4 shrink-0" /><span className="min-w-0 flex-1 truncate">Die Seite meldet einen Fehler: {fehler}</span>
                  <Button size="sm" variant="outline" className="h-7 text-xs" disabled={!!arbeit} onClick={reparieren}>Reparieren lassen</Button>
                </div>
              )}
              <div className="relative min-h-0 flex-1">
                <UebungRahmen seite={seite} neustart={neustart} schueler={{ name: test ? 'Testlauf' : 'Vorschau', gruppe: seite?.fuer || '' }} onEreignis={ereignis} />
                {arbeit && <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-background/70 text-sm"><Loader2 className="mr-2 h-4 w-4 animate-spin" />{arbeit}</div>}
              </div>
            </div>

            <aside className="flex w-[26rem] shrink-0 flex-col border-l">
              <div className="flex border-b text-xs">
                {[['aufgaben', 'Aufgaben'], ['aendern', 'Ändern'], ['bauplan', 'Bauplan'], ['ergebnisse', 'Ergebnisse']].map(([k, l]) => (
                  <button key={k} onClick={() => setReiter(k)} className={`flex-1 px-2 py-2.5 ${reiter === k ? 'border-b-2 border-primary font-semibold' : 'text-muted-foreground'}`}>{l}</button>
                ))}
              </div>
              <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
                {reiter === 'aufgaben' && (
                  <>
                    <p className="text-[11px] text-muted-foreground">Aufgaben und Lösungen direkt ändern. Die Seite liest sie neu ein, ohne Neubau.</p>
                    {aufgaben.map((a, i) => (
                      <div key={a.id || i} className="space-y-1 rounded-lg border p-2">
                        <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                          <span className="font-semibold">{i + 1}</span><span>{a.typ}</span>{a.niveau && <span>· {a.niveau}</span>}
                          <button onClick={() => setEntwurf(aufgaben.filter((_, j) => j !== i))} title="Aufgabe streichen" className="ml-auto rounded p-0.5 hover:text-destructive"><Trash2 className="h-3.5 w-3.5" /></button>
                        </div>
                        <Textarea rows={2} value={a.frage || ''} onChange={(e) => setzeAufgabe(i, 'frage', e.target.value)} className="text-sm" />
                        {Array.isArray(a.optionen) && a.optionen.length > 0 && typeof a.optionen[0] !== 'object' && (
                          <Input value={a.optionen.join(' | ')} onChange={(e) => setzeAufgabe(i, 'optionen', e.target.value.split('|').map((x) => x.trim()))} placeholder="Optionen, getrennt mit |" className="h-8 text-xs" />
                        )}
                        {a.typ !== 'zuordnen' && a.typ !== 'reihenfolge' && (
                          <Input value={Array.isArray(a.loesung) ? a.loesung.join(' | ') : a.loesung ?? ''} onChange={(e) => setzeAufgabe(i, 'loesung', e.target.value.split('|').map((x) => x.trim()))} placeholder={a.typ === 'luecken' ? 'Lösung je Lücke, getrennt mit |' : 'Lösung (mehrere erlaubte Antworten mit | trennen)'} className="h-8 text-xs" />
                        )}
                      </div>
                    ))}
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" className="gap-1" onClick={() => setEntwurf([...aufgaben, { id: `a${aufgaben.length + 1}${Date.now().toString(36).slice(-3)}`, typ: 'eingabe', frage: '', loesung: '' }])}><Plus className="h-4 w-4" />Aufgabe</Button>
                      <Button size="sm" className="gap-1" disabled={!entwurf || !!arbeit} onClick={aufgabenSichern}><Save className="h-4 w-4" />Speichern</Button>
                    </div>
                  </>
                )}
                {reiter === 'aendern' && (
                  <>
                    <p className="text-xs text-muted-foreground">Was soll an „{seite?.name}“ anders werden?</p>
                    <div className="space-y-1">
                      {Object.keys(ART_TEXT).map((k) => (
                        <button key={k} onClick={() => setAArt(k)} className={`block w-full rounded-lg border px-3 py-1.5 text-left text-xs ${(aArt || (aenderung && aenderungsArt(aenderung))) === k ? 'border-primary bg-primary/10' : 'hover:bg-muted'}`}>
                          <b>{ART_TEXT[k]}</b>: {ART_HILFE[k]}
                        </button>
                      ))}
                    </div>
                    <Textarea rows={3} value={aenderung} onChange={(e) => setAenderung(e.target.value)} placeholder="z. B. „Zwei leichtere Aufgaben am Anfang“ oder „Mach die Knöpfe grün“" />
                    <Button size="sm" onClick={aendern} disabled={!aenderung.trim() || !!arbeit} className="gap-1"><Wand2 className="h-4 w-4" />Ändern lassen</Button>
                    <div className="space-y-1 border-t pt-2">
                      {(u.gespraech || []).slice(-8).map((g, i) => <p key={i} className={`rounded px-2 py-1 text-xs ${g.role === 'user' ? 'bg-muted' : 'text-muted-foreground'}`}>{g.content}</p>)}
                    </div>
                  </>
                )}
                {reiter === 'bauplan' && (
                  <>
                    <p className="text-[11px] text-muted-foreground">Aus dem Bauplan baut der Assistent die Seite. Ändern geht über „Ändern“ (Struktur oder Layout).</p>
                    <div className="space-y-2 text-sm">
                      <p><b>Seite:</b> {seite?.name} ({SEITEN_ART[seite?.art] || 'Arbeit'}{seite?.fuer ? `, für ${seite.fuer}` : ''})</p>
                      <p><b>Struktur:</b> {seite?.struktur}</p>
                      <p><b>Layout:</b> {seite?.layout || 'Schul-Layout'}</p>
                      <p><b>Inhalt:</b> {(seite?.inhalt?.aufgaben || []).length} Aufgaben{seite?.inhalt?.einleitung ? ` · „${seite.inhalt.einleitung}“` : ''}</p>
                      {u.quelle && <p><b>Vorlage:</b> {u.quelle}</p>}
                      {u.verwendet_in?.length > 0 && <p className="text-xs text-muted-foreground">Verwendet in {u.verwendet_in.length} Stunde{u.verwendet_in.length === 1 ? '' : 'n'}.</p>}
                    </div>
                  </>
                )}
                {reiter === 'ergebnisse' && (
                  <>
                    <p className="text-[11px] text-muted-foreground">Speicherfristen: Übungsergebnisse {FRIST_TEXT.uebung}; Testlauf {FRIST_TEXT.test}. Schülerdaten gehen nicht an den Assistenten.</p>
                    <ErgebnisCockpit filter={{ uebung_id: u.id }} seiten={seiten} kompakt />
                  </>
                )}
              </div>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
