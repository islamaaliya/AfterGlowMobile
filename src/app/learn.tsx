import { useState } from 'react';
import { Body, Button, Card, Heading, Screen } from '../components/ui';
import { articles } from '../content/education';
import { resourcesChecked } from '../content/support';
import { openLink } from '../lib/native';
import { useSession } from '../hooks/SessionProvider';

export default function Learn() {
  const { setDialog } = useSession();
  const [status, setStatus] = useState('');
  async function link(url: string) {
    try { await openLink(url); }
    catch { setStatus('Could not open this resource. Try again when connected.'); }
  }
  return <Screen title="This is not a personal failure." eyebrow="UNDERSTANDING CAN BE A FIRST STEP">
    <Body>Postpartum depression is treatable. You can love your baby and still need help. These summaries are educational, not a diagnosis.</Body>
    {articles.map(article => <Card key={article.title}><Heading>{article.title}</Heading>{article.paragraphs?.map(text => <Body key={text}>{text}</Body>)}{article.items?.map(item => <Body key={item}>• {item}</Body>)}{article.urgent && <Button title="Get urgent help" primary onPress={() => setDialog('help')} />}{article.link && <Button title={article.link.label} onPress={() => { if (article.link) void link(article.link.url); }} />}</Card>)}
    {status ? <Body>{status}</Body> : null}
    <Body muted>Resources checked {resourcesChecked}. Availability and language options can change. This is a curated starting point, not an exhaustive directory. Clinical review is still needed before public launch.</Body>
  </Screen>;
}
