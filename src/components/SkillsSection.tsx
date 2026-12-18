import React, { useMemo, useState } from 'react';
import { SKILL_CATEGORIES } from '../data/portfolio';
import { SkillStage } from '../types/portfolio';

type FilterOption = 'ALL' | SkillStage;

const FILTER_OPTIONS: { value: FilterOption; label: string }[] = [
  { value: 'ALL', label: 'All Categories' },
  { value: SkillStage.UsedInProjects, label: 'Used in projects' },
  { value: SkillStage.CurrentlyLearning, label: 'Currently learning' },
  { value: SkillStage.ConfidentlyPracticed, label: 'Confidently practiced' },
];

export const SkillsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<FilterOption>('ALL');

  const filteredCategories = useMemo(() => {
    if (selectedFilter === 'ALL') {
      return SKILL_CATEGORIES;
    }
    return SKILL_CATEGORIES.map((category) => ({
      ...category,
      skills: category.skills.filter((skill) => skill.stage === selectedFilter),
    })).filter((category) => category.skills.length > 0);
  }, [selectedFilter]);

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 sm:py-20 lg:py-24 border-b border-[#E6E7E9] dark:border-[#2C3039]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-3">
              03 · Technical Skills
            </p>
            <h2
              id="skills-heading"
              className="font-display text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#17191D] dark:text-[#F3F4F6] mb-4"
            >
              Verified foundations and active learning.
            </h2>
            <p className="text-base text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
              Only confirmed project technologies and ongoing study areas are listed below—grouped honestly by stage rather than arbitrary percentages.
            </p>
          </div>

          <div
            role="group"
            aria-label="Filter skills by experience stage"
            className="flex flex-wrap items-center gap-1 p-1 rounded-md border border-[#E6E7E9] dark:border-[#2C3039] bg-[#EFEFEB] dark:bg-[#1E2127] self-start"
          >
            {FILTER_OPTIONS.map((option) => {
              const isActive = selectedFilter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedFilter(option.value)}
                  className={`px-3 py-2 text-xs font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-white dark:bg-[#2A2F3A] text-[#17191D] dark:text-[#F3F4F6] shadow-xs'
                      : 'text-[#5C6068] dark:text-[#A1A6B0] hover:text-[#17191D] dark:hover:text-[#F3F4F6]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="divide-y divide-[#E6E7E9] dark:divide-[#2C3039] border-t border-b border-[#E6E7E9] dark:border-[#2C3039]">
          {filteredCategories.map((category) => (
            <div
              key={category.id}
              className="py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10"
            >
              <div className="lg:col-span-4">
                <p className="font-mono text-xs tabular-nums text-[#315EFB] dark:text-[#6D8FFF] mb-1.5">
                  {category.index}
                </p>
                <h3 className="font-display text-lg font-bold text-[#17191D] dark:text-[#F3F4F6] mb-2">
                  {category.title}
                </h3>
                <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
                  {category.description}
                </p>
              </div>

              <div className="lg:col-span-8">
                {category.skills.length > 0 ? (
                  <ul className="space-y-4">
                    {category.skills.map((skill) => (
                      <li
                        key={skill.name}
                        className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1.5 sm:gap-6 pb-4 last:pb-0 border-b last:border-b-0 border-[#E6E7E9] dark:border-[#2C3039]"
                      >
                        <div>
                          <p className="text-base font-semibold text-[#17191D] dark:text-[#F3F4F6]">
                            {skill.name}
                          </p>
                          <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] mt-0.5 leading-relaxed">
                            {skill.context}
                          </p>
                        </div>
                        <span className="font-mono text-xs whitespace-nowrap shrink-0 text-[#5C6068] dark:text-[#A1A6B0]">
                          {skill.stage}
                        </span>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed max-w-[60ch]">
                    {category.emptyNote}
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
