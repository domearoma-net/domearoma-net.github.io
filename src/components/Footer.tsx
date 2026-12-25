import React, { useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { DomeLogo } from './DomeLogo';
import type { SiteContent } from '../i18n/content';

interface FooterProps {
  t: SiteContent['footer'];
  nav: SiteContent['nav'];
}

export const Footer: React.FC<FooterProps> = ({ t, nav }) => {
  const [showFloatingWa, setShowFloatingWa] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowFloatingWa(window.scrollY > 420);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <footer className="bg-[#030906] text-[#F4EFE6] border-t border-[#C5A25D]/25">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-5 space-y-5">
            <DomeLogo variant="dark" size="md" />
            <p className="text-sm text-[#FAF8F3]/72 leading-relaxed max-w-md">
              {t.tagline}
            </p>
            <span className="inline-block px-3.5 py-1.5 rounded-full border border-[#C5A25D]/35 text-[11px] font-semibold tracking-[0.16em] uppercase text-[#DFC080]">
              {t.madinahBadge}
            </span>
          </div>

          <div className="md:col-span-3">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#DFC080] mb-4">
              {t.navigationTitle}
            </h4>
            <ul className="space-y-2.5 text-sm text-[#FAF8F3]/75">
              <li><a href="#sectors" className="hover:text-[#DFC080] transition-colors">{nav.sectors}</a></li>
              <li><a href="#technology" className="hover:text-[#DFC080] transition-colors">{nav.technology}</a></li>
              <li><a href="#collection" className="hover:text-[#DFC080] transition-colors">{nav.collection}</a></li>
              <li><a href="#estimator" className="hover:text-[#DFC080] transition-colors">{nav.estimator}</a></li>
              <li><a href="#process" className="hover:text-[#DFC080] transition-colors">{nav.process}</a></li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h4 className="text-xs font-semibold tracking-[0.2em] uppercase text-[#DFC080] mb-4">
              {t.connectTitle}
            </h4>
            <div className="space-y-2.5 text-sm text-[#FAF8F3]/80">
              <div dir="ltr" className="inline-block font-semibold text-[#FAF8F3]">
                +966 54 975 1034
              </div>
              <div>
                <a href="mailto:domearoma@gmail.com" className="hover:text-[#DFC080] transition-colors">
                  domearoma@gmail.com
                </a>
              </div>
              <div className="text-[#FAF8F3]/65">Al-Madinah Al-Munawwarah, Saudi Arabia</div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 pb-20 sm:pb-6">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 sm:pe-40 flex flex-wrap items-center justify-between gap-4 text-xs text-[#FAF8F3]/55">
            <span>© {new Date().getFullYear()} Dome Aroma. {t.rights}</span>
            <span>Madinah · Kingdom of Saudi Arabia</span>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Concierge Pill (appears after Hero) */}
      {showFloatingWa && (
        <a
          href="https://wa.me/966549751034"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="WhatsApp Dome Aroma"
          className="fixed bottom-5 end-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0B3B24] hover:bg-[#062114] text-[#FAF8F3] border border-[#C5A25D]/50 shadow-[0_12px_30px_rgba(6,33,20,0.4)] transition-transform hover:scale-105"
        >
          <MessageCircle className="w-5 h-5 text-[#DFC080]" />
          <span className="hidden sm:inline text-xs font-semibold tracking-wide">WhatsApp</span>
        </a>
      )}
    </>
  );
};
