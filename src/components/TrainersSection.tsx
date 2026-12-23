import { ArrowUpRight } from 'lucide-react';
import { buildWhatsAppUrl, CLUB_INFO, TRAINERS } from '../config/clubConfig';
import { ResilientImage } from './ResilientImage';

export function TrainersSection() {
  return (
    <section
      id="trainers"
      className="border-t border-white/10 bg-[#111111] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#C6FF00]">
              Coaching Roster
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-tight text-[#F5F5F2] sm:text-5xl">
              Led by Floor Specialists
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A3A39E]">
            Placeholder trainer profiles for demonstration. Replace names, credentials, and portraits directly inside clubConfig.ts.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINERS.map((trainer) => (
            <article
              key={trainer.id}
              className="group flex flex-col justify-between overflow-hidden rounded-sm border border-white/10 bg-[#191919]"
            >
              <div>
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#252525]">
                  <ResilientImage
                    src={trainer.image}
                    alt={trainer.imageAlt}
                    className="h-full w-full"
                    imgClassName={`transition-transform duration-300 group-hover:scale-[1.03] ${trainer.imageClassName ?? 'object-top'}`}
                    fallbackLabel={trainer.monogramFallback}
                  />
                  <div
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#191919] via-[#191919]/40 to-transparent"
                    aria-hidden="true"
                  />
                  {trainer.isActionFrame && (
                    <span className="absolute right-3 top-3 font-mono text-[11px] font-medium tracking-wider text-[#F5F5F2]/80">
                      On the Floor
                    </span>
                  )}
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between">
                    <div>
                      <p className="text-xs font-medium text-[#C6FF00]">
                        {trainer.role}
                      </p>
                      <h3 className="font-display text-2xl font-bold leading-tight text-[#F5F5F2]">
                        {trainer.name}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="p-5">
                  <p className="text-xs text-[#A3A39E]">
                    <span>{trainer.specialty}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums">{trainer.experience}</span>
                  </p>
                  <p className="mt-1 text-xs font-mono text-[#E4E4DF]">
                    {trainer.certification}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#A3A39E]">
                    {trainer.bio}
                  </p>
                </div>
              </div>

              <div className="border-t border-white/10 px-5 py-4">
                <a
                  href={buildWhatsAppUrl(
                    `Hi ${CLUB_INFO.name}! I'd like to schedule a consultation or training session with Coach ${trainer.name} (${trainer.specialty}).`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-between text-xs font-semibold text-[#F5F5F2] transition-colors hover:text-[#C6FF00]"
                >
                  <span>Message on WhatsApp</span>
                  <ArrowUpRight className="h-4 w-4 text-[#C6FF00]" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
