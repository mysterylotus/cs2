import { useEffect, useLayoutEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import { projects, type Project } from './data/projects';

// Horizontal pixels the work carousel moves for every vertical pixel scrolled.
// Higher means a shorter scroll through the projects.
const SCROLL_SPEED = 2.5;

const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type RevealProps = { as?: 'div' | 'section' | 'article'; className?: string; delay?: number; children: ReactNode };

// Fades and lifts its content into place the first time it scrolls into view.
// Shows straight away for visitors who prefer reduced motion.
function Reveal({ as = 'div', className = '', delay = 0, children }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(prefersReducedMotion);
  useEffect(() => {
    const node = ref.current;
    if (!node || shown) return;
    if (!('IntersectionObserver' in window)) { setShown(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); observer.disconnect(); }
    }, { threshold: 0.05, rootMargin: '0px 0px -6% 0px' });
    observer.observe(node);
    return () => observer.disconnect();
  }, [shown]);
  const Tag = as as 'div';
  return <Tag ref={ref} className={`${className} reveal${shown ? ' revealed' : ''}`.trim()} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</Tag>;
}

function Header() {
  return <header className="site-header">
    <Link to="/" className="wordmark" aria-label="Creative Suppliers home">CREATIVE<br />SUPPLIERS<span className="wordmark-dot">.</span></Link>
    <nav className="main-nav" aria-label="Main navigation">
      <Link to="/work">Work <span className="nav-count">({String(projects.length).padStart(2, '0')})</span></Link>
      <Link to="/talent">Talent</Link>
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
  const [native] = useState(prefersReducedMotion);
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollSectionRef = useRef<HTMLElement>(null);
  const categories = useMemo(() => ['All work', ...Array.from(new Set(projects.map((p) => p.category)))], []);
  const visible = filter === 'All work' ? projects : projects.filter((p) => p.category === filter);

  useEffect(() => {
    const section = scrollSectionRef.current;
    const carousel = carouselRef.current;
    if (!section || !carousel || native) return;

    let maxScroll = 0;
    let sectionTop = 0;
    let frame = 0;

    const measure = () => {
      maxScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
      sectionTop = section.getBoundingClientRect().top + window.scrollY;
      section.style.height = `${window.innerHeight + maxScroll / SCROLL_SPEED}px`;
      updatePosition();
    };

    const updatePosition = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        if (!section || !carousel) return;
        const progress = Math.min(maxScroll, Math.max(0, (window.scrollY - sectionTop) * SCROLL_SPEED));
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
  }, [visible.length, filter, native]);

  const moveCarousel = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    const section = scrollSectionRef.current;
    if (!carousel || !section) return;
    const slide = carousel.querySelector<HTMLElement>('.project-card');
    const distance = slide ? slide.getBoundingClientRect().width + 20 : carousel.clientWidth * 0.8;
    const nextScroll = Math.min(carousel.scrollWidth - carousel.clientWidth, Math.max(0, carousel.scrollLeft + distance * direction));
    if (native) {
      carousel.scrollTo({ left: nextScroll, behavior: 'smooth' });
      return;
    }
    const sectionTop = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: sectionTop + nextScroll / SCROLL_SPEED, behavior: 'smooth' });
  };

  const changeFilter = (category: string) => {
    setFilter(category);
    if (carouselRef.current) carouselRef.current.scrollLeft = 0;
    const section = scrollSectionRef.current;
    if (!native && section) {
      // A shorter list makes the section shorter, so pull the page back to its top edge.
      const top = section.getBoundingClientRect().top + window.scrollY;
      if (window.scrollY > top) window.scrollTo({ top, behavior: 'instant' });
    }
  };

  return <>
    <section className="work-intro">
      <div className="eyebrow"><span className="status-dot" /> Independent thinking. Connected delivery. <span className="intro-year">London / Worldwide</span></div>
      <h1>Supporting<br /><em>creatives.</em></h1>
      <div className="intro-bottom"><p>Supplying businesses with creative direction, strategy and AV solutions, from brief to delivery.</p><span className="scroll-note">Creative thinking / Technical possibility<br />Scroll down to explore ↓</span></div>
    </section>
    <section className={native ? 'work-section-scroll native' : 'work-section-scroll'} ref={scrollSectionRef} aria-label="Selected projects">
      <div className="work-section-sticky">
        <div className="work-section">
          <div className="work-toolbar">
            <span className="section-label">Projects / {String(visible.length).padStart(2, '0')}</span>
            <div className="filters" aria-label="Filter projects">{categories.map((category) => <button key={category} onClick={() => changeFilter(category)} className={filter === category ? 'filter active' : 'filter'}>{category}</button>)}</div>
          </div>
          <div className="carousel-controls"><span className="carousel-hint">{native ? 'Swipe or use the arrows to move through the projects' : 'Scroll down to move through the projects'}</span><div className="carousel-buttons"><button type="button" aria-label="Previous projects" onClick={() => moveCarousel(-1)} className="carousel-button">←</button><button type="button" aria-label="Next projects" onClick={() => moveCarousel(1)} className="carousel-button">→</button></div></div>
          <div className="project-carousel" ref={carouselRef} aria-label="Project carousel">
            {visible.map((project) => <ProjectCard key={project.slug} project={project} index={projects.indexOf(project)} />)}
          </div>
        </div>
      </div>
    </section>
    <Reveal as="section" className="contact-band"><span className="eyebrow">Have something in mind?</span><a href="mailto:accounts@creativesuppliers.co">Let's make it happen <span>↗</span></a></Reveal>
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
    <div className="detail-topline"><Link to="/work" className="back-link">← All work</Link><span>{String(index + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</span><span>{project.category}{project.year ? ` / ${project.year}` : ''}</span></div>
    <Reveal as="section" className="detail-heading"><div className="eyebrow">Project / {project.category}</div><h1>{project.client || project.title}<br /><em>{project.client ? project.title : ''}</em></h1><p className="detail-summary">{project.summary}</p></Reveal>
    <Reveal className="detail-hero"><img src={project.image} alt={project.client || project.title} onError={(e) => { e.currentTarget.src = 'https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&w=1800&q=85'; }} /></Reveal>
    <Reveal as="section" className="detail-content"><div className="detail-meta"><div><span className="meta-label">Category</span><strong>{project.category}</strong></div>{project.year && <div><span className="meta-label">Year</span><strong>{project.year}</strong></div>}{project.role && <div><span className="meta-label">Role</span><strong>{project.role}</strong></div>}</div>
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
    </Reveal>
    <Link to={`/work/${next.slug}`} className="next-project"><div><span className="eyebrow">Next project</span><h2>{next.client || next.title}</h2><p>{next.title}</p></div><span className="next-arrow">↗</span></Link>
  </main>;
}

function AboutPage() {
  return <main className="about-page"><div className="eyebrow">About Creative Suppliers</div><h1>Good work starts<br />with <em>good people.</em></h1><Reveal className="about-body"><p>Creative Suppliers is an independent production and creative support company working across film, television, music, branded content, talent and live experiences.</p><p>We connect ideas with the right people and practical production expertise, helping ambitious work move from first conversation to final delivery.</p><a className="text-link" href="mailto:accounts@creativesuppliers.co">Tell us what you are working on <span>↗</span></a></Reveal><div className="about-services"><Reveal><span>01</span><h2>Production</h2><p>Film, television, music video and commercial production support.</p></Reveal><Reveal delay={90}><span>02</span><h2>Talent</h2><p>Model and performer representation, casting and creative collaboration.</p></Reveal><Reveal delay={180}><span>03</span><h2>Live and media</h2><p>Live events, audiovisual experiences and moving image.</p></Reveal></div></main>;
}

type TalentProfile = { name: string; category: string; location: string; image: string; note: string };

const talentProfiles: TalentProfile[] = [
  { name: 'Featured Talent 01', category: 'Models', location: 'London', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=85', note: 'Editorial / Beauty' },
  { name: 'Featured Talent 02', category: 'Models', location: 'London', image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=85', note: 'Fashion / Commercial' },
  { name: 'Featured Talent 03', category: 'Performers', location: 'London', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=85', note: 'On camera / Screen' },
  { name: 'Featured Talent 04', category: 'Crew', location: 'London', image: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=900&q=85', note: 'Lifestyle / Social' },
  { name: 'Featured Talent 05', category: 'Models', location: 'London', image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=900&q=85', note: 'Fashion / Editorial' },
  { name: 'Featured Talent 06', category: 'Presenters', location: 'London', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=85', note: 'Presenter / Host' },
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
      {visible.length ? <div className="talent-grid">{visible.map((profile, index) => <Reveal as="article" className="talent-card" key={profile.name} delay={(index % 4) * 70}><a className="talent-image" href={`mailto:accounts@creativesuppliers.co?subject=${encodeURIComponent(`Enquiry about ${profile.name}`)}`} aria-label={`Enquire about ${profile.name}`}><img src={profile.image} alt="Talent portfolio placeholder" loading={index < 4 ? 'eager' : 'lazy'} /><span className="talent-card-arrow">↗</span></a><div className="talent-card-caption"><div><h2>{profile.name}</h2><p>{profile.note}</p></div><span>{profile.category}</span></div><div className="talent-card-meta"><span>{profile.location}</span><a href={`mailto:accounts@creativesuppliers.co?subject=${encodeURIComponent(`Enquiry about ${profile.name}`)}`}>Profile / Enquire ↗</a></div></Reveal>)}</div> : <p className="talent-empty">No profiles match your search. Try another name or category.</p>}
      <p className="talent-note">Portfolio preview. Replace the sample profile names and images with your represented talent before publishing.</p>
    </section>
    <Reveal as="section" className="talent-cta"><div><span className="eyebrow">Casting or booking</span><h2>Looking for<br /><em>the right fit?</em></h2></div><a href="mailto:accounts@creativesuppliers.co?subject=Talent%20booking%20enquiry">Talk to our team <span>↗</span></a></Reveal>
  </main>;
}

const MAIL = 'mailto:accounts@creativesuppliers.co';

type LandingLink = { label: string; to?: string; href?: string };
const LANDING_NAV: LandingLink[] = [
  { label: 'For Talent', to: '/talent' },
  { label: 'For Brands', to: '/work' },
  { label: 'For Enterprise', href: `${MAIL}?subject=Enterprise%20enquiry` },
  { label: 'About', to: '/about' },
  { label: 'Careers', href: `${MAIL}?subject=Careers` },
  { label: 'Contact', href: MAIL },
];

// Files the landing page looks for in /public/landing. Any that are missing are skipped
// and the tile keeps its project still, so the page works before the artwork arrives.
const LOGO_VIDEO = ['/landing/logo-loop.mp4', '/landing/logo-loop.webm'];
const BIRD_FILES = {
  nightjar: ['/landing/nightjar.svg', '/landing/nightjar.png'],
  owl: ['/landing/owl.svg', '/landing/owl.png'],
};
type BirdName = keyof typeof BIRD_FILES;

// Grid layout and exit direction (in vw / vh) for each tile as the page scrolls.
// `role` marks the tiles that hold the animated logo and the two birds.
type LandingCell = { slug: string; col: string; row: string; exitX: number; exitY: number; role?: 'logo' | BirdName };
const LANDING_CELLS: LandingCell[] = [
  { slug: 'kelvyn-colt-problem', col: '1 / 3', row: '1', exitX: -115, exitY: -28, role: 'logo' },
  { slug: 'headie-one-2-chains', col: '3', row: '1', exitX: 8, exitY: -115, role: 'nightjar' },
  { slug: 'harold-fry', col: '4', row: '1 / 3', exitX: 115, exitY: -12 },
  { slug: 'odunsi-half-a-tab', col: '1', row: '2', exitX: -115, exitY: 90, role: 'owl' },
  { slug: 'kate-moss-coach', col: '2 / 4', row: '2', exitX: 6, exitY: 115 },
];

// Where each bird ends up as the page scrolls (fraction of viewport width) and how it banks.
const BIRD_FLIGHT: Record<BirdName, { endX: number; lean: number; phase: number }> = {
  nightjar: { endX: 0.9, lean: 16, phase: 0 },
  owl: { endX: 0.036, lean: -16, phase: 2.1 },
};

const smoothstep = (t: number) => { const c = Math.max(0, Math.min(t, 1)); return c * c * (3 - 2 * c); };

// Returns the first file in the list that really exists as the given kind of media.
// A host that answers unknown paths with the home page is caught by the content-type check.
function useFirstAsset(candidates: string[], kind: 'image' | 'video') {
  const [found, setFound] = useState<string | null>(null);
  useEffect(() => {
    let live = true;
    (async () => {
      for (const src of candidates) {
        try {
          const res = await fetch(src, { method: 'HEAD' });
          if (res.ok && (res.headers.get('content-type') || '').startsWith(`${kind}/`)) { if (live) setFound(src); return; }
        } catch { /* try the next file */ }
      }
    })();
    return () => { live = false; };
  }, [candidates, kind]);
  return found;
}

type PerchRect = { cx: number; cy: number; size: number };

function LandingPage() {
  const [reduced] = useState(prefersReducedMotion);
  const [scrollY, setScrollY] = useState(0);
  const [view, setView] = useState({ w: typeof window === 'undefined' ? 1280 : window.innerWidth, h: typeof window === 'undefined' ? 800 : window.innerHeight });
  const [hovered, setHovered] = useState<number | null>(null);
  const [perches, setPerches] = useState<Partial<Record<BirdName, PerchRect>>>({});
  const cellRefs = useRef<(HTMLElement | null)[]>([]);
  const vh = view.h;

  const logoVideo = useFirstAsset(LOGO_VIDEO, 'video');
  const birdSrc: Record<BirdName, string | null> = { nightjar: useFirstAsset(BIRD_FILES.nightjar, 'image'), owl: useFirstAsset(BIRD_FILES.owl, 'image') };
  const birdKey = `${birdSrc.nightjar}|${birdSrc.owl}`;

  useEffect(() => {
    document.documentElement.style.background = '#000';
    return () => { document.documentElement.style.background = ''; };
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => setScrollY(window.scrollY)); };
    const onResize = () => setView({ w: window.innerWidth, h: window.innerHeight });
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize);
    return () => { cancelAnimationFrame(frame); window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onResize); };
  }, []);

  // Each bird starts on top of its tile. Layout offsets ignore the tile's scroll transform,
  // so they always give the tile's resting position.
  useLayoutEffect(() => {
    const measure = () => {
      const next: Partial<Record<BirdName, PerchRect>> = {};
      LANDING_CELLS.forEach((cell, i) => {
        const el = cellRefs.current[i];
        if (!el || (cell.role !== 'nightjar' && cell.role !== 'owl')) return;
        next[cell.role] = { cx: el.offsetLeft + el.offsetWidth / 2, cy: 66 + el.offsetTop + el.offsetHeight / 2, size: Math.min(el.offsetWidth, el.offsetHeight) * 0.72 };
      });
      setPerches(next);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [birdKey]);

  // The grid leaves during the first screen of scrolling and the big menu arrives behind it.
  const gridRaw = reduced ? 1 : Math.min(scrollY / vh, 1);
  const gridEased = smoothstep(Math.max(0, (gridRaw - 0.12) / 0.88));
  const splashEased = reduced ? 1 : smoothstep(Math.min(Math.max(0, (scrollY - vh * 0.32) / (vh * 0.68)), 1));
  const headerOpacity = Math.max(0, 1 - splashEased * 5);
  const hintOpacity = Math.max(0, 1 - gridRaw * 6);
  const menuLive = splashEased > 0.45;

  // Once the menu has had its turn the paper page rises over the stage; the stage sinks back and fades as it does.
  const stageHeight = reduced ? vh : vh * 2.95;
  const covered = Math.min(Math.max((scrollY - (stageHeight - vh)) / vh, 0), 1);

  // Birds hop off their tiles as the tiles part, then drift down the page for the rest of the scroll.
  const t = reduced ? 0 : scrollY / vh;
  const flight = Math.min(t / 1.95, 1);
  const leap = smoothstep((t - 0.04) / 0.55);

  return <>
  <div className="lp" style={{ height: stageHeight }}>
    <div className="lp-stage" style={{ opacity: 1 - covered * 0.7, transform: `scale(${1 - covered * 0.05})`, visibility: covered >= 1 ? 'hidden' : 'visible' }}>
      <header className="lp-header" style={{ opacity: headerOpacity }}>
        <img src="/cs-logo.png" alt="Creative Suppliers" className="lp-logo" />
        <div className="lp-header-meta"><span>Est. 2023</span><span>Worldwide</span></div>
      </header>

      <div className="lp-grid" aria-hidden={gridEased > 0.6}>
        {LANDING_CELLS.map((cell, i) => {
          const project = projects.find((p) => p.slug === cell.slug);
          if (!project) return null;
          const style = { gridColumn: cell.col, gridRow: cell.row, transform: `translate(${cell.exitX * gridEased}vw, ${cell.exitY * gridEased}vh) scale(${1 - gridEased * 0.06})`, opacity: Math.max(0, 1 - gridEased * 1.3), pointerEvents: (gridEased < 0.3 ? 'auto' : 'none') as 'auto' | 'none' };
          const setRef = (el: HTMLElement | null) => { cellRefs.current[i] = el; };
          const index = <span className="lp-cell-index">{String(i + 1).padStart(2, '0')}</span>;

          if (cell.role === 'logo' && logoVideo) {
            return <div key={cell.slug} ref={setRef} className="lp-cell lp-cell-logo" style={style}>
              <video src={logoVideo} autoPlay muted loop playsInline preload="auto" aria-label="Creative Suppliers animated logo" />
              {index}
            </div>;
          }
          if ((cell.role === 'nightjar' || cell.role === 'owl') && birdSrc[cell.role]) {
            return <div key={cell.slug} ref={setRef} className="lp-cell lp-cell-perch" style={style}>{index}</div>;
          }
          return <Link key={cell.slug} to={`/work/${project.slug}`} ref={setRef} tabIndex={gridEased < 0.3 ? 0 : -1} className="lp-cell" style={style}>
            <img src={project.image} alt="" loading="eager" />
            {index}
            <span className="lp-cell-label">{project.client || project.title}<em>{project.category}</em></span>
          </Link>;
        })}
      </div>

      {!reduced && <div className="lp-birds" aria-hidden="true">
        {(Object.keys(BIRD_FLIGHT) as BirdName[]).map((name) => {
          const src = birdSrc[name];
          const perch = perches[name];
          if (!src || !perch) return null;
          const { endX, lean, phase } = BIRD_FLIGHT[name];
          const x = perch.cx + (endX * view.w - perch.cx) * leap + Math.sin(t * 4 + phase) * view.w * 0.012 * leap;
          const y = perch.cy + (vh * 0.8 - perch.cy) * (leap * 0.5 + flight * 0.5) - Math.sin(Math.PI * leap) * vh * 0.1;
          const rotate = lean * leap + Math.sin(t * 3 + phase) * 8 * leap;
          const scale = 1 - 0.4 * leap;
          return <div key={name} className="lp-bird" style={{ width: perch.size, height: perch.size, transform: `translate(${x - perch.size / 2}px, ${y - perch.size / 2}px) rotate(${rotate}deg) scale(${scale})` }}>
            <img src={src} alt="" />
          </div>;
        })}
      </div>}

      <div className="lp-hint" style={{ opacity: hintOpacity }}><span /> Scroll</div>

      <div className="lp-splash" style={{ opacity: Math.min(splashEased * 1.4, 1), transform: `translateY(${(1 - Math.min(splashEased * 1.6, 1)) * 38}px)`, pointerEvents: menuLive ? 'auto' : 'none' }} onMouseLeave={() => setHovered(null)}>
        <div className="lp-rule" style={{ height: `${Math.min(splashEased * 1.8, 1) * 52}%` }} />
        <nav className="lp-nav" aria-label="Main navigation">
          {LANDING_NAV.map((item, i) => {
            const props = { className: 'lp-nav-link', style: { opacity: hovered === null || hovered === i ? 1 : 0.09 }, onMouseEnter: () => setHovered(i), onFocus: () => setHovered(i), onBlur: () => setHovered(null), tabIndex: menuLive ? 0 : -1 };
            return item.to ? <Link key={item.label} to={item.to} {...props}>{item.label}</Link> : <a key={item.label} href={item.href} {...props}>{item.label}</a>;
          })}
        </nav>
        <div className="lp-side-label">Creative Suppliers — Global Talent Agency</div>
        <div className="lp-bottom"><img src="/cs-logo.png" alt="Creative Suppliers" /><span>©{new Date().getFullYear()}</span></div>
      </div>
    </div>
  </div>
  <LandingPaper />
  </>;
}

// The current paper-and-ink page, minus the carousel (that lives on /work). It rises over the black stage.
function LandingPaper() {
  return <div className="lp-paper">
    <Header />
    <section className="work-intro">
      <div className="eyebrow"><span className="status-dot" /> Independent thinking. Connected delivery. <span className="intro-year">London / Worldwide</span></div>
      <h1>Supporting<br /><em>creatives.</em></h1>
      <div className="intro-bottom"><p>Supplying businesses with creative direction, strategy and AV solutions, from brief to delivery.</p><span className="scroll-note">Creative thinking / Technical possibility</span></div>
    </section>
    <section className="about-page lp-about">
      <div className="eyebrow">What we do</div>
      <Reveal className="about-body"><p>Creative Suppliers is an independent production and creative support company working across film, television, music, branded content, talent and live experiences.</p><Link className="text-link" to="/about">More about us <span>↗</span></Link></Reveal>
      <div className="about-services"><Reveal><span>01</span><h2>Production</h2><p>Film, television, music video and commercial production support.</p></Reveal><Reveal delay={90}><span>02</span><h2>Talent</h2><p>Model and performer representation, casting and creative collaboration.</p></Reveal><Reveal delay={180}><span>03</span><h2>Live and media</h2><p>Live events, audiovisual experiences and moving image.</p></Reveal></div>
    </section>
    <Reveal as="section" className="lp-work-link-wrap"><Link to="/work" className="lp-work-link"><span>Selected work</span><b>↗</b></Link></Reveal>
    <Reveal as="section" className="contact-band"><span className="eyebrow">Have something in mind?</span><a href="mailto:accounts@creativesuppliers.co?subject=Consultation">Contact us for a consultation <span>↗</span></a></Reveal>
    <Footer />
  </div>;
}

function App() {
  const location = useLocation();
  const onLanding = location.pathname === '/';
  useEffect(() => {
    window.scrollTo(0, 0);
    if (location.pathname === '/') document.title = 'Creative Suppliers';
    else if (location.pathname === '/work') document.title = 'Creative Suppliers | Selected Work';
  }, [location.pathname]);
  return <>{!onLanding && <Header />}<Routes><Route path="/" element={<LandingPage />} /><Route path="/work" element={<WorkPage />} /><Route path="/work/:slug" element={<ProjectPage />} /><Route path="/about" element={<AboutPage />} /><Route path="/talent" element={<TalentPage />} /><Route path="/founder" element={<Navigate to="/about" replace />} /><Route path="/portfolio" element={<Navigate to="/work" replace />} /><Route path="/media" element={<Navigate to="/work" replace />} /><Route path="/software" element={<Navigate to="/work" replace />} /><Route path="*" element={<Navigate to="/" replace />} /></Routes>{!onLanding && <Footer />}</>;
}
export default App;
