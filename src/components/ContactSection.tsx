import React, { useEffect, useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';
import type { Lang, SiteContent } from '../i18n/content';

interface ContactSectionProps {
  lang: Lang;
  t: SiteContent['contact'];
  sectors: SiteContent['sectors']['items'];
  prefilledNotes: string;
  prefilledSector: string;
  prefilledArea: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({
  lang,
  t,
  sectors,
  prefilledNotes,
  prefilledSector,
  prefilledArea,
}) => {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [phone, setPhone] = useState('');
  const [sector, setSector] = useState(prefilledSector);
  const [area, setArea] = useState(prefilledArea);
  const [notes, setNotes] = useState(prefilledNotes);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (prefilledNotes) setNotes(prefilledNotes);
  }, [prefilledNotes]);

  useEffect(() => {
    if (prefilledSector) setSector(prefilledSector);
  }, [prefilledSector]);

  useEffect(() => {
    if (prefilledArea) setArea(prefilledArea);
  }, [prefilledArea]);

  const formatInquiry = () => {
    const sectorLabel =
      sectors.find((s) => s.id === sector)?.label || sector || (lang === 'ar' ? 'غير محدد' : 'Not specified');
    if (lang === 'ar') {
      return `طلب تجربة مجانية - دوم أروما:\n- الاسم: ${name || '-'}\n- المنشأة: ${company || '-'}\n- الجوال: ${phone || '-'}\n- القطاع: ${sectorLabel}\n- المساحة: ${area || '-'}\n- التفاصيل: ${notes || '-'}`;
    }
    return `Dome Aroma Free Trial Inquiry:\n- Name: ${name || '-'}\n- Property / Company: ${company || '-'}\n- Phone / WhatsApp: ${phone || '-'}\n- Sector: ${sectorLabel}\n- Approximate Area: ${area || '-'}\n- Notes: ${notes || '-'}`;
  };

  const handleDispatch = (channel: 'whatsapp' | 'email') => {
    const message = formatInquiry();
    if (channel === 'whatsapp') {
      window.open(`https://wa.me/966549751034?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    } else {
      const subject = lang === 'ar' ? 'طلب تجربة تعطير مجانية — دوم أروما' : 'Complimentary Scent Trial Request — Dome Aroma';
      window.location.href = `mailto:domearoma@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    }
    setSubmitted(true);
  };

  const inputClass =
    'w-full px-4 py-3.5 rounded-xl bg-[#040B07] border border-[#C5A25D]/22 text-sm text-[#F4EFE6] placeholder:text-[#F4EFE6]/40 focus:outline-none focus:border-[#C5A25D]';

  return (
    <section id="contact" className="py-24 sm:py-32 bg-[#050D09] border-t border-[#C5A25D]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Direct Concierge Info */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-[0.22em] uppercase text-[#DFC080]">
              {t.eyebrow}
            </p>
            <h2 className="mt-3 font-luxury-display text-3xl sm:text-5xl font-semibold text-[#F4EFE6] leading-tight">
              {t.title}
            </h2>
            <p className="mt-4 text-base text-[#F4EFE6]/72 leading-relaxed">
              {t.subtitle}
            </p>

            <div className="mt-10 space-y-4">
              <div className="text-xs font-semibold tracking-[0.18em] uppercase text-[#DFC080]">
                {t.directTitle}
              </div>

              <a
                href="tel:+966549751034"
                className="flex items-start gap-4 p-4 rounded-2xl bg-[#0B1B13] border border-[#C5A25D]/20 hover:border-[#C5A25D]/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#C5A25D]/15 border border-[#C5A25D]/35 text-[#DFC080] flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[#F4EFE6]/55">{t.phoneLabel}</div>
                  <div dir="ltr" className="mt-0.5 text-base font-semibold text-[#F4EFE6]">
                    +966 54 975 1034
                  </div>
                </div>
              </a>

              <a
                href="mailto:domearoma@gmail.com"
                className="flex items-start gap-4 p-4 rounded-2xl bg-[#0B1B13] border border-[#C5A25D]/20 hover:border-[#C5A25D]/50 transition-colors"
              >
                <div className="w-10 h-10 rounded-xl bg-[#C5A25D]/15 border border-[#C5A25D]/35 text-[#DFC080] flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[#F4EFE6]/55">{t.emailLabel}</div>
                  <div className="mt-0.5 text-base font-semibold text-[#F4EFE6]">
                    domearoma@gmail.com
                  </div>
                </div>
              </a>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#0B1B13] border border-[#C5A25D]/20">
                <div className="w-10 h-10 rounded-xl bg-[#C5A25D]/15 border border-[#C5A25D]/35 text-[#DFC080] flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[#F4EFE6]/55">{t.locationLabel}</div>
                  <div className="mt-0.5 text-sm font-semibold text-[#F4EFE6]">
                    {t.locationValue}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-[#0B1B13] border border-[#C5A25D]/20">
                <div className="w-10 h-10 rounded-xl bg-[#C5A25D]/15 border border-[#C5A25D]/35 text-[#DFC080] flex items-center justify-center shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-xs text-[#F4EFE6]/55">{t.hoursLabel}</div>
                  <div className="mt-0.5 text-sm font-medium text-[#F4EFE6]/85">
                    {t.hoursValue}
                  </div>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/966549751034"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#C5A25D] hover:bg-[#DFC080] text-[#050D09] text-sm font-semibold transition-all shadow-[0_14px_34px_rgba(197,162,93,0.22)]"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.whatsappDirectBtn}</span>
            </a>
          </div>

          {/* Interactive Booking Form */}
          <div className="lg:col-span-7 obsidian-panel rounded-3xl p-6 sm:p-10 border border-[#C5A25D]/28 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
            <h3 className="font-luxury-display text-2xl sm:text-3xl font-semibold text-[#F4EFE6]">
              {t.formTitle}
            </h3>

            {submitted ? (
              <div className="mt-8 p-8 rounded-2xl bg-[#040B07] border border-[#C5A25D]/30 text-[#F4EFE6] text-center space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#DFC080] mx-auto" />
                <h4 className="font-luxury-display text-2xl font-semibold">{t.successTitle}</h4>
                <p className="text-sm text-[#F4EFE6]/78 max-w-md mx-auto leading-relaxed">
                  {t.successBody}
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#C5A25D] text-[#050D09] text-xs font-semibold uppercase tracking-wider cursor-pointer"
                >
                  {t.resetBtn}
                </button>
              </div>
            ) : (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleDispatch('whatsapp');
                }}
                className="mt-7 space-y-4"
              >
                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className={inputClass}
                  />
                  <input
                    type="text"
                    required
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={t.companyPlaceholder}
                    className={inputClass}
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder={t.phonePlaceholder}
                    className={inputClass}
                  />
                  <select
                    value={sector}
                    onChange={(e) => setSector(e.target.value)}
                    className={inputClass}
                  >
                    <option value="">{t.sectorPlaceholder}</option>
                    {sectors.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  type="text"
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  placeholder={t.areaPlaceholder}
                  className={inputClass}
                />

                <textarea
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder={t.notesPlaceholder}
                  className={`${inputClass} resize-none`}
                />

                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    type="submit"
                    className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2.5 px-6 py-4 rounded-full bg-[#C5A25D] hover:bg-[#DFC080] text-[#050D09] text-sm font-semibold transition-all shadow-lg cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>{t.submitWhatsappBtn}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDispatch('email')}
                    className="inline-flex items-center justify-center gap-2 px-6 py-4 rounded-full border border-[#C5A25D]/35 hover:bg-white/10 text-[#F4EFE6] text-sm font-semibold transition-all cursor-pointer"
                  >
                    <Send className="w-4 h-4 text-[#DFC080]" />
                    <span>{t.submitEmailBtn}</span>
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
