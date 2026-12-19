import React, { useEffect, useRef } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROFILE, PROJECTS } from '../data/portfolio';
import { ProjectCaseStudy as ProjectCaseStudyType } from '../types/portfolio';

interface ProjectCaseStudyProps {
  project: ProjectCaseStudyType;
  onBackToProjects: () => void;
  onOpenProject: (slug: string) => void;
}

export const ProjectCaseStudy: React.FC<ProjectCaseStudyProps> = ({
  project,
  onBackToProjects,
  onOpenProject,
}) => {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const currentIndex = PROJECTS.findIndex((item) => item.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
  const prevProject =
    PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length];

  const isModifiedClick = (event: React.MouseEvent<HTMLAnchorElement>) =>
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey;

  useEffect(() => {
    titleRef.current?.focus({ preventScroll: true });
  }, [project.slug]);

  return (
    <article
      aria-labelledby="case-study-title"
      className="py-12 sm:py-16 lg:py-20 animate-enter"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <a
          href="#projects"
          onClick={(event) => {
            if (!isModifiedClick(event)) {
              event.preventDefault();
              onBackToProjects();
            }
          }}
          className="inline-flex items-center gap-2 text-sm font-medium text-[#5C6068] dark:text-[#A1A6B0] hover:text-[#17191D] dark:hover:text-[#F3F4F6] mb-10 cursor-pointer transition-colors"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          Back to Projects
        </a>

        <header className="pb-10 border-b border-[#E6E7E9] dark:border-[#2C3039]">
          <p className="font-mono text-xs text-[#315EFB] dark:text-[#6D8FFF] mb-3 tabular-nums">
            Project {project.index}
            <span aria-hidden="true" className="mx-2 text-[#C2C5CA] dark:text-[#444954]">
              ·
            </span>
            {project.category}
          </p>

          <h1
            id="case-study-title"
            ref={titleRef}
            tabIndex={-1}
            className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-[#F3F4F6] leading-[1.08] mb-5 outline-none"
          >
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-[#5C6068] dark:text-[#A1A6B0] leading-[1.68] max-w-[65ch] mb-8">
            {project.shortDescription}
          </p>

          <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#E6E7E9] dark:border-[#2C3039]">
            <div>
              <dt className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-1">
                Development Status
              </dt>
              <dd className="text-sm font-semibold text-[#17191D] dark:text-[#F3F4F6]">
                {project.status}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-1">
                Role
              </dt>
              <dd className="text-sm font-semibold text-[#17191D] dark:text-[#F3F4F6]">
                {PROFILE.name} ({PROFILE.title})
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-1">
                Category
              </dt>
              <dd className="text-sm font-semibold text-[#17191D] dark:text-[#F3F4F6]">
                {project.category}
              </dd>
            </div>
          </dl>
        </header>

        <div className="divide-y divide-[#E6E7E9] dark:divide-[#2C3039]">
          <section className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-4 font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              01 · Problem Statement
            </h2>
            <p className="md:col-span-8 text-base text-[#5C6068] dark:text-[#A1A6B0] leading-[1.72] max-w-[65ch]">
              {project.problemStatement}
            </p>
          </section>

          <section className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-4 font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              02 · Project Overview
            </h2>
            <p className="md:col-span-8 text-base text-[#5C6068] dark:text-[#A1A6B0] leading-[1.72] max-w-[65ch]">
              {project.overview}
            </p>
          </section>

          <section className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-4 font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              03 · Purpose and Goals
            </h2>
            <ul className="md:col-span-8 space-y-3 text-base text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
              {project.goals.map((goal, idx) => (
                <li key={goal} className="flex gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#315EFB] dark:text-[#6D8FFF] mt-1.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{goal}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-4 font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              04 · Verified Implemented Features
            </h2>
            <div className="md:col-span-8">
              {project.implementedFeatures.length > 0 ? (
                <ul className="space-y-3 text-base text-[#17191D] dark:text-[#E5E7EB] leading-relaxed">
                  {project.implementedFeatures.map((feature, idx) => (
                    <li key={feature} className="flex gap-3">
                      <span className="font-mono text-xs tabular-nums text-[#315EFB] dark:text-[#6D8FFF] mt-1.5 shrink-0">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="border border-dashed border-[#D4D6DA] dark:border-[#3A3F4B] bg-[#EFEFEB]/60 dark:bg-[#1E2127] rounded-lg p-5 sm:p-6">
                  <p className="text-sm font-semibold text-[#17191D] dark:text-[#F3F4F6] mb-1">
                    No publicly verified features yet
                  </p>
                  <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed max-w-[58ch]">
                    Completed features will be listed here only once verified against public source code or working builds.
                  </p>
                </div>
              )}
            </div>
          </section>

          <section className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-4 font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              05 · Planned Features
            </h2>
            <div className="md:col-span-8 space-y-6">
              <ul className="space-y-3 text-base text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
                {project.plannedFeatures.map((feature, idx) => (
                  <li key={feature} className="flex gap-3">
                    <span className="font-mono text-xs tabular-nums text-[#5C6068] dark:text-[#A1A6B0] mt-1.5 shrink-0">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              {project.experimentalFeatures &&
                project.experimentalFeatures.length > 0 && (
                  <div className="pt-5 border-t border-[#E6E7E9] dark:border-[#2C3039]">
                    <p className="font-mono text-xs text-[#315EFB] dark:text-[#6D8FFF] mb-3">
                      Experimental / Exploratory Capabilities
                    </p>
                    <ul className="space-y-2.5 text-sm sm:text-base text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
                      {project.experimentalFeatures.map((item, idx) => (
                        <li key={item} className="flex gap-3">
                          <span className="font-mono text-xs tabular-nums text-[#5C6068] dark:text-[#A1A6B0] mt-1 shrink-0">
                            E{idx + 1}
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
            </div>
          </section>

          <section className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-4 font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              06 · {project.technologiesLabel ?? 'Technologies Used'}
            </h2>
            <div className="md:col-span-8 space-y-3">
              {project.technologies.length > 0 ? (
                <p className="text-base font-medium text-[#17191D] dark:text-[#F3F4F6]">
                  {project.technologies.map((tech, idx) => (
                    <React.Fragment key={tech}>
                      <span>{tech}</span>
                      {idx < project.technologies.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="mx-2.5 text-[#C2C5CA] dark:text-[#444954]"
                        >
                          ·
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </p>
              ) : (
                <div className="border border-dashed border-[#D4D6DA] dark:border-[#3A3F4B] bg-[#EFEFEB]/60 dark:bg-[#1E2127] rounded-lg p-5 sm:p-6">
                  <p className="text-sm font-semibold text-[#17191D] dark:text-[#F3F4F6] mb-1">
                    Technology stack not yet published
                  </p>
                  <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed max-w-[58ch]">
                    No unverified languages, frameworks, or services are listed for this project.
                  </p>
                </div>
              )}
              {project.technologiesNote && (
                <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
                  {project.technologiesNote}
                </p>
              )}
            </div>
          </section>

          <section className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-4 font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              07 · Development Status
            </h2>
            <div className="md:col-span-8">
              <div className="border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] rounded-lg p-6 sm:p-7 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-[#E6E7E9] dark:border-[#2C3039]">
                  <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0]">
                    Current Stage
                  </p>
                  <p className="font-display text-sm font-bold text-[#315EFB] dark:text-[#6D8FFF]">
                    {project.status}
                  </p>
                </div>
                <p className="text-sm sm:text-base text-[#17191D] dark:text-[#E5E7EB] leading-relaxed">
                  {project.statusDescription}
                </p>
                <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
                  {project.implementationNote}
                </p>
              </div>
            </div>
          </section>

          <section className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-4 font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              08 · My Contribution and Learning
            </h2>
            <p className="md:col-span-8 text-base text-[#5C6068] dark:text-[#A1A6B0] leading-[1.72] max-w-[65ch]">
              {project.contribution}
            </p>
          </section>

          <section className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-4 font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              09 · Challenges
            </h2>
            <ul className="md:col-span-8 space-y-3 text-base text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
              {project.challengesAndLearning.map((item, idx) => (
                <li key={item} className="flex gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#315EFB] dark:text-[#6D8FFF] mt-1.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-4 font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              10 · Future Direction
            </h2>
            <ul className="md:col-span-8 space-y-3 text-base text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
              {project.futureDirection.map((item, idx) => (
                <li key={item} className="flex gap-3">
                  <span className="font-mono text-xs tabular-nums text-[#5C6068] dark:text-[#A1A6B0] mt-1.5 shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="py-10 grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-10">
            <h2 className="md:col-span-4 font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              Repository
            </h2>
            <div className="md:col-span-8 space-y-4">
              <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed max-w-[60ch]">
                {project.repositoryNote}
              </p>
              <a
                href={project.repositoryUrl ?? PROFILE.githubProfileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md border border-[#D4D6DA] dark:border-[#3A3F4B] bg-white dark:bg-[#1E2127] hover:border-[#315EFB] dark:hover:border-[#6D8FFF] text-sm font-semibold text-[#17191D] dark:text-[#F3F4F6] transition-colors"
              >
                {project.repositoryUrl ? 'Open Repository' : 'Visit GitHub Profile'}
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </section>
        </div>

        <nav
          aria-label="Adjacent project case studies"
          className="mt-10 pt-8 border-t border-[#E6E7E9] dark:border-[#2C3039] grid grid-cols-1 sm:grid-cols-2 gap-4"
        >
          <a
            href={`#/projects/${prevProject.slug}`}
            onClick={(event) => {
              if (!isModifiedClick(event)) {
                event.preventDefault();
                onOpenProject(prevProject.slug);
              }
            }}
            className="block text-left p-5 rounded-lg border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] hover:border-[#315EFB] dark:hover:border-[#6D8FFF] transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-1.5">
              <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
              Previous Project
            </span>
            <p className="font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              {prevProject.title}
            </p>
          </a>

          <a
            href={`#/projects/${nextProject.slug}`}
            onClick={(event) => {
              if (!isModifiedClick(event)) {
                event.preventDefault();
                onOpenProject(nextProject.slug);
              }
            }}
            className="block sm:text-right p-5 rounded-lg border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] hover:border-[#315EFB] dark:hover:border-[#6D8FFF] transition-colors cursor-pointer"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-1.5 sm:justify-end">
              Next Project
              <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
            </span>
            <p className="font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6]">
              {nextProject.title}
            </p>
          </a>
        </nav>
      </div>
    </article>
  );
};
