import { checklistCatalog } from '../content/checklists';
import type { ChecklistCatalog, ChecklistSet, DailyChecklist } from '../types';

const millisecondsPerDay = 86400000;
const rotationStart = Date.UTC(2026, 11, 5) / millisecondsPerDay;

export function dateKey(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

export function isDateKey(value: unknown): value is string {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function snapshotChecklist(set: ChecklistSet, date: string, catalogVersion: number): DailyChecklist {
  return { date, catalogVersion, setId: set.id, items: set.items.map(item => ({ ...item })), completedItemIds: [] };
}

export function assignChecklist(date = new Date(), catalog: ChecklistCatalog = checklistCatalog): DailyChecklist {
  // UTC is used only to count local calendar dates, not elapsed local hours.
  const dayNumber = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / millisecondsPerDay;
  const count = catalog.sets.length;
  const set = catalog.sets[((dayNumber - rotationStart) % count + count) % count];
  if (!set) throw new Error('The checklist catalog must contain at least one set.');
  return snapshotChecklist(set, dateKey(date), catalog.version);
}

export function nextMidnight(date = new Date()): number {
  const midnight = new Date(date);
  midnight.setHours(24, 0, 0, 0);
  return midnight.getTime() - date.getTime();
}

export function formatDay(date: string): string {
  return new Date(`${date}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' });
}
