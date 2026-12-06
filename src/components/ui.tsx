import { useColorScheme, ScrollView, Text, View, Pressable, StyleSheet, ActivityIndicator } from 'react-native';
import type { ReactNode } from 'react';
import { useSession } from '../hooks/SessionProvider';

const light = {
  bg: '#f7f4ef', surface: '#ffffff', elevated: '#fcfbf8', text: '#242424',
  muted: '#5c5c5c', border: '#dedede', accent: '#b11f4b', accentFg: '#ffffff', soft: 'rgba(177,31,75,0.08)',
};
const dark = {
  bg: '#3d3b3a', surface: '#292929', elevated: '#343231', text: '#dedede',
  muted: '#b0b0b0', border: '#474747', accent: '#fd8ea1', accentFg: '#1a1a1a', soft: 'rgba(253,142,161,0.14)',
};
export function useTheme() { return useColorScheme() === 'dark' ? dark : light; }
export function Body({ children, muted = false }: { children: ReactNode; muted?: boolean }) {
  const theme = useTheme();
  return <Text style={{ color: muted ? theme.muted : theme.text, fontSize: 16, lineHeight: 25 }}>{children}</Text>;
}
export function Heading({ children, large = false }: { children: ReactNode; large?: boolean }) {
  const theme = useTheme();
  return <Text accessibilityRole="header" style={{ color: theme.text, fontSize: large ? 30 : 21, fontWeight: '600', lineHeight: large ? 38 : 28 }}>{children}</Text>;
}
export function Card({ children, notice = false }: { children: ReactNode; notice?: boolean }) {
  const theme = useTheme();
  return <View style={[styles.card, { backgroundColor: notice ? theme.soft : theme.surface, borderColor: notice ? theme.accent : theme.border }]}>{children}</View>;
}
export function Button({ title, onPress, primary = false, disabled = false }: { title: string; onPress: () => void; primary?: boolean; disabled?: boolean }) {
  const theme = useTheme();
  return <Pressable accessibilityRole="button" accessibilityState={{ disabled }} disabled={disabled} onPress={onPress} style={({ pressed }) => [styles.button, { backgroundColor: primary ? theme.accent : theme.surface, borderColor: primary ? theme.accent : theme.border, opacity: disabled ? 0.5 : pressed ? 0.8 : 1 }]}><Text style={{ color: primary ? theme.accentFg : theme.text, fontSize: 15, fontWeight: '600', textAlign: 'center' }}>{title}</Text></Pressable>;
}
export function Screen({ title, eyebrow, children }: { title: string; eyebrow: string; children: ReactNode }) {
  const theme = useTheme();
  const { ready, busy, error, setDialog } = useSession();
  return <ScrollView style={{ flex: 1, backgroundColor: theme.bg }} contentContainerStyle={styles.screen} keyboardShouldPersistTaps="handled">
    <Text style={{ color: theme.accent, fontSize: 12, fontWeight: '700', letterSpacing: 1.5 }}>{eyebrow}</Text>
    <Heading large>{title}</Heading>
    <View style={styles.row}><Button title="Privacy" onPress={() => setDialog('privacy')} /><Button title="Get help now" primary onPress={() => setDialog('help')} /></View>
    {error ? <Card notice><Text accessibilityRole="alert" style={{ color: theme.accent }}>{error}</Text></Card> : null}
    {!ready ? <ActivityIndicator accessibilityLabel="Loading device data" color={theme.accent} /> : children}
    {busy && <Text accessibilityLiveRegion="polite" style={{ color: theme.muted }}>Updating…</Text>}
    <Body muted>AfterGlow is a wellbeing companion, not treatment or a monitored crisis service. You deserve professional support whenever you need it.</Body>
  </ScrollView>;
}
export const styles = StyleSheet.create({
  screen: { padding: 20, paddingBottom: 40, gap: 20, width: '100%', maxWidth: 780, alignSelf: 'center' },
  card: { padding: 20, borderRadius: 16, borderWidth: 1, gap: 12 },
  button: { minHeight: 48, paddingHorizontal: 16, paddingVertical: 12, borderRadius: 10, borderWidth: 1, justifyContent: 'center' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 10, alignItems: 'center' },
  input: { minHeight: 48, borderWidth: 1, borderRadius: 10, padding: 12, fontSize: 16 },
});
