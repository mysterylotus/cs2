import { useEffect } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { selectedProjects } from './data/projects';
import { MAIL, pageRise, PLAN, Title, useMotion } from './shared';

type Current = { name: string; note: string; to?: string; href?: string };
export const CURRENT: Current[] = [
  { name: 'The Fork', note: 'A youth enterprise programme led by Life of Focus. A pilot is planned in Croydon.', href: '/the-fork/' },
  { name: 'Don’t Forget to Daydream', note: 'Careers events in schools, and the studio that services them. Early stage.', to: '/daydream' },
  { name: 'BlackLifted Film Festival', note: 'A festival of Black British joy on screen, in Ealing in March 2027.', href: 'https://blacklifted.com/' },
  { name: 'Life of Focus', note: 'Brand and digital strategy for a youth mentoring organisation.', href: 'https://www.lifeoffocus.co.uk' },
];

const Row = ({ name, note }: Current) => <><h3>{name}</h3><p>{note}</p></>;

export function DaydreamPage() {
  const ref = useMotion<HTMLElement>(pageRise);
  return <main className="page sky" ref={ref}>
    <Title lines={['Don’t forget', 'to daydream.']} />
    <p className="lead" data-rise>Careers events in schools, and the studio that services them.</p>
    <dl className="offer">
      <div data-rise><dt>The events</dt><dd>Careers events held in schools, about creative work and the routes into it.</dd></div>
      <div data-rise><dt>The studio</dt><dd>Don’t Forget to Daydream Studio is the agency behind the events. Young people make real campaigns there with Creative Suppliers, learn practical skills and pitch their own ideas.</dd></div>
      <div data-rise><dt>Where it sits</dt><dd>The studio is one of three projects in <a href="/the-fork/">The Fork</a>, the youth programme led by Life of Focus.</dd></div>
    </dl>
    <a className="go" href={`${MAIL}?subject=Careers%20event%20at%20our%20school`} data-rise>Ask about an event at your school</a>
  </main>;
}

export function MediaPage() {
  const ref = useMotion<HTMLElement>(pageRise);
  return <main className="page orange" ref={ref}>
    <Title lines={['Be seen where', 'people already are.']} />
    <p className="lead" data-rise>Creative Suppliers Media plans and places advertising for charities, community interest companies and small businesses. We make the work too.</p>
    <dl className="offer">
      <div data-rise><dt>Outdoor</dt><dd>Posters, bus shelters, roadside screens and live activations, close to the people you need to reach.</dd></div>
      <div data-rise><dt>Field and sampling</dt><dd>People on the ground and product in hand, where your audience already is.</dd></div>
      <div data-rise><dt>Production</dt><dd>Commercials, content and shoots, crewed and run for you.</dd></div>
    </dl>
    <p className="lead ask" data-rise>Tell us your audience, your area and your rough budget. We come back with a one-page plan.</p>
    <a className="go" href={PLAN} data-rise>Ask for a one-page plan</a>
    <p className="lead ask" data-rise>See <Link to="/projects">what we are working on now</Link>.</p>
  </main>;
}

export function ProjectsPage() {
  const ref = useMotion<HTMLElement>(pageRise);
  return <main className="page" ref={ref}>
    <Title lines={['What we are', 'working on.']} />
    <ul className="work">
      {CURRENT.map((item) => <li key={item.name} data-rise>{item.to ? <Link to={item.to}><Row {...item} /></Link> : <a href={item.href}><Row {...item} /></a>}</li>)}
    </ul>
    <p className="lead" data-rise>Looking for film and music video work? See <Link to="/work">past credits</Link>.</p>
  </main>;
}

export function WorkPage() {
  const ref = useMotion<HTMLElement>(pageRise);
  return <main className="page" ref={ref}>
    <Title lines={['Past credits.']} />
    <p className="lead" data-rise>Productions that Julian Ofori-Sey, who runs Creative Suppliers, has worked on. These are personal credits, not Creative Suppliers projects.</p>
    <ul className="work">
      {selectedProjects.map((project) => <li key={project.slug} data-rise><Link to={`/work/${project.slug}`}>
        <h2>{project.client || project.title}</h2>
        <p>{project.client ? `${project.title}. ` : ''}{project.category}{project.year ? `, ${project.year}` : ''}{project.role ? `. ${project.role}` : ''}</p>
      </Link></li>)}
    </ul>
    <p className="lead" data-rise>For Creative Suppliers projects, see <Link to="/projects">what we are working on</Link>.</p>
  </main>;
}

export function ProjectPage() {
  const { slug } = useParams();
  const index = selectedProjects.findIndex((item) => item.slug === slug);
  const project = selectedProjects[index];
  const ref = useMotion<HTMLElement>(pageRise, slug);
  useEffect(() => { if (project) document.title = `${project.client || project.title} | Creative Suppliers`; }, [project]);
  if (!project) return <Navigate to="/work" replace />;
  const next = selectedProjects[(index + 1) % selectedProjects.length];
  return <main className="page" ref={ref} key={slug}>
    <Title lines={[project.client || project.title]} />
    <p className="lead" data-rise>{project.summary}</p>
    <div className="screen" data-rise>{project.youtubeId
      ? <iframe src={`https://www.youtube-nocookie.com/embed/${project.youtubeId}?rel=0`} title={`${project.client || project.title} video`} allow="encrypted-media; fullscreen; picture-in-picture" allowFullScreen loading="lazy" />
      : <img src={project.image} alt={project.title} onError={(e) => { e.currentTarget.parentElement!.hidden = true; }} />}</div>
    <dl className="facts" data-rise>
      <div><dt>Type</dt><dd>{project.category}</dd></div>
      {project.year && <div><dt>Year</dt><dd>{project.year}</dd></div>}
      {project.role && <div><dt>Julian’s role</dt><dd>{project.role}</dd></div>}
    </dl>
    {project.externalUrl && !project.youtubeId && <a className="go" href={project.externalUrl} target="_blank" rel="noreferrer" data-rise>Visit the project</a>}
    <p className="lead onward" data-rise>Next: <Link to={`/work/${next.slug}`}>{next.client || next.title}</Link>. Or go back to <Link to="/work">past credits</Link>.</p>
  </main>;
}
