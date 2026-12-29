/// <reference types="vite/client" />
import { useEffect, useRef, useState } from 'react';
import { Reveal } from './Reveal';
import { canBuy, clothing, formatPrice, incense, incenseCheckedOn, playerUrl, seller, tracks, type ClothingItem, type Track } from './data/shop';
import { BREATH, breathAt, formatClock, secondsLeft } from './meditation';
import './mystery-lotus.css';

const MAIL = `mailto:${seller.email}`;

function Lotus() {
  return <svg className="ml-lotus" viewBox="0 0 200 120" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
    <path d="M100 108C74 84 74 40 100 10c26 30 26 74 0 98Z" />
    <path d="M100 108C62 100 44 66 52 30c28 8 46 38 48 78ZM100 108c38-8 56-42 48-78-28 8-46 38-48 78Z" />
    <path d="M100 108C58 114 24 94 12 58c36-4 70 16 88 50ZM100 108c42 6 76-14 88-50-36-4-70 16-88 50Z" />
  </svg>;
}

function PairsWith({ slug }: { slug?: string }) {
  const pick = incense.find((item) => item.slug === slug);
  if (!pick) return null;
  return <p className="ml-pair">Pairs well with <a href={pick.url} target="_blank" rel="noopener noreferrer">{pick.name}<span className="ml-sr"> at Lotus Zen Incense, opens in a new tab</span> ↗</a></p>;
}

function ClothingCard({ item }: { item: ClothingItem }) {
  const buyable = canBuy(item, seller, import.meta.env.DEV);
  return <article className="ml-item">
    {item.image ? <img className="ml-photo" src={item.image} alt={item.imageAlt || item.name} loading="lazy" /> : <div className="ml-photo ml-photo-empty"><Lotus /></div>}
    <div className="ml-item-head"><h3>{item.name}</h3>{item.price ? <span>{formatPrice(item.price)}</span> : null}</div>
    <p>{item.description}</p>
    {item.sizes.length > 0 && <p className="ml-meta">Sizes {item.sizes.join(' / ')}</p>}
    {buyable ? <a className="ml-button" href={item.paymentLink}>Buy {item.name}</a> : <span className="ml-soon">Coming soon</span>}
    <PairsWith slug={item.pairsWith} />
  </article>;
}

function Breathing() {
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [now, setNow] = useState(0);
  useEffect(() => {
    if (startedAt === null) return;
    const tick = window.setInterval(() => setNow(Date.now()), 200);
    return () => window.clearInterval(tick);
  }, [startedAt]);
  const running = startedAt !== null;
  const phase = breathAt(running ? now - startedAt : 0);
  const toggle = () => { const time = Date.now(); setNow(time); setStartedAt(running ? null : time); };
  const wide = running && phase.label !== 'Breathe out';
  return <article className="ml-tool">
    <h3>Breathe</h3>
    <p>In for {BREATH[0].seconds}, hold for {BREATH[1].seconds}, out for {BREATH[2].seconds}. Follow the circle for as long as you like.</p>
    <div className="ml-stage">
      <div className={`ml-breath${wide ? ' ml-breath-wide' : ''}`} style={{ transitionDuration: `${running ? phase.seconds : 0.6}s` }} />
      <div className="ml-stage-text"><b>{running ? phase.label : 'Ready'}</b>{running && <span>{phase.count}</span>}</div>
    </div>
    <button type="button" className="ml-button" onClick={toggle}>{running ? 'Stop' : 'Start breathing'}</button>
  </article>;
}

// A soft bell made in the browser, so there is no sound file to load or license.
function ringBell(audio: AudioContext) {
  const start = audio.currentTime + 0.02;
  [[396, 0.22, 6], [794, 0.09, 4], [1190, 0.04, 2.5]].forEach(([frequency, volume, length]) => {
    const tone = audio.createOscillator();
    const gain = audio.createGain();
    tone.frequency.value = frequency;
    gain.gain.setValueAtTime(0, start);
    gain.gain.linearRampToValueAtTime(volume, start + 0.01);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + length);
    tone.connect(gain).connect(audio.destination);
    tone.start(start);
    tone.stop(start + length);
  });
}

function SitTimer() {
  const [minutes, setMinutes] = useState(5);
  const [bell, setBell] = useState(false);
  const [left, setLeft] = useState<number | null>(null);
  const [done, setDone] = useState(false);
  const endsAt = useRef(0);
  const audio = useRef<AudioContext | null>(null);
  const bellOn = useRef(bell);
  bellOn.current = bell;
  const running = left !== null;

  useEffect(() => {
    if (!running) return;
    const tick = window.setInterval(() => {
      const next = secondsLeft(endsAt.current, Date.now());
      if (next > 0) { setLeft(next); return; }
      setLeft(null);
      setDone(true);
      if (bellOn.current && audio.current) ringBell(audio.current);
    }, 250);
    return () => window.clearInterval(tick);
  }, [running]);
  useEffect(() => () => { void audio.current?.close(); audio.current = null; }, []);

  // Browsers only allow sound that follows a press, so the audio is unlocked by a press and only if the bell is on.
  const unlock = () => { audio.current ??= new AudioContext(); void audio.current.resume(); };
  const toggle = () => {
    setDone(false);
    if (running) { setLeft(null); return; }
    if (bell) unlock();
    endsAt.current = Date.now() + minutes * 60_000;
    setLeft(minutes * 60);
  };

  return <article className="ml-tool">
    <h3>Sit</h3>
    <p>Pick a length, press start and put the screen down. Keep this page open while you sit.</p>
    <div className="ml-stage"><div className="ml-clock" role="timer" aria-label="Time left">{formatClock(left ?? minutes * 60)}</div></div>
    <fieldset className="ml-lengths" disabled={running}><legend className="ml-sr">Length in minutes</legend>
      {[3, 5, 10, 20].map((option) => <button type="button" key={option} aria-pressed={minutes === option} onClick={() => { setMinutes(option); setDone(false); }}>{option} min</button>)}
    </fieldset>
    <label className="ml-check"><input type="checkbox" checked={bell} onChange={(event) => { setBell(event.target.checked); if (event.target.checked && running) unlock(); }} /> Ring a bell at the end</label>
    <button type="button" className="ml-button" onClick={toggle}>{running ? 'End early' : 'Start sitting'}</button>
    <p className="ml-done" role="status">{done ? 'Your sit is complete.' : ''}</p>
  </article>;
}

