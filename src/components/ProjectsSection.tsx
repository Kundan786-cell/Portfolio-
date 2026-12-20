import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '../data/portfolio';

interface ProjectsSectionProps {
  onOpenProject: (slug: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onOpenProject,
}) => {
  const isModifiedClick = (event: React.MouseEvent<HTMLAnchorElement>) =>
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey;

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-[#E6E7E9] dark:border-[#2C3039]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-3">
            02 · Selected Projects
          </p>
          <h2
            id="projects-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#17191D] dark:text-[#F3F4F6] mb-4"
          >
            Practical projects currently in progress.
          </h2>
          <p className="text-base text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
            Each project below includes an honest case study outlining the problem, goals, verified scope, technologies, and current development status.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6">
          {PROJECTS.map((project) => (
            <article
              key={project.slug}
              className="group border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] rounded-lg p-6 sm:p-8 lg:p-10 transition-colors hover:border-[#315EFB] dark:hover:border-[#6D8FFF]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
                <div className="lg:col-span-3">
                  <p className="font-mono text-xs tabular-nums text-[#315EFB] dark:text-[#6D8FFF] mb-2">
                    Project {project.index}
                  </p>
                  <p className="text-sm font-medium text-[#17191D] dark:text-[#F3F4F6] mb-1">
                    {project.status}
                  </p>
                  <p className="text-xs text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
                    {project.category}
                  </p>
                </div>

                <div className="lg:col-span-9 flex flex-col gap-5">
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-[#17191D] dark:text-[#F3F4F6] mb-3">
                      <a
                        href={`#/projects/${project.slug}`}
                        onClick={(e) => {
                          if (!isModifiedClick(e)) {
                            e.preventDefault();
                            onOpenProject(project.slug);
                          }
                        }}
                        className="hover:text-[#315EFB] dark:hover:text-[#6D8FFF] transition-colors"
                      >
                        {project.title}
                      </a>
                    </h3>
                    <p className="text-base text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed max-w-[62ch]">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-[#E6E7E9] dark:border-[#2C3039]">
                    <p className="text-xs sm:text-sm text-[#5C6068] dark:text-[#A1A6B0]">
                      {project.technologies.length > 0 ? (
                        <>
                          {project.technologies.map((tech, idx) => (
                            <React.Fragment key={tech}>
                              <span className="text-[#17191D] dark:text-[#E5E7EB]">
                                {tech}
                              </span>
                              {idx < project.technologies.length - 1 && (
                                <span
                                  aria-hidden="true"
                                  className="mx-2 text-[#C2C5CA] dark:text-[#444954]"
                                >
                                  ·
                                </span>
                              )}
                            </React.Fragment>
                          ))}
                        </>
                      ) : (
                        <span>Technology stack not yet published</span>
                      )}
                    </p>

                    <a
                      href={`#/projects/${project.slug}`}
                      onClick={(e) => {
                        if (!isModifiedClick(e)) {
                          e.preventDefault();
                          onOpenProject(project.slug);
                        }
                      }}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#315EFB] dark:text-[#6D8FFF] hover:underline whitespace-nowrap shrink-0 cursor-pointer self-start sm:self-auto"
                    >
                      Read Case Study
                      <ArrowUpRight
                        className="w-4 h-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
