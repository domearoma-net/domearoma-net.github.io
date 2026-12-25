import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Droplets, Wind, Check } from 'lucide-react';
import type { SiteContent } from '../i18n/content';

interface TechnologySectionProps {
  t: SiteContent['technology'];
}

export const TechnologySection: React.FC<TechnologySectionProps> = ({ t }) => {
  const pillarIcons = [Droplets, Wind, Cpu];

  return (
    <section id="technology" className="py-24 sm:py-32 bg-[#050D09] text-[#F4EFE6] relative overflow-hidden border-t border-[#C5A25D]/12">
      {/* Subtle architectural radial glow */}
      <div
        className="pointer-events-none absolute -top-40 end-0 w-[640px] h-[640px] rounded-full opacity-15 blur-3xl"
        style={{ background: 'radial-gradient(circle, #C5A25D 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Hardware Showcase Visual */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative rounded-3xl overflow-hidden border border-[#C5A25D]/30 shadow-[0_30px_70px_rgba(0,0,0,0.65)] bg-[#040B07]">
              <img
                src={`${import.meta.env.BASE_URL}images/diffuser-hardware.jpg`}
                alt="Dome Aroma Commercial Cold-Air Scent Diffuser Tower"
                className="w-full aspect-[4/5] object-cover brightness-[0.94]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#050D09] via-transparent to-transparent opacity-80" />
              <div className="absolute bottom-5 inset-x-5 flex items-center justify-between gap-4">
                <span className="px-3.5 py-1.5 rounded-full bg-[#050D09]/90 border border-[#C5A25D]/40 text-[#DFC080] text-[11px] font-semibold tracking-[0.18em] uppercase">
                  {t.badge}
                </span>
                <span className="text-xs text-[#F4EFE6]/75 font-medium">DA-SERIES</span>
              </div>
            </div>
          </motion.div>

          {/* Engineering Narrative & Hardware Specs */}
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DFC080]">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-luxury-display text-3xl sm:text-5xl font-semibold text-[#F4EFE6] leading-tight">
              {t.title}
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#F4EFE6]/74 leading-relaxed">
              {t.subtitle}
            </p>

            {/* 3 Engineering Pillars */}
            <div className="mt-10 space-y-5">
              {t.pillars.map((pillar, idx) => {
                const Icon = pillarIcons[idx % pillarIcons.length];
                return (
                  <div
                    key={pillar.title}
                    className="flex items-start gap-4 p-5 rounded-2xl bg-[#0B1B13] border border-[#C5A25D]/18 hover:border-[#C5A25D]/45 transition-colors"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#C5A25D]/12 border border-[#C5A25D]/35 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#DFC080]" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-base sm:text-lg text-[#F4EFE6]">
                        {pillar.title}
                      </h3>
                      <p className="mt-1 text-sm text-[#F4EFE6]/68 leading-relaxed">
                        {pillar.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Hardware Spec Cards */}
            <div className="mt-8 grid sm:grid-cols-2 gap-5">
              {t.hardwareSpecs.map((spec) => (
                <div
                  key={spec.id}
                  className="rounded-2xl obsidian-panel border border-[#C5A25D]/25 p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-[11px] font-semibold tracking-[0.18em] uppercase text-[#DFC080]">
                      {spec.tier}
                    </div>
                    <h4 className="mt-1 font-luxury-display text-2xl font-semibold text-[#F4EFE6]">
                      {spec.model}
                    </h4>
                    <div className="mt-3 space-y-1.5 text-xs sm:text-sm text-[#F4EFE6]/80">
                      <div className="font-medium text-[#DFC080]">{spec.coverageArea}</div>
                      <div>{spec.volumeCapacity}</div>
                      <div className="text-[#F4EFE6]/62">{spec.deployment}</div>
                    </div>
                  </div>

                  <ul className="mt-4 pt-4 border-t border-white/10 space-y-1.5">
                    {spec.highlights.map((hl) => (
                      <li key={hl} className="flex items-center gap-2 text-xs text-[#F4EFE6]/74">
                        <Check className="w-3.5 h-3.5 text-[#DFC080] shrink-0" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
