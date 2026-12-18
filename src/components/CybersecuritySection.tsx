import React from 'react';
import { ShieldCheck } from 'lucide-react';
import { CYBERSECURITY_PILLARS } from '../data/portfolio';

export const CybersecuritySection: React.FC = () => {
  return (
    <section
      id="cybersecurity"
      aria-labelledby="cybersecurity-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-[#E6E7E9] dark:border-[#2C3039]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 mb-12">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-3 inline-flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#315EFB] dark:text-[#6D8FFF]" aria-hidden="true" />
              05 · Cybersecurity Learning
            </p>
            <h2
              id="cybersecurity-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#17191D] dark:text-[#F3F4F6] leading-[1.15]"
            >
              Responsible interest in security and ethical hacking.
            </h2>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="text-base text-[#5C6068] dark:text-[#A1A6B0] leading-[1.72] max-w-[64ch]">
              Cybersecurity and ethical hacking represent an active learning and career interest for me—not professional penetration-testing experience. My focus is on understanding how digital systems stay resilient, protecting privacy, and approaching security strictly through legal, authorized, and ethical practices.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CYBERSECURITY_PILLARS.map((pillar) => (
            <div
              key={pillar.index}
              className="border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] rounded-lg p-6 sm:p-7"
            >
              <p className="font-mono text-xs tabular-nums text-[#315EFB] dark:text-[#6D8FFF] mb-3">
                {pillar.index}
              </p>
              <h3 className="font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6] mb-2.5">
                {pillar.title}
              </h3>
              <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
