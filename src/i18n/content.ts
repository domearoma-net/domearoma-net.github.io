export type Lang = 'en' | 'ar';

export interface SectorItem {
  id: 'hotels' | 'malls' | 'offices';
  label: string;
  tag: string;
  headline: string;
  description: string;
  image: string;
  metrics: { value: string; label: string }[];
  scentPairing: string;
  applicationZones: string[];
}

export interface FragranceItem {
  id: string;
  name: string;
  category: string;
  mood: 'regal' | 'floral' | 'fresh';
  intensity: number; // 1 to 5
  description: string;
  idealFor: string;
  notes: {
    top: string[];
    heart: string[];
    base: string[];
  };
  colorSwatch: string;
}

export interface DiffuserSpec {
  id: string;
  model: string;
  tier: string;
  coverageArea: string;
  volumeCapacity: string;
  deployment: string;
  highlights: string[];
}

export interface SiteContent {
  nav: {
    sectors: string;
    technology: string;
    collection: string;
    estimator: string;
    process: string;
    contact: string;
    bookTrial: string;
  };
  hero: {
    eyebrow: string;
    titleLine1: string;
    titleLine2: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    trustBadges: string[];
    floatingCardTitle: string;
    floatingCardSubtitle: string;
  };
  marquee: string[];
  sectors: {
    eyebrow: string;
    title: string;
    subtitle: string;
    pairingLabel: string;
    zonesLabel: string;
    items: SectorItem[];
  };
  technology: {
    eyebrow: string;
    title: string;
    subtitle: string;
    badge: string;
    pillars: { title: string; desc: string }[];
    hardwareSpecs: DiffuserSpec[];
  };
  collection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    topNotesLabel: string;
    heartNotesLabel: string;
    baseNotesLabel: string;
    intensityLabel: string;
    idealForLabel: string;
    requestSampleCta: string;
    items: FragranceItem[];
  };
  estimator: {
    eyebrow: string;
    title: string;
    subtitle: string;
    step1Label: string;
    step2Label: string;
    step3Label: string;
    step4Label: string;
    areaUnit: string;
    ceilingOptions: { id: 'standard' | 'double' | 'atrium'; label: string; factor: number }[];
    moodOptions: { id: 'regal' | 'floral' | 'fresh'; label: string }[];
    resultHeader: string;
    recommendedSystemLabel: string;
    unitsNeededLabel: string;
    unitsSuffix: string;
    refillCadenceLabel: string;
    monthlyRefill: string;
    signatureMatchLabel: string;
    whatsappCta: string;
    prefillFormCta: string;
    disclaimer: string;
  };
  process: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: { num: string; title: string; desc: string }[];
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    directTitle: string;
    phoneLabel: string;
    emailLabel: string;
    locationLabel: string;
    locationValue: string;
    hoursLabel: string;
    hoursValue: string;
    whatsappDirectBtn: string;
    formTitle: string;
    namePlaceholder: string;
    companyPlaceholder: string;
    phonePlaceholder: string;
    sectorPlaceholder: string;
    areaPlaceholder: string;
    notesPlaceholder: string;
    submitWhatsappBtn: string;
    submitEmailBtn: string;
    successTitle: string;
    successBody: string;
    resetBtn: string;
  };
  footer: {
    tagline: string;
    navigationTitle: string;
    connectTitle: string;
    rights: string;
    madinahBadge: string;
  };
}

