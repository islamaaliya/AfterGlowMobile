import AsyncStorage from '@react-native-async-storage/async-storage';
import { createContext, useContext, useEffect, useState, useSyncExternalStore } from 'react';
import type { ReactNode } from 'react';
import { AppState } from 'react-native';
import { createSession } from '../lib/session';
import type { Session } from '../lib/session';
import { nextMidnight } from '../lib/checklist';

interface SessionContext {
  session: Session;
  draft: string;
  setDraft: (value: string) => void;
  dialog: 'help' | 'privacy' | null;
  setDialog: (value: 'help' | 'privacy' | null) => void;
}
const Context = createContext<SessionContext | null>(null);

export function SessionProvider({ children }: { children: ReactNode }) {
  const [session] = useState(() => createSession(AsyncStorage));
  const [draft, setDraft] = useState('');
  const [dialog, setDialog] = useState<'help' | 'privacy' | null>(null);
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>;
    let active = true;
    const schedule = () => {
      clearTimeout(timer);
      if (!active || (AppState.currentState && AppState.currentState !== 'active')) return;
      void session.refreshDay();
      timer = setTimeout(schedule, nextMidnight());
    };
    void session.initialize().then(schedule);
    const subscription = AppState.addEventListener('change', state => {
      if (state === 'active') schedule();
      else clearTimeout(timer);
    });
    return () => { active = false; clearTimeout(timer); subscription.remove(); };
  }, [session]);
  return <Context.Provider value={{ session, draft, setDraft, dialog, setDialog }}>{children}</Context.Provider>;
}
export function useSession() {
  const context = useContext(Context);
  if (!context) throw new Error('AfterGlow session provider is missing.');
  const snapshot = useSyncExternalStore(context.session.subscribe, context.session.getSnapshot, context.session.getSnapshot);
  return { ...context, ...snapshot };
}
