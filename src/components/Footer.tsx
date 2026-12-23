import { CLUB_INFO } from '../config/clubConfig';

const FOOTER_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Trainers', href: '#trainers' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#111111] py-12">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <a
              href="#top"
              className="font-display text-3xl font-extrabold tracking-[0.06em] text-[#F5F5F2] transition-colors hover:text-[#C6FF00]"
            >
              {CLUB_INFO.shortName}
            </a>
            <p className="mt-2 text-xs text-[#A3A39E]">{CLUB_INFO.tagline}</p>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-[#6B6B66]">
              {CLUB_INFO.fullAddress}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-[#A3A39E]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-[#C6FF00]"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#6B6B66] sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {CLUB_INFO.name}. All rights reserved.
          </p>
          <p>
            <span>{CLUB_INFO.hoursSummary} daily</span>
            <span className="mx-2" aria-hidden="true">·</span>
            <a
              href={`tel:${CLUB_INFO.whatsappNumber}`}
              className="font-mono text-[#A3A39E] transition-colors hover:text-[#C6FF00]"
            >
              {CLUB_INFO.phoneDisplay}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
