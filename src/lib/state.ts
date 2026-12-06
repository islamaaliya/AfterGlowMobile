import { moods } from '../content/wellbeing';
import { assignChecklist, dateKey, isDateKey } from './checklist';
import type { AppState, ChecklistItem, DailyChecklist, JournalEntry } from '../types';

export const maxEntryLength = 20000;
export function emptyState(): AppState {
  return { version: 2, persist: false, entries: [], day: dateKey(), mood: '', checklist: assignChecklist() };
}
export function currentDay(state: AppState, date = new Date()): AppState {
  return state.day === dateKey(date) ? state : { ...state, day: dateKey(date), mood: '', checklist: assignChecklist(date) };
}
function record(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null;
}
function entry(value: unknown): value is JournalEntry {
  return record(value) && typeof value.id === 'string' && typeof value.text === 'string' &&
    value.text.length <= maxEntryLength && typeof value.prompt === 'string' &&
    typeof value.at === 'string' && Number.isFinite(Date.parse(value.at));
}
function item(value: unknown): value is ChecklistItem {
  return record(value) && typeof value.id === 'string' && value.id.length > 0 &&
    typeof value.text === 'string' && value.text.trim().length > 0;
}
function checklist(value: unknown): value is DailyChecklist {
  if (!record(value) || !isDateKey(value.date) || typeof value.catalogVersion !== 'number' ||
    !Number.isInteger(value.catalogVersion) || value.catalogVersion < 1 ||
    typeof value.setId !== 'string' || !value.setId ||
    !Array.isArray(value.items) || value.items.length !== 4 || !value.items.every(item) ||
    !Array.isArray(value.completedItemIds)) return false;
  const ids = new Set(value.items.map(task => task.id));
  return ids.size === value.items.length &&
    value.completedItemIds.every(id => typeof id === 'string' && ids.has(id)) &&
    new Set(value.completedItemIds).size === value.completedItemIds.length;
}
export function isSavedState(value: unknown): value is AppState {
  return record(value) && value.version === 2 && value.persist === true &&
    isDateKey(value.day) && (value.mood === '' || moods.some(mood => mood.name === value.mood)) &&
    checklist(value.checklist) && value.checklist.date === value.day &&
    Array.isArray(value.entries) && value.entries.every(entry);
}
