import { useCallback, useEffect, useState } from 'react';

export interface RouteState {
  projectSlug: string | null;
  sectionId: string | null;
}

function parseHash(rawHash: string): RouteState {
  const hash = rawHash.replace(/^#/, '');
  if (hash.startsWith('/projects/')) {
    const slug = hash.replace('/projects/', '').split('?')[0].replace(/\/$/, '');
    return { projectSlug: slug || null, sectionId: null };
  }
  if (!hash || hash === '/') {
    return { projectSlug: null, sectionId: null };
  }
  return { projectSlug: null, sectionId: hash };
}

export function getScrollBehavior(): ScrollBehavior {
  if (
    typeof window !== 'undefined' &&
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    return 'auto';
  }
  return 'smooth';
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window === 'undefined'
      ? { projectSlug: null, sectionId: null }
      : parseHash(window.location.hash)
  );

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(parseHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openProject = useCallback((slug: string) => {
    const nextHash = `#/projects/${slug}`;
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    } else {
      setRoute({ projectSlug: slug, sectionId: null });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  const navigateToSection = useCallback((sectionId: string) => {
    const targetHash = `#${sectionId}`;
    const isCurrentlyOnCaseStudy = window.location.hash.startsWith('#/projects/');
    const behavior = getScrollBehavior();

    if (isCurrentlyOnCaseStudy) {
      window.location.hash = targetHash;
      window.setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior, block: 'start' });
          const heading = el.querySelector<HTMLElement>('h1, h2');
          if (heading) {
            if (!heading.hasAttribute('tabindex')) {
              heading.setAttribute('tabindex', '-1');
            }
            heading.classList.add('outline-none');
            heading.focus({ preventScroll: true });
          }
        }
      }, 40);
      return;
    }

    if (window.location.hash !== targetHash) {
      window.history.pushState(null, '', targetHash);
    }
    setRoute({ projectSlug: null, sectionId });

    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior, block: 'start' });
    }
  }, []);

  return {
    route,
    openProject,
    navigateToSection,
  };
}
