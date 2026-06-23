export const SYSTEM_CONFIG = {
  spacingScale: {
    compact: {
      padding: 'p-3',
      margin: 'my-4',
      gap: 'gap-4',
      sectionGap: 'py-12'
    },
    balanced: {
      padding: 'p-6',
      margin: 'my-8',
      gap: 'gap-8',
      sectionGap: 'py-20 md:py-24'
    },
    spacious: {
      padding: 'p-10',
      margin: 'my-16',
      gap: 'gap-12',
      sectionGap: 'py-32 md:py-40'
    }
  },
  contacts: {
    email: 'technologiadz@gmail.com',
    phone: '+213 669 20 73 78',
    facebook: 'https://web.facebook.com/profile.php?id=61552577504990',
    instagram: 'https://www.instagram.com/technologiadz/',
    tiktok: 'https://www.tiktok.com/@tarek_tenchnologia.dz'
  }
};

export const PORTFOLIO_ITEMS = [
  {
    id: 'portfolio-1',
    category: 'academic',
    title: { en: 'Linguistic Audit Engine', ar: 'منصة التدقيق اللغوي والمنهجي' },
    desc: { en: 'Bespoke formatting schema mapped according to localized doctoral specifications.', ar: 'تنسيق متكامل وفهرسة آلية لأطروحات الدكتوراه وفق دليل الجامعات الجزائرية.' },
    img: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=85&w=600&h=400&fit=crop'
  },
  {
    id: 'portfolio-2',
    category: 'marketing',
    title: { en: 'SME Performance Conversion Funnel', ar: 'قنوات التحويل الرقمي للمؤسسات' },
    desc: { en: 'Multi-tiered social campaign architectures providing targeted lead acquisition pipelines.', ar: 'تصميم وتنفيذ حملات ممولة مخصصة للتجار ومؤسسات التجزئة لرفع المبيعات.' },
    img: 'https://images.unsplash.com/photo-1647279271777-959fe19eae14?q=85&w=600&h=400&fit=crop'
  },
  {
    id: 'portfolio-3',
    category: 'multimedia',
    title: { en: '3D Spatial Modeling Developments', ar: 'المجسمات العقارية ثلاثية الأبعاد' },
    desc: { en: 'Isometric architectural rendering maps for upcoming developments in Khemis Miliana.', ar: 'محاكاة وإخراج معماري دقيق ثلاثي الأبعاد لترويج المشاريع السكنية والتجارية.' },
    img: 'https://images.unsplash.com/photo-1687006067259-6de13ca3875e?q=85&w=600&h=400&fit=crop'
  }
];
