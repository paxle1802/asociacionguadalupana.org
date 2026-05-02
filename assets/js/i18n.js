/**
 * Bilingual EN/ES toggle for Asociacion Guadalupana.
 * Walks [data-i18n] (text content) and [data-i18n-attr="key:attribute"] (attributes),
 * persists choice in localStorage under key 'ag-lang'.
 */

const STORAGE_KEY = 'ag-lang';
const DEFAULT_LANG = 'en';
const SUPPORTED = ['en', 'es'];

const TRANSLATIONS = {
  en: {
    meta: {
      title: 'Asociacion Guadalupana — El Dorado County Nonprofit',
      description: 'Asociacion Guadalupana — a 501(c)(3) nonprofit empowering El Dorado County families through education, health access, and cultural programs.',
      skipLink: 'Skip to main content',
      homeLabel: 'Asociacion Guadalupana home',
      langToggleLabel: 'Switch to Spanish',
      langToggleText: 'ES',
    },
    nav: {
      about: 'About',
      programs: 'Programs',
      leadership: 'Leadership',
      contact: 'Contact',
    },
    hero: {
      eyebrow: '501(c)(3) nonprofit · El Dorado County, CA',
      title: 'Empowering our community through education, health & cultural pride.',
      sub: 'Serving Spanish-speaking families across El Dorado County since 2017.',
      ctaPrimary: 'Get Involved',
      ctaSecondary: 'Our Mission',
    },
    stats: {
      foundedLabel: 'Founded',
      statusValue: '501(c)(3)',
      statusLabel: 'Public charity',
      volunteersValue: '100%',
      volunteersLabel: 'Volunteer-run',
      areaValue: 'El Dorado',
      areaLabel: 'County served',
    },
    about: {
      eyebrow: 'Our Mission',
      title: 'Building bridges to opportunity.',
      body: 'Asociacion Guadalupana is committed to educating Limited English Proficiency speaking residents and empowering individuals to effectively access local health care, community resources, and educational programs that contribute to a better and more proactive lifestyle.',
      badgeTitle: 'Tax-Deductible',
      badgeBody: 'Recognized 501(c)(3) public charity since January 2017. EIN 91-1879961.',
    },
    programs: {
      eyebrow: 'What We Do',
      title: 'Three pillars of community service.',
      sub: 'Practical support, delivered with cultural understanding.',
      education: {
        title: 'Community Education',
        body: 'Workshops and one-on-one guidance helping limited English proficiency residents navigate schools, government services, and life skills.',
      },
      health: {
        title: 'Health Access',
        body: 'Connecting families to local clinics, insurance enrollment, mental health resources, and preventive care information in their preferred language.',
      },
      cultural: {
        title: 'Cultural Programs',
        body: 'Celebrating Mexican-American heritage through events such as Día de los Muertos, the Sugar Skull Art Walk, and traditional community gatherings.',
      },
    },
    leadership: {
      eyebrow: 'Our Team',
      title: 'Volunteer leadership.',
      sub: 'A small, dedicated team rooted in El Dorado County.',
      silva: { name: 'Jennifer Silva', role: 'President' },
      french: { name: 'Rose French', role: 'Secretary' },
    },
    getInvolved: {
      eyebrow: 'Join Us',
      title: 'Volunteer, partner, or simply learn more.',
      body: 'We are an all-volunteer organization. Whether you have an hour or a long-term skill to share, your support multiplies our community impact.',
      cta: 'Email Rose French',
    },
    contact: {
      eyebrow: 'Reach Out',
      title: 'Contact us.',
      addressLabel: 'Mailing Address',
      address: '5696 Dolomite Dr\nEl Dorado, CA 95623',
      emailLabel: 'Email',
      areaLabel: 'Area Served',
      area: 'El Dorado County and the greater Sacramento – Roseville – Folsom region.',
    },
    footer: {
      tagline: 'Educación · Salud · Cultura',
      legal: 'Asociacion Guadalupana is a 501(c)(3) public charity. Donations are tax-deductible to the extent allowed by law.',
      ein: 'EIN 91-1879961',
      copyright: '© 2026 Asociacion Guadalupana. All rights reserved.',
    },
  },
  es: {
    meta: {
      title: 'Asociacion Guadalupana — Organización del Condado de El Dorado',
      description: 'Asociacion Guadalupana — organización sin fines de lucro 501(c)(3) que empodera a las familias del condado de El Dorado mediante educación, acceso a la salud y programas culturales.',
      skipLink: 'Saltar al contenido principal',
      homeLabel: 'Asociacion Guadalupana — inicio',
      langToggleLabel: 'Cambiar a inglés',
      langToggleText: 'EN',
    },
    nav: {
      about: 'Nosotros',
      programs: 'Programas',
      leadership: 'Liderazgo',
      contact: 'Contacto',
    },
    hero: {
      eyebrow: 'Organización 501(c)(3) · Condado de El Dorado, CA',
      title: 'Empoderando a nuestra comunidad mediante educación, salud y orgullo cultural.',
      sub: 'Sirviendo a las familias hispanohablantes del condado de El Dorado desde 2017.',
      ctaPrimary: 'Participa',
      ctaSecondary: 'Nuestra Misión',
    },
    stats: {
      foundedLabel: 'Fundada',
      statusValue: '501(c)(3)',
      statusLabel: 'Caridad pública',
      volunteersValue: '100%',
      volunteersLabel: 'Voluntariado',
      areaValue: 'El Dorado',
      areaLabel: 'Condado servido',
    },
    about: {
      eyebrow: 'Nuestra Misión',
      title: 'Construyendo puentes hacia la oportunidad.',
      body: 'Asociacion Guadalupana se dedica a educar a residentes con dominio limitado del inglés y a empoderar a las personas para que accedan de manera efectiva a la atención médica local, los recursos comunitarios y los programas educativos que contribuyen a un estilo de vida mejor y más proactivo.',
      badgeTitle: 'Donaciones Deducibles',
      badgeBody: 'Caridad pública 501(c)(3) reconocida desde enero de 2017. EIN 91-1879961.',
    },
    programs: {
      eyebrow: 'Qué Hacemos',
      title: 'Tres pilares de servicio comunitario.',
      sub: 'Apoyo práctico, ofrecido con comprensión cultural.',
      education: {
        title: 'Educación Comunitaria',
        body: 'Talleres y orientación personalizada que ayudan a residentes con dominio limitado del inglés a navegar escuelas, servicios gubernamentales y habilidades para la vida.',
      },
      health: {
        title: 'Acceso a la Salud',
        body: 'Conectamos a las familias con clínicas locales, inscripción en seguros, recursos de salud mental e información de cuidado preventivo en su idioma preferido.',
      },
      cultural: {
        title: 'Programas Culturales',
        body: 'Celebramos la herencia mexicoamericana mediante eventos como el Día de los Muertos, el Sugar Skull Art Walk y reuniones comunitarias tradicionales.',
      },
    },
    leadership: {
      eyebrow: 'Nuestro Equipo',
      title: 'Liderazgo voluntario.',
      sub: 'Un equipo pequeño y dedicado, arraigado en el condado de El Dorado.',
      silva: { name: 'Jennifer Silva', role: 'Presidenta' },
      french: { name: 'Rose French', role: 'Secretaria' },
    },
    getInvolved: {
      eyebrow: 'Únete',
      title: 'Sé voluntario, colabora o conoce más.',
      body: 'Somos una organización completamente voluntaria. Ya sea que tengas una hora o una habilidad a largo plazo para compartir, tu apoyo multiplica nuestro impacto comunitario.',
      cta: 'Escríbele a Rose French',
    },
    contact: {
      eyebrow: 'Contáctanos',
      title: 'Comunícate con nosotros.',
      addressLabel: 'Dirección Postal',
      address: '5696 Dolomite Dr\nEl Dorado, CA 95623',
      emailLabel: 'Correo Electrónico',
      areaLabel: 'Área de Servicio',
      area: 'Condado de El Dorado y la región metropolitana de Sacramento – Roseville – Folsom.',
    },
    footer: {
      tagline: 'Educación · Salud · Cultura',
      legal: 'Asociacion Guadalupana es una caridad pública 501(c)(3). Las donaciones son deducibles de impuestos en la medida que la ley lo permita.',
      ein: 'EIN 91-1879961',
      copyright: '© 2026 Asociacion Guadalupana. Todos los derechos reservados.',
    },
  },
};

