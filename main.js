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
      'hero.stat1': 'Composite motion',
      'hero.stat2': 'Native RTL parity',
      'hero.stat3': 'Strict zero-inline policy',
      'studio.reelBadge': 'LIVE · 5S REEL',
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
        'Desktop restaurant POS with Argon2 PIN login, floor-plan ordering, split checkout, kitchen display, and SQLite/Alembic persistence.',
      'work.harness.kind': 'Router & CLI',
      'work.harness.desc':
        'Zero-dependency Python multi-engine router with cooldown-aware failover, a local web dashboard, CLI, and stdio MCP server.',
      'work.harness.sim': 'Simulate failover',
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
        mute: 'Mute studio reel',
        unmute: 'Unmute studio reel',
        cmdPlaceholder: 'Jump to section, watch 9:16 demo, toggle language…',
      },
      cmd: {
        watchReel: 'Watch full 9:16 demo reel (with audio)',
        work: 'Jump to Selected Work',
        failover: 'Simulate HarnessXGate failover',
        services: 'Jump to Services',
        contact: 'Jump to Contact',
        copyEmail: 'Copy elimirabuilds@gmail.com',
        toggleLang: 'التبديل إلى العربية (RTL)',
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
      'hero.stat1': 'حركة 60 إطار/ثانية',
      'hero.stat2': 'دعم RTL أصيل',
      'hero.stat3': 'سياسة أمان CSP صارمة',
      'studio.reelBadge': 'مباشر · عرض 5ث',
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
        'تطبيق نقاط بيع للمطاعم يضم تسجيل دخول برمز PIN عبر Argon2، وإدارة الطاولات والطلبات، وتقسيم الفواتير، وشاشة المطبخ، مع SQLite وAlembic.',
      'work.harness.kind': 'موجه وأداة سطر أوامر',
      'work.harness.desc':
        'موجه نماذج متعدد المحركات بلغة Python دون اعتماديات خارجية، مع تبديل تلقائي ذكي، ولوحة تحكم محلية، وأداة CLI، وخادم MCP.',
      'work.harness.sim': 'محاكاة التبديل التلقائي',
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
        mute: 'كتم صوت العرض',
        unmute: 'تشغيل صوت العرض',
        cmdPlaceholder: 'انتقل لقسم، شاهد العرض الكامل، أو بدّل اللغة…',
      },
      cmd: {
        watchReel: 'مشاهدة عرض 9:16 الكامل بالصوت',
        work: 'الانتقال إلى الأعمال المختارة',
        failover: 'محاكاة التبديل التلقائي في HarnessXGate',
        services: 'الانتقال إلى الخدمات',
        contact: 'الانتقال إلى التواصل',
        copyEmail: 'نسخ البريد elimirabuilds@gmail.com',
        toggleLang: 'Switch to English (LTR)',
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
  const scrollProgress = document.getElementById('scroll-progress');
  const studioVideo = document.getElementById('studio-video');
  const studioMuteBtn = document.getElementById('studio-mute-btn');
  const studioExpandBtn = document.getElementById('studio-expand-btn');
  const reelDialog = document.getElementById('reel-dialog');
  const reelDialogVideo = document.getElementById('reel-dialog-video');
  const reelCloseBtn = document.getElementById('reel-close-btn');
  const simBtn = document.getElementById('sim-failover-btn');
  const routerReadout = document.getElementById('router-readout');
  const cmdTrigger = document.getElementById('cmd-trigger');
  const cmdDialog = document.getElementById('cmd-dialog');
  const cmdInput = document.getElementById('cmd-input');
  const cmdList = document.getElementById('cmd-list');
  const reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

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
    if (studioMuteBtn && studioVideo) {
      studioMuteBtn.setAttribute('aria-label', studioVideo.muted ? dict.aria.unmute : dict.aria.mute);
    }
    if (cmdInput) {
      cmdInput.setAttribute('placeholder', dict.aria.cmdPlaceholder);
    }
    if (cmdDialog && cmdDialog.open) {
      renderCmdItems(cmdInput ? cmdInput.value : '');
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
    helper.className = 'sr-only';
    document.body.appendChild(helper);
    helper.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(helper);
    return ok;
  }

  async function triggerCopyEmail() {
    if (!copyBtn || !copyLabel) return;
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
  }

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', triggerCopyEmail);
  }

  // --- Studio 5s Live Demo Reel + 9:16 Cinema Modal ---
  if (studioVideo && reducedMotionQuery.matches) {
    studioVideo.pause();
  }

  if (studioMuteBtn && studioVideo) {
    studioMuteBtn.addEventListener('click', () => {
      studioVideo.muted = !studioVideo.muted;
      const unmuted = !studioVideo.muted;
      studioMuteBtn.setAttribute('aria-pressed', unmuted ? 'true' : 'false');
      studioMuteBtn.classList.toggle('is-unmuted', unmuted);
      studioMuteBtn.setAttribute('aria-label', unmuted ? COPY[currentLang].aria.mute : COPY[currentLang].aria.unmute);
      if (studioVideo.paused) {
        studioVideo.play().catch(() => {});
      }
    });
  }

  function openReelModal() {
    if (!reelDialog || !reelDialogVideo) return;
    if (studioVideo) studioVideo.pause();
    reelDialog.showModal();
    reelDialogVideo.currentTime = 0;
    reelDialogVideo.muted = false;
    reelDialogVideo.play().catch(() => {
      reelDialogVideo.muted = true;
      reelDialogVideo.play().catch(() => {});
    });
  }

  function closeReelModal() {
    if (!reelDialog || !reelDialog.open) return;
    if (reelDialogVideo) reelDialogVideo.pause();
    reelDialog.close();
    if (studioVideo && !reducedMotionQuery.matches) {
      studioVideo.play().catch(() => {});
    }
  }

  if (studioExpandBtn) studioExpandBtn.addEventListener('click', openReelModal);
  if (reelCloseBtn) reelCloseBtn.addEventListener('click', closeReelModal);
  if (reelDialog) {
    reelDialog.addEventListener('click', (e) => {
      if (e.target === reelDialog) closeReelModal();
    });
    reelDialog.addEventListener('cancel', (e) => {
      e.preventDefault();
      closeReelModal();
    });
  }

  // --- HarnessXGate Live Multi-Engine Failover Simulator ---
  const routerNodes = Array.from(document.querySelectorAll('#router-nodes .router-node'));
  let simBusy = false;
  function runFailoverSimulation() {
    if (simBusy || routerNodes.length < 3 || !routerReadout) return;
    simBusy = true;
    routerNodes.forEach((n) => n.classList.remove('is-active', 'is-fault', 'is-recovering'));
    routerNodes[0].classList.add('is-fault');
    routerReadout.textContent = 'FAULT · opencode timeout -> failing over…';
    window.setTimeout(() => {
      routerNodes[1].classList.add('is-recovering');
      routerReadout.textContent = 'TRYING · copilot/gpt-6-luna -> rate limit…';
      window.setTimeout(() => {
        routerNodes[1].classList.remove('is-recovering');
        routerNodes[1].classList.add('is-fault');
        routerNodes[2].classList.add('is-active');
        routerReadout.textContent = 'ROUTED · freellmapi :31415 · 189ms · 0 dropped';
        window.setTimeout(() => {
          routerNodes.forEach((n) => n.classList.remove('is-active', 'is-fault', 'is-recovering'));
          routerNodes[0].classList.add('is-active');
          routerReadout.textContent = 'PRIMARY OK · opencode · 142ms';
          simBusy = false;
        }, 2600);
      }, 680);
    }, 680);
  }

  if (simBtn) {
    simBtn.addEventListener('click', runFailoverSimulation);
  }

  // --- Scroll Progress Rail + Active Section Spy ---
  const navAnchors = Array.from(document.querySelectorAll('.nav-links a[href^="#"]'));
  const observedSections = navAnchors
    .map((a) => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);

  let scrollTick = false;
  function updateScrollState() {
    scrollTick = false;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
    if (scrollProgress) {
      scrollProgress.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }
    let activeId = '';
    const offset = window.scrollY + 220;
    observedSections.forEach((sec) => {
      if (sec.offsetTop <= offset) activeId = sec.id;
    });
    navAnchors.forEach((a) => {
      a.classList.toggle('is-active', activeId && a.getAttribute('href') === `#${activeId}`);
    });
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!scrollTick) {
        scrollTick = true;
        window.requestAnimationFrame(updateScrollState);
      }
    },
    { passive: true }
  );

  // --- Cursor-Tracked Specular Bezel Illumination ---
  if (window.matchMedia('(pointer: fine)').matches && !reducedMotionQuery.matches) {
    document.querySelectorAll('.bezel-shell').forEach((card) => {
      let frame = 0;
      let px = 0;
      let py = 0;
      card.addEventListener(
        'pointermove',
        (e) => {
          const rect = card.getBoundingClientRect();
          px = e.clientX - rect.left;
          py = e.clientY - rect.top;
          if (!frame) {
            frame = window.requestAnimationFrame(() => {
              card.style.setProperty('--mx', `${px.toFixed(1)}px`);
              card.style.setProperty('--my', `${py.toFixed(1)}px`);
              frame = 0;
            });
          }
        },
        { passive: true }
      );
    });
  }

  // --- Spring-Damped Magnetic Ambient Dot Field (Violet / Cyan / Emerald) ---
  function setupAmbientField() {
    const canvas = document.getElementById('ambient-field');
    if (!canvas || reducedMotionQuery.matches) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let dots = [];
    let rafId = 0;
    const pointer = { x: -9999, y: -9999, active: false };
    const palette = [
      [167, 139, 250], // violet-glow
      [34, 211, 238],  // cyan-glow
      [0, 229, 153],   // emerald-glow
    ];

    function buildGrid() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const step = width < 768 ? 56 : 44;
      dots = [];
      let idx = 0;
      for (let y = step * 0.5; y < height; y += step) {
        for (let x = step * 0.5; x < width; x += step) {
          dots.push({ ox: x, oy: y, x, y, vx: 0, vy: 0, color: palette[idx % palette.length] });
          idx += 1;
        }
      }
    }

    function render() {
      ctx.clearRect(0, 0, width, height);
      const radius = 155;
      for (let i = 0; i < dots.length; i += 1) {
        const d = dots[i];
        let influence = 0;
        if (pointer.active) {
          const dx = d.ox - pointer.x;
          const dy = d.oy - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < radius && dist > 0.001) {
            influence = 1 - dist / radius;
            const push = influence * 15;
            d.vx += (d.ox + (dx / dist) * push - d.x) * 0.16;
            d.vy += (d.oy + (dy / dist) * push - d.y) * 0.16;
          } else {
            d.vx += (d.ox - d.x) * 0.11;
            d.vy += (d.oy - d.y) * 0.11;
          }
        } else {
          d.vx += (d.ox - d.x) * 0.11;
          d.vy += (d.oy - d.y) * 0.11;
        }
        d.vx *= 0.78;
        d.vy *= 0.78;
        d.x += d.vx;
        d.y += d.vy;

        const alpha = 0.08 + influence * 0.44;
        const r = 1.05 + influence * 1.45;
        const [cr, cg, cb] = d.color;
        ctx.fillStyle = `rgba(${cr}, ${cg}, ${cb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(d.x, d.y, r, 0, Math.PI * 2);
        ctx.fill();
      }
      rafId = window.requestAnimationFrame(render);
    }

    function start() {
      if (!rafId) rafId = window.requestAnimationFrame(render);
    }

    function stop() {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    }

    buildGrid();
    start();

    window.addEventListener('resize', buildGrid, { passive: true });
    window.addEventListener(
      'pointermove',
      (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
        pointer.active = true;
      },
      { passive: true }
    );
    window.addEventListener('pointerleave', () => {
      pointer.active = false;
    });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop();
      else start();
    });
  }

  // --- Bilingual Raycast-Style Command Palette (Ctrl+K / Cmd+K) ---
  let cmdSelected = 0;
  let cmdFiltered = [];

  function getCmdActions() {
    const c = COPY[currentLang].cmd;
    return [
      { id: 'reel', label: c.watchReel, tag: 'DEMO', run: () => openReelModal() },
      { id: 'work', label: c.work, tag: '#work', run: () => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }) },
      {
        id: 'failover',
        label: c.failover,
        tag: 'LIVE',
        run: () => {
          document.getElementById('sim-failover-btn')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          window.setTimeout(runFailoverSimulation, 350);
        },
      },
      { id: 'services', label: c.services, tag: '#services', run: () => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'contact', label: c.contact, tag: '#contact', run: () => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) },
      { id: 'copy', label: c.copyEmail, tag: 'MAIL', run: () => triggerCopyEmail() },
      { id: 'lang', label: c.toggleLang, tag: 'EN/AR', run: () => applyLanguage(currentLang === 'en' ? 'ar' : 'en') },
    ];
  }

  function renderCmdItems(query) {
    if (!cmdList) return;
    const q = (query || '').trim().toLowerCase();
    const actions = getCmdActions();
    cmdFiltered = q ? actions.filter((a) => a.label.toLowerCase().includes(q) || a.tag.toLowerCase().includes(q)) : actions;
    if (cmdSelected >= cmdFiltered.length) cmdSelected = 0;
    cmdList.textContent = '';
    cmdFiltered.forEach((act, idx) => {
      const li = document.createElement('li');
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = idx === cmdSelected ? 'cmd-item is-selected' : 'cmd-item';
      btn.setAttribute('role', 'option');
      btn.setAttribute('aria-selected', idx === cmdSelected ? 'true' : 'false');
      const lbl = document.createElement('span');
      lbl.textContent = act.label;
      const tag = document.createElement('span');
      tag.className = 'cmd-tag';
      tag.textContent = act.tag;
      btn.appendChild(lbl);
      btn.appendChild(tag);
      btn.addEventListener('mouseenter', () => {
        cmdSelected = idx;
        updateCmdSelection();
      });
      btn.addEventListener('click', () => {
        closeCmdDialog();
        act.run();
      });
      li.appendChild(btn);
      cmdList.appendChild(li);
    });
  }

  function updateCmdSelection() {
    if (!cmdList) return;
    Array.from(cmdList.querySelectorAll('.cmd-item')).forEach((el, idx) => {
      el.classList.toggle('is-selected', idx === cmdSelected);
      el.setAttribute('aria-selected', idx === cmdSelected ? 'true' : 'false');
    });
  }

  function openCmdDialog() {
    if (!cmdDialog) return;
    cmdSelected = 0;
    if (cmdInput) cmdInput.value = '';
    renderCmdItems('');
    cmdDialog.showModal();
    if (cmdInput) cmdInput.focus();
  }

  function closeCmdDialog() {
    if (cmdDialog && cmdDialog.open) cmdDialog.close();
  }

  if (cmdTrigger) cmdTrigger.addEventListener('click', openCmdDialog);
  if (cmdInput) {
    cmdInput.addEventListener('input', () => {
      cmdSelected = 0;
      renderCmdItems(cmdInput.value);
    });
    cmdInput.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowDown' && cmdFiltered.length) {
        e.preventDefault();
        cmdSelected = (cmdSelected + 1) % cmdFiltered.length;
        updateCmdSelection();
      } else if (e.key === 'ArrowUp' && cmdFiltered.length) {
        e.preventDefault();
        cmdSelected = (cmdSelected - 1 + cmdFiltered.length) % cmdFiltered.length;
        updateCmdSelection();
      } else if (e.key === 'Enter' && cmdFiltered[cmdSelected]) {
        e.preventDefault();
        const act = cmdFiltered[cmdSelected];
        closeCmdDialog();
        act.run();
      }
    });
  }
  if (cmdDialog) {
    cmdDialog.addEventListener('click', (e) => {
      if (e.target === cmdDialog) closeCmdDialog();
    });
  }
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdDialog && cmdDialog.open) closeCmdDialog();
      else openCmdDialog();
    }
  });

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
  setupAmbientField();
  updateScrollState();
})();
