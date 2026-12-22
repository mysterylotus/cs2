import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { PLAN, Title, useMotion } from './shared';

// The offer that leads the home page. Change these lines to lead with a different service.
const OFFER = {
  title: ['We plan, make', 'and place', 'creative work.'],
  who: 'For charities, community interest companies and small businesses. Based in London.',
  statement: 'Tell us your audience, your area and your rough budget. We come back with a one-page plan.',
};

const PARTS = [
  ['Media', 'Plan and place outdoor and field marketing campaigns to fit your budget.'],
  ['Studio', 'Commercials, content and shoots, crewed and run for you.'],
  ['Rights', 'Contracts, paperwork and admin, so what you make stays yours.'],
  ['Data', 'Maps and data that show where the need is.'],
];

export function LandingPage() {
  const ref = useMotion<HTMLElement>((root) => {
    const q = gsap.utils.selector(root);
    // 1. The title rises on arrival, then grows and fades as you scroll into the page.
    gsap.from(q('.hero .line > span'), { yPercent: 110, duration: 1.3, ease: 'expo.out', stagger: 0.12 });
    gsap.to(q('.hero h1'), { scale: 1.18, opacity: 0, ease: 'none', scrollTrigger: { trigger: q('.hero')[0], start: 'top top', end: 'bottom 35%', scrub: true } });
    // 2. The statement lights up word by word.
    gsap.fromTo(q('.say span'), { opacity: 0.14 }, { opacity: 1, ease: 'none', stagger: 0.5, scrollTrigger: { trigger: q('.say')[0], start: 'top top', end: 'bottom bottom', scrub: true } });
    q('[data-rise]').forEach((el) => gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } }));
    // 3. Each panel is covered by the next, and settles back as it goes.
    const panels = q('.panel');
    panels.forEach((panel, i) => {
      gsap.from(panel.querySelector('h2'), { yPercent: 45, ease: 'none', scrollTrigger: { trigger: panel, start: 'top bottom', end: 'top top', scrub: true } });
      if (panels[i + 1]) gsap.to(panel.firstElementChild, { scale: 0.9, opacity: 0.25, ease: 'none', scrollTrigger: { trigger: panels[i + 1], start: 'top bottom', end: 'top top', scrub: true } });
    });
  });

  return <main className="home" ref={ref}>
    <section className="hero"><Title lines={OFFER.title} /><div><p>{OFFER.who}</p><a href={PLAN}>Ask for a one-page plan</a></div></section>
    <section className="say"><p aria-label={OFFER.statement}>{OFFER.statement.split(' ').map((word, i) => <span key={i} aria-hidden="true">{word} </span>)}</p></section>
    <section className="parts"><h2>What we do</h2><dl>{PARTS.map(([name, note]) => <div key={name} data-rise><dt>{name}</dt><dd>{note}</dd></div>)}</dl></section>
    <section className="panel media"><Link to="/media"><h2>Media</h2><p>Outdoor advertising, field marketing and production, planned around your audience.</p><b>Go to Media</b></Link></section>
    <section className="panel fork"><a href="/the-fork/"><h2>The Fork</h2><p>Mentoring, creative enterprise and routes into work for young Londoners. Led by Life of Focus.</p><b>Go to The Fork</b><img src="/the-fork/img/friendly-offer.jpg" alt="" /></a></section>
    <section className="panel daydream"><Link to="/daydream"><h2>Daydream</h2><p>Don’t Forget to Daydream: careers events in schools, and the studio that services them.</p><b>Go to Daydream</b></Link></section>
    <section className="panel journal-door"><Link to="/journal"><h2>Journal</h2><p>The people we work with, in their own words.</p><b>Read the journal</b></Link></section>
  </main>;
}
