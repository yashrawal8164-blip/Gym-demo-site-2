import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLUB_INFO,
  TRAINING_PROGRAMS,
  type TrainingProgram,
} from '../config/clubConfig';
import { ResilientImage } from './ResilientImage';

interface ProgramsSectionProps {
  onSelectProgramForInquiry: (programTitle: string) => void;
}

export function ProgramsSection({ onSelectProgramForInquiry }: ProgramsSectionProps) {
  const [activeProgram, setActiveProgram] = useState<TrainingProgram | null>(null);

  useEffect(() => {
    if (!activeProgram) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProgram(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProgram]);

  return (
    <section
      id="programs"
      className="border-t border-white/10 bg-[#191919] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#C6FF00]">
              Training Disciplines
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-tight text-[#F5F5F2] sm:text-5xl">
              Eight Structured Programs
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A3A39E]">
            Select any discipline below to view session structure, equipment focus, and book a trial directly on WhatsApp.
          </p>
        </div>

        {/* 8 Interactive Program Cards */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINING_PROGRAMS.map((program) => (
            <button
              key={program.id}
              type="button"
              onClick={() => setActiveProgram(program)}
              className="group flex h-full flex-col justify-between rounded-sm border border-white/10 bg-[#111111] p-6 text-left transition-colors duration-150 hover:border-[#C6FF00]/70 hover:bg-[#171717]"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-[#A3A39E]">
                  <span className="font-mono font-medium text-[#C6FF00] tabular-nums">
                    {program.number}
                  </span>
                  <span>{program.category}</span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold leading-tight text-[#F5F5F2] transition-colors group-hover:text-[#C6FF00]">
                  {program.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#A3A39E]">
                  {program.summary}
                </p>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs text-[#A3A39E]">
                <span className="font-mono tabular-nums">
                  {program.duration} · {program.intensity}
                </span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#A3A39E] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6FF00]"
                  aria-hidden="true"
                />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Program Detail Modal */}
      {activeProgram && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#000000]/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="program-modal-title"
          onClick={() => setActiveProgram(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-white/15 bg-[#191919]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Media header */}
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#111111]">
              <ResilientImage
                src={activeProgram.image}
                alt={activeProgram.imageAlt}
                className="h-full w-full"
                imgClassName={`${activeProgram.imagePosition ?? 'object-center'} contrast-110`}
                fallbackLabel={activeProgram.title}
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-[#191919] via-[#191919]/40 to-transparent"
                aria-hidden="true"
              />
              <button
                type="button"
                onClick={() => setActiveProgram(null)}
                aria-label="Close program details"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-sm border border-white/20 bg-[#111111]/85 text-[#F5F5F2] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6">
                <p className="text-xs text-[#C6FF00] font-mono tabular-nums">
                  {activeProgram.number} · {activeProgram.category}
                </p>
                <h3
                  id="program-modal-title"
                  className="mt-1 font-display text-3xl font-bold text-[#F5F5F2] sm:text-4xl"
                >
                  {activeProgram.title}
                </h3>
              </div>
            </div>

            {/* Body */}
            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-3 gap-4 border-b border-white/10 pb-5 text-xs">
                <div>
                  <span className="block text-[#A3A39E]">Duration</span>
                  <span className="mt-1 block font-mono text-sm font-medium text-[#F5F5F2] tabular-nums">
                    {activeProgram.duration}
                  </span>
                </div>
                <div>
                  <span className="block text-[#A3A39E]">Intensity</span>
                  <span className="mt-1 block text-sm font-medium text-[#F5F5F2]">
                    {activeProgram.intensity}
                  </span>
                </div>
                <div>
                  <span className="block text-[#A3A39E]">Cadence</span>
                  <span className="mt-1 block font-mono text-sm font-medium text-[#F5F5F2] tabular-nums">
                    {activeProgram.sessionsPerWeek}
                  </span>
                </div>
              </div>

              <p className="mt-5 text-sm leading-relaxed text-[#E4E4DF] sm:text-base">
                {activeProgram.description}
              </p>

              <div className="mt-6">
                <h4 className="font-display text-lg font-bold text-[#F5F5F2]">
                  What You Focus On
                </h4>
                <ul className="mt-3 space-y-2">
                  {activeProgram.focusPoints.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-sm text-[#A3A39E]"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF00]"
                        strokeWidth={2.5}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="mt-5 text-xs text-[#A3A39E]">
                Primary equipment: <span className="text-[#F5F5F2]">{activeProgram.equipment}</span>
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <a
                  href={buildWhatsAppUrl(
                    `Hi ${CLUB_INFO.name}! I'm interested in the ${activeProgram.title} program. Could you share trial slot availability and current membership details?`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#C6FF00] px-5 py-3 text-sm font-bold text-[#111111] transition-colors hover:bg-[#d4ff33]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" />
                  <span>Book Trial on WhatsApp</span>
                </a>

                <button
                  type="button"
                  onClick={() => {
                    onSelectProgramForInquiry(activeProgram.title);
                    setActiveProgram(null);
                  }}
                  className="inline-flex min-h-[46px] items-center justify-center rounded-sm border border-white/20 px-5 py-3 text-sm font-semibold text-[#F5F5F2] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
                >
                  Use Inquiry Form
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
