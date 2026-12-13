(function () {
  const STORAGE_KEY = 'elimirabuilds.lang';
  const root = document.documentElement;
  root.classList.add('js-ready');

  const COPY = {
    en: {
      title: 'EliMira Builds · Software Studio',
      description:
        'EliMira Builds is a software studio led by Eli in Egypt. We build custom web apps, PostgreSQL backends, desktop POS software, and workflow automation tools.',
      skip: 'Skip to content',
      'nav.work': 'Work',
      'nav.services': 'Services',
      'nav.contact': 'Contact',
      'drawer.label': 'Navigation',
      'hero.eyebrow': 'Software studio · Egypt',
      'hero.title': 'We build software for real work.',
      'hero.summary':
        'EliMira Builds is a software studio led by Eli, working in English and Arabic. We build custom web apps, PostgreSQL backends, desktop POS software, and workflow automation tools.',
      'hero.ctaWork': 'See our work',
      'hero.ctaContact': 'Start a project',
      'studio.kicker': 'Studio profile',
      'studio.leadLabel': 'Lead',
      'studio.leadValue': 'Eli',
      'studio.baseLabel': 'Base',
      'studio.baseValue': 'Egypt',
      'studio.langLabel': 'Languages',
      'studio.langValue': 'English & Arabic',
      'studio.focusLabel': 'Focus',
      'studio.focusValue': 'Web, Data, POS, Automation',
      'work.eyebrow': 'Selected work',
      'work.title': 'Projects linked to source.',
      'work.intro':
        'Three shipped codebases covering web platforms, desktop retail systems, and AI routing tools.',
      'work.liveDemo': 'Live demo',
      'work.repo': 'Repository',
      'work.novara.kind': 'Web platform',
      'work.novara.desc':
        'Student project workspace, local hackathons, automated GitHub repo scoring, and a public leaderboard with dark and light themes plus Arabic and English RTL.',
      'work.hearth.kind': 'Desktop application',
      'work.hearth.desc':
        'Restaurant point-of-sale desktop application covering orders, checkout, kitchen display, and manager screens with Alembic migrations and i18n.',
      'work.harness.kind': 'Router & CLI',
      'work.harness.desc':
        'Zero-dependency multi-engine AI router with automatic failover, live web dashboard, CLI, and MCP server.',
      'services.eyebrow': 'Services',
      'services.title': 'What we build',
      'services.intro':
        'Focused software built directly with clients, from first schema to production rollout.',
      'services.s1.title': 'Custom websites & bilingual (EN/AR) web apps',
      'services.s1.desc':
        'Responsive interfaces designed for both LTR and RTL reading flows, fast load times, and clean semantic markup.',
      'services.s2.title': 'Secure backends & PostgreSQL databases',
      'services.s2.desc':
        'Normalized schemas, migration history, role-based access control, and predictable APIs your team can maintain.',
      'services.s3.title': 'POS, inventory & ERP-lite business systems',
      'services.s3.desc':
        'Order workflows, stock tracking, receipts, and daily reporting built around how your business operates.',
      'services.s4.title': 'Workflow & AI automation tools',
      'services.s4.desc':
        'CLI utilities, local dashboards, and multi-model routing pipelines that remove repetitive manual steps.',
      'contact.eyebrow': 'Contact',
      'contact.title': 'Have a project in mind?',
      'contact.summary':
        'Send a short note about what you are building, your timeline, and whether you need English, Arabic, or both.',
      'contact.emailLabel': 'Direct email',
      'contact.copy': 'Copy email',
      'contact.copied': 'Copied',
      'contact.channels': 'Links',
      'footer.meta': 'Egypt · English & Arabic',
      'footer.top': 'Back to top',
      aria: {
        nav: 'Primary navigation',
        brand: 'EliMira Builds home',
        studio: 'Studio details',
        langToggle: 'Switch language to Arabic',
        menuOpen: 'Open navigation menu',
        menuClose: 'Close navigation menu',
        copyEmail: 'Copy email address',
      },
    },
    ar: {
      title: 'EliMira Builds · استوديو برمجيات',
      description:
        'استوديو برمجيات في مصر بقيادة إيلي. نطوّر تطبيقات ويب مخصصة، وقواعد بيانات PostgreSQL، وأنظمة نقاط بيع، وأدوات أتمتة للعمل.',
      skip: 'تخطي إلى المحتوى',
      'nav.work': 'الأعمال',
      'nav.services': 'الخدمات',
      'nav.contact': 'تواصل معنا',
      'drawer.label': 'التنقل',
      'hero.eyebrow': 'استوديو برمجيات · مصر',
      'hero.title': 'نبني برمجيات للعمل الحقيقي.',
      'hero.summary':
        'EliMira Builds استوديو برمجيات بقيادة إيلي في مصر، نعمل بالعربية والإنجليزية. نطوّر تطبيقات ويب مخصصة، وقواعد بيانات PostgreSQL، وأنظمة نقاط بيع، وأدوات أتمتة للعمل اليومي.',
      'hero.ctaWork': 'تصفح الأعمال',
      'hero.ctaContact': 'ابدأ مشروعاً',
      'studio.kicker': 'ملف الاستوديو',
      'studio.leadLabel': 'القيادة',
      'studio.leadValue': 'إيلي',
      'studio.baseLabel': 'المقر',
      'studio.baseValue': 'مصر',
      'studio.langLabel': 'اللغات',
      'studio.langValue': 'العربية والإنجليزية',
      'studio.focusLabel': 'المجال',
      'studio.focusValue': 'الويب، البيانات، نقاط البيع، الأتمتة',
      'work.eyebrow': 'أعمال مختارة',
      'work.title': 'مشاريع مرتبطة بمصدرها.',
      'work.intro':
        'ثلاثة مشاريع فعلية تغطي منصات الويب، وأنظمة نقاط البيع المكتبية، وأدوات توجيه نماذج الذكاء الاصطناعي.',
      'work.liveDemo': 'معاينة حية',
      'work.repo': 'المستودع',
      'work.novara.kind': 'منصة ويب',
      'work.novara.desc':
        'مساحة عمل لمشاريع الطلاب والهاكاثونات المحلية، تشمل تقييم مستودعات GitHub تلقائياً ولوحة ترتيب عامة، مع الوضع الداكن والفاتح ودعم العربية RTL والإنجليزية.',
      'work.hearth.kind': 'تطبيق سطح مكتب',
      'work.hearth.desc':
        'تطبيق نقاط بيع للمطاعم يغطي الطلبات، والدفع، وشاشة المطبخ، وشاشات الإدارة، مع ترحيلات قواعد البيانات عبر Alembic ودعم تعدد اللغات.',
      'work.harness.kind': 'موجه وأداة سطر أوامر',
      'work.harness.desc':
        'موجه ذكاء اصطناعي متعدد المحركات دون اعتماديات خارجية، مع تبديل تلقائي عند التعطل، ولوحة تحكم ويب حية، وأداة سطر أوامر، وخادم MCP.',
      'services.eyebrow': 'الخدمات',
      'services.title': 'ما نبنيه',
      'services.intro':
        'برمجيات مركزة نبنيها مباشرة مع العملاء، من تصميم قاعدة البيانات الأولي حتى التشغيل الفعلي.',
      'services.s1.title': 'مواقع مخصصة وتطبيقات ويب ثنائية اللغة (عربي / إنجليزي)',
      'services.s1.desc':
        'واجهات متجاوبة مصممة للاتجاهين العربي RTL والإنجليزي LTR، مع سرعة تحميل عالية وبنية نظيفة.',
      'services.s2.title': 'أنظمة خلفية آمنة وقواعد بيانات PostgreSQL',
      'services.s2.desc':
        'بنية جداول محكمة، وسجل ترحيلات واضح، وصلاحيات وصول دقيقة، وواجهات برمجية يسهل على فريقك صيانتها.',
      'services.s3.title': 'أنظمة نقاط البيع والمخزون وإدارة الأعمال (ERP-lite)',
      'services.s3.desc':
        'إدارة الطلبات، ومتابعة المخزون، والفواتير، والتقارير اليومية بما يناسب طريقة عمل فريقك.',
      'services.s4.title': 'أدوات أتمتة سير العمل والذكاء الاصطناعي',
      'services.s4.desc':
        'أدوات سطر أوامر، ولوحات متابعة محلية، ومسارات توجيه نماذج ذكاء اصطناعي تختصر الخطوات اليدوية المتكررة.',
      'contact.eyebrow': 'تواصل معنا',
      'contact.title': 'هل لديك مشروع في بالك؟',
      'contact.summary':
        'أرسل رسالة مختصرة عمّا تعمل عليه، والجدول الزمني المتوقع، واللغات المطلوبة لمستخدميك.',
      'contact.emailLabel': 'البريد المباشر',
      'contact.copy': 'نسخ البريد',
      'contact.copied': 'تم النسخ',
      'contact.channels': 'روابط',
      'footer.meta': 'مصر · العربية والإنجليزية',
      'footer.top': 'العودة للأعلى',
      aria: {
        nav: 'التنقل الرئيسي',
        brand: 'الصفحة الرئيسية EliMira Builds',
        studio: 'تفاصيل الاستوديو',
        langToggle: 'التبديل إلى اللغة الإنجليزية',
        menuOpen: 'فتح قائمة التنقل',
        menuClose: 'إغلاق قائمة التنقل',
        copyEmail: 'نسخ عنوان البريد الإلكتروني',
      },
    },
  };

  let currentLang = 'en';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'ar' || saved === 'en') currentLang = saved;
  } catch {
    currentLang = 'en';
  }

  const langToggle = document.getElementById('lang-toggle');
  const langOptions = document.querySelectorAll('[data-lang-opt]');
  const primaryNav = document.getElementById('primary-nav');
  const brandLink = document.getElementById('brand-link');
  const studioAside = document.getElementById('studio-aside');
  const menuToggle = document.getElementById('menu-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');
  const copyBtn = document.getElementById('copy-email-btn');
  const copyLabel = document.getElementById('copy-email-label');
  const copyStatus = document.getElementById('copy-status');
  const metaDesc = document.querySelector('meta[name="description"]');

  let copyTimer = null;

  function applyLanguage(lang) {
    currentLang = lang === 'ar' ? 'ar' : 'en';
    const dict = COPY[currentLang];

    root.lang = currentLang;
    root.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.title = dict.title;
    if (metaDesc) metaDesc.setAttribute('content', dict.description);

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (key && dict[key]) {
        el.textContent = dict[key];
      }
    });

    if (langToggle) {
      langToggle.setAttribute('aria-label', dict.aria.langToggle);
    }
    langOptions.forEach((opt) => {
      opt.classList.toggle('is-active', opt.getAttribute('data-lang-opt') === currentLang);
    });
    if (primaryNav) primaryNav.setAttribute('aria-label', dict.aria.nav);
    if (brandLink) brandLink.setAttribute('aria-label', dict.aria.brand);
    if (studioAside) studioAside.setAttribute('aria-label', dict.aria.studio);
    if (copyBtn) {
      copyBtn.setAttribute('aria-label', dict.aria.copyEmail);
      if (copyBtn.classList.contains('is-copied') && copyLabel) {
        copyLabel.textContent = dict['contact.copied'];
      }
    }
    if (menuToggle) {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      menuToggle.setAttribute('aria-label', isOpen ? dict.aria.menuClose : dict.aria.menuOpen);
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, currentLang);
    } catch {
      // Ignore storage failures in restricted contexts.
    }
  }

  function setDrawerOpen(open) {
    if (!menuToggle || !mobileDrawer) return;
    const dict = COPY[currentLang];
    menuToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuToggle.setAttribute('aria-label', open ? dict.aria.menuClose : dict.aria.menuOpen);
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      mobileDrawer.removeAttribute('inert');
    } else {
      mobileDrawer.setAttribute('inert', '');
    }
  }

  if (langToggle) {
    langToggle.addEventListener('click', () => {
      applyLanguage(currentLang === 'en' ? 'ar' : 'en');
    });
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener('click', () => {
      const open = menuToggle.getAttribute('aria-expanded') !== 'true';
      setDrawerOpen(open);
    });

    mobileDrawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setDrawerOpen(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && mobileDrawer.classList.contains('is-open')) {
        setDrawerOpen(false);
        menuToggle.focus();
      }
    });
  }

  async function copyEmailAddress(email) {
    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        return true;
      } catch {
        // Fall back to execCommand when Clipboard API permission is denied.
      }
    }
    const helper = document.createElement('textarea');
    helper.value = email;
    helper.setAttribute('readonly', '');
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(helper);
    return ok;
  }

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email') || 'elimirabuilds@gmail.com';
      try {
        const copied = await copyEmailAddress(email);
        if (!copied) return;
        const dict = COPY[currentLang];
        copyBtn.classList.add('is-copied');
        copyLabel.textContent = dict['contact.copied'];
        if (copyStatus) copyStatus.textContent = `${dict['contact.copied']}: ${email}`;
        window.clearTimeout(copyTimer);
        copyTimer = window.setTimeout(() => {
          copyBtn.classList.remove('is-copied');
          copyLabel.textContent = COPY[currentLang]['contact.copy'];
          if (copyStatus) copyStatus.textContent = '';
        }, 2200);
      } catch {
        // Fallback keeps mailto link accessible without breaking UI.
      }
    });
  }

  function setupReveal() {
    const targets = document.querySelectorAll('[data-reveal]');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );

    targets.forEach((el) => observer.observe(el));

    window.requestAnimationFrame(() => {
      document.querySelectorAll('[data-reveal="hero"]').forEach((el) => {
        el.classList.add('is-visible');
        observer.unobserve(el);
      });
    });
  }

  applyLanguage(currentLang);
  setupReveal();
})();
