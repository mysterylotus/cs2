import { useEffect } from 'react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { JournalPage, PostPage } from './Journal';
import { LandingPage } from './Landing';
import { DaydreamPage, MediaPage, ProjectPage, ProjectsPage, WorkPage } from './Media';
import { Footer, Header, MAIL, pageRise, Title, useMotion } from './shared';

function AboutPage() {
  const ref = useMotion<HTMLElement>(pageRise);
  return <main className="page" ref={ref}>
    <Title lines={['How it all', 'fits together.']} />
    <p className="lead" data-rise>Creative Suppliers is a London company, started in 2023. We do the strategy, production and media for charities, community interest companies and small businesses.</p>
    <dl className="offer">
      <div data-rise><dt>Creative Suppliers</dt><dd>The company. It covers media, studio, rights and data. <Link to="/media">Start with media</Link>.</dd></div>
      <div data-rise><dt>The Fork</dt><dd>A youth enterprise programme for Londoners aged 14 to 24. Life of Focus leads it, and we make campaigns with the young people. <a href="/the-fork/">See The Fork</a>.</dd></div>
      <div data-rise><dt>Don’t Forget to Daydream</dt><dd>Careers events in schools, and the studio that services them. <Link to="/daydream">See Daydream</Link>.</dd></div>
      <div data-rise><dt>Talent</dt><dd>We represent models, working alongside agencies in other countries. <Link to="/talent">See talent</Link>.</dd></div>
      <div data-rise><dt>Who runs it</dt><dd>Julian Ofori-Sey, from a background in TV, film and outdoor media. <Link to="/work">See past credits</Link>.</dd></div>
    </dl>
  </main>;
}

type TalentProfile = { name: string; category: string; location: string; image: string };

// Add represented talent here, with their written consent. The roster stays hidden until there is at least one.
const talentProfiles: TalentProfile[] = [];

function TalentPage() {
  const ref = useMotion<HTMLElement>(pageRise);
  return <main className="page" ref={ref}>
    <Title lines={['People with', 'presence.']} />
    <p className="lead" data-rise>We represent models and performers for fashion, film, campaigns and culture.</p>
    {talentProfiles.length > 0 && <ul className="roster">{talentProfiles.map((person) => <li key={person.name} data-rise><img src={person.image} alt={person.name} /><h2>{person.name}</h2><p>{person.category}, {person.location}</p></li>)}</ul>}
    <a className="go" href={`${MAIL}?subject=Talent%20booking%20enquiry`} data-rise>Ask about talent</a>
  </main>;
}

const TITLES: Record<string, string> = {
  '/': 'Creative Suppliers',
  '/media': 'Creative Suppliers Media',
  '/projects': 'What we are working on | Creative Suppliers',
  '/daydream': 'Don’t Forget to Daydream | Creative Suppliers',
  '/work': 'Past credits | Creative Suppliers',
  '/journal': 'Journal | Creative Suppliers',
  '/talent': 'Talent | Creative Suppliers',
  '/about': 'About | Creative Suppliers',
};

export default function App() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (TITLES[pathname]) document.title = TITLES[pathname];
  }, [pathname]);
  return <>
    <Header />
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/media" element={<MediaPage />} />
      <Route path="/projects" element={<ProjectsPage />} />
      <Route path="/daydream" element={<DaydreamPage />} />
      <Route path="/work" element={<WorkPage />} />
      <Route path="/work/:slug" element={<ProjectPage />} />
      <Route path="/journal" element={<JournalPage />} />
      <Route path="/journal/:slug" element={<PostPage />} />
      <Route path="/talent" element={<TalentPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/founder" element={<Navigate to="/about" replace />} />
      <Route path="/portfolio" element={<Navigate to="/work" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <Footer />
  </>;
}
