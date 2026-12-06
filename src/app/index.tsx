import { Pressable, Text, View } from 'react-native';
import { router } from 'expo-router';
import { Body, Button, Card, Heading, Screen, styles, useTheme } from '../components/ui';
import { useSession } from '../hooks/SessionProvider';
import { moods } from '../content/wellbeing';
import { formatDay } from '../lib/checklist';

export default function Today() {
  const { data, session, busy } = useSession();
  const theme = useTheme();
  return <Screen title="You don't have to do this alone." eyebrow="A LITTLE SPACE, JUST FOR YOU">
    <Body muted>{formatDay(data.day)}</Body>
    <Body>Motherhood can hold love and overwhelm at the same time. Let&apos;s find one small thing that supports you today.</Body>
    <Button title="Find someone to talk to" primary onPress={() => router.navigate('/support')} />
    <Card><Heading>How are you feeling right now?</Heading><Body muted>This is a reflection, not a depression screening or diagnosis.</Body>
      <View style={styles.row}>{moods.map(mood => <Pressable key={mood.name} accessibilityRole="button" accessibilityState={{ selected: data.mood === mood.name, disabled: busy }} disabled={busy} onPress={() => { void session.setMood(mood.name); }} style={[styles.button, { backgroundColor: data.mood === mood.name ? theme.soft : theme.surface, borderColor: data.mood === mood.name ? theme.accent : theme.border }]}><Text style={{ color: theme.text }}>{mood.icon} {mood.name}</Text></Pressable>)}</View>
      <Body>{moods.find(mood => mood.name === data.mood)?.reply}</Body>
    </Card>
    <Heading>Small steps. Your pace.</Heading>
    <View style={styles.row}><Button title="Breathe & pause" onPress={() => router.navigate('/breathe')} /><Button title="Gentle movement" onPress={() => router.navigate('/move')} /><Button title="Open my journal" onPress={() => router.navigate('/journal')} /></View>
    <Card><Heading>Your kindness checklist</Heading><Body muted>{data.checklist.completedItemIds.length} of 4 · optional, always</Body><Body muted>Four gentle suggestions, refreshed each day. Skip anything that does not help today.</Body>
      {data.checklist.items.map(item => {
        const checked = data.checklist.completedItemIds.includes(item.id);
        return <Pressable key={item.id} accessibilityRole="checkbox" accessibilityLabel={item.text} accessibilityState={{ checked, disabled: busy }} disabled={busy} onPress={() => { void session.setTask(item.id, !checked); }} style={{ paddingVertical: 12, borderTopWidth: 1, borderColor: theme.border, flexDirection: 'row', gap: 12 }}><Text style={{ color: theme.accent }}>{checked ? '☑' : '☐'}</Text><View style={{ flex: 1 }}><Body>{item.text}</Body></View></Pressable>;
      })}
    </Card>
    <Card notice><Body>If low mood lasts beyond two weeks, worsens, or makes daily life hard, contact your obstetrician, primary-care doctor, or a mental-health professional. Seek help sooner whenever you need it.</Body></Card>
  </Screen>;
}
