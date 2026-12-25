import React, { useEffect, useState } from 'react';
import { Globe, Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { DomeLogo } from './DomeLogo';
import type { Lang, SiteContent } from '../i18n/content';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  t: SiteContent['nav'];
}

export const Navbar: React.FC<NavbarProps> = ({ lang, onToggleLang, t }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#sectors', label: t.sectors },
    { href: '#technology', label: t.technology },
    { href: '#collection', label: t.collection },
    { href: '#estimator', label: t.estimator },
    { href: '#process', label: t.process },
    { href: '#contact', label: t.contact },
  ];

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'bg-[#050D09]/92 backdrop-blur-xl border-b border-[#C5A25D]/25 shadow-[0_12px_36px_rgba(0,0,0,0.65)] py-2.5'
          : 'bg-[#050D09]/55 backdrop-blur-md border-b border-[#C5A25D]/15 py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between gap-4">
        <a href="#top" className="shrink-0 focus:outline-none">
          <DomeLogo variant="dark" size="sm" />
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-7">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium tracking-wide text-[#F4EFE6]/80 hover:text-[#DFC080] transition-colors duration-200"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden lg:flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-semibold tracking-wide border border-[#C5A25D]/30 text-[#F4EFE6] hover:bg-[#C5A25D]/10 transition-all cursor-pointer"
            aria-label="Switch language"
          >
            <Globe className="w-3.5 h-3.5 text-[#DFC080]" />
            <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
          </button>

          <a
            href="#contact"
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[#C5A25D] text-[#050D09] hover:bg-[#DFC080] shadow-lg shadow-black/35 transition-all"
          >
            {t.bookTrial}
          </a>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            type="button"
            onClick={onToggleLang}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border border-[#C5A25D]/30 text-[#F4EFE6] cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#DFC080]" />
            <span>{lang === 'en' ? 'AR' : 'EN'}</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 rounded-lg text-[#F4EFE6] cursor-pointer"
            aria-label="Toggle Menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#050D09] text-[#F4EFE6] border-t border-[#C5A25D]/20 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-[#F4EFE6]/90 hover:text-[#DFC080] py-1 border-b border-white/10"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="mt-2 inline-flex items-center justify-center px-5 py-3 rounded-full bg-[#C5A25D] text-[#050D09] font-semibold text-sm"
              >
                {t.bookTrial}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
