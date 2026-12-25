import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Building2, Hotel, ShoppingBag, Sparkles, Check } from 'lucide-react';
import type { SiteContent } from '../i18n/content';

interface SectorsSectionProps {
  t: SiteContent['sectors'];
}

export const SectorsSection: React.FC<SectorsSectionProps> = ({ t }) => {
  const [activeId, setActiveId] = useState<'hotels' | 'malls' | 'offices'>('hotels');
  const activeSector = t.items.find((item) => item.id === activeId) ?? t.items[0];

  const icons = {
    hotels: Hotel,
    malls: ShoppingBag,
    offices: Building2,
  };

  return (
    <section id="sectors" className="py-24 sm:py-32 bg-[#07130D] relative overflow-hidden">
      <div
        className="pointer-events-none absolute top-0 start-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #156A3E 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DFC080]">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-luxury-display text-3xl sm:text-5xl font-semibold text-[#F4EFE6] leading-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#F4EFE6]/70 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Sector Switcher Pills */}
        <div className="mt-10 flex flex-wrap gap-3">
          {t.items.map((sector) => {
            const Icon = icons[sector.id];
            const isActive = sector.id === activeId;
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => setActiveId(sector.id)}
                className={`inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full text-sm font-semibold border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#C5A25D] text-[#050D09] border-[#C5A25D] shadow-[0_10px_28px_rgba(197,162,93,0.22)]'
                    : 'bg-[#0C1D14] text-[#F4EFE6]/78 border-[#C5A25D]/20 hover:border-[#C5A25D]/50 hover:text-[#F4EFE6]'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-[#050D09]' : 'text-[#DFC080]'}`} />
                <span>{sector.label}</span>
              </button>
            );
          })}
        </div>

        {/* Showcase Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSector.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center obsidian-panel rounded-3xl p-5 sm:p-8 lg:p-10 border border-[#C5A25D]/22 shadow-[0_30px_80px_rgba(0,0,0,0.55)]"
          >
            {/* Image Column with moody vignette so daylight interiors blend seamlessly */}
            <div className="lg:col-span-6 relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl border border-white/10">
              <img
                src={activeSector.image}
                alt={activeSector.label}
                className="w-full h-full object-cover brightness-[0.88] contrast-[1.06] transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050D09]/70 via-transparent to-[#050D09]/25" />
              <div className="absolute top-4 start-4 px-3.5 py-1.5 rounded-full bg-[#050D09]/85 backdrop-blur-md text-[#DFC080] text-[11px] font-semibold tracking-[0.18em] uppercase border border-[#C5A25D]/35">
                {activeSector.tag}
              </div>
            </div>

            {/* Content Column */}
            <div className="lg:col-span-6 flex flex-col justify-between">
              <div>
                <h3 className="font-luxury-display text-2xl sm:text-4xl font-semibold text-[#F4EFE6] leading-snug">
                  {activeSector.headline}
                </h3>
                <p className="mt-4 text-sm sm:text-base text-[#F4EFE6]/74 leading-relaxed">
                  {activeSector.description}
                </p>

                {/* Metrics Row */}
                <div className="mt-8 grid grid-cols-3 gap-4 py-6 border-y border-[#C5A25D]/20">
                  {activeSector.metrics.map((metric) => (
                    <div key={metric.label}>
                      <div className="font-luxury-display text-2xl sm:text-3xl font-bold gold-shimmer-text">
                        {metric.value}
                      </div>
                      <div className="mt-1 text-xs text-[#F4EFE6]/65 leading-snug">
                        {metric.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Zones & Signature Pairing */}
                <div className="mt-6 grid sm:grid-cols-2 gap-6">
                  <div>
                    <div className="text-xs font-semibold tracking-wider uppercase text-[#DFC080] mb-2.5">
                      {t.zonesLabel}
                    </div>
                    <ul className="space-y-2">
                      {activeSector.applicationZones.map((zone) => (
                        <li key={zone} className="flex items-start gap-2 text-sm text-[#F4EFE6]/82">
                          <Check className="w-4 h-4 text-[#DFC080] shrink-0 mt-0.5" />
                          <span>{zone}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-[#050D09]/80 rounded-2xl p-4 border border-[#C5A25D]/30 self-start">
                    <div className="flex items-center gap-2 text-xs font-semibold tracking-wider uppercase text-[#DFC080]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{t.pairingLabel}</span>
                    </div>
                    <div className="mt-2 font-luxury-display text-lg font-semibold text-[#F4EFE6]">
                      {activeSector.scentPairing}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
