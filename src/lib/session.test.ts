import { afterEach, expect, it, vi } from 'vitest';
import { createSession, storageKey } from './session';
import type { StorageAdapter } from './session';
import { emptyState } from './state';
import { assignChecklist } from './checklist';

afterEach(() => vi.useRealTimers());

function adapter(initial: string | null = null) {
  let raw = initial;
  const storage: StorageAdapter = {
    getItem: vi.fn(async () => raw),
    setItem: vi.fn(async (_key, value) => { raw = value; }),
    removeItem: vi.fn(async () => { raw = null; }),
  };
  return { storage, raw: () => raw };
}

it('serializes concurrent saves and removes the stored copy after pending writes', async () => {
  const target = adapter();
  const session = createSession(target.storage);
  await session.initialize();
  expect(await session.setPersistence(true)).toBe(true);
  const entry = { id: 'one', at: new Date().toISOString(), prompt: 'Prompt', text: 'First' };
  await Promise.all([
    session.addEntry(entry),
    session.addEntry({ ...entry, id: 'two', text: 'Second' }),
  ]);
  expect(JSON.parse(target.raw() ?? '{}').entries.map((value: { id: string }) => value.id)).toEqual(['one', 'two']);
  await Promise.all([session.addEntry({ ...entry, id: 'three' }), session.setPersistence(false)]);
  expect(target.raw()).toBeNull();
  expect(session.getSnapshot().data.entries).toHaveLength(3);
  expect(session.getSnapshot()).toMatchObject({ ready: true, busy: false });
  expect(target.storage.removeItem).toHaveBeenCalledWith(storageKey);
});

it('does not store memory-only entries and surfaces load, write and removal failures', async () => {
  const target = adapter();
  const session = createSession(target.storage);
  await session.initialize();
  await session.addEntry({ id: 'one', at: new Date().toISOString(), prompt: 'Prompt', text: 'Private' });
  expect(target.storage.setItem).not.toHaveBeenCalled();
  vi.mocked(target.storage.setItem).mockRejectedValue(new Error('Disk full'));
  expect(await session.setPersistence(true)).toBe(false);
  expect(session.getSnapshot()).toMatchObject({ data: { persist: false }, error: expect.stringContaining('Could not enable') });
  vi.mocked(target.storage.removeItem).mockRejectedValue(new Error('Access denied'));
  expect(await session.eraseAll()).toBe(false);
  expect(session.getSnapshot().data.entries).toEqual([]);
  expect(session.getSnapshot().error).toContain('could not be deleted');
  const corrupt = createSession(adapter('{invalid').storage);
  await corrupt.initialize();
  expect(corrupt.getSnapshot()).toMatchObject({ ready: true, error: expect.stringContaining('could not be loaded') });
});

it('keeps a saved snapshot for the same date and resets only daily data after resume', async () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 5, 23, 59, 59));
  const data = {
    ...emptyState(), persist: true,
    entries: [{ id: 'saved', at: new Date().toISOString(), prompt: 'Prompt', text: 'Saved journal' }],
  };
  data.checklist.completedItemIds = [data.checklist.items[0].id];
  const session = createSession(adapter(JSON.stringify(data)).storage);
  await session.initialize();
  expect(session.getSnapshot().data).toEqual(data);
  vi.setSystemTime(new Date(2026, 11, 6, 9));
  await session.refreshDay();
  expect(session.getSnapshot().data.checklist).toEqual(assignChecklist());
  expect(session.getSnapshot().data.entries).toEqual(data.entries);
  expect(session.getSnapshot().data.checklist.completedItemIds).toEqual([]);
});
