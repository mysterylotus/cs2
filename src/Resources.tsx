import { useEffect, useState, type FormEvent } from 'react';
import { follow, resources, type Resource, type ResourceSection } from './data/resources';
import './resources.css';

type Unlocked = Record<string, ResourceSection[]>;
const messages: Record<string, string> = {
  invalid: 'Please check the email address and try again.',
  'too-many': 'That is a lot of requests. Please try again in an hour.',
  'not-open': 'Email unlock is not switched on yet. Please check back soon.',
  expired: 'That link has expired. Enter your email below to get a new one.',
};
const failed = 'Something went wrong. Please try again, or email accounts@creativesuppliers.co.';

async function call(path: string, body?: unknown): Promise<{ error?: string; resources?: Unlocked }> {
  try {
    const response = await fetch(path, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : undefined);
    // Without the server part, the host answers with a web page and not with JSON.
    if (!response.headers.get('Content-Type')?.includes('application/json')) return { error: 'not-open' };
    return await response.json();
  } catch { return { error: 'failed' }; }
}

function Content({ resource, sections }: { resource: Resource; sections: ResourceSection[] }) {
  const [copied, setCopied] = useState('');
  const copy = async () => {
    const text = [resource.title, ...sections.map((section) => `${section.heading}\n${section.items.map((item) => `- ${item}`).join('\n')}`)].join('\n\n');
    try { await navigator.clipboard.writeText(text); setCopied('Copied'); } catch { setCopied('Copy is blocked in this browser'); }
  };
  return <div className="res-content">
    {sections.map((section) => <section key={section.heading}><h3>{section.heading}</h3><ul>{section.items.map((item) => <li key={item}>{item}</li>)}</ul></section>)}
    <div className="res-actions"><button type="button" className="res-button" onClick={copy}>Copy text</button><span role="status">{copied}</span></div>
  </div>;
}

function UnlockForm({ resource }: { resource: Resource }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent'>('idle');
  const [error, setError] = useState('');
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    setState('sending'); setError('');
    const result = await call('/api/unlock', { slug: resource.slug, email: form.get('email'), marketing: form.get('marketing') === 'on', company: form.get('company') });
    if (result.error) { setError(messages[result.error] ?? failed); setState('idle'); } else setState('sent');
  };
  if (state === 'sent') return <p className="res-sent" role="status"><strong>Check your inbox.</strong> Your link works for 24 hours and unlocks every resource on this device.</p>;
  return <form className="res-form" onSubmit={submit}>
    <label htmlFor={`email-${resource.slug}`}>Enter your email and we'll send you the link</label>
    <div className="res-field"><input id={`email-${resource.slug}`} name="email" type="email" autoComplete="email" maxLength={254} required placeholder="you@example.com" /><button className="res-button" disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Send my link'}</button></div>
    <label className="res-check"><input type="checkbox" name="marketing" /> <span>Also send me news and offers. This is optional; you get the resource either way.</span></label>
    <input className="res-extra" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" />
    <p className="res-error" role="alert">{error}</p>
    <p className="res-small">We use your email to send this link. <a href="#privacy">Privacy</a></p>
  </form>;
}

export function ResourcesPage() {
  const [open, setOpen] = useState('');
  const [unlocked, setUnlocked] = useState<Unlocked>({});
  const [notice, setNotice] = useState('');

  useEffect(() => {
    const start = async () => {
      const [, slug, token] = window.location.hash.match(/^#open=([a-z-]+)\.([0-9a-f]{64})$/) ?? [];
      if (token) {
        window.history.replaceState(window.history.state, '', '/resources');
        setOpen(slug);
        const result = await call('/api/open', { token });
        if (result.error) setNotice(messages[result.error] ?? failed);
      }
      const result = await call('/api/resources');
      if (result.resources) { setUnlocked(result.resources); if (token) setNotice('Unlocked. Every resource is now open on this device.'); }
    };
    void start();
  }, []);

  const isUnlocked = Object.keys(unlocked).length > 0;
  return <main className="res-page">
    <section className="res-intro"><div className="eyebrow"><span className="status-dot" /> Creative Suppliers / Resources</div><h1>Tools for<br /><em>making things.</em></h1><p>Free templates and checklists for productions, shoots and bookings. Enter your email once to open them all.</p></section>
    <p className="res-notice" role="status">{notice}</p>
    <section className="res-list" aria-label="Resources">{resources.map((resource, index) => {
      const sections = resource.sections ?? unlocked[resource.slug];
      const expanded = open === resource.slug;
      return <article key={resource.slug} className={expanded ? 'res-card is-open' : 'res-card'}>
        <h2><button type="button" aria-expanded={expanded} aria-controls={`panel-${resource.slug}`} onClick={() => setOpen(expanded ? '' : resource.slug)}>
          <span className="res-index">{String(index + 1).padStart(2, '0')}</span><span className="res-title">{resource.title}<small>{resource.promise}</small></span><span className="res-count">{resource.count}</span><span className="res-state">{sections ? (resource.locked ? 'Unlocked' : 'Free') : 'Email to unlock'}</span>
        </button></h2>
        <div id={`panel-${resource.slug}`} hidden={!expanded}>{sections ? <Content resource={resource} sections={sections} /> : <UnlockForm resource={resource} />}</div>
      </article>;
    })}</section>
    {isUnlocked && (follow.linkedin || follow.x) && <section className="res-follow"><p>Found these useful? Follow us for the next one.</p>{follow.linkedin && <a className="res-button" href={follow.linkedin} target="_blank" rel="noreferrer">Follow on LinkedIn ↗</a>}{follow.x && <a className="res-button" href={follow.x} target="_blank" rel="noreferrer">Follow on X ↗</a>}</section>}
    <section className="res-privacy" id="privacy"><h2>Your privacy</h2><p>The Creative Suppliers Ltd uses your email address to send your link and remember that it is yours. We only send news and offers if you tick the box. We set one cookie, which keeps the resources open on your device for up to 180 days. To see, change or delete your details, or to stop emails, write to <a href="mailto:accounts@creativesuppliers.co">accounts@creativesuppliers.co</a>.</p></section>
  </main>;
}
