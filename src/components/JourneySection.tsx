import React from 'react';
import { JOURNEY_STEPS } from '../data/portfolio';

export const JourneySection: React.FC = () => {
  return (
    <section
      id="journey"
      aria-labelledby="journey-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-[#E6E7E9] dark:border-[#2C3039]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-12">
          <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-3">
            04 · Development Journey
          </p>
          <h2
            id="journey-heading"
            className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#17191D] dark:text-[#F3F4F6] mb-4"
          >
            A step-by-step path of learning and building.
          </h2>
          <p className="text-base text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
            Ordered conceptually rather than by artificial dates, capturing how my curiosity moved from foundational programming toward applied AI, student tools, and cybersecurity.
          </p>
        </div>

        <ol className="divide-y divide-[#E6E7E9] dark:divide-[#2C3039] border-t border-b border-[#E6E7E9] dark:border-[#2C3039]">
          {JOURNEY_STEPS.map((step) => (
            <li
              key={step.index}
              className="py-7 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-baseline"
            >
              <div className="md:col-span-2 flex items-baseline gap-3">
                <span className="font-mono text-sm font-medium tabular-nums text-[#315EFB] dark:text-[#6D8FFF]">
                  {step.index}
                </span>
                <span className="text-xs text-[#5C6068] dark:text-[#A1A6B0]">
                  {step.focus}
                </span>
              </div>

              <div className="md:col-span-4">
                <h3 className="font-display text-xl font-bold text-[#17191D] dark:text-[#F3F4F6]">
                  {step.title}
                </h3>
              </div>

              <p className="md:col-span-6 text-sm sm:text-base text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
                {step.summary}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
};
