import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CLUB_INFO } from '../config/clubConfig';

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || mobileOpen
          ? 'bg-[#111111]/95 backdrop-blur-md border-b border-white/10'
          : 'bg-gradient-to-b from-[#111111]/85 to-transparent border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-extrabold tracking-[0.06em] text-[#F5F5F2] whitespace-nowrap shrink-0 transition-colors hover:text-[#C6FF00]"
        >
          {CLUB_INFO.shortName}
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#A3A39E] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#F5F5F2] hover:underline underline-offset-8 decoration-[#C6FF00]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action on desktop, menu toggle on mobile */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#inquiry"
            className="hidden md:inline-flex items-center justify-center rounded-sm bg-[#C6FF00] px-5 py-2.5 text-sm font-bold text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#d4ff33]"
          >
            Join the Club
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex md:hidden h-11 w-11 items-center justify-center rounded-sm border border-white/15 bg-[#191919]/90 text-[#F5F5F2] transition-colors hover:border-[#C6FF00]/60 hover:text-[#C6FF00]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden border-t border-white/10 bg-[#111111] px-4 pb-6 pt-3 sm:px-6"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] items-center justify-between text-base font-medium text-[#F5F5F2] transition-colors hover:text-[#C6FF00]"
              >
                <span>{link.label}</span>
                <span className="text-xs font-mono text-[#A3A39E]" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </nav>

          <div className="mt-5 flex flex-col gap-3">
            <a
              href="#inquiry"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[48px] w-full items-center justify-center rounded-sm bg-[#C6FF00] px-6 py-3 text-sm font-bold text-[#111111] transition-colors hover:bg-[#d4ff33]"
            >
              Join the Club
            </a>
            <p className="text-center text-xs text-[#A3A39E]">
              {CLUB_INFO.hoursSummary} daily · {CLUB_INFO.phoneDisplay}
            </p>
          </div>
        </div>
      )}
    </header>
  );
}