export const CONTENT: Record<Lang, SiteContent> = {
  en: {
    nav: {
      sectors: 'Sectors',
      technology: 'Diffusers',
      collection: 'Scents',
      estimator: 'Estimator',
      process: 'Process',
      contact: 'Contact',
      bookTrial: 'Book Free Trial',
    },
    hero: {
      eyebrow: 'MADINAH, SAUDI ARABIA · COMMERCIAL SCENT ARCHITECTURE',
      titleLine1: 'Signature Atmospheres',
      titleLine2: 'Sculpted in Scent.',
      subtitle:
        'Dome Aroma engineers turnkey ambient scenting systems and bespoke Arabian-botanical fragrances for five-star hotels, flagship malls, and executive headquarters across Madinah and the Kingdom.',
      primaryCta: 'Request Free On-Site Trial',
      secondaryCta: 'Estimate Your Space',
      trustBadges: [
        'IFRA-Certified Pure Essential Blends',
        'Sub-Micron Cold-Air HVAC Diffusion',
        'Turnkey Monthly Refill & Service',
      ],
      floatingCardTitle: 'Precision Cold-Air Atomization',
      floatingCardSubtitle: 'Zero heat, zero residue — uniform luxury across 15,000 m³.',
    },
    marquee: [
      'FIVE-STAR HOSPITALITY',
      'FLAGSHIP SHOPPING MALLS',
      'CORPORATE HEADQUARTERS',
      'HVAC CENTRAL DIFFUSION',
      'BESPOKE MADINAH OUD',
      'WHITE-GLOVE MAINTENANCE',
    ],
    sectors: {
      eyebrow: 'SPATIAL EXPERTISE',
      title: 'Tailored Olfactory Identity for Landmark Spaces',
      subtitle:
        'Every architectural volume carries its own airflow dynamics and emotional cadence. We calibrate scent delivery to elevate guest memory and dwell time.',
      pairingLabel: 'Signature Pairing',
      zonesLabel: 'Primary Coverage Zones',
      items: [
        {
          id: 'hotels',
          label: 'Hotels & Resorts',
          tag: 'HOSPITALITY',
          headline: 'An unforgettable first breath from valet arrival to royal suite.',
          description:
            'Craft a welcoming sanctuary that resonates with guests long after check-out. Our ultra-quiet HVAC and sculptural lobby towers infuse grand foyers, elevator banks, and VIP lounges with serene Madinah warmth.',
          image: `${import.meta.env.BASE_URL}images/hero-hotel.jpg`,
          metrics: [
            { value: '+38%', label: 'Guest recall of brand luxury' },
            { value: '< 32 dB', label: 'Whisper-silent operation' },
            { value: '24/7', label: 'Automated zone scheduling' },
          ],
          scentPairing: 'Madinah Sanctuary Oud & White Musk',
          applicationZones: [
            'Grand Arrival Lobbies & Concierge',
            'VIP & Royal Suite Corridors',
            'Prayer Halls & Spa Lounges',
          ],
        },
        {
          id: 'malls',
          label: 'Malls & Luxury Retail',
          tag: 'RETAIL ARCHITECTURE',
          headline: 'Turn soaring commercial atriums into sensory destinations.',
          description:
            'High-volume shopping promenades demand consistent horizontal dispersion without overpowering dining zones. Our industrial-grade HVAC arrays synchronize across multiple air-handling units to encourage longer stays.',
          image: `${import.meta.env.BASE_URL}images/sector-mall.jpg`,
          metrics: [
            { value: '15,000 m³', label: 'Coverage per industrial array' },
            { value: '+24%', label: 'Average visitor dwell elevation' },
            { value: '100%', label: 'Dry nano-mist, zero marble residue' },
          ],
          scentPairing: 'Al-Ula White Amber & Bergamot',
          applicationZones: [
            'Central Skylight Atriums',
            'Luxury Boutique Concourses',
            'VIP Valet & Lounge Entrances',
          ],
        },
        {
          id: 'offices',
          label: 'Corporate Headquarters',
          tag: 'EXECUTIVE WORKPLACES',
          headline: 'Refined clarity, focus, and architectural prestige.',
          description:
            'From boardrooms and diplomatic reception halls to executive towers, clean botanical and cedar-cardamom compositions project quiet authority while neutralizing stale indoor air.',
          image: `${import.meta.env.BASE_URL}images/sector-office.jpg`,
          metrics: [
            { value: '99.4%', label: 'Odor neutralization efficiency' },
            { value: '0%', label: 'Alcohol, propellants, or VOCs' },
            { value: 'Monthly', label: 'Zero-touch oil & filter swap' },
          ],
          scentPairing: 'Quba Emerald Cedar & Cardamom',
          applicationZones: [
            'Executive Reception & Atriums',
            'C-Suite Boardrooms',
            'Private Client Briefing Suites',
          ],
        },
      ],
    },
    technology: {
      eyebrow: 'DIFFUSION ENGINEERING',
      title: 'Cold-Air Sub-Micron Precision',
      subtitle:
        'Unlike ultrasonic water mist or heated burners that degrade delicate notes and leave damp residue, Dome Aroma utilizes compressed dry-air nebulization to suspend pure fragrance micro-droplets in air currents.',
      badge: 'TURNKEY HARDWARE & SERVICE',
      pillars: [
        {
          title: 'Dry Micro-Nebulization (< 1 Micron)',
          desc: 'Preserves 100% of pure essential oil integrity without heat or water dilution—floating effortlessly for hours.',
        },
        {
          title: 'Seamless HVAC & Standalone Integration',
          desc: 'Concealed directly inside central AHU ductwork or displayed as anodized obsidian & champagne-gold lobby monoliths.',
        },
        {
          title: 'Smart Telemetry & Scheduled Intensity',
          desc: 'Program peak lobby hours, prayer-time serenity profiles, and weekend intensity via encrypted app schedules.',
        },
      ],
      hardwareSpecs: [
        {
          id: 'tower',
          model: 'DA-Monolith Tower',
          tier: 'Standalone Architectural',
          coverageArea: 'Up to 1,200 m² (3,600 m³)',
          volumeCapacity: '1,000 ml Aluminum Cartridge',
          deployment: 'Lobbies, VIP Majlis, Boutique Galleries',
          highlights: ['Anodized matte charcoal & brass finish', 'Whisper < 32 dB acoustics'],
        },
        {
          id: 'hvac-pro',
          model: 'DA-HVAC 5000 Pro',
          tier: 'Central Ducted System',
          coverageArea: 'Up to 4,500 m² (15,000 m³)',
          volumeCapacity: '5,000 ml Dual-Core Reservoir',
          deployment: '5-Star Hotel Wings, Mall Atriums, Towers',
          highlights: ['Direct AHU flange integration', 'Zero visible footprint'],
        },
      ],
    },
    collection: {
      eyebrow: 'THE OLFACTORY ARCHIVE',
      title: 'Bespoke Fragrances Crafted for Saudi Prestige',
      subtitle:
        'Formulated in partnership with master perfumers using IFRA-compliant botanical extracts, aged oud, Taif rose, and crisp Mediterranean citrus.',
      topNotesLabel: 'Top Notes',
      heartNotesLabel: 'Heart Notes',
      baseNotesLabel: 'Base Notes',
      intensityLabel: 'Projection Intensity',
      idealForLabel: 'Recommended Setting',
      requestSampleCta: 'Request Scent Kit Demo',
      items: [
        {
          id: 'madinah-oud',
          name: 'Madinah Sanctuary Oud',
          category: 'Royal Woody Oriental',
          mood: 'regal',
          intensity: 5,
          description:
            'A dignified emblem of Arabian hospitality—velvety aged agarwood softened by warm saffron threads and creamy Mysore sandalwood.',
          idealFor: 'Five-Star Hotel Lobbies & Royal Suites',
          notes: {
            top: ['Saffron Blossom', 'Pink Pepper'],
            heart: ['Aged Cambodian Oud', 'Damask Rose'],
            base: ['Mysore Sandalwood', 'Golden Benzoin'],
          },
          colorSwatch: '#0B3B24',
        },
        {
          id: 'taif-rose',
          name: 'Taif Velvet Rose',
          category: 'Floral Heritage',
          mood: 'floral',
          intensity: 4,
          description:
            'Dewy high-altitude Taif rose petals layered over delicate white iris and radiant ambergris—timeless elegance with effortless warmth.',
          idealFor: 'Luxury Suites, Bridal Lounges & High-End Retail',
          notes: {
            top: ['Morning Dew', 'Sicilian Mandarin'],
            heart: ['Taif Rose Otto', 'Florentine Iris'],
            base: ['White Musk', 'Silky Ambergris'],
          },
          colorSwatch: '#8C4A58',
        },
        {
          id: 'alula-amber',
          name: 'Al-Ula White Amber',
          category: 'Warm Mineral Resin',
          mood: 'regal',
          intensity: 4,
          description:
            'Sunlit desert sandstone captured in fragrance: crisp Calabrian bergamot unfolding into luminous golden amber and dry frankincense.',
          idealFor: 'Flagship Mall Atriums & Luxury Showrooms',
          notes: {
            top: ['Calabrian Bergamot', 'Elemi'],
            heart: ['Omani Frankincense', 'Labdanum'],
            base: ['White Amber', 'Warm Cedarwood'],
          },
          colorSwatch: '#B38D45',
        },
        {
          id: 'haramain-musk',
          name: 'Haramain Serenity Musk',
          category: 'Pure Clean Aura',
          mood: 'fresh',
          intensity: 3,
          description:
            'Immaculate purity and tranquil poise. Airy cotton blossom, green tea, and translucent white musk engineered for serene, calming arrival.',
          idealFor: 'Hospitality Corridors, Clinics & Prayer Lounges',
          notes: {
            top: ['White Tea', 'Neroli Mist'],
            heart: ['Cotton Blossom', 'Jasmine Sambac'],
            base: ['Crystal White Musk', 'Cashmere Wood'],
          },
          colorSwatch: '#4C7A62',
        },
        {
          id: 'quba-cedar',
          name: 'Quba Emerald Cedar',
          category: 'Architectural Botanical',
          mood: 'fresh',
          intensity: 4,
          description:
            'Sharp, confident clarity for modern executive environments—crushed green cardamom, Atlas cedarwood, and smoky Haitian vetiver.',
          idealFor: 'Corporate Headquarters, Banks & Boardrooms',
          notes: {
            top: ['Green Cardamom', 'Crisp Petitgrain'],
            heart: ['Atlas Cedar', 'Violet Leaf'],
            base: ['Haitian Vetiver', 'Oakmoss'],
          },
          colorSwatch: '#1F4E37',
        },
      ],
    },
    estimator: {
      eyebrow: 'INTERACTIVE ARCHITECTURE TOOL',
      title: 'Space & Scent Coverage Estimator',
      subtitle:
        'Configure your property dimensions and ambiance direction to receive an instant engineering recommendation—ready to send directly to our Madinah specialists.',
      step1Label: '1. Select Property Sector',
      step2Label: '2. Total Floor Area',
      step3Label: '3. Ceiling Volume Profile',
      step4Label: '4. Desired Olfactory Mood',
      areaUnit: 'm²',
      ceilingOptions: [
        { id: 'standard', label: 'Standard (3–4m)', factor: 1.0 },
        { id: 'double', label: 'Double Height (5–7m)', factor: 1.45 },
        { id: 'atrium', label: 'Grand Atrium (8m+)', factor: 2.0 },
      ],
      moodOptions: [
        { id: 'regal', label: 'Regal Oud & Amber' },
        { id: 'floral', label: 'Soft Floral Luxury' },
        { id: 'fresh', label: 'Crisp Clean & Botanical' },
      ],
      resultHeader: 'YOUR ENGINEERED SCENTING BLUEPRINT',
      recommendedSystemLabel: 'Recommended System',
      unitsNeededLabel: 'Estimated Deployment',
      unitsSuffix: 'Unit(s)',
      refillCadenceLabel: 'Service Plan',
      monthlyRefill: 'Monthly White-Glove Oil Refill & Calibration',
      signatureMatchLabel: 'Curated Scent Match',
      whatsappCta: 'Send Blueprint on WhatsApp',
      prefillFormCta: 'Include in Trial Request',
      disclaimer:
        'Final diffuser count and HVAC airflow calibration are confirmed during our complimentary on-site audit in Madinah & KSA.',
    },
    process: {
      eyebrow: 'WHITE-GLOVE EXECUTION',
      title: 'From First Consultation to Effortless Atmosphere',
      subtitle:
        'Zero operational burden on your facility team. We supply, install, monitor, and replenish every drop.',
      steps: [
        {
          num: '01',
          title: 'On-Site Olfactory & HVAC Audit',
          desc: 'Our Madinah engineering team inspects your air-handling units, lobby airflow patterns, and spatial volume at zero cost.',
        },
        {
          num: '02',
          title: 'Live 7-Day Complimentary Trial',
          desc: 'Experience your selected signature fragrances live inside your actual lobby or office before making any commitment.',
        },
        {
          num: '03',
          title: 'Precision Turnkey Installation',
          desc: 'Discreet mounting into HVAC ductwork or placement of architectural monolith towers programmed to your operating hours.',
        },
        {
          num: '04',
          title: 'Scheduled Monthly Care',
          desc: 'Scheduled oil cartridge replenishment, nozzle diagnostics, and seasonal scent rotations managed automatically by Dome Aroma.',
        },
      ],
    },
    contact: {
      eyebrow: 'BEGIN YOUR SCENT IDENTITY',
      title: 'Book a Complimentary On-Site Scent Demonstration',
      subtitle:
        'Connect directly with our Madinah fragrance engineers to arrange an executive scent tasting and spatial trial at your hotel, mall, or corporate office.',
      directTitle: 'Direct Concierge Channels',
      phoneLabel: 'Phone & WhatsApp',
      emailLabel: 'Official Email',
      locationLabel: 'Headquarters',
      locationValue: 'Al-Madinah Al-Munawwarah, Kingdom of Saudi Arabia',
      hoursLabel: 'Service Coverage',
      hoursValue: 'Madinah & Major Saudi Commercial Hubs · Sun–Thu 9:00–20:00',
      whatsappDirectBtn: 'Chat on WhatsApp Now',
      formTitle: 'Schedule Your Free Trial',
      namePlaceholder: 'Full Name / Title',
      companyPlaceholder: 'Hotel, Mall, or Company Name',
      phonePlaceholder: 'Mobile / WhatsApp Number (+966...)',
      sectorPlaceholder: 'Select Property Sector',
      areaPlaceholder: 'Approximate Area (e.g., 1,500 m²)',
      notesPlaceholder: 'Preferred scents, number of lobbies, or HVAC details...',
      submitWhatsappBtn: 'Send Request via WhatsApp',
      submitEmailBtn: 'Send via Email',
      successTitle: 'Request Prepared for Dome Aroma Concierge',
      successBody:
        'Your inquiry details have been formatted and launched. Our Madinah specialist team will respond promptly on WhatsApp or email.',
      resetBtn: 'Prepare Another Request',
    },
    footer: {
      tagline:
        'Architects of commercial ambient scenting in Madinah, Saudi Arabia. Elevating hospitality, retail, and executive environments through cold-air fragrance mastery.',
      navigationTitle: 'Architecture',
      connectTitle: 'Madinah Concierge',
      rights: 'All rights reserved.',
      madinahBadge: 'Crafted for Saudi Luxury Hospitality',
    },
  },
  ar: {
    nav: {
      sectors: 'القطاعات',
      technology: 'التقنية والأجهزة',
      collection: 'المجموعة العطرية',
      estimator: 'حاسبة التغطية',
      process: 'آلية العمل',
      contact: 'تواصل معنا',
      bookTrial: 'احجز تجربة مجانية',
    },
    hero: {
      eyebrow: 'المدينة المنورة، المملكة العربية السعودية · هندسة التعطير التجاري الفاخر',
      titleLine1: 'هوية عطرية فاخرة',
      titleLine2: 'تُرسّخ حضور علامتك.',
      subtitle:
        'تُصمّم دوم أروما أنظمة تعطير متكاملة وعطوراً حصرية تمزج بين الأصالة العربية والنقاء النباتي للفنادق ذات الخمس نجوم، والمجمعات التجارية الكبرى، والمقار التنفيذية في المدينة المنورة وأنحاء المملكة.',
      primaryCta: 'اطلب تجربة ميدانية مجانية',
      secondaryCta: 'احسب احتياج مساحتك',
      trustBadges: [
        'زيوت عطرية نقية معتمدة من IFRA',
        'تقنية النانو بالهواء البارد عبر التكييف',
        'إعادة تعبئة وصيانة شهرية شاملة',
      ],
      floatingCardTitle: 'رذاذ دقيق بالهواء البارد',
      floatingCardSubtitle: 'دون حرارة أو رطوبة — انتشار متوازن يغطي 15,000\u00A0م³.',
    },
    marquee: [
      'ضيافة الفنادق الفاخرة',
      'المجمعات التجارية والمولات',
      'المقار الإدارية والتنفيذية',
      'التعطير المركزي عبر التكييف',
      'تركيبات العود والمسك الخاصة',
      'صيانة وإعادة تعبئة شهرية',
    ],
    sectors: {
      eyebrow: 'حلول متخصصة لكل مساحة',
      title: 'بصمة عطرية مصممة لأرقى المعالم المعمارية',
      subtitle:
        'لكل مساحة هندستها الخاصة وتدفق هوائها الفريد؛ نعاير أنظمة الانتشار بدقة لرفع جودة تجربة الضيوف وإطالة أثر الانطباع الأول.',
      pairingLabel: 'الترشيح العطري المثالي',
      zonesLabel: 'نطاقات التغطية الرئيسية',
      items: [
        {
          id: 'hotels',
          label: 'الفنادق والمنتجعات',
          tag: 'قطاع الضيافة',
          headline: 'استقبال يأسر الحواس من بوابة الوصول وحتى الأجنحة الملكية.',
          description:
            'امنح ضيوفك سكينة وترحيباً لا يُنسى يرتبط بذاكرة المكان. تعمل أجهزتنا المركزية والمستقلة بهدوء تام لنشر دفء الضيافة المدينية في البهو الرئيسي والمصاعد وصالات كبار الشخصيات.',
          image: `${import.meta.env.BASE_URL}images/hero-hotel.jpg`,
          metrics: [
            { value: '+38%', label: 'تذكر الضيوف لفخامة المكان' },
            { value: '< 32 dB', label: 'تشغيل صامت فائق الهدوء' },
            { value: '24/7', label: 'جدولة ذكية حسب أوقات الذروة' },
          ],
          scentPairing: 'عود رحاب المدينة والمسك الأبيض',
          applicationZones: [
            'بهو الاستقبال الرئيسي والكونسيرج',
            'ممرات الأجنحة الملكية وكبار الشخصيات',
            'المصليات وصالات الاسترخاء والسبا',
          ],
        },
        {
          id: 'malls',
          label: 'المولات والبيع بالتجزئة',
          tag: 'المجمعات التجارية',
          headline: 'حوّل ردهات التسوق الشاهقة إلى تجربة حسية متكاملة.',
          description:
            'تتطلب المجمعات الكبرى انتشاراً متجانساً يغطي الممرات الواسعة دون التداخل مع مناطق المطاعم. ترتبط وحداتنا الصناعية بنظام التكييف المركزي لتعزيز راحة المتسوقين وزيادة مدة بقائهم.',
          image: `${import.meta.env.BASE_URL}images/sector-mall.jpg`,
          metrics: [
            { value: '15,000 م³', label: 'تغطية للمنظومة المركزية الواحدة' },
            { value: '+24%', label: 'ارتفاع متوسط بقاء الزوار' },
            { value: '100%', label: 'رذاذ جاف دون أي أثر على الرخام' },
          ],
          scentPairing: 'عنبر العلا الأبيض والبرغموت',
          applicationZones: [
            'الردهات المركزية والقباب الزجاجية',
            'ممرات البوتيكات والعلامات الفاخرة',
            'مداخل كبار الشخصيات وخدمة الفاليه',
          ],
        },
        {
          id: 'offices',
          label: 'المقار والشركات',
          tag: 'بيئات العمل التنفيذية',
          headline: 'نقاء ذهني، تركيز أعلى، وهيبة مؤسسية راقية.',
          description:
            'من مكاتب الاستقبال الفاخرة إلى قاعات الاجتماعات التنفيذية، تمنح تركيبات الأرز والهيل إحساساً بالاحترافية والانتعاش مع تحييد الروائح غير المرغوبة بالكامل.',
          image: `${import.meta.env.BASE_URL}images/sector-office.jpg`,
          metrics: [
            { value: '99.4%', label: 'كفاءة تنقية وتحييد الروائح' },
            { value: '0%', label: 'خلو تام من الكحول والغازات الدافعة' },
            { value: 'شهرياً', label: 'استبدال وفحص دوري دون تدخل منكم' },
          ],
          scentPairing: 'أرز قباء الزمردي والهيل الأخضر',
          applicationZones: [
            'ردهات الاستقبال التنفيذية',
            'قاعات مجالس الإدارة والاجتماعات',
            'أجنحة استقبال العملاء والشركاء',
          ],
        },
      ],
    },
    technology: {
      eyebrow: 'هندسة الانتشار العطري',
      title: 'تقنية النانو الدقيقة بالهواء البارد',
      subtitle:
        'على عكس المبخرات الحرارية أو أجهزة البخار المائي التي تُفسد نقاء الزيوت وتترك رطوبة، تعتمد دوم أروما على تقنية التذرية بالهواء البارد المضغوط لتعليق جزيئات العطر المجهرية في تيارات الهواء لساعات.',
      badge: 'أجهزة وخدمة متكاملة',
      pillars: [
        {
          title: 'تذرية جافة فائقة الدقة (< 1 ميكرون)',
          desc: 'تحافظ على نقاء الزيوت العطرية بنسبة 100% دون تسخين أو تخفيف بالماء، لتنتشر بنعومة وثبات طويل.',
        },
        {
          title: 'تكامل مخفي مع التكييف أو أبراج معمارية',
          desc: 'تُثبّت مباشرة داخل مجاري التكييف المركزي أو كأعمدة تصميمية باللون الأسود المطفي والذهب المصقول في المداخل.',
        },
        {
          title: 'تحكم ذكي وجدولة مرنة للتركيز',
          desc: 'برمجة آلية لمستوى الكثافة حسب ساعات الازدحام وأوقات الصلاة وإجازات نهاية الأسبوع.',
        },
      ],
      hardwareSpecs: [
        {
          id: 'tower',
          model: 'DA-Monolith Tower',
          tier: 'برج معماري مستقل',
          coverageArea: 'حتى 1,200 م² (3,600 م³)',
          volumeCapacity: 'عبوة ألمنيوم سعة 1,000 مل',
          deployment: 'الأبهية، المجالس الفاخرة، المعارض',
          highlights: ['تصميم معدني أسود مطفي بلمسة ذهبية', 'صوت فائق الهدوء أقل من 32 ديسيبل'],
        },
        {
          id: 'hvac-pro',
          model: 'DA-HVAC 5000 Pro',
          tier: 'منظومة التكييف المركزي',
          coverageArea: 'حتى 4,500 م² (15,000 م³)',
          volumeCapacity: 'خزان مزدوج سعة 5,000 مل',
          deployment: 'أجنحة الفنادق، المولات، الأبراج الإدارية',
          highlights: ['ربط مباشر بوحدات التكييف AHU', 'تركيب مخفي بالكامل دون إشغال مساحة'],
        },
      ],
    },
    collection: {
      eyebrow: 'المكتبة العطرية الحصرية',
      title: 'نفحات مصاغة لفخامة الضيافة السعودية',
      subtitle:
        'تُحضّر عطورنا بالتعاون مع خبراء صناعة العطور باستخدام خلاصات نباتية مطابقة لمعايير IFRA العالمية، والعود المعتّق، وورد الطائف، والحمضيات النقية.',
      topNotesLabel: 'افتتاحية العطر',
      heartNotesLabel: 'قلب العطر',
      baseNotesLabel: 'قاعدة العطر',
      intensityLabel: 'قوة الانتشار',
      idealForLabel: 'الاستخدام الأمثل',
      requestSampleCta: 'اطلب تجربة هذه العينة',
      items: [
        {
          id: 'madinah-oud',
          name: 'عود رحاب المدينة',
          category: 'شرقي خشبي ملكي',
          mood: 'regal',
          intensity: 5,
          description:
            'رمز للوقار والضيافة العربية الأصيلة؛ عود كمبودي معتّق تتلألأ حوله خيوط الزعفران الفاخر ودفء خشب الصندل.',
          idealFor: 'أبهية الفنادق الفاخرة والأجنحة الملكية',
          notes: {
            top: ['زهر الزعفران', 'الفلفل الوردي'],
            heart: ['العود الكمبودي المعتّق', 'الورد الدمشقي'],
            base: ['خشب الصندل', 'الجاوي الذهبي'],
          },
          colorSwatch: '#0B3B24',
        },
        {
          id: 'taif-rose',
          name: 'ورد الطائف المخملي',
          category: 'زهري تراثي راقٍ',
          mood: 'floral',
          intensity: 4,
          description:
            'بتلات ورد الطائف الندية في أعالي الجبال ممزوجة بالسوسن الأبيض والعنبر الصافي؛ نعومة فاخرة تأسر المكان.',
          idealFor: 'الأجنحة الفندقية، صالات كبار الشخصيات، والمتاجر الفاخرة',
          notes: {
            top: ['قطرات الندى', 'المندرين الصقلي'],
            heart: ['زيت ورد الطائف', 'سوسن فلورنسا'],
            base: ['المسك الأبيض', 'العنبر الحريري'],
          },
          colorSwatch: '#8C4A58',
        },
        {
          id: 'alula-amber',
          name: 'عنبر العلا الأبيض',
          category: 'عنبر معدني دافئ',
          mood: 'regal',
          intensity: 4,
          description:
            'إشراقة صخور الصحراء الذهبية في زجاجة عطر: برغموت منعش ينساب إلى اللبان العُماني والعنبر الأبيض الدافئ.',
          idealFor: 'ردهات المولات الكبرى وصالات العرض الفاخرة',
          notes: {
            top: ['برغموت كالابريا', 'الإليمي'],
            heart: ['اللبان العُماني', 'اللابدانوم'],
            base: ['العنبر الأبيض', 'خشب الأرز الدافئ'],
          },
          colorSwatch: '#B38D45',
        },
        {
          id: 'haramain-musk',
          name: 'مسك السكينة النقي',
          category: 'نقاء وهدوء فائق',
          mood: 'fresh',
          intensity: 3,
          description:
            'صفاء وهدوء متناهٍ؛ توازن لطيف بين الشاي الأبيض وزهر القطن والمسك الأبيض الشفاف لإحساس بالنظافة المطلقة.',
          idealFor: 'ممرات الفنادق، المصليات، والعيادات الراقية',
          notes: {
            top: ['الشاي الأبيض', 'رذاذ النيرولي'],
            heart: ['زهر القطن', 'الياسمين'],
            base: ['المسك الأبيض الصافي', 'خشب الكشمير'],
          },
          colorSwatch: '#4C7A62',
        },
        {
          id: 'quba-cedar',
          name: 'أرز قباء الزمردي',
          category: 'نباتي معماري حديث',
          mood: 'fresh',
          intensity: 4,
          description:
            'حضور عصري واثق لبيئات العمل الراقية؛ هيل أخضر مطحون يتناغم مع أرز الأطلس ونجيل الهند الفاخر.',
          idealFor: 'المقار الإدارية، البنوك، وقاعات الاجتماعات',
          notes: {
            top: ['الهيل الأخضر', 'البيتيتغرين'],
            heart: ['خشب أرز الأطلس', 'أوراق البنفسج'],
            base: ['نجيل الهند', 'طحلب السنديان'],
          },
          colorSwatch: '#1F4E37',
        },
      ],
    },
    estimator: {
      eyebrow: 'أداة التخطيط الهندسي',
      title: 'حاسبة المساحة وتوصية التعطير الفورية',
      subtitle:
        'حدّد نوع منشأتك ومساحتها وارتفاع السقف للحصول على توصية هندسية فورية بالجهاز المناسب والعطر المقترح—جاهزة للإرسال مباشرة إلى فريقنا في المدينة المنورة.',
      step1Label: '1. اختر قطاع المنشأة',
      step2Label: '2. المساحة الإجمالية للأرضية',
      step3Label: '3. ارتفاع السقف والحجم',
      step4Label: '4. الطابع العطري المطلوب',
      areaUnit: 'م²',
      ceilingOptions: [
        { id: 'standard', label: 'قياسي (3–4 م)', factor: 1.0 },
        { id: 'double', label: 'مرتفع (5–7 م)', factor: 1.45 },
        { id: 'atrium', label: 'أتريوم شاهق (+8 م)', factor: 2.0 },
      ],
      moodOptions: [
        { id: 'regal', label: 'عود ملكي وعنبر' },
        { id: 'floral', label: 'زهري فاخر ناعم' },
        { id: 'fresh', label: 'نقاء وانتعاش نباتي' },
      ],
      resultHeader: 'المخطط المقترح لمنشأتك',
      recommendedSystemLabel: 'المنظومة الموصى بها',
      unitsNeededLabel: 'العدد التقديري للأجهزة',
      unitsSuffix: 'وحدة / جهاز',
      refillCadenceLabel: 'باقة العناية',
      monthlyRefill: 'تعبئة شهرية ومعايرة شاملة من فريق دوم أروما',
      signatureMatchLabel: 'العطر المقترح',
      whatsappCta: 'أرسل التوصية عبر واتساب',
      prefillFormCta: 'تضمين في طلب التجربة',
      disclaimer:
        'يتم تأكيد العدد النهائي للأجهزة ومعايرة تدفق التكييف خلال المعاينة الميدانية المجانية في المدينة المنورة والمملكة.',
    },
    process: {
      eyebrow: 'خدمة متكاملة دون عناء',
      title: 'من المعاينة الأولى إلى أجواء عطرية دائمة',
      subtitle:
        'لا تشغل فريق التشغيل لديكم بأي أعباء؛ تتولى دوم أروما التوريد والتركيب والمراقبة وإعادة التعبئة بالكامل.',
      steps: [
        {
          num: '01',
          title: 'معاينة ميدانية ودراسة التكييف مجاناً',
          desc: 'يزور مهندسونا منشأتكم في المدينة المنورة لفحص وحدات التكييف AHU ومسارات الهواء وتحديد نقاط الانتشار المثالية.',
        },
        {
          num: '02',
          title: 'تجربة حية مجانية لمدة 7 أيام',
          desc: 'اختبر ثبات وجودة عطورنا المختارة داخل بهو فندقك أو مكتبك فعلياً قبل توقيع أي التزام.',
        },
        {
          num: '03',
          title: 'تركيب احترافي وبرمجة دقيقة',
          desc: 'تثبيت مخفي داخل مجاري الهواء أو وضع الأبراج الأنيقة مع ضبط جداول التشغيل الآلي.',
        },
        {
          num: '04',
          title: 'رعاية شهرية شاملة',
          desc: 'زيارات دورية مبرمجة لتبديل عبوات الزيوت العطرية وفحص الفوهات وضمان استمرارية الفخامة.',
        },
      ],
    },
    contact: {
      eyebrow: 'ابدأ بصمتك العطرية اليوم',
      title: 'احجز تجربة تعطير ميدانية مجانية لمنشأتك',
      subtitle:
        'تواصل مباشرة مع خبراء دوم أروما في المدينة المنورة لترتيب جلسة استعراض للعطور ومعاينة مجانية لفندقك أو مجمعك التجاري أو مقرك التنفيذي.',
      directTitle: 'قنوات التواصل المباشر',
      phoneLabel: 'الهاتف والواتساب',
      emailLabel: 'البريد الإلكتروني الرسمي',
      locationLabel: 'المقر الرئيسي',
      locationValue: 'المدينة المنورة، المملكة العربية السعودية',
      hoursLabel: 'نطاق الخدمة',
      hoursValue: 'المدينة المنورة وكافة المدن الرئيسية · الأحد–الخميس 9:00–20:00',
      whatsappDirectBtn: 'تحدث معنا عبر واتساب الآن',
      formTitle: 'اطلب موعد التجربة المجانية',
      namePlaceholder: 'الاسم الكامل / المنصب',
      companyPlaceholder: 'اسم الفندق أو المجمع أو الشركة',
      phonePlaceholder: 'رقم الجوال / الواتساب (+966...)',
      sectorPlaceholder: 'اختر قطاع المنشأة',
      areaPlaceholder: 'المساحة التقريبية (مثال: 1,500 م²)',
      notesPlaceholder: 'ملاحظات إضافية، العطور المفضلة، أو تفاصيل التكييف...',
      submitWhatsappBtn: 'إرسال الطلب عبر واتساب',
      submitEmailBtn: 'إرسال عبر البريد',
      successTitle: 'تم تجهيز طلبكم لفريق دوم أروما',
      successBody:
        'تم تنسيق بيانات طلبكم وفتح قناة الإرسال بنجاح. سيتواصل معكم مختصونا في المدينة المنورة في أقرب وقت.',
      resetBtn: 'تجهيز طلب آخر',
    },
    footer: {
      tagline:
        'رواد هندسة التعطير التجاري الفاخر في المدينة المنورة، المملكة العربية السعودية. نرتقي ببيئات الضيافة والتسوق والأعمال عبر تقنيات التذرية الباردة.',
      navigationTitle: 'الأقسام',
      connectTitle: 'مكتب المدينة المنورة',
      rights: 'جميع الحقوق محفوظة.',
      madinahBadge: 'مصمم لرفاهية الضيافة السعودية',
    },
  },
};