function safeStorage() {
  try {
    return {
      get: (k) => window.localStorage.getItem(k),
      set: (k, v) => window.localStorage.setItem(k, v),
    };
  } catch (_) {
    let mem = null;
    return { get: () => mem, set: (_k, v) => { mem = v; } };
  }
}

function resolvePath(obj, path) {
  return path.split('.').reduce((acc, key) => (acc != null ? acc[key] : undefined), obj);
}

function applyTranslations(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS[DEFAULT_LANG];

  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = resolvePath(dict, key);
    if (typeof value === 'string') {
      // Preserve whitespace formatting (e.g. address line breaks)
      if (value.includes('\n')) {
        el.textContent = '';
        value.split('\n').forEach((line, idx) => {
          if (idx > 0) el.appendChild(document.createElement('br'));
          el.appendChild(document.createTextNode(line));
        });
      } else {
        el.textContent = value;
      }
    }
  });

  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const spec = el.getAttribute('data-i18n-attr'); // "key:attr,key2:attr2"
    spec.split(',').forEach((pair) => {
      const [key, attr] = pair.trim().split(':');
      const value = resolvePath(dict, key);
      if (typeof value === 'string' && attr) el.setAttribute(attr, value);
    });
  });

  document.documentElement.lang = lang;
}

function setLang(lang) {
  const next = SUPPORTED.includes(lang) ? lang : DEFAULT_LANG;
  safeStorage().set(STORAGE_KEY, next);
  applyTranslations(next);
}

function currentLang() {
  return document.documentElement.lang || DEFAULT_LANG;
}

function init() {
  const stored = safeStorage().get(STORAGE_KEY);
  const initial = SUPPORTED.includes(stored) ? stored : DEFAULT_LANG;
  applyTranslations(initial);

  const toggle = document.getElementById('lang-toggle');
  if (toggle) {
    toggle.addEventListener('click', () => {
      setLang(currentLang() === 'en' ? 'es' : 'en');
    });
  }

  // Initialize Lucide icons after DOM is ready
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
