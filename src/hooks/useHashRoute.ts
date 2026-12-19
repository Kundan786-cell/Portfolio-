import { useCallback, useEffect, useRef, useState } from 'react';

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

function focusSectionHeading(sectionId: string) {
  const el = document.getElementById(sectionId);
  if (!el) {
    return;
  }
  const heading = el.querySelector<HTMLElement>('h1, h2');
  if (!heading) {
    return;
  }
  if (!heading.hasAttribute('tabindex')) {
    heading.setAttribute('tabindex', '-1');
  }
  heading.classList.add('outline-none');
  heading.focus({ preventScroll: true });
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window === 'undefined'
      ? { projectSlug: null, sectionId: null }
      : parseHash(window.location.hash)
  );
  const pendingTimeoutRef = useRef<number | null>(null);
  const expectedProgrammaticHashRef = useRef<string | null>(null);

  const clearPendingTimeout = useCallback(() => {
    if (pendingTimeoutRef.current !== null) {
      window.clearTimeout(pendingTimeoutRef.current);
      pendingTimeoutRef.current = null;
    }
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      const currentHash = window.location.hash;
      const nextRoute = parseHash(currentHash);
      setRoute(nextRoute);

      if (
        expectedProgrammaticHashRef.current !== null &&
        currentHash === expectedProgrammaticHashRef.current
      ) {
        expectedProgrammaticHashRef.current = null;
        return;
      }

      expectedProgrammaticHashRef.current = null;
      clearPendingTimeout();

      // Case-study and 404 headings manage their own focus on mount/slug change.
      if (nextRoute.projectSlug) {
        return;
      }

      const targetSectionId = nextRoute.sectionId ?? 'home';
      pendingTimeoutRef.current = window.setTimeout(() => {
        pendingTimeoutRef.current = null;
        focusSectionHeading(targetSectionId);
      }, 40);
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => {
      clearPendingTimeout();
      window.removeEventListener('hashchange', handleHashChange);
    };
  }, [clearPendingTimeout]);

  const openProject = useCallback(
    (slug: string) => {
      clearPendingTimeout();
      const nextHash = `#/projects/${slug}`;
      if (window.location.hash !== nextHash) {
        expectedProgrammaticHashRef.current = nextHash;
        window.location.hash = nextHash;
      } else {
        expectedProgrammaticHashRef.current = null;
        setRoute({ projectSlug: slug, sectionId: null });
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [clearPendingTimeout]
  );

  const navigateToSection = useCallback(
    (sectionId: string) => {
      clearPendingTimeout();
      const targetHash = `#${sectionId}`;
      const isCurrentlyOnCaseStudy = window.location.hash.startsWith('#/projects/');
      const behavior = getScrollBehavior();

      if (isCurrentlyOnCaseStudy) {
        expectedProgrammaticHashRef.current = targetHash;
        window.location.hash = targetHash;
        pendingTimeoutRef.current = window.setTimeout(() => {
          pendingTimeoutRef.current = null;
          const el = document.getElementById(sectionId);
          if (el) {
            el.scrollIntoView({ behavior, block: 'start' });
            focusSectionHeading(sectionId);
          }
        }, 40);
        return;
      }

      expectedProgrammaticHashRef.current = null;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      setRoute({ projectSlug: null, sectionId });

      const el = document.getElementById(sectionId);
      if (el) {
        el.scrollIntoView({ behavior, block: 'start' });
      }
    },
    [clearPendingTimeout]
  );

  return {
    route,
    openProject,
    navigateToSection,
  };
}
