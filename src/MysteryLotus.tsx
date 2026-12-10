import { Link } from 'react-router-dom';

const contact = 'accounts@creativesuppliers.co';

export function MysteryLotusPage() {
  return <main className="ml-page">
    <section className="ml-hero">
      <div className="eyebrow"><span className="status-dot" /> Mystery Lotus / Media</div>
      <h1>Mystery<br /><em>Lotus.</em></h1>
      <div className="ml-hero-bottom">
        <p>Media production and publishing, from an imprint of Creative Suppliers. We make moving image work and look after the rights and admin for the artists and writers behind it.</p>
        <a className="text-link" href={`mailto:${contact}?subject=Mystery%20Lotus%20enquiry`}>Start a conversation <span>↗</span></a>
      </div>
    </section>

    <section className="ml-split" id="production">
      <div><span className="section-label">01 / Production</span></div>
      <div>
        <h2>Production</h2>
        <p>Commercials, branded content, music video and short film, produced end to end or as production support alongside your own team.</p>
        <ul className="ml-list">
          <li>Commercials and branded content</li>
          <li>Music video and live content</li>
          <li>Documentary and short film</li>
        </ul>
        <p className="ml-placeholder">[PLACEHOLDER: selected Mystery Lotus production credits and stills to be added]</p>
      </div>
    </section>

    <section className="ml-split" id="publishing">
      <div><span className="section-label">02 / Publishing</span></div>
      <div>
        <h2>Publishing</h2>
        <p>Publishing administration for independent artists and writers: registrations, splits and identifiers, royalty collection and reporting, and sync and licensing enquiries.</p>
        <ul className="ml-list">
          <li>Music publishing admin and sync</li>
          <li>Neighbouring rights registration and collection</li>
          <li>Books and poetry: PR, advertising and rights support</li>
        </ul>
        <p className="ml-placeholder">[PLACEHOLDER: publishing roster, terms and onboarding checklist to be added]</p>
      </div>
    </section>

    <section className="ml-animation" id="animation">
      <div className="eyebrow">Coming soon</div>
      <h2>Mystery Lotus <em>Animation</em></h2>
      <p>A new strand for animated work. The landing page is a placeholder for now.</p>
      <Link className="text-link" to="/mystery-lotus/animation">See the animation page <span>↗</span></Link>
    </section>
  </main>;
}

export function MysteryLotusAnimationPage() {
  return <main className="ml-page ml-anim-page">
    <section className="ml-hero">
      <div className="eyebrow"><span className="status-dot" /> Mystery Lotus / Animation</div>
      <h1>Animation<br /><em>coming soon.</em></h1>
      <div className="ml-hero-bottom">
        <p>[PLACEHOLDER: one or two lines on what Mystery Lotus Animation will make, to be written.]</p>
        <a className="text-link" href={`mailto:${contact}?subject=Mystery%20Lotus%20Animation`}>Register your interest <span>↗</span></a>
      </div>
    </section>
    <section className="ml-stage" aria-label="Animation showreel placeholder">
      <div className="ml-stage-box"><span>[PLACEHOLDER: animation reel / hero loop]</span></div>
    </section>
    <section className="ml-split">
      <div><span className="section-label">Notes</span></div>
      <div>
        <p className="ml-placeholder">[PLACEHOLDER: the "choir" element mentioned in the brief goes here once confirmed.]</p>
        <Link className="text-link" to="/mystery-lotus"><span>←</span> Back to Mystery Lotus</Link>
      </div>
    </section>
  </main>;
}
