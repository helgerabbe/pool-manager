// Laufzeit der Übungsseiten (2026-12-11, Etappe 5; Konzept „Die Schnittstelle“).
// Jede Seite ist frei gebautes HTML. Die App legt dieses Grundgerüst darum: Schul-Layout (CSS) und window.Uebung.
// Nachrichten (alle mit quelle: 'uebung'):
//   App → Seite:  { typ: 'start', schueler, inhalt, seite }   { typ: 'freigabe', schritt }
//   Seite → App:  { typ: 'bereit' } { typ: 'fortschritt', schritt, schritte } { typ: 'ergebnis', aufgabe, richtig, versuche, hilfe }
//                 { typ: 'fertig' } { typ: 'produkt', text } { typ: 'fehler', text }

export const LAUFZEIT_CSS = `
*{box-sizing:border-box}
html,body{margin:0;padding:0}
body{font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;background:#F7F5F0;color:#1F2A44;font-size:18px;line-height:1.45;padding:20px}
h1,h2,h3{margin:0 0 .5em;line-height:1.2}
h1{font-size:28px}h2{font-size:22px}
.karte{background:#fff;border:2px solid #E4E1DA;border-radius:16px;padding:18px 20px;margin:0 0 16px}
.aufgabe{background:#FDF6E3;border:2px solid #F2DFAE;border-left:6px solid #E0A526;border-radius:12px;padding:14px 18px;margin:0 0 14px}
.hinweis{background:#EEF3FB;border-radius:12px;padding:10px 14px;color:#2A4074;font-size:16px}
.knopf{display:inline-flex;align-items:center;gap:6px;background:#2A4074;color:#fff;border:0;border-radius:12px;padding:10px 18px;font-size:17px;font-weight:600;cursor:pointer}
.knopf:disabled{opacity:.4;cursor:default}
.knopf.leise{background:#fff;color:#2A4074;border:2px solid #2A4074}
.feld{font:inherit;border:2px solid #C9CED8;border-radius:10px;padding:8px 12px;background:#fff;min-width:120px}
textarea.feld{width:100%;min-height:110px}
.wahl{display:block;width:100%;text-align:left;background:#fff;border:2px solid #C9CED8;border-radius:12px;padding:10px 14px;margin:6px 0;font:inherit;cursor:pointer}
.wahl.gewaehlt{border-color:#2A4074;background:#EEF3FB}
.richtig{border-color:#2E8B57!important;background:#E3F3E8!important}
.falsch{border-color:#C0392B!important;background:#FBE5E2!important}
.rueckmeldung{margin-top:8px;font-weight:600}
.rueckmeldung.richtig{color:#1E6B40;background:none!important;border:0}
.rueckmeldung.falsch{color:#9B2C1F;background:none!important;border:0}
.fortschritt{height:10px;background:#E4E7EC;border-radius:6px;overflow:hidden;margin:0 0 16px}
.fortschritt>i{display:block;height:100%;background:#3E5C8A;transition:width .3s}
.zeile{display:flex;flex-wrap:wrap;gap:10px;align-items:center}
`;

