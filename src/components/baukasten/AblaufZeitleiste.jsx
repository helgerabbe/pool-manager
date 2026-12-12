import React from 'react';
import { DragDropContext, Draggable } from '@hello-pangea/dnd';
import { Plus } from 'lucide-react';
import BausteinZeile from './BausteinZeile';
import PhasenContainer from './PhasenContainer';
import { folieVerschieben, methodenFarben, neuePhase } from '@/lib/stundenbaukasten';

/**
 * Arbeitsfläche (2026-12-09): Phasen-Container untereinander, darin die Bausteine.
 * Bausteine lassen sich innerhalb und zwischen Phasen ziehen; Phasen sind benennbar,
 * verschiebbar und dürfen leer sein. Änderungen gehen als Patch { bausteine | phasenfolge } hinaus.
 */
export default function AblaufZeitleiste({ phasenfolge, bausteine, kopf, aktivId, fokusPhaseId, onPhaseFokus, onPatch, onLeerHinzu, onOeffnen, onAnsehen, onEntfernen, onFolieHinzu, onFolien, onBearbeiten, onTitel, onKategorie, onZustand, onAusarbeiten, arbeiten = [] }) {
  const farben = methodenFarben(bausteine);
  const inPhase = (pid) => bausteine.filter((b) => b.phase_id === pid);
  const nr = {};
  bausteine.forEach((b, i) => { nr[b.id] = i + 1; });

  const ende = ({ source, destination, type }) => {
    if (!destination) return;
    if (type === 'folie') {
      if (destination.droppableId !== source.droppableId || destination.index === source.index) return;
      const b = bausteine.find((x) => `folien:${x.id}` === source.droppableId);
      onFolien(b, folieVerschieben(b.folien, source.index, destination.index));
      return;
    }
    const von = source.droppableId.slice(6);
    const nach = destination.droppableId.slice(6);
    if (von === nach && source.index === destination.index) return;
    const listen = Object.fromEntries(phasenfolge.map((p) => [p.id, inPhase(p.id)]));
    const [x] = listen[von].splice(source.index, 1);
    listen[nach].splice(destination.index, 0, { ...x, phase_id: nach });
    onPatch({ bausteine: phasenfolge.flatMap((p) => listen[p.id]) });
  };

  const setzePhasen = (liste) => onPatch({ phasenfolge: liste });
  const tauschen = (i, j) => { const l = [...phasenfolge]; [l[i], l[j]] = [l[j], l[i]]; setzePhasen(l); };
  const aufloesen = (i) => {
    const p = phasenfolge[i];
    const drin = inPhase(p.id);
    if (drin.length && !window.confirm(`Phase „${p.name || `Phase ${i + 1}`}“ auflösen? Ihre ${drin.length} Baustein(e) rücken in die benachbarte Phase.`)) return;
    const ziel = phasenfolge[i - 1] || phasenfolge[i + 1];
    onPatch({ phasenfolge: phasenfolge.filter((x) => x.id !== p.id), bausteine: bausteine.map((b) => (b.phase_id === p.id ? { ...b, phase_id: ziel.id } : b)) });
  };
  const phaseEinfuegen = (i) => { const l = [...phasenfolge]; l.splice(i + 1, 0, neuePhase('')); setzePhasen(l); };

  return (
    <DragDropContext onDragEnd={ende}>
      <div className="space-y-1">
        {phasenfolge.map((p, i) => (
          <React.Fragment key={p.id}>
            <PhasenContainer phase={p} nr={i + 1} anzahl={phasenfolge.length} bausteine={inPhase(p.id)} fokussiert={fokusPhaseId === p.id} onFokus={onPhaseFokus ? () => onPhaseFokus(p.id) : undefined}
              onName={(name) => setzePhasen(phasenfolge.map((x) => (x.id === p.id ? { ...x, name } : x)))}
              onHoch={() => tauschen(i, i - 1)} onRunter={() => tauschen(i, i + 1)} onEntfernen={() => aufloesen(i)}
              onLeerHinzu={() => onLeerHinzu(p.id)}>
              {inPhase(p.id).map((b, j) => (
                <Draggable key={b.id} draggableId={b.id} index={j}>
                  {(d) => (
                    <div ref={d.innerRef} {...d.draggableProps}>
                      <BausteinZeile b={b} nr={nr[b.id]} kopf={kopf} griff={d.dragHandleProps} farbe={farben[b.id]} aktiv={b.id === aktivId}
                        onOeffnen={(n) => onOeffnen(b.id, n)} onAnsehen={onAnsehen ? (n) => onAnsehen(b.id, n) : undefined} onEntfernen={() => onEntfernen(b.id)}
                        onFolieHinzu={(f) => onFolieHinzu(b, f)} onFolien={(l) => onFolien(b, l)} onBearbeiten={(n) => onBearbeiten(b, n)}
                        onTitel={(titel) => onTitel(b, titel)} onZeit={(z) => onTitel(b, null, z)} onKategorie={(w) => onKategorie(b, w)} onZustand={(z) => onZustand(b, z)}
                        onAusarbeiten={onAusarbeiten ? () => onAusarbeiten(b.id) : null} arbeitet={arbeiten.includes(b.id)} />
                    </div>
                  )}
                </Draggable>
              ))}
            </PhasenContainer>
            <button onClick={() => phaseEinfuegen(i)} className="group flex w-full items-center gap-2 py-1 text-[11px] text-transparent hover:text-muted-foreground">
              <span className="h-px flex-1 group-hover:bg-border" /><Plus className="h-3 w-3" /> Phase hier einfügen<span className="h-px flex-1 group-hover:bg-border" />
            </button>
          </React.Fragment>
        ))}
      </div>
    </DragDropContext>
  );
}
