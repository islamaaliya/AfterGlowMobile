import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState } from 'react-native';
import { useFocusEffect } from 'expo-router';

export function useCountdown(duration: number) {
  const [remaining, setRemaining] = useState(duration);
  const [status, setStatus] = useState<'ready' | 'running' | 'paused' | 'finished'>('ready');
  const deadline = useRef(0);
  const running = useRef(false);
  const remainingRef = useRef(duration);
  const pause = useCallback(() => {
    if (!running.current) return;
    running.current = false;
    const seconds = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
    remainingRef.current = seconds;
    setRemaining(seconds);
    setStatus(seconds ? 'paused' : 'finished');
  }, []);
  const toggle = () => {
    if (running.current) { pause(); return; }
    const seconds = remainingRef.current || duration;
    remainingRef.current = seconds;
    setRemaining(seconds);
    deadline.current = Date.now() + seconds * 1000;
    running.current = true;
    setStatus('running');
  };
  const reset = () => {
    running.current = false;
    remainingRef.current = duration;
    setRemaining(duration);
    setStatus('ready');
  };
  useEffect(() => {
    if (status !== 'running') return;
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000));
      remainingRef.current = seconds;
      setRemaining(seconds);
      if (!seconds) { running.current = false; setStatus('finished'); }
    }, 250);
    return () => clearInterval(timer);
  }, [status]);
  useEffect(() => {
    const subscription = AppState.addEventListener('change', state => { if (state !== 'active') pause(); });
    return () => subscription.remove();
  }, [pause]);
  useFocusEffect(useCallback(() => () => pause(), [pause]));
  return { remaining, status, toggle, pause, reset };
}
export function formatTime(seconds: number) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, '0')}`;
}
