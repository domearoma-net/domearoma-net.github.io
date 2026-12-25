import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Calculator, CheckCircle2, Sparkles } from 'lucide-react';
import type { Lang, SiteContent } from '../i18n/content';

interface HeroProps {
  lang: Lang;
  t: SiteContent['hero'];
  marquee: string[];
}

export const Hero: React.FC<HeroProps> = ({ lang, t, marquee }) => {
  const isRtl = lang === 'ar';

  return (
    <>
      <section
        id="top"
        className="relative min-h-[92vh] lg:min-h-screen flex items-end pb-14 pt-28 sm:pt-36 overflow-hidden bg-[#050D09]"
      >
        {/* Background Editorial Photography */}
        <motion.div
          initial={{ scale: 1.07, opacity: 0.65 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={`${import.meta.env.BASE_URL}images/hero-hotel.jpg`}
            alt="Luxury Madinah Hotel Lobby Scented by Dome Aroma"
            className="w-full h-full object-cover object-center brightness-[0.82] contrast-[1.06]"
          />
          {/* Deep nocturnal obsidian-emerald atmospheric scrim */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050D09] via-[#050D09]/60 to-[#050D09]/45" />
          <div
            className={`absolute inset-0 ${
              isRtl
                ? 'bg-gradient-to-l from-[#050D09]/92 via-[#050D09]/45 to-transparent'
                : 'bg-gradient-to-r from-[#050D09]/92 via-[#050D09]/45 to-transparent'
            }`}
          />
        </motion.div>

        {/* Main Content Grid */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 w-full grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-[#C5A25D]/40 bg-[#050D09]/75 backdrop-blur-md text-[#DFC080] text-[11px] sm:text-xs font-semibold tracking-[0.18em] uppercase mb-6"
            >
              <span className="w-2 h-2 rounded-full bg-[#36B554] animate-pulse" />
              <span>{t.eyebrow}</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.1 }}
              className="font-luxury-display text-4xl sm:text-6xl lg:text-7xl font-semibold text-[#F4EFE6] leading-[1.06] tracking-tight"
            >
              <span className="block">{t.titleLine1}</span>
              <span className="block gold-shimmer-text mt-1 sm:mt-2">{t.titleLine2}</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, delay: 0.2 }}
              className="mt-6 text-base sm:text-lg text-[#F4EFE6]/78 max-w-2xl leading-relaxed font-light"
            >
              {t.subtitle}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-3 px-7 py-4 rounded-full bg-[#C5A25D] hover:bg-[#DFC080] text-[#050D09] font-semibold text-sm tracking-wide transition-all shadow-[0_14px_34px_rgba(197,162,93,0.28)]"
              >
                <span>{t.primaryCta}</span>
                <ArrowRight
                  className={`w-4 h-4 transition-transform ${
                    isRtl ? 'rotate-180 group-hover:-translate-x-1' : 'group-hover:translate-x-1'
                  }`}
                />
              </a>

              <a
                href="#estimator"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full border border-[#C5A25D]/35 bg-[#050D09]/60 hover:bg-[#0B3B24]/60 backdrop-blur-md text-[#F4EFE6] font-medium text-sm transition-all"
              >
                <Calculator className="w-4 h-4 text-[#DFC080]" />
                <span>{t.secondaryCta}</span>
              </a>
            </motion.div>

            {/* Trust Credentials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45 }}
              className="mt-10 pt-7 border-t border-[#C5A25D]/18 flex flex-wrap gap-x-8 gap-y-3"
            >
              {t.trustBadges.map((badge) => (
                <div key={badge} className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#F4EFE6]/78">
                  <CheckCircle2 className="w-4 h-4 text-[#DFC080] shrink-0" />
                  <span>{badge}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Floating Architectural Spec Card (Desktop) */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.35 }}
            className="hidden lg:block lg:col-span-4"
          >
            <div className="emerald-glass border border-[#C5A25D]/35 rounded-2xl p-6 text-[#F4EFE6] shadow-[0_25px_60px_rgba(0,0,0,0.6)]">
              <div className="flex items-center justify-between mb-4">
                <div className="w-10 h-10 rounded-full bg-[#C5A25D]/15 border border-[#C5A25D]/40 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-[#DFC080]" />
                </div>
                <span dir="ltr" className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#DFC080]">
                  &lt; 1 MICRON
                </span>
              </div>
              <h3 className="font-luxury-display text-2xl font-semibold text-[#F4EFE6]">
                {t.floatingCardTitle}
              </h3>
              <p className="mt-2 text-sm text-[#F4EFE6]/72 leading-relaxed">
                {t.floatingCardSubtitle}
              </p>
              <div className="mt-5 pt-4 border-t border-white/10 flex items-center justify-between text-xs text-[#DFC080]">
                <span dir="ltr">+966 54 975 1034</span>
                <span>Madinah, KSA</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Architectural Ticker Band */}
      <div className="bg-[#081710] border-y border-[#C5A25D]/25 py-3.5 overflow-hidden select-none">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-wrap items-center justify-center sm:justify-between gap-x-8 gap-y-2">
          {marquee.map((item, idx) => (
            <div key={item} className="flex items-center gap-3 text-[11px] sm:text-xs font-semibold tracking-[0.2em] text-[#DFC080]/85 uppercase">
              {idx > 0 && <span className="hidden sm:inline-block w-1.5 h-1.5 rounded-full bg-[#C5A25D]/45" />}
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};
