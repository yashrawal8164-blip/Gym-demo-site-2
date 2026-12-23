import { useState } from 'react';
import { Check, MessageCircle } from 'lucide-react';
import {
  buildWhatsAppUrl,
  CLUB_INFO,
  MEMBERSHIP_TIERS,
  type BillingCycle,
} from '../config/clubConfig';

interface PricingSectionProps {
  onSelectTierForInquiry: (tierName: string) => void;
}

export function PricingSection({ onSelectTierForInquiry }: PricingSectionProps) {
  const [billing, setBilling] = useState<BillingCycle>('monthly');

  return (
    <section
      id="pricing"
      className="border-t border-white/10 bg-[#191919] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header & Billing Switch */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#C6FF00]">
              Membership Tiers · Sample Prices
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-tight text-[#F5F5F2] sm:text-5xl">
              Three Simple Tiers
            </h2>
            <p className="mt-3 text-sm text-[#A3A39E]">
              {CLUB_INFO.pricingDisclaimer}
            </p>
          </div>

          <div
            role="group"
            aria-label="Billing cycle"
            className="inline-flex w-fit items-center rounded-sm border border-white/15 bg-[#111111] p-1"
          >
            <button
              type="button"
              onClick={() => setBilling('monthly')}
              className={`min-h-[38px] rounded-sm px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
                billing === 'monthly'
                  ? 'bg-[#C6FF00] text-[#111111]'
                  : 'text-[#A3A39E] hover:text-[#F5F5F2]'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setBilling('quarterly')}
              className={`min-h-[38px] rounded-sm px-4 text-xs font-semibold whitespace-nowrap transition-colors ${
                billing === 'quarterly'
                  ? 'bg-[#C6FF00] text-[#111111]'
                  : 'text-[#A3A39E] hover:text-[#F5F5F2]'
              }`}
            >
              Quarterly
            </button>
          </div>
        </div>

        {/* 3 Membership Cards */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-stretch">
          {MEMBERSHIP_TIERS.map((tier) => {
            const displayPrice =
              billing === 'monthly' ? tier.monthlyPrice : tier.quarterlyMonthlyPrice;
            const totalText =
              billing === 'quarterly'
                ? `${CLUB_INFO.currencySymbol}${(displayPrice * 3).toLocaleString('en-IN')} billed every 3 months`
                : 'Billed monthly · No lock-in';

            const waMessage = `Hi ${CLUB_INFO.name}! I'd like to inquire about the ${tier.name} membership tier (${billing} billing, sample rate ${CLUB_INFO.currencySymbol}${displayPrice.toLocaleString('en-IN')}/mo). Please confirm current fees and joining steps.`;

            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-sm p-7 sm:p-8 ${
                  tier.popular
                    ? 'border border-[#C6FF00] bg-[#252525]'
                    : 'border border-white/10 bg-[#111111]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="text-[#A3A39E]">{tier.sampleLabel}</span>
                    {tier.popular && (
                      <span className="font-semibold tracking-[0.08em] text-[#C6FF00]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 font-display text-4xl font-bold text-[#F5F5F2]">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A3A39E]">
                    {tier.subtitle}
                  </p>

                  <div className="mt-6 border-y border-white/10 py-5">
                    <div className="flex items-baseline gap-1.5">
                      <span className="font-display text-5xl font-extrabold text-[#F5F5F2] tabular-nums">
                        {CLUB_INFO.currencySymbol}
                        {displayPrice.toLocaleString('en-IN')}
                      </span>
                      <span className="text-sm text-[#A3A39E]">/ month</span>
                    </div>
                    <p className="mt-1.5 font-mono text-xs text-[#A3A39E] tabular-nums">
                      {totalText}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#E4E4DF]"
                      >
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#C6FF00]"
                          strokeWidth={2.5}
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-col gap-2.5">
                  <a
                    href={buildWhatsAppUrl(waMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-sm px-5 py-3 text-sm font-bold transition-colors ${
                      tier.popular
                        ? 'bg-[#C6FF00] text-[#111111] hover:bg-[#d4ff33]'
                        : 'border border-white/25 bg-transparent text-[#F5F5F2] hover:border-[#C6FF00] hover:text-[#C6FF00]'
                    }`}
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" />
                    <span>{tier.ctaLabel}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => onSelectTierForInquiry(tier.name)}
                    className="py-1.5 text-center text-xs font-medium text-[#A3A39E] transition-colors hover:text-[#C6FF00]"
                  >
                    Pre-fill in Trial Form
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
