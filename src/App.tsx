/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { AboutAndEducation } from './components/AboutAndEducation';
import { CertificationsSection } from './components/CertificationsSection';
import { CybersecuritySection } from './components/CybersecuritySection';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { JourneySection } from './components/JourneySection';
import { ProjectCaseStudy } from './components/ProjectCaseStudy';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import { SocialAndContact } from './components/SocialAndContact';
import { NAV_ITEMS, PROJECTS } from './data/portfolio';
import { getScrollBehavior, useHashRoute } from './hooks/useHashRoute';
import { useTheme } from './hooks/useTheme';

function PortfolioContent() {
  const { theme, toggleTheme } = useTheme();
  const { route, openProject, navigateToSection } = useHashRoute();
  const [activeSection, setActiveSection] = useState<string>('home');
  const mainRef = useRef<HTMLElement>(null);
  const notFoundHeadingRef = useRef<HTMLHeadingElement>(null);

  const activeProject = route.projectSlug
    ? PROJECTS.find((p) => p.slug === route.projectSlug) ?? null
    : null;
  const isUnknownProject = Boolean(route.projectSlug && !activeProject);

  useEffect(() => {
    if (activeProject) {
      document.title = `${activeProject.title} – Case Study | Kundan Kumar`;
      return;
    }
    if (isUnknownProject) {
      document.title = 'Project Not Found | Kundan Kumar';
      notFoundHeadingRef.current?.focus({ preventScroll: true });
      return;
    }
    document.title = 'Kundan Kumar – Aspiring Developer & Portfolio';
  }, [activeProject, isUnknownProject]);

  useEffect(() => {
    if (activeProject || isUnknownProject) {
      return;
    }
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [activeProject, isUnknownProject]);

  const handleSkipToContent = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = mainRef.current;
    if (!target) {
      return;
    }
    target.focus({ preventScroll: true });
    target.scrollIntoView({ behavior: getScrollBehavior(), block: 'start' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F7F4] dark:bg-[#17191D] text-[#17191D] dark:text-[#F3F4F6]">
      <a
        href="#main-content"
        onClick={handleSkipToContent}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-md focus:bg-[#315EFB] focus:text-white focus:text-sm focus:font-semibold"
      >
        Skip to main content
      </a>

      <Header
        theme={theme}
        onToggleTheme={toggleTheme}
        activeSection={activeSection}
        isCaseStudy={Boolean(activeProject)}
        onNavigate={navigateToSection}
      />

      <main
        id="main-content"
        ref={mainRef}
        tabIndex={-1}
        className="flex-1 outline-none"
      >
        {activeProject ? (
          <ProjectCaseStudy
            project={activeProject}
            onBackToProjects={() => navigateToSection('projects')}
            onOpenProject={openProject}
          />
        ) : isUnknownProject ? (
          <section
            aria-labelledby="not-found-heading"
            className="py-20 sm:py-28 animate-enter"
          >
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
              <p className="font-mono text-xs text-[#315EFB] dark:text-[#6D8FFF] mb-3">
                404 · Not Found
              </p>
              <h1
                id="not-found-heading"
                ref={notFoundHeadingRef}
                tabIndex={-1}
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#17191D] dark:text-[#F3F4F6] mb-4 outline-none"
              >
                Project case study not found
              </h1>
              <p className="text-base text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed mb-8 max-w-[56ch]">
                No published case study matches the address you opened. You can return to the projects showcase or head back to the portfolio homepage.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigateToSection('projects')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md bg-[#315EFB] hover:bg-[#244CE0] text-white text-sm font-semibold transition-colors cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  Back to Projects
                </button>
                <button
                  type="button"
                  onClick={() => navigateToSection('home')}
                  className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md border border-[#D4D6DA] dark:border-[#3A3F4B] bg-white dark:bg-[#1E2127] hover:border-[#17191D] dark:hover:border-[#F3F4F6] text-sm font-semibold text-[#17191D] dark:text-[#F3F4F6] transition-colors cursor-pointer"
                >
                  Go to Homepage
                </button>
              </div>
            </div>
          </section>
        ) : (
          <>
            <Hero onNavigate={navigateToSection} />
            <AboutAndEducation />
            <ProjectsSection onOpenProject={openProject} />
            <SkillsSection />
            <JourneySection />
            <CybersecuritySection />
            <CertificationsSection />
            <SocialAndContact />
          </>
        )}
      </main>

      <Footer onNavigate={navigateToSection} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <PortfolioContent />
    </ErrorBoundary>
  );
}
