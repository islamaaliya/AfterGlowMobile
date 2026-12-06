import { Text, View } from 'react-native';
import { Body, Button, Card, Heading, Screen, styles, useTheme } from '../components/ui';
import { breathInstructions, breathSafety, grounding, meditation } from '../content/wellbeing';
import { formatTime, useCountdown } from '../hooks/useCountdown';

export default function Breathe() {
  const theme = useTheme();
  const timer = useCountdown(120);
  const inhale = Math.floor((120 - timer.remaining) / 4) % 2 === 0;
  const phase = timer.status === 'running' ? (inhale ? 'Breathe in gently' : 'Breathe out gently')
    : timer.status === 'paused' ? 'Paused' : 'Your own pace';
  return <Screen title="A moment to come back to you." eyebrow="NOTHING TO ACHIEVE">
    <Body>{breathSafety}</Body>
    <Card><Heading>A softer breath</Heading><Body>{breathInstructions}</Body>
      <View style={{ alignItems: 'center', padding: 24 }}><View style={{ height: 156, width: 156, borderRadius: 78, backgroundColor: theme.soft, borderColor: theme.accent, borderWidth: 2, alignItems: 'center', justifyContent: 'center' }}><Text style={{ color: theme.accent, textAlign: 'center', padding: 12 }}>{phase}</Text></View><Text style={{ fontSize: 36, color: theme.text, marginTop: 20 }}>{formatTime(timer.remaining)}</Text></View>
      <View style={styles.row}><Button title={timer.status === 'running' ? 'Pause' : timer.status === 'paused' ? 'Resume' : timer.status === 'finished' ? 'Start again' : 'Start'} primary onPress={timer.toggle} /><Button title="Reset" onPress={timer.reset} /></View>
      {timer.status === 'finished' && <Body>Finished. Take your time returning to the room.</Body>}
    </Card>
    <Card><Heading>You are allowed to pause.</Heading>{meditation.map(text => <Body key={text}>{text}</Body>)}</Card>
    <Card><Heading>Breathing isn&apos;t helping?</Heading><Body>{grounding}</Body></Card>
  </Screen>;
}
