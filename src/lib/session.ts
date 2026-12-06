import { currentDay, emptyState, isSavedState, maxEntryLength } from './state';
import type { AppState, JournalEntry, Mood } from '../types';

export const storageKey = 'afterglow-mobile-v2';
export interface StorageAdapter {
  getItem(key: string): Promise<string | null>;
  setItem(key: string, value: string): Promise<void>;
  removeItem(key: string): Promise<void>;
}
export interface Snapshot {
  data: AppState;
  ready: boolean;
  busy: boolean;
  error: string;
}

export function createSession(storage: StorageAdapter) {
  let snapshot: Snapshot = { data: emptyState(), ready: false, busy: false, error: '' };
  const listeners = new Set<() => void>();
  let initialization: Promise<void> | undefined;
  let queue = Promise.resolve();
  let pending = 0;
  function publish(change: Partial<Snapshot>) {
    snapshot = { ...snapshot, ...change, busy: pending > 0 };
    listeners.forEach(listener => listener());
  }
  function initialize(): Promise<void> {
    if (initialization) return initialization;
    initialization = (async () => {
      try {
        const raw = await storage.getItem(storageKey);
        if (raw) {
          const data: unknown = JSON.parse(raw);
          if (!isSavedState(data)) throw new Error('Invalid saved state');
          const next = currentDay(data);
          publish({ data: next });
          if (next !== data) await storage.setItem(storageKey, JSON.stringify(next));
        }
        publish({ ready: true });
      } catch {
        publish({ ready: true, error: 'Saved device data could not be loaded or refreshed. Current changes may be in memory only. Export anything important before closing; Privacy can remove the saved copy.' });
      }
    })();
    return initialization;
  }
  function run(operation: () => Promise<boolean>): Promise<boolean> {
    pending += 1;
    publish({});
    const request = queue.then(async () => {
      await initialize();
      return operation();
    });
    queue = request.then(() => undefined);
    return request.finally(() => { pending -= 1; publish({}); });
  }
  async function write(data: AppState): Promise<boolean> {
    publish({ data });
    if (!data.persist) return true;
    try {
      await storage.setItem(storageKey, JSON.stringify(data));
      publish({ error: '' });
      return true;
    } catch {
      publish({ error: 'Device saving failed. Your changes remain in memory only; export before closing.' });
      return false;
    }
  }
  function update(change: (data: AppState) => AppState): Promise<boolean> {
    return run(() => write(change(currentDay(snapshot.data))));
  }
  return {
    getSnapshot: () => snapshot,
    subscribe(listener: () => void) { listeners.add(listener); return () => { listeners.delete(listener); }; },
    initialize,
    refreshDay: () => run(async () => {
      const next = currentDay(snapshot.data);
      return next === snapshot.data ? true : write(next);
    }),
    setMood: (mood: Mood) => update(data => ({ ...data, mood })),
    setTask: (id: string, checked: boolean) => run(async () => {
      const data = currentDay(snapshot.data);
      if (!data.checklist.items.some(item => item.id === id)) {
        await write(data);
        publish({ error: "The day changed. Please choose an item from today's checklist." });
        return false;
      }
      const completedItemIds = data.checklist.completedItemIds.filter(item => item !== id);
      if (checked) completedItemIds.push(id);
      return write({ ...data, checklist: { ...data.checklist, completedItemIds } });
    }),
    addEntry: (value: JournalEntry) => run(async () => {
      if (!value.text.trim() || value.text.length > maxEntryLength) {
        publish({ error: 'Write between 1 and 20,000 characters before saving.' });
        return false;
      }
      const data = currentDay(snapshot.data);
      return write({ ...data, entries: [...data.entries, value] });
    }),
    deleteEntry: (id: string) => update(data => ({ ...data, entries: data.entries.filter(value => value.id !== id) })),
    clearEntries: () => update(data => ({ ...data, entries: [] })),
    setPersistence: (enabled: boolean) => run(async () => {
      const data = { ...currentDay(snapshot.data), persist: enabled };
      try {
        if (enabled) await storage.setItem(storageKey, JSON.stringify(data));
        else await storage.removeItem(storageKey);
        publish({ data, error: '' });
        return true;
      } catch {
        publish({
          data: { ...data, persist: false },
          error: enabled ? 'Could not enable device saving. Your data is still in memory only.'
            : 'Device saving is off, but the saved copy could not be deleted. Remove this app’s stored data in Android settings.',
        });
        return false;
      }
    }),
    eraseAll: () => run(async () => {
      publish({ data: emptyState() });
      try {
        await storage.removeItem(storageKey);
        publish({ error: '' });
        return true;
      } catch {
        publish({ error: 'Session data was cleared, but the saved copy could not be deleted. Remove this app’s stored data in Android settings.' });
        return false;
      }
    }),
  };
}
export type Session = ReturnType<typeof createSession>;
