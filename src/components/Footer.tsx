import React from 'react';
import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { getScrollBehavior } from '../hooks/useHashRoute';
import { SocialIcon } from './SocialIcon';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  const isModifiedClick = (event: React.MouseEvent<HTMLAnchorElement>) =>
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey;

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: getScrollBehavior() });
    const brandLink = document.getElementById('brand-home-link');
    if (brandLink) {
      brandLink.focus({ preventScroll: true });
    }
  };

  return (
    <footer className="border-t border-[#E6E7E9] dark:border-[#2C3039] bg-[#EFEFEB]/60 dark:bg-[#14161A]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#E6E7E9] dark:border-[#2C3039]">
          <div>
            <p className="font-display text-sm font-bold tracking-[0.14em] text-[#17191D] dark:text-[#F3F4F6] mb-1">
              {PROFILE.brandName}
            </p>
            <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0]">
              {PROFILE.title} · {PROFILE.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-[#5C6068] dark:text-[#A1A6B0]"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => {
                  if (!isModifiedClick(e)) {
                    e.preventDefault();
                    onNavigate(item.id);
                  }
                }}
                className="hover:text-[#17191D] dark:hover:text-[#F3F4F6] transition-colors whitespace-nowrap"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={handleBackToTop}
            className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 min-h-[40px] rounded-md border border-[#D4D6DA] dark:border-[#3A3F4B] bg-white dark:bg-[#1E2127] text-xs font-semibold text-[#17191D] dark:text-[#F3F4F6] hover:border-[#315EFB] dark:hover:border-[#6D8FFF] transition-colors whitespace-nowrap cursor-pointer"
          >
            Back to top
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-xs text-[#5C6068] dark:text-[#A1A6B0] tabular-nums">
            &copy; {currentYear} {PROFILE.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-3">
            {SOCIAL_LINKS.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${link.name} (opens in a new tab)`}
                className="inline-flex items-center justify-center w-11 h-11 rounded-md text-[#5C6068] dark:text-[#A1A6B0] hover:text-[#17191D] dark:hover:text-[#F3F4F6] hover:bg-white dark:hover:bg-[#1E2127] transition-colors"
              >
                <SocialIcon platform={link.id} className="w-4 h-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
};
