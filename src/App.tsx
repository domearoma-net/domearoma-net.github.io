import { useEffect, useState } from 'react';
import { CONTENT, type Lang } from './i18n/content';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SectorsSection } from './components/SectorsSection';
import { TechnologySection } from './components/TechnologySection';
import { CollectionSection } from './components/CollectionSection';
import { EstimatorSection } from './components/EstimatorSection';
import { ProcessSection } from './components/ProcessSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [prefilledNotes, setPrefilledNotes] = useState('');
  const [prefilledSector, setPrefilledSector] = useState('');
  const [prefilledArea, setPrefilledArea] = useState('');

  const t = CONTENT[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const scrollToContact = () => {
    const el = document.getElementById('contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectScentForTrial = (scentName: string) => {
    const note =
      lang === 'ar'
        ? `أرغب في تجربة العطر المقترح: ${scentName}`
        : `Interested in sampling signature fragrance: ${scentName}`;
    setPrefilledNotes(note);
    scrollToContact();
  };

  const handleApplyBlueprintToForm = (
    summary: string,
    sectorId: 'hotels' | 'malls' | 'offices',
    area: number
  ) => {
    setPrefilledNotes(summary);
    setPrefilledSector(sectorId);
    setPrefilledArea(`${area.toLocaleString()} m²`);
    scrollToContact();
  };

  return (
    <div className="min-h-screen bg-[#050D09] text-[#F4EFE6]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        t={t.nav}
      />

      <main>
        <Hero lang={lang} t={t.hero} marquee={t.marquee} />
        <SectorsSection t={t.sectors} />
        <TechnologySection t={t.technology} />
        <CollectionSection
          t={t.collection}
          onSelectScentForTrial={handleSelectScentForTrial}
        />
        <EstimatorSection
          lang={lang}
          t={t.estimator}
          sectors={t.sectors.items}
          scents={t.collection.items}
          onApplyBlueprintToForm={handleApplyBlueprintToForm}
        />
        <ProcessSection t={t.process} />
        <ContactSection
          lang={lang}
          t={t.contact}
          sectors={t.sectors.items}
          prefilledNotes={prefilledNotes}
          prefilledSector={prefilledSector}
          prefilledArea={prefilledArea}
        />
      </main>

      <Footer t={t.footer} nav={t.nav} />
    </div>
  );
}

export default App;
