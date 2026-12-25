import React from 'react';
import { motion } from 'framer-motion';
import type { SiteContent } from '../i18n/content';

interface ProcessSectionProps {
  t: SiteContent['process'];
}

export const ProcessSection: React.FC<ProcessSectionProps> = ({ t }) => {
  return (
    <section id="process" className="py-24 sm:py-32 bg-[#081610] border-t border-[#C5A25D]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DFC080]">
            {t.eyebrow}
          </p>
          <h2 className="mt-3 font-luxury-display text-3xl sm:text-5xl font-semibold text-[#F4EFE6] leading-tight">
            {t.title}
          </h2>
          <p className="mt-4 text-base text-[#F4EFE6]/72 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {t.steps.map((step, index) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="group relative obsidian-panel rounded-3xl p-7 border border-[#C5A25D]/20 hover:border-[#C5A25D]/60 transition-all shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
            >
              <div className="flex items-center justify-between">
                <span className="font-luxury-display text-4xl font-bold text-[#DFC080]/45 group-hover:text-[#DFC080] transition-colors">
                  {step.num}
                </span>
                <span className="w-8 h-[1px] bg-[#C5A25D]/50" />
              </div>

              <h3 className="mt-6 font-luxury-display text-2xl font-semibold text-[#F4EFE6] leading-snug">
                {step.title}
              </h3>

              <p className="mt-3 text-sm text-[#F4EFE6]/70 leading-relaxed">
                {step.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
