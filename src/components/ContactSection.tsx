import { ArrowUpRight, Clock, Instagram, Mail, MapPin, MessageCircle, Phone } from 'lucide-react';
import { buildWhatsAppUrl, CLUB_INFO } from '../config/clubConfig';

export function ContactSection() {
  const quickWaUrl = buildWhatsAppUrl(
    `Hi ${CLUB_INFO.name}! I have a quick question about visiting the club.`
  );

  return (
    <section
      id="contact"
      className="border-t border-white/10 bg-[#191919] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-medium tracking-[0.12em] text-[#C6FF00]">
            Location & Hours
          </p>
          <h2 className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-tight text-[#F5F5F2] sm:text-5xl">
            Visit the Club
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Contact Details Column */}
          <div className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#111111] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              {/* Address */}
              <div className="flex items-start gap-3.5">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#C6FF00]" strokeWidth={1.75} />
                <div>
                  <h3 className="font-display text-xl font-bold text-[#F5F5F2]">
                    Address
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#A3A39E]">
                    {CLUB_INFO.addressLine1}
                    <br />
                    {CLUB_INFO.addressLine2}
                  </p>
                  <p className="mt-1 text-[11px] text-[#6B6B66]">
                    Placeholder address — editable in clubConfig.ts
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5 border-t border-white/10 pt-6">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#C6FF00]" strokeWidth={1.75} />
                <div className="w-full">
                  <h3 className="font-display text-xl font-bold text-[#F5F5F2]">
                    Operating Hours
                  </h3>
                  <dl className="mt-2 space-y-1.5 text-sm">
                    {CLUB_INFO.hoursBreakdown.map((row) => (
                      <div key={row.days} className="flex items-center justify-between gap-4">
                        <dt className="text-[#A3A39E]">{row.days}</dt>
                        <dd className="font-mono text-[#F5F5F2] tabular-nums">{row.time}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {/* Phone & Instagram */}
              <div className="flex items-start gap-3.5 border-t border-white/10 pt-6">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#C6FF00]" strokeWidth={1.75} />
                <div className="space-y-3">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#F5F5F2]">
                      Phone & WhatsApp
                    </h3>
                    <a
                      href={`tel:${CLUB_INFO.whatsappNumber}`}
                      className="mt-1 block font-mono text-sm text-[#E4E4DF] transition-colors hover:text-[#C6FF00]"
                    >
                      {CLUB_INFO.phoneDisplay}
                    </a>
                  </div>

                  <a
                    href={`mailto:${CLUB_INFO.email}`}
                    className="inline-flex items-center gap-2 text-sm text-[#E4E4DF] transition-colors hover:text-[#C6FF00]"
                  >
                    <Mail className="h-4 w-4 text-[#C6FF00]" strokeWidth={1.75} />
                    <span>{CLUB_INFO.email}</span>
                  </a>

                  <a
                    href={CLUB_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-sm text-[#E4E4DF] transition-colors hover:text-[#C6FF00]"
                  >
                    <Instagram className="h-4 w-4 text-[#C6FF00]" strokeWidth={1.75} />
                    <span>{CLUB_INFO.instagramHandle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#A3A39E]" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-3 border-t border-white/10 pt-6 sm:flex-row">
              <a
                href={quickWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] flex-1 items-center justify-center gap-2 rounded-sm bg-[#C6FF00] px-4 py-2.5 text-sm font-bold text-[#111111] transition-colors hover:bg-[#d4ff33]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={CLUB_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[46px] items-center justify-center gap-1.5 rounded-sm border border-white/20 px-4 py-2.5 text-sm font-semibold text-[#F5F5F2] transition-colors hover:border-[#C6FF00] hover:text-[#C6FF00]"
              >
                <span>Directions</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>

          {/* Keyless Embedded Google Maps Iframe */}
          <div className="flex flex-col overflow-hidden rounded-sm border border-white/10 bg-[#111111] lg:col-span-7">
            <div className="relative min-h-[340px] flex-1 w-full bg-[#252525]">
              <iframe
                title={`${CLUB_INFO.name} Location Map`}
                src={CLUB_INFO.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full w-full min-h-[340px] border-0 grayscale contrast-115 invert-[0.9] hue-rotate-180"
                allowFullScreen
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 px-5 py-3.5 text-xs text-[#A3A39E]">
              <span>{CLUB_INFO.mapQuery} (Sample Location)</span>
              <a
                href={CLUB_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#C6FF00] transition-colors hover:text-[#d4ff33]"
              >
                <span>Open in Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
