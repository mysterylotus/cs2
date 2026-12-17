import { useEffect } from 'react';
import { Link } from 'react-router-dom';

const MAIL = 'mailto:accounts@creativesuppliers.co';

const ranges = [
  { n: '01', title: 'Vintage audio', text: 'Restored and tested hi-fi, turntables, amps, speakers and tape decks. Every piece is checked before it is listed, and described plainly, flaws included.' },
  { n: '02', title: 'Cables and connection', text: 'Audio, video and network cable, adaptors and fittings, in the lengths and specs people actually need. Priced fairly for home users and small studios.' },
  { n: '03', title: 'Kit for organisations', text: 'Sourced and supplied AV and IT kit for community groups, studios and small businesses, quoted per job.' },
];

const loop = [
  { n: '01', title: 'Part of what the shop makes goes back', text: 'A fixed share of the shop\u2019s profit goes into a pot for the community organisations we work with, starting with CACE.' },
  { n: '02', title: 'We buy from the network first', text: 'Photography, packaging, repairs, delivery and design are offered to people and organisations in our network before anywhere else.' },
  { n: '03', title: 'Room for people to start', text: 'The shop is run so that someone starting out in retail or restoration can learn the work alongside it.' },
];

export default function MysteryLotusPage() {
  useEffect(() => { document.title = 'Mystery Lotus | Vintage audio and tech'; }, []);

  return <main className="ml-page">
    <section className="ml-intro">
      <div className="eyebrow"><span className="status-dot" /> Creative Suppliers / Mystery Lotus <span className="intro-year">Shop opening soon</span></div>
      <h1>Mystery<br /><em>Lotus.</em></h1>
      <div className="intro-bottom">
        <p>Vintage audio and everyday tech, sold fairly, with the money kept moving through the community around it.</p>
        <span className="scroll-note">Vintage audio / Cables / Kit<br />London</span>
      </div>
    </section>

    <section className="ml-section" aria-label="What we sell">
      <div className="ml-label"><span className="section-label">What we sell</span></div>
      <div className="ml-grid">
        {ranges.map((r) => <article className="ml-card" key={r.n}><span className="ml-num">{r.n}</span><h2>{r.title}</h2><p>{r.text}</p></article>)}
      </div>
    </section>

    <section className="ml-section ml-dark" aria-label="Where the money goes">
      <div className="ml-label"><span className="section-label">Where the money goes</span></div>
      <h2 className="ml-statement">A shop that <em>gives work</em> and money back.</h2>
      <div className="ml-grid">
        {loop.map((r) => <article className="ml-card" key={r.n}><span className="ml-num">{r.n}</span><h3>{r.title}</h3><p>{r.text}</p></article>)}
      </div>
    </section>

    <section className="ml-section" aria-label="Status">
      <div className="ml-label"><span className="section-label">Status</span></div>
      <div className="ml-status">
        <p>The online shop is being set up. Until it opens, this page is the front door: if you want something specific, or you want to supply, repair or photograph for the shop, get in touch.</p>
        <a className="text-link" href={`${MAIL}?subject=Mystery%20Lotus%20enquiry`}>Ask about Mystery Lotus <span>↗</span></a>
        <p className="ml-back"><Link to="/" className="back-link">← Back to Creative Suppliers</Link></p>
      </div>
    </section>

    <section className="contact-band"><span className="eyebrow">Selling, repairing or sourcing?</span><a href={`${MAIL}?subject=Mystery%20Lotus%20partner`}>Work with us <span>↗</span></a></section>
  </main>;
}
