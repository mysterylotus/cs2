import { useLayoutEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const MAIL = 'mailto:accounts@creativesuppliers.co';
export const PLAN = `${MAIL}?subject=One-page%20plan&body=Our%20audience%3A%0AOur%20area%3A%0AOur%20rough%20budget%3A`;
export const MOTION_OK = '(prefers-reduced-motion: no-preference)';

// Runs GSAP code scoped to one element, and undoes all of it when the page changes.
// Nothing runs for visitors who ask for reduced motion, so the CSS must already show the finished state.
export function useMotion<T extends HTMLElement>(build: (root: T) => void, key?: unknown) {
  const ref = useRef<T>(null);
  useLayoutEffect(() => {
    const root = ref.current;
    if (!root) return;
    const media = gsap.matchMedia(root);
    media.add(MOTION_OK, () => build(root));
    return () => media.revert();
  }, [key]);
  return ref;
}

// The standard page entrance: the title lifts in, then each [data-rise] block follows as it is reached.
export function pageRise(root: HTMLElement) {
  gsap.from(root.querySelectorAll('h1 .line > span'), { yPercent: 110, duration: 1.1, ease: 'expo.out', stagger: 0.09 });
  root.querySelectorAll('[data-rise]').forEach((el) => {
    gsap.from(el, { y: 60, opacity: 0, duration: 1, ease: 'expo.out', scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });
}

// A title split into lines that can each slide up from behind their own edge.
export function Title({ lines }: { lines: string[] }) {
  return <h1 aria-label={lines.join(' ')}>{lines.map((line) => <span className="line" key={line} aria-hidden="true"><span>{line}</span></span>)}</h1>;
}

export function Header() {
  return <header className="top">
    <Link to="/" aria-label="Creative Suppliers home"><img src="/cs-logo.png" alt="" width="112" height="88" /></Link>
    <nav aria-label="Main navigation"><Link to="/media">Media</Link><Link to="/projects">Projects</Link><Link to="/journal">Journal</Link><Link to="/about">About</Link></nav>
  </header>;
}

export function Footer() {
  return <footer className="foot">
    <a className="foot-ask" href={MAIL}>Tell us what you are working on.</a>
    <div>
      <nav aria-label="Footer"><Link to="/media">Media</Link><Link to="/projects">Projects</Link><a href="/the-fork/">The Fork</a><Link to="/daydream">Daydream</Link><Link to="/talent">Talent</Link><Link to="/journal">Journal</Link><Link to="/about">About</Link><a href={MAIL}>Contact</a></nav>
      <p>© {new Date().getFullYear()} The Creative Suppliers Ltd, London</p>
    </div>
  </footer>;
}
