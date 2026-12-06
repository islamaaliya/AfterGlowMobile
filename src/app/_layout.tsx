import { DarkTheme, DefaultTheme, Tabs, ThemeProvider } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useColorScheme } from 'react-native';
import { SessionProvider } from '../hooks/SessionProvider';
import { Dialogs } from '../components/Dialogs';
import { useTheme } from '../components/ui';

function Navigation() {
  const theme = useTheme();
  const base = useColorScheme() === 'dark' ? DarkTheme : DefaultTheme;
  return <ThemeProvider value={{ ...base, colors: {
    ...base.colors, background: theme.bg, card: theme.surface, text: theme.text,
    primary: theme.accent, border: theme.border, notification: theme.accent,
  } }}>
    <StatusBar style="auto" />
    <Tabs screenOptions={{
      headerTitle: 'AfterGlow', headerStyle: { backgroundColor: theme.elevated }, headerTintColor: theme.text,
      tabBarActiveTintColor: theme.accent, tabBarInactiveTintColor: theme.muted,
      tabBarStyle: { backgroundColor: theme.surface, borderTopColor: theme.border },
      tabBarIcon: () => null,
    }}>
      <Tabs.Screen name="index" options={{ title: 'My day' }} />
      <Tabs.Screen name="move" options={{ title: 'Move' }} />
      <Tabs.Screen name="breathe" options={{ title: 'Pause' }} />
      <Tabs.Screen name="journal" options={{ title: 'Journal' }} />
      <Tabs.Screen name="support" options={{ title: 'Support' }} />
      <Tabs.Screen name="learn" options={{ title: 'Learn' }} />
    </Tabs>
    <Dialogs />
  </ThemeProvider>;
}
export default function Layout() {
  return <SessionProvider><Navigation /></SessionProvider>;
}
