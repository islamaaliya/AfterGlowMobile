import { useState } from 'react';
import { Alert, Modal, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Body, Button, Card, Heading, Screen, styles, useTheme } from '../components/ui';
import { movementIntro, pelvicGuidance, practices, practiceWarnings, recoveryGuidance, recoveryLink, recoveryWarnings } from '../content/wellbeing';
import { formatTime, useCountdown } from '../hooks/useCountdown';
import { openLink } from '../lib/native';
import type { PracticeId } from '../types';

function Practice({ id, close }: { id: PracticeId; close: () => void }) {
  const theme = useTheme();
  const content = practices[id];
  const timer = useCountdown(content.seconds);
  return <Modal visible animationType="slide" onRequestClose={close}><SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}><ScrollView contentContainerStyle={styles.screen}>
    <Heading large>{content.title}</Heading><Button title="Close practice" onPress={close} /><Body>{content.instructions}</Body><Card notice><Body>{practiceWarnings}</Body></Card>
    <Text style={{ fontSize: 36, textAlign: 'center', color: theme.text }}>{formatTime(timer.remaining)}</Text>
    <View style={styles.row}><Button title={timer.status === 'running' ? 'Pause' : timer.status === 'paused' ? 'Resume' : timer.status === 'finished' ? 'Start again' : 'Start'} primary onPress={timer.toggle} /><Button title="Reset" onPress={timer.reset} /></View>
    {timer.status === 'finished' && <Body>Finished. Rest if you need to; there is no next target.</Body>}
  </ScrollView></SafeAreaView></Modal>;
}
export default function Move() {
  const [practice, setPractice] = useState<PracticeId | null>(null);
  async function guidance() {
    try { await openLink(recoveryLink.url); }
    catch { Alert.alert('Link unavailable', 'Could not open NHS recovery guidance. Try again when connected.'); }
  }
  return <Screen title="Meet your body with kindness." eyebrow="RECOVERY, NOT PERFORMANCE">
    <Body>{movementIntro}</Body>
    <Card notice><Heading>Before you begin</Heading><Body>{recoveryGuidance}</Body><Body>{recoveryWarnings}</Body><Button title="NHS recovery guidance" onPress={() => { void guidance(); }} /></Card>
    {(['walk', 'shoulders'] as const).map(id => <Card key={id}><Body muted>{practices[id].tag}</Body><Heading>{practices[id].title}</Heading><Body>{practices[id].text}</Body><Button title={practices[id].action} onPress={() => setPractice(id)} /></Card>)}
    <Card><Heading>Pelvic-floor recovery</Heading><Body>{pelvicGuidance}</Body><Button title="Read recovery guidance" onPress={() => { void guidance(); }} /></Card>
    {practice && <Practice key={practice} id={practice} close={() => setPractice(null)} />}
  </Screen>;
}
