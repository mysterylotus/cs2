import './PublishingPage.css';

const enquiryEmail = 'hello@creativesuppliers.co';

const areas = [
  {
    number: '01',
    title: 'Visual art',
    intro: 'Artwork considered for digital screens, online sales and public projects.',
    examples: ['Digital out-of-home screens', 'Prints and digital pieces', 'Campaign artwork', 'Murals and public work'],
  },
  {
    number: '02',
    title: 'Music',
    intro: 'Original music and sound work considered for publishing, licensing and release.',
    examples: ['Tracks and beats', 'Sync and licensing', 'Releases and distribution', 'Production work'],
  },
  {
    number: '03',
    title: 'Games & interactive',
    intro: 'Game assets and interactive ideas developed with young creators and mentors.',
    examples: ['Game and world assets', 'Mini-games', 'Interactive pieces', 'Brand and public projects'],
  },
];

const steps = [
  {
    number: '01',
    title: 'Share the work',
    body: 'The young creator submits work with a parent or guardian involved.',
  },
  {
    number: '02',
    title: 'Agree how it can be used',
    body: 'We discuss possible uses and permissions with the creator and their parent or guardian before sharing work with a buyer.',
  },
  {
    number: '03',
    title: 'Connect with a buyer',
    body: 'CS Publishing manages enquiries and licensing conversations. Buyers communicate through us and the parent or guardian.',
  },
  {
    number: '04',
    title: 'Credit the creator',
    body: 'Selected work is credited as agreed. Paid creative opportunities are for creators aged 16 and over.',
  },
];

function interestLink(subject: string) {
  return `mailto:${enquiryEmail}?subject=${encodeURIComponent(subject)}`;
}

export default function PublishingPage() {
  return (
    <main className="publishing-page">
      <section className="publishing-hero">
        <div className="publishing-eyebrow"><span className="status-dot" /> CS Publishing / Young Creators</div>
        <div className="publishing-hero-copy">
          <h1>Young creative work,<br /><em>out in the world.</em></h1>
          <div className="publishing-hero-aside">
            <p>We are building a curated storefront for young people’s art, music and interactive work, so it can reach screens, buyers and audiences.</p>
            <p className="publishing-hero-note">A parent or guardian is involved throughout. Young creators are credited for their work. Paid creative opportunities are for people aged 16 and over.</p>
            <div className="publishing-actions">
              <a className="publishing-button" href={interestLink('CS Publishing: register interest')}>Register interest <span>↗</span></a>
              <a className="publishing-text-link" href="#areas">Explore the three areas ↓</a>
            </div>
          </div>
        </div>
        <div className="publishing-index" aria-label="Creative work categories">
          {areas.map((area) => <a key={area.number} href="#areas"><span>{area.number}</span>{area.title}<b>↘</b></a>)}
        </div>
      </section>

      <section className="publishing-section publishing-areas" id="areas">
        <div className="publishing-section-heading">
          <span className="publishing-label">What we are building</span>
          <h2>Three ways for<br />good work to travel.</h2>
        </div>
        <div className="publishing-area-list">
          {areas.map((area) => (
            <article className="publishing-area" key={area.number}>
              <span className="publishing-area-number">{area.number}</span>
              <div className="publishing-area-content">
                <h3>{area.title}</h3>
                <p>{area.intro}</p>
                <ul>{area.examples.map((example) => <li key={example}>{example}</li>)}</ul>
              </div>
              <span className="publishing-area-arrow" aria-hidden="true">↗</span>
            </article>
          ))}
        </div>
      </section>

      <section className="publishing-partners">
        <div className="publishing-partners-mark" aria-hidden="true">CS<br /><span>+</span></div>
        <div>
          <span className="publishing-label">A partnership-led approach</span>
          <h2>Rooted in the places<br />young people know.</h2>
          <p>We plan to develop the offer with schools, Violence Reduction Units (VRUs) and other youth partners. The Fork’s core programmes remain unpaid and volunteer-led; paid creative opportunities sit separately and are for creators aged 16 and over.</p>
          <a className="publishing-text-link" href={interestLink('CS Publishing: school or youth partnership')}>Talk about a partnership <span>↗</span></a>
        </div>
      </section>

      <section className="publishing-section publishing-process">
        <div className="publishing-section-heading">
          <span className="publishing-label">From submission to showcase</span>
          <h2>Clear steps.<br />People involved.</h2>
        </div>
        <div className="publishing-step-list">
          {steps.map((step) => (
            <article className="publishing-step" key={step.number}>
              <span>{step.number}</span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </article>
          ))}
        </div>
        <p className="publishing-payment-note"><strong>For under-16 creators:</strong> we do not pay children directly. Any proceeds from their work are directed to the programme, and the arrangement is explained to the family before permission is given.</p>
      </section>

      <section className="publishing-audience">
        <div className="publishing-section-heading">
          <span className="publishing-label">Who it is for</span>
          <h2>Bring a brief.<br />Bring a partner.<br />Bring an idea.</h2>
        </div>
        <div className="publishing-audience-list">
          <article><span>01 / Buyers</span><p>For brands and agencies looking for original art, music or interactive work.</p></article>
          <article><span>02 / Schools & youth partners</span><p>For schools, VRUs and youth organisations interested in shaping a local creative opportunity.</p></article>
          <article><span>03 / Families</span><p>For parents and guardians who want to ask how work is reviewed, credited and used.</p></article>
          <article><span>04 / Creators aged 16+</span><p>Paid creative opportunities are reserved for creators aged 16 and over.</p></article>
        </div>
      </section>

      <section className="publishing-cta" id="register">
        <div>
          <span className="publishing-label">CS Publishing · A Creative Suppliers initiative</span>
          <h2>Have work in mind?<br /><em>Let’s talk.</em></h2>
        </div>
        <div className="publishing-cta-action">
          <p>Tell us if you are a buyer, school, youth partner, parent or creator aged 16 and over.</p>
          <a href={interestLink('CS Publishing: register interest')}>Register interest <span>↗</span></a>
        </div>
      </section>
    </main>
  );
}
