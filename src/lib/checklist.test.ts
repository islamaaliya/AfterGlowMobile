import { afterEach, expect, it, vi } from 'vitest';
import { checklistCatalog } from '../content/checklists';
import { assignChecklist, dateKey, nextMidnight } from './checklist';
import { currentDay, emptyState } from './state';

afterEach(() => vi.unstubAllEnvs());

it('rotates seven four-item sets, stays stable throughout a day and repeats after a week', () => {
  const assignments = Array.from({ length: 8 }, (_, day) => assignChecklist(new Date(2026, 11, 5 + day, 12)));
  expect(new Set(assignments.slice(0, 7).map(checklist => checklist.setId)).size).toBe(7);
  expect(assignments.every(checklist => checklist.items.length === 4)).toBe(true);
  expect(assignments[0].setId).toBe(assignments[7].setId);
  expect(assignChecklist(new Date(2026, 11, 5, 0))).toEqual(assignChecklist(new Date(2026, 11, 5, 23, 59)));
});

it('keeps a completed snapshot for today and adopts the current catalog on the next date', () => {
  const date = new Date(2026, 11, 5, 12);
  const catalog = structuredClone(checklistCatalog);
  const assigned = assignChecklist(date, catalog);
  const originalText = assigned.items[0].text;
  catalog.sets[0].items[0].text = 'Updated suggestion';
  expect(assigned.items[0].text).toBe(originalText);
  const state = {
    ...emptyState(), day: dateKey(date), mood: 'Low' as const,
    entries: [{ id: 'entry', at: date.toISOString(), prompt: 'Prompt', text: 'Journal' }],
    checklist: { ...assigned, catalogVersion: 99, completedItemIds: [assigned.items[0].id] },
  };
  expect(currentDay(state, new Date(2026, 11, 5, 23))).toBe(state);
  const tomorrow = currentDay(state, new Date(2026, 11, 6));
  expect(tomorrow.checklist).toEqual(assignChecklist(new Date(2026, 11, 6)));
  expect(tomorrow.mood).toBe('');
  expect(tomorrow.entries).toEqual(state.entries);
});

it.each([
  [2026, 2, 8, 23],
  [2026, 10, 1, 25],
])('rotates by calendar dates across daylight-saving changes', (year, month, day, hours) => {
  vi.stubEnv('TZ', 'America/New_York');
  const today = new Date(year, month, day);
  const tomorrow = new Date(year, month, day + 1);
  expect(nextMidnight(today)).toBe(hours * 60 * 60 * 1000);
  const assignment = assignChecklist(today);
  const index = checklistCatalog.sets.findIndex(set => set.id === assignment.setId);
  expect(assignChecklist(tomorrow).setId).toBe(checklistCatalog.sets[(index + 1) % 7].id);
  expect(dateKey(today)).not.toBe(dateKey(tomorrow));
});

it('handles dates before the rotation start and refuses an empty catalog', () => {
  expect(assignChecklist(new Date(2026, 11, 4)).setId).toBe(checklistCatalog.sets[6].id);
  expect(() => assignChecklist(new Date(), { version: 1, sets: [] })).toThrow('at least one set');
});
