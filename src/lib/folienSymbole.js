import { BookOpen, PenLine, MessageSquare, Ear, Lightbulb, Clock, VolumeX, Search, FlaskConical, CheckCircle2, HelpCircle, Star } from 'lucide-react';
import { sozialPiktogramm } from '@/components/foliendesigner/SozialPiktogramm';
import { CI_TAETIGKEIT } from '@/lib/folienCI';

// Piktogramme für Arbeitsanweisungen (2026-10-21): einheitlich, damit Schüler sie wiedererkennen.
export const FOLIEN_SYMBOLE = [
  ['lesen', 'Lesen', BookOpen], ['schreiben', 'Schreiben', PenLine], ['sprechen', 'Sprechen', MessageSquare], ['zuhoeren', 'Zuhören', Ear],
  ['einzel', 'Einzelarbeit', sozialPiktogramm('einzel')], ['partner', 'Partnerarbeit', sozialPiktogramm('partner')],
  ['gruppe', 'Teamarbeit', sozialPiktogramm('gruppe')], ['plenum', 'Plenum', sozialPiktogramm('plenum')],
  ['praesentation', 'Präsentation', sozialPiktogramm('praesentation')], ['klasse', 'Klasse', sozialPiktogramm('klasse')],
  ['lehrervortrag', 'Lehrervortrag', sozialPiktogramm('lehrervortrag')],
  ['denken', 'Nachdenken', Lightbulb], ['recherche', CI_TAETIGKEIT.recherche.name, Search],
  ['experiment', CI_TAETIGKEIT.experiment.name, FlaskConical], ['zeit', 'Zeit', Clock], ['leise', 'Leise arbeiten', VolumeX],
  ['kontrolle', 'Kontrollieren', CheckCircle2], ['frage', 'Frage', HelpCircle], ['zusatz', 'Zusatzaufgabe', Star],
];
export const SYMBOL = Object.fromEntries(FOLIEN_SYMBOLE.map(([k, label, icon]) => [k, { label, icon }]));

// Freigabebedingung einer Phase: Wann geht es nach dieser Folie weiter? Überschreibt die Freigabe der Organisationsebene.
export const FREIGABE_BEDINGUNGEN = [
  ['lehrkraft', 'Lehrkraft gibt frei'], ['zeit', 'Nach Ablauf der Zeit'], ['alle_fertig', 'Wenn alle fertig sind'],
  ['anteil', 'Wenn ein Teil fertig ist'], ['geloest', 'Wenn richtig gelöst'], ['code', 'Mit Freischaltcode'],
];
export const FREIGABE_TEXT = Object.fromEntries(FREIGABE_BEDINGUNGEN);