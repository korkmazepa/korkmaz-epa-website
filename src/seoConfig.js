export const SITE_URL = 'https://www.korkmazepa.com';

export const ROUTE_SEO = {
  '/': {
    file: 'index.html',
    tr: {
      title: 'Korkmaz EPA İnşaat | Profesyonel İnşaat ve Taahhüt Hizmetleri',
      description:
        'Korkmaz EPA İnşaat - Profesyonel inşaat, taahhüt ve proje danışmanlığı hizmetleri. Konut projeleri, ticari yapılar, kentsel dönüşüm ve tadilat hizmetleri.',
    },
    en: {
      title: 'Korkmaz EPA Construction | Professional Construction & Contracting Services',
      description:
        'Korkmaz EPA Construction - Professional construction, contracting, and project consulting services for residential, commercial, urban renewal, and renovation projects.',
    },
  },
  '/about': {
    file: 'routes/about.html',
    tr: {
      title: 'Kurumsal | Korkmaz EPA İnşaat',
      description:
        'Korkmaz EPA İnşaat hakkında: 20 yılı aşkın tecrübe, kurumsal değerlerimiz, vizyonumuz ve Kocaeli bölgesindeki güvenilir inşaat anlayışımız.',
    },
    en: {
      title: 'About Us | Korkmaz EPA Construction',
      description:
        'About Korkmaz EPA Construction: over 20 years of experience, corporate values, vision, and reliable construction excellence.',
    },
  },
  '/projects': {
    file: 'routes/projects.html',
    tr: {
      title: 'Referanslar ve Projeler | Korkmaz EPA İnşaat',
      description:
        'Korkmaz EPA İnşaat tarafından tamamlanan ve devam eden başlıca konut, ticari yapı, çatı ve altyapı projelerini inceleyin.',
    },
    en: {
      title: 'References & Projects | Korkmaz EPA Construction',
      description:
        'Explore featured residential, commercial, roofing, and infrastructure projects completed and ongoing by Korkmaz EPA Construction.',
    },
  },
  '/projects/all': {
    file: 'routes/projects-all.html',
    tr: {
      title: 'Tüm Projeler | Korkmaz EPA İnşaat',
      description:
        'Korkmaz EPA İnşaat proje arşivi: konut, ticari, endüstriyel, altyapı, çatı ve tadilat kategorilerindeki tüm referans projelerimiz.',
    },
    en: {
      title: 'All Projects | Korkmaz EPA Construction',
      description:
        'Complete project archive of Korkmaz EPA Construction across residential, commercial, industrial, infrastructure, roofing, and renovation categories.',
    },
  },
  '/services': {
    file: 'routes/services.html',
    tr: {
      title: 'Hizmetlerimiz | Korkmaz EPA İnşaat',
      description:
        'Konut projeleri, ticari yapılar, kentsel dönüşüm, taahhüt işleri, tadilat, restorasyon ve çatı sistemleri alanlarında profesyonel inşaat hizmetlerimiz.',
    },
    en: {
      title: 'Our Services | Korkmaz EPA Construction',
      description:
        'Professional construction services including residential projects, commercial buildings, urban renewal, contracting, renovation, and roofing systems.',
    },
  },
  '/contact': {
    file: 'routes/contact.html',
    tr: {
      title: 'İletişim | Korkmaz EPA İnşaat',
      description:
        'Korkmaz EPA İnşaat iletişim bilgileri, Darıca Kocaeli ofis adresi, telefon ve proje teklifi talep formu.',
    },
    en: {
      title: 'Contact | Korkmaz EPA Construction',
      description:
        'Contact Korkmaz EPA Construction in Darica, Kocaeli for project inquiries, quotes, and consultation.',
    },
  },
};

export function getCanonicalUrl(pathname) {
  const normalized = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (ROUTE_SEO[normalized]) {
    return normalized === '/' ? `${SITE_URL}/` : `${SITE_URL}${normalized}`;
  }
  return null;
}