function TrackCard({ track }: { track: Track }) {
  const [open, setOpen] = useState(false);
  const src = playerUrl(track);
  if (!src) return null;
  return <article className="ml-track">
    <div className="ml-item-head"><div><h3>{track.title}</h3><p>{track.artist}</p></div>
      <button type="button" className="ml-button" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? 'Close' : 'Open'} player<span className="ml-sr"> for {track.title}</span></button></div>
    {open && <iframe src={src} title={`${track.title} by ${track.artist}`} allow="encrypted-media; fullscreen" />}
  </article>;
}

export function MysteryLotusPage() {
  return <main className="ml-page">
    <section className="work-intro ml-intro">
      <div className="eyebrow"><span className="status-dot" /> Creative Suppliers / Mystery Lotus</div>
      <Lotus />
      <h1>Mystery<br /><em>Lotus.</em></h1>
      <div className="intro-bottom">
        <p>Clothing, incense, and a few quiet things to explore.</p>
        <nav className="ml-jump" aria-label="On this page"><a href="#shop">Shop ↓</a><a href="#meditate">Meditate ↓</a><a href="#listen">Listen ↓</a></nav>
      </div>
    </section>

    <section className="ml-section" id="shop">
      <Reveal className="ml-heading"><span className="section-label">Shop / Clothing</span><h2>Wear it</h2></Reveal>
      {clothing.length > 0
        ? <div className="ml-grid">{clothing.map((item) => <ClothingCard key={item.slug} item={item} />)}</div>
        : <Reveal className="ml-empty"><h3>Mystery Lotus clothing is coming soon.</h3><div><a className="ml-button" href={`${MAIL}?subject=Mystery%20Lotus%20clothing`}>Ask to hear first</a><PairsWith slug="sandalwood-small" /></div></Reveal>}
    </section>

    <section className="ml-section" id="incense">
      <Reveal className="ml-heading"><span className="section-label">Shop / Incense</span><h2>Burn it</h2><p>Four Japanese picks from Lotus Zen Incense. They sell and deliver these, so you check out on their site.</p></Reveal>
      <div className="ml-grid ml-grid-incense">{incense.map((item, index) => <Reveal as="article" className="ml-item ml-incense" key={item.slug} delay={index * 70}>
        <span className="ml-meta">{item.maker}</span>
        <h3>{item.name}</h3>
        <p>{item.scent}</p>
        <p className="ml-meta">{item.detail}</p>
        <b>{formatPrice(item.price)}</b>
        <a className="ml-button" href={item.url} target="_blank" rel="noopener noreferrer">Buy at Lotus Zen Incense<span className="ml-sr">: {item.name}, opens in a new tab</span> ↗</a>
      </Reveal>)}</div>
      <p className="ml-meta">Prices checked on {incenseCheckedOn}. Lotus Zen Incense sets the final price.</p>
    </section>

    <section className="ml-section ml-night" id="meditate">
      <Reveal className="ml-heading"><span className="section-label">Meditate</span><h2>Be still</h2><p>Two small tools. Nothing starts until you press it.</p></Reveal>
      <div className="ml-tools"><Breathing /><SitTimer /></div>
    </section>

    <section className="ml-section" id="listen">
      <Reveal className="ml-heading"><span className="section-label">Listen</span><h2>Chill music</h2>{tracks.length > 0 && <p>Open a player when you want one. Nothing plays by itself.</p>}</Reveal>
      {tracks.length > 0 ? tracks.map((track) => <TrackCard key={track.embedUrl} track={track} />) : <Reveal className="ml-empty"><h3>The first tracks are coming soon.</h3></Reveal>}
    </section>

    <section className="ml-section ml-small" aria-label="Shop information">
      <div><h2>Clothing</h2><p>{seller.delivery || 'Delivery costs will be shown here before anything goes on sale.'}</p><p>{seller.returns || 'Returns details will be shown here before anything goes on sale.'}</p></div>
      <div><h2>Incense</h2><p>Sold by Lotus Zen Incense. See their <a href="https://lotuszenincense.co.uk/pages/shipping-and-returns" target="_blank" rel="noopener noreferrer">delivery and returns ↗</a>.</p></div>
      <div><h2>Privacy</h2><p>The meditation tools run on your device and save nothing. A music player loads from its own provider only when you open it.</p></div>
      <div><h2>Seller</h2><p>{seller.name}{seller.address ? <><br />{seller.address}</> : null}<br /><a href={MAIL}>{seller.email}</a></p><p>Mystery Lotus is also our media production and publishing imprint. <a href={`${MAIL}?subject=Mystery%20Lotus%20enquiry`}>Get in touch ↗</a></p></div>
    </section>
  </main>;
}
