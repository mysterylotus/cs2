import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { projects, type Project } from './data/projects';

function Header() {
  return <header className="site-header">
    <Link to="/" className="wordmark" aria-label="Creative Suppliers home">CREATIVE<br />SUPPLIERS<span className="wordmark-dot">.</span></Link>
    <nav className="main-nav" aria-label="Main navigation">
      <Link to="/">Work <span className="nav-count">({String(projects.length).padStart(2, '0')})</span></Link>
      <Link to="/talent">Talent</Link>
      <Link to="/impact">Impact</Link>
      <Link to="/about">About</Link>
      <a href="mailto:accounts@creativesuppliers.co">Contact <span className="nav-arrow">↗</span></a>
    </nav>
  </header>;
}

function Footer() {
  return <footer className="site-footer">
    <div><span className="footer-kicker">THE CREATIVE SUPPLIERS LTD</span><p>Production, talent and moving image.<br />Made with imagination.</p></div>
    <div className="footer-right"><a href="mailto:accounts@creativesuppliers.co">Start a conversation ↗</a><span>London · Working everywhere</span><span>© {new Date().getFullYear()} Creative Suppliers</span></div>
  </footer>;
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  return <Link to={`/work/${project.slug}`} className={`project-card ${index % 5 === 1 ? 'card-tall' : ''}`}>
    <div className="card-image-wrap">
      <img src={project.image} alt={project.client || project.title} loading={index < 4 ? 'eager' : 'lazy'} onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1400&q=85'; }} />
      <span className="card-index">{String(index + 1).padStart(2, '0')}</span>
      <span className="card-open" aria-hidden="true">↗</span>
    </div>
    <div className="card-caption"><div><h2>{project.client || project.title}</h2><p>{project.title !== (project.client || project.title) ? project.title : project.summary}</p></div><span className="card-category">{project.category}</span></div>
  </Link>;
}

