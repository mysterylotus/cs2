import { useEffect, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { posts, type Post } from './data/posts';
import { MAIL, pageRise, Title, useMotion } from './shared';

const showDate = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
const EVERYONE = 'Everyone';

function Story({ post, lead }: { post: Post; lead: boolean }) {
  return <Link to={`/journal/${post.slug}`} className={`story${lead ? ' first' : ''}${post.image ? '' : ' words'}`} data-rise>
    {post.image && <img src={post.image} alt={post.imageAlt || ''} />}
    <h2>{post.title}</h2><p>{post.intro}</p><small>{post.by}</small>
  </Link>;
}

export function JournalPage() {
  const [by, setBy] = useState(EVERYONE);
  const ref = useMotion<HTMLElement>(pageRise);
  const people = [EVERYONE, ...Array.from(new Set(posts.map((post) => post.by)))];
  const visible = by === EVERYONE ? posts : posts.filter((post) => post.by === by);
  // The newest post with a picture leads the page.
  const lead = visible.find((post) => post.image) || visible[0];
  return <main className="page" ref={ref}>
    <Title lines={['In their', 'own words.']} />
    <p className="lead" data-rise>The people we work with, on what they are making and what they have learned.</p>
    {people.length > 2 && <div className="who" role="group" aria-label="Show posts by">{people.map((name) => <button key={name} aria-pressed={by === name} onClick={() => setBy(name)}>{name}</button>)}</div>}
    <div className="stories">{lead && <Story key={lead.slug} post={lead} lead />}{visible.filter((post) => post !== lead).map((post) => <Story key={post.slug} post={post} lead={false} />)}</div>
  </main>;
}

export function PostPage() {
  const { slug } = useParams();
  const post = posts.find((item) => item.slug === slug);
  const ref = useMotion<HTMLElement>(pageRise, slug);
  useEffect(() => { if (post) document.title = `${post.title} | Creative Suppliers`; }, [post]);
  if (!post) return <Navigate to="/journal" replace />;
  // The Fork's pages are separate files, so links to them must load the page in full.
  const inApp = post.link && !post.link.href.startsWith('/the-fork');
  return <main className="page post" ref={ref} key={slug}>
    <Title lines={[post.title]} />
    <p className="lead" data-rise>{post.intro}</p>
    <p className="by" data-rise>{post.by}, {showDate(post.date)}</p>
    {post.image && <div className="screen" data-rise><img src={post.image} alt={post.imageAlt || ''} /></div>}
    <div className="words-only">
      {post.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
      {post.link && (inApp ? <Link className="go" to={post.link.href}>{post.link.label}</Link> : <a className="go" href={post.link.href}>{post.link.label}</a>)}
      <p>Do we work together? <a href={`${MAIL}?subject=Journal%20post`}>Send us a post</a>. More in the <Link to="/journal">journal</Link>.</p>
    </div>
  </main>;
}
