import { WHY_CHOOSE_ITEMS } from '../config/clubConfig';

export function WhyChooseUsSection() {
  return (
    <section
      id="why-us"
      className="border-t border-white/10 bg-[#191919] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-[0.12em] text-[#C6FF00]">
              Why Choose Us
            </p>
            <h2 className="mt-2 font-display text-4xl font-bold leading-[1.02] tracking-tight text-[#F5F5F2] sm:text-5xl">
              Built Around Real Training
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#A3A39E]">
            Six practical standards that separate a serious strength club from crowded commercial chains.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item) => (
            <div
              key={item.number}
              className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#111111] p-7 transition-colors duration-150 hover:border-white/25"
            >
              <div>
                <span className="font-mono text-sm font-medium text-[#C6FF00] tabular-nums">
                  {item.number}
                </span>
                <h3 className="mt-4 font-display text-2xl font-bold text-[#F5F5F2]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#A3A39E]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
