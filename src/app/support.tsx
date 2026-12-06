import { useState } from 'react';
import { TextInput, View } from 'react-native';
import { Body, Button, Card, Heading, Screen, styles, useTheme } from '../components/ui';
import { resourceFilters, resources, resourcesChecked, supportMessages } from '../content/support';
import { copyText, openLink } from '../lib/native';
import { useSession } from '../hooks/SessionProvider';
import type { ResourceCategory } from '../types';

export default function Support() {
  const theme = useTheme();
  const { setDialog } = useSession();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<ResourceCategory | 'all'>('all');
  const [messageIndex, setMessageIndex] = useState(0);
  const [status, setStatus] = useState('');
  const matches = resources.filter(resource => (category === 'all' || resource.category === category) && `${resource.title} ${resource.tag} ${resource.text}`.toLowerCase().includes(query.trim().toLowerCase()));
  async function link(url: string) {
    try { await openLink(url); }
    catch { setStatus('Could not open this link or call. Try again when connected, or dial 112/14416 directly for help.'); }
  }
  async function copy() {
    try { await copyText(supportMessages[messageIndex]); setStatus('Copied. Paste into your messaging app when ready; nothing has been sent.'); }
    catch { setStatus('Clipboard unavailable. You can select and copy the request below manually.'); }
  }
  return <Screen title="Find your next helping hand." eyebrow="SUPPORT IS A STRENGTH">
    <Body>India-focused support, with international options. These links open provider websites. AfterGlow does not book appointments or provide live counselling.</Body>
    <Card notice><Heading>Immediate danger or severe symptoms?</Heading><Body>If you might act on thoughts of harming yourself or your baby, cannot stay safe, or have hallucinations, unusual beliefs, severe confusion or extreme agitation, seek emergency care now.</Body><Button title="See urgent help options" primary onPress={() => setDialog('help')} /></Card>
    <TextInput accessibilityLabel="Search support resources" value={query} onChangeText={setQuery} placeholder="Search resources" placeholderTextColor={theme.muted} style={[styles.input, { color: theme.text, borderColor: theme.border, backgroundColor: theme.surface }]} />
    <View style={styles.row}>{resourceFilters.map(filter => <Button key={filter.value} title={filter.label} primary={category === filter.value} onPress={() => setCategory(filter.value)} />)}</View>
    <Body muted>{matches.length} curated resources · Links checked {resourcesChecked}. Offline content may be outdated.</Body>
    {matches.map(resource => <Card key={resource.title}><Body muted>{resource.tag}</Body><Heading>{resource.title}</Heading><Body>{resource.text}</Body><Button title={resource.label} onPress={() => { void link(resource.url); }} />{resource.phone && <Button title={`Call ${resource.phone}`} primary onPress={() => { void link(`tel:${resource.phone}`); }} />}</Card>)}
    {!matches.length && <Body>No matching resources. Try another search or choose All support.</Body>}
    <Card><Heading>Ask for practical support</Heading><TextInput accessibilityLabel="Support request" value={supportMessages[messageIndex]} multiline editable={false} selectTextOnFocus style={[styles.input, { minHeight: 120, color: theme.text, borderColor: theme.border }]} /><Button title="Change request" onPress={() => setMessageIndex(index => (index + 1) % supportMessages.length)} /><Button title="Copy request" onPress={() => { void copy(); }} /></Card>
    {status ? <Body>{status}</Body> : null}
  </Screen>;
}