// Läuft in der Seite (als Text eingebettet). Bewusst ES5-nah und ohne Abhängigkeiten.
export const LAUFZEIT_JS = `
(function(){
  var daten=null, wartende=[], freigabe=[], versuche={}, hilfen={};
  function senden(n){ n.quelle='uebung'; try{ parent.postMessage(n,'*'); }catch(e){} }
  window.addEventListener('message', function(e){
    var n=e.data||{}; if(n.quelle!=='uebung') return;
    if(n.typ==='start'){ daten={ schueler:n.schueler||{}, inhalt:n.inhalt||{aufgaben:[]}, seite:n.seite||{} }; var w=wartende; wartende=[]; w.forEach(function(f){ try{ f(daten); }catch(err){ senden({typ:'fehler', text:String(err&&err.message||err)}); } }); }
    if(n.typ==='freigabe'){ freigabe.forEach(function(f){ f(n.schritt); }); }
  });
  window.addEventListener('error', function(e){ senden({typ:'fehler', text:String(e.message||'Fehler')}); });
  function norm(t){ return String(t==null?'':t).trim().toLowerCase().replace(/\\s+/g,' ').replace(/,/g,'.').replace(/[€%]/g,'').trim(); }
  window.Uebung = {
    start: function(f){ if(daten){ f(daten); } else { wartende.push(f); } },
    fortschritt: function(schritt, schritte){ senden({typ:'fortschritt', schritt:schritt, schritte:schritte}); },
    ergebnis: function(id, richtig, extra){ versuche[id]=(versuche[id]||0)+1; senden({typ:'ergebnis', aufgabe:String(id), richtig:!!richtig, versuche:versuche[id], hilfe:!!hilfen[id] || !!(extra&&extra.hilfe)}); },
    hilfe: function(id){ hilfen[id]=true; },
    fertig: function(){ senden({typ:'fertig'}); },
    produkt: function(text){ senden({typ:'produkt', text:String(text||'')}); },
    beiFreigabe: function(f){ freigabe.push(f); },
    gleich: function(eingabe, loesung){
      var l=[].concat(loesung); var a=norm(eingabe);
      for(var i=0;i<l.length;i++){ var b=norm(l[i]); if(a===b) return true; var x=parseFloat(a), y=parseFloat(b); if(!isNaN(x)&&!isNaN(y)&&/^-?[\\d.]+$/.test(a)&&Math.abs(x-y)<1e-9) return true; }
      return false;
    },
    mischen: function(liste){ var l=liste.slice(); for(var i=l.length-1;i>0;i--){ var j=Math.floor(Math.random()*(i+1)); var t=l[i]; l[i]=l[j]; l[j]=t; } return l; }
  };
  senden({typ:'bereit'});
})();
`;

/** Vollständiges Dokument einer Seite: Grundgerüst + das frei gebaute HTML der Seite. */
export function seitenDokument(html) {
  return `<!doctype html><html lang="de"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${LAUFZEIT_CSS}</style><script>${LAUFZEIT_JS}</script></head><body>${html || '<p class="hinweis">Diese Seite ist noch nicht gebaut.</p>'}</body></html>`;
}

/** Beschreibung der Schnittstelle für den Assistenten, der das HTML baut. */
export const SCHNITTSTELLE_TEXT = `Die App stellt in der Seite window.Uebung bereit (nicht selbst definieren):
- Uebung.start(function(d){ ... }) – startet die Seite. d.inhalt = { einleitung, aufgaben: [{ id, typ, frage, optionen, paare, loesung, hilfe, niveau }] }, d.schueler = { name, gruppe, rolle, niveau }, d.seite = { name, art }. ALLE Aufgabentexte kommen aus d.inhalt; nichts davon fest ins HTML schreiben.
- Uebung.gleich(eingabe, loesung) – vergleicht tolerant (Groß/klein, Leerzeichen, Komma/Punkt, €/%); loesung darf eine Liste erlaubter Antworten sein.
- Uebung.ergebnis(aufgabe.id, richtig) – nach JEDER Prüfung einer Antwort melden (Versuche zählt die App).
- Uebung.hilfe(aufgabe.id) – melden, wenn eine Hilfe geöffnet wurde.
- Uebung.fortschritt(schritt, schritte) – bei jedem Schrittwechsel melden.
- Uebung.fertig() – wenn alles erledigt ist. Uebung.produkt(text) – für freie Texte, die abgegeben werden.
- Uebung.mischen(liste) – mischt eine Liste.
Fertige CSS-Klassen (Schul-Layout): .karte, .aufgabe (Aufgabenkasten), .hinweis, .knopf (.knopf.leise), .feld (input/textarea), .wahl (+ .gewaehlt), .richtig, .falsch, .rueckmeldung, .fortschritt>i (Balken, width per style), .zeile.
loesung ist immer eine Liste von Texten. Aufgabentypen in inhalt.aufgaben[].typ: auswahl (optionen; richtig ist loesung[0]), eingabe (Text oder Zahl; Uebung.gleich(eingabe, loesung) prüft gegen alle erlaubten Antworten), zuordnen (paare = [{links, rechts}] in richtiger Zuordnung; rechts gemischt anbieten), reihenfolge (optionen = richtige Reihenfolge; gemischt anbieten), luecken (frage mit ___ als Lücken; loesung[i] gilt für Lücke i), offen (freier Text, keine Prüfung; abgeben mit Uebung.produkt).`;
