import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Sparkles, ArrowUpRight } from 'lucide-react';
import type { SiteContent } from '../i18n/content';

interface CollectionSectionProps {
  t: SiteContent['collection'];
  onSelectScentForTrial: (scentName: string) => void;
}

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  t,
  onSelectScentForTrial,
}) => {
  const [selectedId, setSelectedId] = useState<string>(t.items[0].id);
  const activeScent = t.items.find((item) => item.id === selectedId) ?? t.items[0];

  return (
    <section id="collection" className="py-24 sm:py-32 bg-[#081610] border-t border-[#C5A25D]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DFC080]">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-luxury-display text-3xl sm:text-5xl font-semibold text-[#F4EFE6] leading-tight">
              {t.title}
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-sm sm:text-base text-[#F4EFE6]/72 leading-relaxed">
              {t.subtitle}
            </p>
          </div>
        </div>

        {/* Olfactory Explorer Grid */}
        <div className="mt-12 grid lg:grid-cols-12 gap-8 items-stretch">
          {/* Left: Fragrance Selector List + Visual Still Life */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-[#C5A25D]/25 aspect-[16/10]">
              <img
                src={`${import.meta.env.BASE_URL}images/fragrance-alchemy.jpg`}
                alt="Dome Aroma Botanical and Oud Ingredients"
                className="w-full h-full object-cover brightness-[0.86] contrast-[1.06]"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050D09]/70 via-transparent to-[#050D09]/20" />
            </div>

            <div className="flex flex-col gap-2.5">
              {t.items.map((item) => {
                const isSelected = item.id === activeScent.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={`w-full text-start px-5 py-4 rounded-2xl border transition-all flex items-center justify-between gap-4 cursor-pointer ${
                      isSelected
                        ? 'bg-[#0E2B1C] text-[#F4EFE6] border-[#C5A25D]/60 shadow-[0_12px_30px_rgba(0,0,0,0.4)]'
                        : 'bg-[#0B1B13] text-[#F4EFE6]/85 border-white/10 hover:border-[#C5A25D]/35'
                    }`}
                  >
                    <div className="flex items-center gap-3.5">
                      <span
                        className="w-3.5 h-3.5 rounded-full shrink-0 border border-[#C5A25D]/50"
                        style={{ backgroundColor: item.colorSwatch }}
                      />
                      <div>
                        <div className="font-luxury-display text-xl font-semibold leading-none">
                          {item.name}
                        </div>
                        <div
                          className={`mt-1.5 text-xs ${
                            isSelected ? 'text-[#DFC080]' : 'text-[#F4EFE6]/55'
                          }`}
                        >
                          {item.category}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-1" aria-label={`Intensity ${item.intensity} of 5`}>
                      {[1, 2, 3, 4, 5].map((dot) => (
                        <span
                          key={dot}
                          className={`w-1.5 h-1.5 rounded-full ${
                            dot <= item.intensity
                              ? isSelected
                                ? 'bg-[#DFC080]'
                                : 'bg-[#C5A25D]/70'
                              : 'bg-white/15'
                          }`}
                        />
                      ))}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Active Olfactory Pyramid Detail Card */}
          <div className="lg:col-span-7 flex">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeScent.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="w-full obsidian-panel rounded-3xl p-7 sm:p-10 border border-[#C5A25D]/28 shadow-[0_30px_70px_rgba(0,0,0,0.55)] flex flex-col justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#C5A25D]/12 border border-[#C5A25D]/30 text-[#DFC080] text-xs font-semibold tracking-wider uppercase">
                      <Sparkles className="w-3.5 h-3.5" />
                      {activeScent.category}
                    </span>

                    <div className="flex items-center gap-2 text-xs font-semibold text-[#F4EFE6]/65">
                      <span>{t.intensityLabel}:</span>
                      <span className="text-[#DFC080] font-bold">{activeScent.intensity}/5</span>
                    </div>
                  </div>

                  <h3 className="mt-6 font-luxury-display text-3xl sm:text-5xl font-semibold text-[#F4EFE6]">
                    {activeScent.name}
                  </h3>

                  <p className="mt-4 text-base sm:text-lg text-[#F4EFE6]/74 leading-relaxed">
                    {activeScent.description}
                  </p>

                  {/* Olfactory Pyramid */}
                  <div className="mt-8 grid sm:grid-cols-3 gap-4">
                    {[
                      { label: t.topNotesLabel, notes: activeScent.notes.top },
                      { label: t.heartNotesLabel, notes: activeScent.notes.heart },
                      { label: t.baseNotesLabel, notes: activeScent.notes.base },
                    ].map((tier) => (
                      <div
                        key={tier.label}
                        className="rounded-2xl bg-[#050D09]/80 p-4 border border-[#C5A25D]/20"
                      >
                        <div className="text-[11px] font-semibold tracking-[0.16em] uppercase text-[#DFC080]">
                          {tier.label}
                        </div>
                        <ul className="mt-2.5 space-y-1.5">
                          {tier.notes.map((n) => (
                            <li key={n} className="text-sm font-medium text-[#F4EFE6]/90">
                              {n}
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Action */}
                <div className="mt-8 pt-6 border-t border-[#C5A25D]/18 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-wider text-[#F4EFE6]/55">
                      {t.idealForLabel}
                    </div>
                    <div className="mt-1 text-sm font-semibold text-[#DFC080]">
                      {activeScent.idealFor}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectScentForTrial(activeScent.name)}
                    className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-[#C5A25D] hover:bg-[#DFC080] text-[#050D09] text-xs sm:text-sm font-semibold tracking-wide transition-all shadow-lg cursor-pointer"
                  >
                    <span>{t.requestSampleCta}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
