import React, { useMemo, useState } from 'react';
import { Calculator, MessageCircle, FileCheck2 } from 'lucide-react';
import type { Lang, SiteContent } from '../i18n/content';

interface EstimatorSectionProps {
  lang: Lang;
  t: SiteContent['estimator'];
  sectors: SiteContent['sectors']['items'];
  scents: SiteContent['collection']['items'];
  onApplyBlueprintToForm: (summary: string, sectorId: 'hotels' | 'malls' | 'offices', area: number) => void;
}

export const EstimatorSection: React.FC<EstimatorSectionProps> = ({
  lang,
  t,
  sectors,
  scents,
  onApplyBlueprintToForm,
}) => {
  const [sectorId, setSectorId] = useState<'hotels' | 'malls' | 'offices'>('hotels');
  const [areaSqm, setAreaSqm] = useState<number>(1200);
  const [ceilingId, setCeilingId] = useState<'standard' | 'double' | 'atrium'>('double');
  const [moodId, setMoodId] = useState<'regal' | 'floral' | 'fresh'>('regal');

  const calculation = useMemo(() => {
    const ceiling = t.ceilingOptions.find((c) => c.id === ceilingId) ?? t.ceilingOptions[0];
    const effectiveArea = areaSqm * ceiling.factor;

    let systemName = 'DA-Monolith Tower';
    let units = 1;

    if (effectiveArea <= 1100) {
      systemName = 'DA-Monolith Tower';
      units = 1;
    } else if (effectiveArea <= 2200) {
      systemName = sectorId === 'offices' ? 'DA-Monolith Tower (Dual Zone)' : 'DA-HVAC 5000 Pro';
      units = sectorId === 'offices' ? 2 : 1;
    } else {
      systemName = 'DA-HVAC 5000 Pro';
      units = Math.max(1, Math.ceil(effectiveArea / 3800));
    }

    const matchedScent =
      scents.find((s) => s.mood === moodId) ?? scents[0];
    const selectedSector = sectors.find((s) => s.id === sectorId) ?? sectors[0];

    return {
      systemName,
      units,
      matchedScent,
      selectedSector,
      ceilingLabel: ceiling.label,
    };
  }, [areaSqm, ceilingId, moodId, scents, sectorId, sectors, t.ceilingOptions]);

  const buildSummaryText = () => {
    if (lang === 'ar') {
      return `مرحباً دوم أروما، أرغب في تجربة ميدانية وفق التقدير التالي:\n- القطاع: ${calculation.selectedSector.label}\n- المساحة: ${areaSqm.toLocaleString()} م²\n- ارتفاع السقف: ${calculation.ceilingLabel}\n- المنظومة المقترحة: ${calculation.systemName} (${calculation.units} وحدة)\n- العطر المرشح: ${calculation.matchedScent.name}`;
    }
    return `Hello Dome Aroma, I would like to book a complimentary on-site scent trial with this specification:\n- Sector: ${calculation.selectedSector.label}\n- Floor Area: ${areaSqm.toLocaleString()} m²\n- Ceiling Profile: ${calculation.ceilingLabel}\n- Recommended System: ${calculation.systemName} (${calculation.units} Unit(s))\n- Signature Scent Match: ${calculation.matchedScent.name}`;
  };

  const whatsappUrl = `https://wa.me/966549751034?text=${encodeURIComponent(buildSummaryText())}`;

  return (
    <section id="estimator" className="py-24 sm:py-32 bg-[#050D09] border-t border-[#C5A25D]/12">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.22em] uppercase text-[#DFC080]">
            <Calculator className="w-4 h-4" />
            <span>{t.eyebrow}</span>
          </div>
          <h2 className="mt-3 font-luxury-display text-3xl sm:text-5xl font-semibold text-[#F4EFE6]">
            {t.title}
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#F4EFE6]/72 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Configurator Card */}
        <div className="mt-12 grid lg:grid-cols-12 gap-8 rounded-3xl obsidian-panel text-[#F4EFE6] p-6 sm:p-10 lg:p-12 shadow-[0_35px_90px_rgba(0,0,0,0.65)] border border-[#C5A25D]/30">
          {/* Controls Column */}
          <div className="lg:col-span-7 space-y-8">
            {/* Step 1: Sector */}
            <div>
              <div className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DFC080] mb-3">
                {t.step1Label}
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {sectors.map((sec) => {
                  const active = sec.id === sectorId;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setSectorId(sec.id)}
                      className={`px-4 py-3.5 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#C5A25D] text-[#050D09] border-[#C5A25D]'
                          : 'bg-[#050D09]/70 text-[#F4EFE6]/85 border-white/15 hover:border-[#C5A25D]/50'
                      }`}
                    >
                      {sec.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Area Slider */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DFC080]">
                  {t.step2Label}
                </span>
                <span className="font-luxury-display text-2xl sm:text-3xl font-bold gold-shimmer-text">
                  {areaSqm.toLocaleString()} {t.areaUnit}
                </span>
              </div>
              <input
                type="range"
                min={150}
                max={15000}
                step={50}
                value={areaSqm}
                onChange={(e) => setAreaSqm(Number(e.target.value))}
                className="luxury-range w-full"
                aria-label={t.step2Label}
              />
              <div className="mt-2 flex justify-between text-[11px] text-[#F4EFE6]/50">
                <span>150 {t.areaUnit}</span>
                <span>5,000 {t.areaUnit}</span>
                <span>15,000 {t.areaUnit}</span>
              </div>
            </div>

            {/* Step 3: Ceiling Profile */}
            <div>
              <div className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DFC080] mb-3">
                {t.step3Label}
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {t.ceilingOptions.map((opt) => {
                  const active = opt.id === ceilingId;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setCeilingId(opt.id)}
                      className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0E2B1C] text-[#DFC080] border-[#C5A25D]'
                          : 'bg-[#050D09]/70 text-[#F4EFE6]/80 border-white/15 hover:border-white/35'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Mood */}
            <div>
              <div className="text-xs font-semibold tracking-[0.16em] uppercase text-[#DFC080] mb-3">
                {t.step4Label}
              </div>
              <div className="grid sm:grid-cols-3 gap-3">
                {t.moodOptions.map((mood) => {
                  const active = mood.id === moodId;
                  return (
                    <button
                      key={mood.id}
                      type="button"
                      onClick={() => setMoodId(mood.id)}
                      className={`px-4 py-3 rounded-xl text-xs sm:text-sm font-medium border transition-all cursor-pointer ${
                        active
                          ? 'bg-[#0E2B1C] text-[#DFC080] border-[#C5A25D]'
                          : 'bg-[#050D09]/70 text-[#F4EFE6]/80 border-white/15 hover:border-white/35'
                      }`}
                    >
                      {mood.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Output Blueprint Column */}
          <div className="lg:col-span-5 bg-[#040B07] rounded-2xl p-6 sm:p-8 border border-[#C5A25D]/35 flex flex-col justify-between shadow-inner">
            <div>
              <div className="text-[11px] font-semibold tracking-[0.2em] uppercase text-[#DFC080]">
                {t.resultHeader}
              </div>

              <div className="mt-6 space-y-5">
                <div className="pb-4 border-b border-white/10">
                  <div className="text-xs text-[#F4EFE6]/60">{t.recommendedSystemLabel}</div>
                  <div className="mt-1 font-luxury-display text-2xl sm:text-3xl font-semibold text-[#F4EFE6]">
                    {calculation.systemName}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 pb-4 border-b border-white/10">
                  <div>
                    <div className="text-xs text-[#F4EFE6]/60">{t.unitsNeededLabel}</div>
                    <div className="mt-1 text-xl font-bold text-[#DFC080]">
                      {calculation.units} {t.unitsSuffix}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-[#F4EFE6]/60">{t.signatureMatchLabel}</div>
                    <div className="mt-1 text-sm font-semibold text-[#F4EFE6]">
                      {calculation.matchedScent.name}
                    </div>
                  </div>
                </div>

                <div>
                  <div className="text-xs text-[#F4EFE6]/60">{t.refillCadenceLabel}</div>
                  <div className="mt-1 text-sm font-medium text-[#F4EFE6]/90">
                    {t.monthlyRefill}
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#C5A25D] hover:bg-[#DFC080] text-[#050D09] font-semibold text-sm transition-all shadow-lg"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.whatsappCta}</span>
              </a>

              <button
                type="button"
                onClick={() =>
                  onApplyBlueprintToForm(buildSummaryText(), sectorId, areaSqm)
                }
                className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full border border-[#C5A25D]/35 hover:bg-white/10 text-[#F4EFE6] font-medium text-sm transition-all cursor-pointer"
              >
                <FileCheck2 className="w-4 h-4 text-[#DFC080]" />
                <span>{t.prefillFormCta}</span>
              </button>

              <p className="pt-2 text-[11px] text-[#F4EFE6]/50 leading-relaxed">
                {t.disclaimer}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
