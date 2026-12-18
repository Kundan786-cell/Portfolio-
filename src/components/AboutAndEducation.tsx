import React from 'react';
import { PROFILE } from '../data/portfolio';

export const AboutAndEducation: React.FC = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-[#E6E7E9] dark:border-[#2C3039]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-3">
              01 · About Me
            </p>
            <h2
              id="about-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#17191D] dark:text-[#F3F4F6] leading-[1.15]"
            >
              Curious learner focused on practical technology.
            </h2>
          </div>

          <div className="lg:col-span-8 space-y-6 text-base text-[#17191D]/90 dark:text-[#E5E7EB] leading-[1.72] max-w-[66ch]">
            <p>{PROFILE.shortIntro}</p>

            <p className="text-[#5C6068] dark:text-[#A1A6B0]">
              My programming journey is centered on learning by building. Rather than collecting titles or chasing buzzwords, I focus on understanding how software works and applying what I study to everyday problems—especially projects designed to help students stay organized, understand information more clearly, and work more effectively.
            </p>

            <p className="text-[#5C6068] dark:text-[#A1A6B0]">
              Artificial Intelligence interests me because of its practical potential in education and document understanding, while cybersecurity and ethical hacking remain a growing learning interest aimed at building safer, more trustworthy systems in the future.
            </p>

            <div className="pt-4">
              <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-3">
                Career Interests
              </p>
              <p className="text-sm sm:text-base text-[#17191D] dark:text-[#F3F4F6] leading-relaxed">
                {PROFILE.careerInterests.map((interest, idx) => (
                  <React.Fragment key={interest}>
                    <span>{interest}</span>
                    {idx < PROFILE.careerInterests.length - 1 && (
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
            </div>
          </div>
        </div>

        <div
          id="education"
          className="mt-16 pt-12 border-t border-[#E6E7E9] dark:border-[#2C3039] grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
        >
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-2">
              Education
            </p>
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#17191D] dark:text-[#F3F4F6]">
              Academic Background
            </h3>
          </div>

          <div className="lg:col-span-8">
            <div className="border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] rounded-lg p-6 sm:p-8">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-3">
                <h4 className="font-display text-xl font-bold text-[#17191D] dark:text-[#F3F4F6]">
                  {PROFILE.education.level}
                </h4>
                <span className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0]">
                  {PROFILE.location}
                </span>
              </div>
              <p className="text-base font-medium text-[#17191D] dark:text-[#F3F4F6] mb-3">
                {PROFILE.education.stream}
              </p>
              <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed max-w-[62ch]">
                {PROFILE.education.summary}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
