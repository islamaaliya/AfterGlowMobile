import { useState } from 'react';
import { Alert, TextInput } from 'react-native';
import * as Crypto from 'expo-crypto';
import { Body, Button, Card, Heading, Screen, styles, useTheme } from '../components/ui';
import { useSession } from '../hooks/SessionProvider';
import { journalPrompts } from '../content/wellbeing';
import { maxEntryLength } from '../lib/state';
import { exportJournal } from '../lib/native';

export default function Journal() {
  const { data, draft, setDraft, session, busy } = useSession();
  const theme = useTheme();
  const [promptIndex, setPromptIndex] = useState(0);
  const [status, setStatus] = useState('');
  const [exporting, setExporting] = useState(false);
  async function save() {
    const text = draft.trim();
    if (!text) { setStatus('Write a few words before saving.'); return; }
    const saved = await session.addEntry({ id: Crypto.randomUUID(), at: new Date().toISOString(), prompt: journalPrompts[promptIndex], text });
    setDraft('');
    setStatus(saved ? (data.persist ? 'Entry saved on this device.' : 'Entry saved in memory for this session only.') : 'Entry kept in memory, but device saving failed. Export to keep a copy.');
  }
  async function download() {
    setExporting(true);
    try { await exportJournal(data.entries); setStatus('Share/export flow finished. Exports contain unencrypted text; cancelling does not save a file.'); }
    catch { setStatus('Export failed. Your entries remain in this app. Try again before closing.'); }
    finally { setExporting(false); }
  }
  return <Screen title="You don't have to hold it all." eyebrow="YOUR WORDS, WITHOUT JUDGEMENT">
    <Body>Nobody monitors your journal or check-ins. Contact a person or service directly if you need support.</Body>
    <Card><Body>{journalPrompts[promptIndex]}</Body><Button title="Change gentle prompt" onPress={() => setPromptIndex(index => (index + 1) % journalPrompts.length)} />
      <TextInput accessibilityLabel="Your journal entry" multiline maxLength={maxEntryLength} editable={!busy} value={draft} onChangeText={setDraft} placeholder="Start wherever you are. A sentence is enough." placeholderTextColor={theme.muted} textAlignVertical="top" style={[styles.input, { minHeight: 200, color: theme.text, borderColor: theme.border, backgroundColor: theme.elevated }]} />
      <Button title="Save entry" primary disabled={busy} onPress={() => { void save(); }} />
      <Button title="Export my journal" disabled={busy || exporting || !data.entries.length} onPress={() => { void download(); }} />
      {status ? <Body>{status}</Body> : null}
      <Body muted>{data.persist ? 'Device saving is enabled, without encryption.' : 'Memory only: entries disappear if the app closes. Enable device saving in Privacy or export to keep a copy.'}</Body>
    </Card>
    <Heading>Your reflections</Heading>
    {!data.entries.length && <Body muted>No entries yet. You can begin with just a few words.</Body>}
    {[...data.entries].reverse().map(entry => <Card key={entry.id}><Body muted>{new Date(entry.at).toLocaleString('en-IN')}</Body><Body muted>{entry.prompt}</Body><Body>{entry.text}</Body><Button title="Delete entry" disabled={busy} onPress={() => Alert.alert('Delete this entry?', 'This cannot be undone.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => { void session.deleteEntry(entry.id); } }])} /></Card>)}
    <Button title="Delete all entries" disabled={busy || !data.entries.length} onPress={() => Alert.alert('Delete all entries?', 'This cannot be undone. Exported files are unaffected.', [{ text: 'Cancel', style: 'cancel' }, { text: 'Delete', style: 'destructive', onPress: () => { void session.clearEntries(); } }])} />
  </Screen>;
}
