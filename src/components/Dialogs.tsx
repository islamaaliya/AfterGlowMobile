import { useState } from 'react';
import { Alert, Modal, ScrollView, Switch, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSession } from '../hooks/SessionProvider';
import { emergency, teleManas } from '../content/support';
import { openLink } from '../lib/native';
import { Body, Button, Card, Heading, styles, useTheme } from './ui';

export function Dialogs() {
  const { dialog, setDialog, session, data, busy, ready, setDraft, error } = useSession();
  const theme = useTheme();
  const [status, setStatus] = useState('');
  async function link(url: string) {
    try { await openLink(url); }
    catch { setStatus('Could not open this link or call. Dial 112 or 14416 on your phone if you need support.'); }
  }
  function erase() {
    Alert.alert('Delete all AfterGlow data?', 'This deletes saved entries, your draft and check-ins. Exported files are not deleted.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { setDraft(''); void session.eraseAll().then(ok => setStatus(ok ? 'App data deleted. Exported files are unaffected.' : 'Saved-copy deletion failed. See the error below.')); } },
    ]);
  }
  return <Modal visible={dialog !== null} animationType="slide" onRequestClose={() => setDialog(null)}>
    <SafeAreaView style={{ flex: 1, backgroundColor: theme.bg }}>
      <ScrollView contentContainerStyle={styles.screen}>
        <View style={styles.row}><Heading>{dialog === 'help' ? 'You deserve help right now.' : 'Your privacy comes first.'}</Heading><Button title="Close" onPress={() => { setDialog(null); setStatus(''); }} /></View>
        {dialog === 'help' ? <>
          <Body>If you or your baby are in immediate danger, or you have hallucinations, unusual beliefs or severe confusion, seek emergency care now.</Body>
          <Button title="Call 112 · India emergency" primary onPress={() => { void link(`tel:${emergency.phone}`); }} />
          <Body>{emergency.nextSteps}</Body>
          <Button title="Official emergency information" onPress={() => { void link(emergency.url); }} />
          <Heading>Talk to a mental-health counsellor</Heading>
          <Body>{teleManas.text}</Body>
          <Button title="Call Tele-MANAS · 14416" primary onPress={() => { void link(`tel:${teleManas.phone}`); }} />
          <Button title={`Alternative: ${teleManas.alternativeLabel}`} onPress={() => { void link(`tel:${teleManas.alternative}`); }} />
          <Button title="Official service details" onPress={() => { void link(teleManas.url); }} />
          <Body muted>This app does not monitor entries, contact services automatically, or alert anyone.</Body>
        </> : <>
          <Body>Memory-only is the default. Entries and drafts disappear if Android closes the app or you restart it. Nothing is monitored or uploaded to a journal server.</Body>
          <Card><Body>Remember saved entries and daily check-ins on this device</Body><Switch accessibilityLabel="Remember saved entries on this device" value={data.persist} disabled={busy || !ready} onValueChange={enabled => { void session.setPersistence(enabled).then(ok => setStatus(ok ? (enabled ? 'Device saving enabled.' : 'Saved copy removed. Current session stays in memory.') : 'Storage change failed. See the error below.')); }} trackColor={{ true: theme.accent, false: theme.border }} /></Card>
          <Body>Optional device saving uses AsyncStorage and is not encrypted or password protected. Avoid it on shared devices. Android backups are disabled for this app, but uninstalling or clearing app data can still erase entries. No cloud backup exists.</Body>
          <Body>Drafts are never saved. Turning device saving off removes the saved app copy and retains the current session. Exported journals are plain text; only export to destinations you trust.</Body>
          <Body>Browser journals do not transfer automatically to this separate app. The web app remains available at its original address.</Body>
          <Button title="Delete all AfterGlow data" disabled={busy || !ready} onPress={erase} />
        </>}
        {status ? <Body>{status}</Body> : null}
        {error ? <Card notice><Body>{error}</Body></Card> : null}
      </ScrollView>
    </SafeAreaView>
  </Modal>;
}
