import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { PROFILE, SOCIAL_LINKS } from '../data/portfolio';
import { SocialIcon } from './SocialIcon';

type CopyStatus = 'idle' | 'copied' | 'error';

export const SocialAndContact: React.FC = () => {
  const [copyStatus, setCopyStatus] = useState<CopyStatus>('idle');
  const copyTimeoutRef = useRef<number | null>(null);

  const clearCopyTimeout = () => {
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
      copyTimeoutRef.current = null;
    }
  };

  useEffect(() => {
    return () => {
      clearCopyTimeout();
    };
  }, []);

  const handleCopyEmail = async () => {
    clearCopyTimeout();
    try {
      if (!navigator.clipboard || !window.isSecureContext) {
        throw new Error('Clipboard API unavailable');
      }
      await navigator.clipboard.writeText(PROFILE.email);
      setCopyStatus('copied');
      copyTimeoutRef.current = window.setTimeout(() => {
        copyTimeoutRef.current = null;
        setCopyStatus('idle');
      }, 2600);
    } catch {
      setCopyStatus('error');
      copyTimeoutRef.current = window.setTimeout(() => {
        copyTimeoutRef.current = null;
        setCopyStatus('idle');
      }, 4500);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 pb-16 border-b border-[#E6E7E9] dark:border-[#2C3039]">
          <div className="lg:col-span-6">
            <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-3">
              07 · Contact
            </p>
            <h2
              id="contact-heading"
              className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#17191D] dark:text-[#F3F4F6] leading-[1.08] mb-5"
            >
              Let&apos;s build something meaningful.
            </h2>
            <p className="text-base text-[#5C6068] dark:text-[#A1A6B0] leading-[1.7] max-w-[50ch]">
              Have a project idea, collaboration opportunity or just want to connect? Feel free to reach out.
            </p>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] rounded-lg p-6 sm:p-8">
              <p className="font-mono text-xs text-[#5C6068] dark:text-[#A1A6B0] mb-2">
                Public Contact Email
              </p>

              <a
                href={`mailto:${PROFILE.email}`}
                className="block font-display text-lg sm:text-2xl font-bold text-[#17191D] dark:text-[#F3F4F6] hover:text-[#315EFB] dark:hover:text-[#6D8FFF] transition-colors break-all mb-6"
              >
                {PROFILE.email}
              </a>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md bg-[#315EFB] hover:bg-[#244CE0] text-white text-sm font-semibold whitespace-nowrap shrink-0 transition-colors"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Send Email
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 min-h-[44px] rounded-md border border-[#D4D6DA] dark:border-[#3A3F4B] bg-[#F7F7F4] dark:bg-[#17191D] hover:border-[#17191D] dark:hover:border-[#F3F4F6] text-sm font-semibold text-[#17191D] dark:text-[#F3F4F6] whitespace-nowrap shrink-0 transition-colors cursor-pointer"
                >
                  {copyStatus === 'copied' ? (
                    <>
                      <Check className="w-4 h-4 text-[#315EFB] dark:text-[#6D8FFF]" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>

              <div
                role="status"
                aria-live="polite"
                className={
                  copyStatus === 'error'
                    ? 'mt-3 text-xs text-[#B91C1C] dark:text-[#FCA5A5]'
                    : 'sr-only'
                }
              >
                {copyStatus === 'copied'
                  ? 'Email address copied to clipboard.'
                  : copyStatus === 'error'
                  ? 'Could not copy automatically. Please copy the email address manually.'
                  : ''}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-14">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-8">
            <h3 className="font-display text-2xl font-bold tracking-tight text-[#17191D] dark:text-[#F3F4F6]">
              Social &amp; Professional Presence
            </h3>
            <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0]">
              YouTube channel: {PROFILE.youtubeChannelName}
            </p>
          </div>

          <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {SOCIAL_LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.name} — ${link.handle} (opens in a new tab)`}
                  className="group h-full flex flex-col justify-between gap-5 p-5 sm:p-6 rounded-lg border border-[#E6E7E9] dark:border-[#2C3039] bg-white dark:bg-[#1E2127] hover:border-[#315EFB] dark:hover:border-[#6D8FFF] transition-colors"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="inline-flex items-center gap-2.5 text-[#17191D] dark:text-[#F3F4F6]">
                      <SocialIcon platform={link.id} className="w-4 h-4 shrink-0" />
                      <span className="font-display text-base font-bold">
                        {link.name}
                      </span>
                    </div>
                    <ArrowUpRight
                      className="w-4 h-4 text-[#5C6068] dark:text-[#A1A6B0] group-hover:text-[#315EFB] dark:group-hover:text-[#6D8FFF] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 shrink-0"
                      aria-hidden="true"
                    />
                  </div>

                  <div>
                    <p className="font-mono text-xs text-[#315EFB] dark:text-[#6D8FFF] mb-1.5">
                      {link.handle}
                    </p>
                    <p className="text-sm text-[#5C6068] dark:text-[#A1A6B0] leading-relaxed">
                      {link.description}
                    </p>
                  </div>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};
