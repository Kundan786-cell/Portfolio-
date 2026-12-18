import React from 'react';
import { Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';

export const CertificationsSection: React.FC = () => {
  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="py-16 sm:py-20 border-b border-[#E6E7E9] dark:border-[#2C3039]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          <div className="lg:col-span-4">
            <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-3">
              06 · Credentials
            </p>
            <h2
              id="certifications-heading"
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#17191D] dark:text-[#F3F4F6]"
            >
              Certifications &amp; Achievements
            </h2>
          </div>

          <div className="lg:col-span-8">
            {CERTIFICATIONS.length > 0 ? (
              <ul className="divide-y divide-[#E6E7E9] dark:divide-[#2C3039] border border-[#E6E7E9] dark:border-[#2C3039] rounded-lg bg-white dark:bg-[#1E2127]">
                {CERTIFICATIONS.map((item) => (
                  <li key={`${item.title}-${item.year}`} className="p-6">
                    <p className="font-display text-base font-bold text-[#17191D] dark:text-[#F3F4F6]">
                      {item.title}
                    </p>
                    <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] mt-1">
                      {item.issuer}
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                      {item.year}
                    </p>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="border border-dashed border-[#D4D6DA] dark:border-[#3A3F4B] bg-[#EFEFEB]/60 dark:bg-[#1E2127] rounded-lg p-6 sm:p-8 flex flex-col sm:flex-row gap-4 sm:items-start">
                <Award
                  className="w-5 h-5 text-[#5C6068] dark:text-[#A1A6B0] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-sm font-semibold text-[#17191D] dark:text-[#F3F4F6] mb-1">
                    No verified entries published yet
                  </p>
                  <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed max-w-[58ch]">
                    This space is reserved strictly for verified certificates and achievements. Entries will be added here as they are completed and confirmed.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
