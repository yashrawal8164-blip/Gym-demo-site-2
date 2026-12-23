import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { CLUB_INFO, CLUB_MEDIA } from '../config/clubConfig';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] w-full items-end overflow-hidden bg-[#111111] pt-24 pb-16 sm:pb-20 lg:items-center lg:pt-28 lg:pb-24"
    >
      {/* Background Photography */}
      <div className="absolute inset-0">
        <ResilientImage
          src={CLUB_MEDIA.heroFloor}
          alt="Ironforge Fitness Club main power rack floor illuminated at night"
          loading="eager"
          className="h-full w-full"
          imgClassName="object-center brightness-90 contrast-110"
          fallbackLabel={CLUB_INFO.name}
        />
        {/* Measured scrims ensuring WCAG AA+ contrast across viewport */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/65 to-[#111111]/45"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#111111]/90 via-[#111111]/55 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#C6FF00] sm:text-sm">
            {CLUB_INFO.name}
          </p>

          <h1
            className="font-display font-extrabold leading-[0.94] tracking-[0.01em] text-[#F5F5F2]"
            style={{ fontSize: 'clamp(3rem, 7.2vw, 5.75rem)' }}
          >
            <span className="block">{CLUB_INFO.heroHeadlineLine1}</span>
            <span className="block text-[#C6FF00]">{CLUB_INFO.heroHeadlineLine2}</span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#E4E4DF] sm:text-lg">
            {CLUB_INFO.heroSubtext}
          </p>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <a
              href="#inquiry"
              className="inline-flex min-h-[48px] items-center justify-center gap-2 rounded-sm bg-[#C6FF00] px-7 py-3.5 text-sm font-bold tracking-[0.04em] text-[#111111] whitespace-nowrap transition-colors duration-150 hover:bg-[#d4ff33]"
            >
              <span>JOIN THE CLUB</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={2.5} />
            </a>

            <a
              href="#programs"
              className="inline-flex min-h-[48px] items-center justify-center rounded-sm border border-white/25 bg-[#111111]/60 px-7 py-3.5 text-sm font-semibold tracking-[0.04em] text-[#F5F5F2] whitespace-nowrap backdrop-blur-sm transition-colors duration-150 hover:border-[#C6FF00] hover:text-[#C6FF00]"
            >
              EXPLORE PROGRAMS
            </a>
          </div>
        </div>

        {/* Quiet bottom meta row on larger screens */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5 text-xs text-[#A3A39E] sm:mt-16 sm:text-sm">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span>{CLUB_INFO.cityLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums text-[#F5F5F2]">
              {CLUB_INFO.hoursSummary}
            </span>
            <span aria-hidden="true">·</span>
            <span>Open Daily</span>
          </div>

          <a
            href="#stats"
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-medium text-[#A3A39E] transition-colors hover:text-[#C6FF00]"
          >
            <span>Scroll to explore</span>
            <ArrowDown className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
