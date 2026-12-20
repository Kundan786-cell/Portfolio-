import React, { useEffect, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';
import { ThemeMode } from '../types/portfolio';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  activeSection: string;
  isCaseStudy: boolean;
  onNavigate: (sectionId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({
  theme,
  onToggleTheme,
  activeSection,
  isCaseStudy,
  onNavigate,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    if (mobileMenuOpen) {
      document.addEventListener('keydown', handleEscape);
    }
    return () => document.removeEventListener('keydown', handleEscape);
  }, [mobileMenuOpen]);

  const isModifiedClick = (event: React.MouseEvent<HTMLAnchorElement>) =>
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey;

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    sectionId: string
  ) => {
    if (isModifiedClick(event)) {
      return;
    }
    event.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(sectionId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E6E7E9] dark:border-[#2C3039] bg-[#F7F7F4]/92 dark:bg-[#17191D]/92 backdrop-blur-md">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-6">
        <a
          id="brand-home-link"
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="font-display text-xs sm:text-base font-bold tracking-[0.1em] sm:tracking-[0.14em] text-[#17191D] dark:text-[#F3F4F6] whitespace-nowrap shrink-0 hover:text-[#315EFB] dark:hover:text-[#6D8FFF] transition-colors"
        >
          {PROFILE.brandName}
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = isCaseStudy
              ? item.id === 'projects'
              : activeSection === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.id)}
                aria-current={
                  isActive ? (isCaseStudy ? 'page' : 'location') : undefined
                }
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#17191D] dark:text-[#F3F4F6]'
                    : 'text-[#5C6068] dark:text-[#A1A6B0] hover:text-[#17191D] dark:hover:text-[#F3F4F6]'
                }`}
              >
                {item.label}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#315EFB] dark:bg-[#6D8FFF] transition-transform duration-200 origin-left ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={
              theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'
            }
            aria-pressed={theme === 'dark'}
            className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] text-[#17191D] dark:text-[#F3F4F6] hover:border-[#315EFB] dark:hover:border-[#6D8FFF] hover:text-[#315EFB] dark:hover:text-[#6D8FFF] transition-colors cursor-pointer shrink-0"
          >
            {theme === 'light' ? (
              <Moon className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Sun className="w-4 h-4" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-md border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] text-[#17191D] dark:text-[#F3F4F6] hover:border-[#315EFB] dark:hover:border-[#6D8FFF] transition-colors cursor-pointer shrink-0"
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-[#E6E7E9] dark:border-[#2C3039] bg-[#F7F7F4] dark:bg-[#17191D]"
        >
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3 flex flex-col">
            {NAV_ITEMS.map((item) => {
              const isActive = isCaseStudy
                ? item.id === 'projects'
                : activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  aria-current={
                    isActive ? (isCaseStudy ? 'page' : 'location') : undefined
                  }
                  className={`py-3 text-base font-medium border-b last:border-b-0 border-[#E6E7E9] dark:border-[#2C3039] transition-colors ${
                    isActive
                      ? 'text-[#315EFB] dark:text-[#6D8FFF]'
                      : 'text-[#17191D] dark:text-[#F3F4F6]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
};