function WorkPage() {
  const [filter, setFilter] = useState('All work');
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLElement>(null);
  const categories = useMemo(() => ['All work', ...Array.from(new Set(projects.map((p) => p.category)))], []);
  const visible = filter === 'All work' ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const section = scrollSectionRef.current;
    const carousel = carouselRef.current;
    if (!section || !carousel) return;

    let maxScroll = 0;
    let sectionTop = 0;
    let frame = 0;

    const measure = () => {
      maxScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
      sectionTop = section.getBoundingClientRect().top + window.scrollY;
      section.style.height = `${window.innerHeight + maxScroll}px`;
      updatePosition();
    };

    const updatePosition = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!section || !carousel) return;
        const progress = Math.min(maxScroll, Math.max(0, window.scrollY - sectionTop));
        carousel.scrollLeft = progress;
      });
    };

    measure();
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', measure);
    };
  }, [visible.length, filter]);

  const moveCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const section = scrollSectionRef.current;
    if (!carousel || !section) return;
    const slide = carousel.querySelector<HTMLElement>('.project-card');
    const distance = slide ? slide.getBoundingClientRect().width + 20 : carousel.clientWidth * 0.8;
    const nextScroll = Math.min(carousel.scrollWidth - carousel.clientWidth, Math.max(0, carousel.scrollLeft + distance * direction));
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: sectionTop + nextScroll, behavior: 'smooth' });
  };

  const changeFilter = (category: string) => {
    setFilter(category);
    if (carouselRef.current) carouselRef.current.scrollLeft = 0;
  };

  return <>
    <section className="work-intro">
      <div className="eyebrow"><span className="status-dot" /> Independent thinking. Connected delivery. <span className="intro-year">London / Worldwide</span></div>
      <h1>Supporting<br /><em>creatives.</em></h1>
      <div className="intro-bottom"><p>Supplying businesses with creative direction, strategy and AV solutions, from brief to delivery.</p><span className="scroll-note">Creative thinking / Technical possibility<br />Scroll down to explore ↓</span></div>
    </section>
    <section className="work-section-scroll" ref={scrollSectionRef} aria-label="Selected projects">
      <div className="work-section-sticky">
        <div className="work-section">
          <div className="work-toolbar">
            <span className="section-label">Projects / {String(visible.length).padStart(2, '0')}</span>
            <div className="filters" aria-label="Filter projects">{categories.map((category) => <button key={category} onClick={() => changeFilter(category)} className={filter === category ? 'filter active' : 'filter'}>{category}</button>)}</div>
          </div>
          <div className="carousel-controls"><span className="carousel-hint">Scroll down to move through the projects</span><div className="carousel-buttons"><button type="button" aria-label="Previous projects" onClick={() => moveCarousel(-1)} className="carousel-button">←</button><button type="button" aria-label="Next projects" onClick={() => moveCarousel(1)} className="carousel-button">→</button></div></div>
          <div className="project-carousel" ref={carouselRef} aria-label="Project carousel">
            {visible.map((project) => <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />)}
          </div>
        </div>
      </div>
    </section>
    <section className="contact-band"><span className="eyebrow">Have something in mind?</span><a href="mailto:accounts@creativesuppliers.co">Let's make it happen <span>↗</span></a></section>
  </>;
}
function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((item) => item.slug === slug);
  const index = projects.findIndex((item) => item.slug === slug);
  useEffect(() => { if (project) document.title = `${project.client || project.title} | Creative Suppliers`; }, [project]);
  if (!project) return <Navigate to="/" replace />;
  const next = projects[(index + 1) % projects.length];
  return <main className="project-detail">
    <div className="detail-topline"><Link to="/" className="back-link">← All work</Link><span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span><span>{project.category}{project.year ? ` / ${project.year}` : ''}</span></div>
    <section className="detail-heading"><div className="eyebrow">Project / {project.category}</div><h1>{project.client || project.title}<br /><em>{project.client ? project.title : ''}</em></h1><p className="detail-summary">{project.summary}</p></section>
    <div className="detail-hero"><img src={project.image} alt={project.client || project.title} onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1800&q=85'; }} /></div>
    <section className="detail-content"><div className="detail-meta"><div><span className="meta-label">Category</span><strong>{project.category}</strong></div>{project.year && <div><span className="meta-label">Year</span><strong>{project.year}</strong></div>}{project.role && <div><span className="meta-label">Role</span><strong>{project.role}</strong></div>}</div>
      <div className="detail-copy">
        <span className="eyebrow">The project</span>
        <div>
          <p>{project.summary}</p>
          {(project.details || []).map((detail) => <p key={detail}>{detail}</p>)}
          {project.youtubeId && (
            <div className="video-frame">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0&modestbranding=1`}
                title={`${project.client || project.title} video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                loading="lazy"
              />
            </div>
          )}
          {project.externalUrl && (
            <a
              className="text-link"
              href={project.externalUrl}
              target={project.externalUrl.startsWith('mailto:') ? undefined : '_blank'}
              rel="noreferrer"
            >
              {project.youtubeId ? 'Watch the full project on YouTube' : 'Explore project / external credit'} <span>↗</span>
            </a>
          )}
        </div>
      </div>
    </section>
    <Link to={`/work/${next.slug}`} className="next-project"><div><span className="eyebrow">Next project</span><h2>{next.client || next.title}</h2><p>{next.title}</p></div><span className="next-arrow">↗</span></Link>
  </main>;
}

function AboutPage() {
  return <main className="about-page"><div className="eyebrow">About Creative Suppliers</div><h1>Good work starts<br />with <em>good people.</em></h1><div className="about-body"><p>Creative Suppliers is an independent production and creative support company working across film, television, music, branded content, talent and live experiences.</p><p>We connect ideas with the right people and practical production expertise, helping ambitious work move from first conversation to final delivery.</p><a className="text-link" href="mailto:accounts@creativesuppliers.co">Tell us what you are working on <span>↗</span></a></div><div className="about-services"><div><span>01</span><h2>Production</h2><p>Film, television, music video and commercial production support.</p></div><div><span>02</span><h2>Talent</h2><p>Model and performer representation, casting and creative collaboration.</p></div><div><span>03</span><h2>Live and media</h2><p>Live events, audiovisual experiences and moving image.</p></div></div></main>;
}

