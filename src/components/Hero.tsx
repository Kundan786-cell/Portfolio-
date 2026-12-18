import React from 'react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface HeroProps {
  onNavigate: (sectionId: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-24 lg:pb-24 border-b border-[#E6E7E9] dark:border-[#2C3039]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-center">
            <p className="text-sm font-medium text-[#5C6068] dark:text-[#A1A6B0] mb-5 animate-enter">
              {PROFILE.title}
              <span aria-hidden="true" className="mx-2 text-[#C2C5CA] dark:text-[#444954]">
                ·
              </span>
              {PROFILE.location}
            </p>

            <h1
              id="hero-heading"
              className="font-display font-bold tracking-[-0.03em] text-[#17191D] dark:text-[#F3F4F6] text-[clamp(2.35rem,5.2vw,4.15rem)] leading-[1.06] mb-6 animate-enter"
            >
              {PROFILE.heroHeadline}
            </h1>

            <p className="text-base sm:text-lg text-[#5C6068] dark:text-[#A1A6B0] leading-[1.68] max-w-[54ch] mb-9 animate-enter">
              {PROFILE.heroIntro}
            </p>

            <div className="flex flex-wrap items-center gap-4 animate-enter">
              <a
                href="#projects"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('projects');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-md bg-[#315EFB] hover:bg-[#244CE0] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                Explore Projects
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>

              <a
                href="#about"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('about');
                }}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 min-h-[44px] rounded-md border border-[#D4D6DA] dark:border-[#3A3F4B] bg-white dark:bg-[#1E2127] hover:border-[#17191D] dark:hover:border-[#F3F4F6] text-[#17191D] dark:text-[#F3F4F6] text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
              >
                About Me
                <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex">
            <aside
              aria-label="Developer profile summary"
              className="w-full border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] rounded-lg p-6 sm:p-8 flex flex-col justify-between gap-8"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <p className="font-mono text-xs tabular-nums text-[#5C6068] dark:text-[#A1A6B0] mb-1">
                    Profile Overview
                  </p>
                  <p className="font-display text-xl font-bold tracking-tight text-[#17191D] dark:text-[#F3F4F6]">
                    {PROFILE.name}
                  </p>
                </div>

                <div
                  aria-hidden="true"
                  className="w-12 h-12 rounded-md border border-[#E6E7E9] dark:border-[#2C3039] bg-[#F7F7F4] dark:bg-[#17191D] flex items-center justify-center font-display text-sm font-bold tracking-tight text-[#315EFB] dark:text-[#6D8FFF] shrink-0"
                >
                  KK
                </div>
              </div>

              <dl className="divide-y divide-[#E6E7E9] dark:divide-[#2C3039] text-sm">
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#5C6068] dark:text-[#A1A6B0] shrink-0">Role</dt>
                  <dd className="font-medium text-right text-[#17191D] dark:text-[#F3F4F6]">
                    {PROFILE.title}
                  </dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#5C6068] dark:text-[#A1A6B0] shrink-0">Education</dt>
                  <dd className="font-medium text-right text-[#17191D] dark:text-[#F3F4F6]">
                    Class 12 · PCM + CS
                  </dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#5C6068] dark:text-[#A1A6B0] shrink-0">Location</dt>
                  <dd className="font-medium text-right text-[#17191D] dark:text-[#F3F4F6]">
                    {PROFILE.location}
                  </dd>
                </div>
                <div className="py-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#5C6068] dark:text-[#A1A6B0] shrink-0">Primary Focus</dt>
                  <dd className="font-medium text-right text-[#17191D] dark:text-[#F3F4F6]">
                    AI &amp; Software Dev
                  </dd>
                </div>
                <div className="pt-3.5 flex items-baseline justify-between gap-4">
                  <dt className="text-[#5C6068] dark:text-[#A1A6B0] shrink-0">Channel</dt>
                  <dd className="font-medium text-right text-[#17191D] dark:text-[#F3F4F6]">
                    {PROFILE.youtubeChannelName}
                  </dd>
                </div>
              </dl>

              <p className="text-xs leading-relaxed text-[#5C6068] dark:text-[#A1A6B0] border-t border-[#E6E7E9] dark:border-[#2C3039] pt-4">
                Focused on learning honestly through practical projects in education technology, artificial intelligence, and responsible cybersecurity fundamentals.
              </p>
            </aside>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#E6E7E9] dark:border-[#2C3039] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="font-mono text-xs tabular-nums text-[#5C6068] dark:text-[#A1A6B0] mb-1">
              Selected Work
            </p>
            <p className="font-display text-lg font-semibold text-[#17191D] dark:text-[#F3F4F6] tabular-nums">
              03 Active Projects
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-1">
              Academic Track
            </p>
            <p className="font-display text-lg font-semibold text-[#17191D] dark:text-[#F3F4F6]">
              PCM + Computer Science
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-1">
              Current Direction
            </p>
            <p className="font-display text-lg font-semibold text-[#17191D] dark:text-[#F3F4F6]">
              Android &amp; Applied AI
            </p>
          </div>
          <div>
            <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-1">
              Future Interest
            </p>
            <p className="font-display text-lg font-semibold text-[#17191D] dark:text-[#F3F4F6]">
              Cybersecurity Learning
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
