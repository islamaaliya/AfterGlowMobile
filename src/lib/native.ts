import { Linking, Platform, Share } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import * as Sharing from 'expo-sharing';
import { File, Paths } from 'expo-file-system';
import * as Crypto from 'expo-crypto';
import type { JournalEntry } from '../types';

export async function openLink(url: string): Promise<void> {
  await Linking.openURL(url);
}
export async function copyText(text: string): Promise<void> {
  if (!await Clipboard.setStringAsync(text)) throw new Error('Clipboard copy failed');
}
export function journalText(entries: JournalEntry[]) {
  return 'AfterGlow journal\nPrivate, unencrypted export. Keep this file somewhere safe.\n\n' +
    entries.map(entry => `${new Date(entry.at).toLocaleString('en-IN')}\n${entry.prompt}\n${entry.text}`).join('\n\n----------\n\n');
}
export async function exportJournal(entries: JournalEntry[]): Promise<void> {
  const text = journalText(entries);
  if (Platform.OS === 'web') {
    await Share.share({ message: text, title: 'AfterGlow journal' });
    return;
  }
  if (!await Sharing.isAvailableAsync()) throw new Error('File sharing is not available on this device');
  const file = new File(Paths.cache, `afterglow-journal-${Crypto.randomUUID()}.txt`);
  try {
    file.create();
    await file.write(text);
    await Sharing.shareAsync(file.uri, { mimeType: 'text/plain', dialogTitle: 'Export unencrypted AfterGlow journal' });
  } finally {
    if (file.exists) await file.delete();
  }
}