type TalentProfile = { name: string; category: string; location: string; image: string; note: string; star?: boolean };

const talentProfiles: TalentProfile[] = [
  { name: 'Featured Talent 01', category: 'Models', location: 'London', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85', note: 'Editorial / Beauty', star: true },
  { name: 'Featured Talent 02', category: 'Models', location: 'London', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85', note: 'Fashion / Commercial', star: true },
  { name: 'Featured Talent 03', category: 'Performers', location: 'London', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85', note: 'On camera / Screen', star: true },
  { name: 'Featured Talent 04', category: 'Crew', location: 'London', image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85', note: 'Lifestyle / Social' },
  { name: 'Featured Talent 05', category: 'Models', location: 'London', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85', note: 'Fashion / Editorial', star: true },
  { name: 'Featured Talent 06', category: 'Presenters', location: 'London', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85', note: 'Presenter / Host', star: true },
  { name: 'Featured Talent 07', category: 'Performers', location: 'London', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85&sat=-20', note: 'Performance / Music' },
  { name: 'Featured Talent 08', category: 'Crew', location: 'London', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85&sat=-20', note: 'Campaigns / Digital' },
];

function TalentPage() {
  const [category, setCategory] = useState('All talent');
  const [search, setSearch] = useState('');
  const categories = ['All talent', 'Models', 'Performers', 'Presenters', 'Crew'];
  const visible = talentProfiles.filter((profile) => {
    const categoryMatch = category === 'All talent' || profile.category === category;
    const searchMatch = `${profile.name} ${profile.category} ${profile.note}`.toLowerCase().includes(search.toLowerCase());
    return categoryMatch && searchMatch;
  });

  return <main className="talent-page">
    <section className="talent-intro">
      <div className="eyebrow"><span className="status-dot" /> Creative Suppliers / Talent</div>
      <div className="talent-heading-row"><h1>People<br /><em>with presence.</em></h1><p>A considered roster of talent for fashion, film, campaigns and culture. Find the right face, voice or personality for your next project.</p></div>
      <div className="talent-subnav"><span>London / Worldwide</span><span>Representation and booking</span><a href="mailto:accounts@creativesuppliers.co?subject=Talent%20booking%20enquiry">Enquire about talent ↗</a></div>
    </section>
    <section className="talent-roster" aria-label="Talent roster">
      <div className="talent-toolbar"><div className="talent-filters" aria-label="Filter talent">{categories.map((item) => <button key={item} className={category === item ? 'talent-filter active' : 'talent-filter'} onClick={() => setCategory(item)}>{item}</button>)}</div><label className="talent-search"><span>Search roster</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Name or category" aria-label="Search talent by name or category" /></label></div>
      <div className="talent-results-line"><span>Talent / {String(visible.length).padStart(2, '0')}</span><span>Selected profiles</span></div>
      {visible.length ? <div className="talent-grid">{visible.map((profile, index) => <article className="talent-card" key={profile.name}><a className="talent-image" href={`mailto:accounts@creativesuppliers.co?subject=${encodeURIComponent(`Enquiry about ${profile.name}`)}`} aria-label={`Enquire about ${profile.name}`}><img src={profile.image} alt="Talent portfolio placeholder" loading={index < 4 ? 'eager' : 'lazy'} /><span className="talent-card-arrow">↗</span></a><div className="talent-card-caption"><div><h2>{profile.name}</h2><p>{profile.note}</p></div><span>{profile.category}</span></div><div className="talent-card-meta"><span>{profile.location}</span><a href={`mailto:accounts@creativesuppliers.co?subject=${encodeURIComponent(`Enquiry about ${profile.name}`)}`}>Profile / Enquire ↗</a></div></article>)}</div> : <p className="talent-empty">No profiles match your search. Try another name or category.</p>}
      <p className="talent-note">Portfolio preview. Replace the sample profile names and images with your represented talent before publishing.</p>
    </section>
    <section className="talent-cta"><div><span className="eyebrow">Casting or booking</span><h2>Looking for<br /><em>the right fit?</em></h2></div><a href="mailto:accounts@creativesuppliers.co?subject=Talent%20booking%20enquiry">Talk to our team <span>↗</span></a></section>
  </main>;
}

const impactStars = talentProfiles.filter((profile) => profile.star);

function ImpactPage() {
  const starCount = String(impactStars.length).padStart(2, '0');
  return <main className="impact-page">
    <section className="talent-intro">
      <div className="eyebrow"><span className="status-dot" /> Creative Suppliers / Impact</div>
      <div className="talent-heading-row">
        <h1>People make<br /><em>the impact.</em></h1>
        <p>A first look at the stars behind the work: the faces, voices and presence shaping Creative Suppliers. Real stories and photography to follow.</p>
      </div>
      <div className="talent-subnav">
        <span>The stars / {starCount}</span>
        <span>Placeholder profiles</span>
        <Link to="/talent">Full roster ↗</Link>
      </div>
    </section>
    <section className="impact-stars" aria-label="Featured stars">
      <div className="talent-toolbar impact-toolbar">
        <span className="section-label">Star profiles / {starCount}</span>
        <span className="impact-toolbar-note">Temporary images / Placeholder profiles</span>
      </div>
      <div className="star-grid">
        {impactStars.map((profile, index) => {
          const enquiry = `mailto:accounts@creativesuppliers.co?subject=${encodeURIComponent(`Enquiry about ${profile.name}`)}`;
          return <article className={index === 0 ? 'star-card star-card-feature' : 'star-card'} key={profile.name}>
            <a className="star-image" href={enquiry} aria-label={`Enquire about ${profile.name}`}>
              <img src={profile.image} alt={`${profile.name} placeholder portrait`} loading={index === 0 ? 'eager' : 'lazy'} />
              <span className="star-index">{String(index + 1).padStart(2, '0')}</span>
              {index === 0 && <span className="star-badge">Featured</span>}
              <span className="star-open" aria-hidden="true">↗</span>
            </a>
            <div className="star-caption">
              <div><h2>{profile.name}</h2><p>{profile.note}</p></div>
              <span>{profile.category}</span>
            </div>
            <div className="star-meta">
              <span>{profile.location} · Agency / manager TBC</span>
              <a href={enquiry}>Enquire ↗</a>
            </div>
          </article>;
        })}
      </div>
      <p className="talent-note">First-pass placeholders. Replace the sample names, images, credits and stories with approved talent content before publishing.</p>
    </section>
    <section className="talent-cta impact-cta">
      <div><span className="eyebrow">The full roster</span><h2>More faces.<br /><em>Same presence.</em></h2></div>
      <Link to="/talent">Browse talent <span>↗</span></Link>
    </section>
  </main>;
}

const staticPageTitles: Record<string, string> = {
  '/': 'Creative Suppliers | Selected Work',
  '/talent': 'Talent | Creative Suppliers',
  '/impact': 'Impact | Creative Suppliers',
  '/about': 'About | Creative Suppliers',
};

function App() {
  const location = useLocation();
  const isModelsPage = location.pathname === '/talent' || location.pathname === '/impact' || location.pathname.startsWith('/models');

  useEffect(() => {
    window.scrollTo(0, 0);
    const title = staticPageTitles[location.pathname];
    if (title) document.title = title;
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('theme-blue-body', isModelsPage);
    const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (metaTheme) metaTheme.content = isModelsPage ? '#e8eff9' : '#e7e5df';
  }, [isModelsPage]);

  return <div className={isModelsPage ? 'site-shell theme-blue' : 'site-shell'}>
    <Header />
    <Routes>
      <Route path="/" element={<WorkPage />} />
      <Route path="/work/:slug" element={<ProjectPage />} />
      <Route path="/about" element={<AboutPage />} />
      <Route path="/talent" element={<TalentPage />} />
      <Route path="/impact" element={<ImpactPage />} />
      <Route path="/founder" element={<Navigate to="/about" replace />} />
      <Route path="/portfolio" element={<Navigate to="/" replace />} />
      <Route path="/media" element={<Navigate to="/" replace />} />
      <Route path="/software" element={<Navigate to="/" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
    <Footer />
  </div>;
}

export default App;
