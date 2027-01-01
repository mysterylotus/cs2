import { useEffect, useRef, useState, type ReactNode } from 'react';

export const prefersReducedMotion = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

type RevealProps = { as?: 'div' | 'section' | 'article'; className?: string; delay?: number; children: ReactNode };

// Fades and lifts its content into place the first time it scrolls into view.
// Shows straight away for visitors who prefer reduced motion.
export function Reveal({ as = 'div', className = '', delay = 0, children }: RevealProps) {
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
