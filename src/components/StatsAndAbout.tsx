import { ABOUT_CONTENT, CLUB_MEDIA, KEY_STATS } from '../config/clubConfig';
import { ResilientImage } from './ResilientImage';

export function StatsAndAbout() {
  return (
    <>
      {/* Section 3: Key Stats Bar */}
      <section
        id="stats"
        aria-label="Club key facts"
        className="border-y border-white/10 bg-[#191919]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {KEY_STATS.map((stat) => (
              <div
                key={stat.label}
                className="flex flex-col items-start justify-center py-7 sm:px-8 sm:py-9 sm:first:pl-0 sm:last:pr-0"
              >
                <span className="font-display text-4xl font-extrabold leading-none tracking-tight text-[#C6FF00] tabular-nums sm:text-5xl">
                  {stat.value}
                </span>
                <span className="mt-2 text-base font-semibold text-[#F5F5F2]">
                  {stat.label}
                </span>
                <span className="mt-1 text-sm text-[#A3A39E]">{stat.detail}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Section 4: About Us */}
      <section id="about" className="bg-[#111111] py-20 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Copy Column */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <p className="text-xs font-medium tracking-[0.12em] text-[#C6FF00]">
                  About Ironforge
                </p>
                <h2 className="mt-3 font-display text-4xl font-bold leading-[1.02] tracking-tight text-[#F5F5F2] sm:text-5xl">
                  {ABOUT_CONTENT.heading}
                </h2>

                <div className="mt-6 space-y-4 text-base leading-relaxed text-[#A3A39E] max-w-[65ch]">
                  {ABOUT_CONTENT.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="mt-10 divide-y divide-white/10 border-t border-white/10">
                {ABOUT_CONTENT.standards.map((item) => (
                  <div
                    key={item.number}
                    className="grid grid-cols-12 gap-4 py-5 items-baseline"
                  >
                    <span className="col-span-2 font-mono text-sm font-medium text-[#C6FF00] tabular-nums sm:col-span-1">
                      {item.number}
                    </span>
                    <div className="col-span-10 sm:col-span-11">
                      <h3 className="font-display text-xl font-bold text-[#F5F5F2]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#A3A39E]">
                        {item.copy}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Image Column */}
            <div className="lg:col-span-6">
              <div className="relative h-full min-h-[340px] sm:min-h-[440px] lg:min-h-full">
                <ResilientImage
                  src={CLUB_MEDIA.freeWeights}
                  alt="Matte black dumbbells and steel plates lined neatly against dark concrete"
                  className="h-full w-full rounded-sm border border-white/10"
                  imgClassName="object-center contrast-105"
                  fallbackLabel="STRENGTH FLOOR"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#111111]/85 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-[#E4E4DF]">
                  <span>Dedicated Strength & Turf Zones</span>
                  <span className="font-mono text-[#C6FF00] tabular-nums">
                    12 Racks · 25m Turf
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
