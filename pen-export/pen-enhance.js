(() => {
  'use strict';

  const WA_URL = 'https://wa.me/6285641816519';
  const REDUCED_MOTION = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const NAV_ROUTES = [
    {
      label: 'HOME',
      links: [
        'Nav HOME',
        'Nav Link HOME',
        'Footer Link HOME',
        'Footer Nav HOME',
        'Mobile Footer Link HOME',
      ],
      targets: ['01 Hero Section', 'Tablet Hero Section', 'Mobile Hero Section'],
    },
    {
      label: 'ABOUT US',
      links: [
        'Nav ABOUT US',
        'Nav Link ABOUT',
        'Footer Link ABOUT US',
        'Footer Nav ABOUT US',
        'Mobile Footer Link ABOUT',
      ],
      targets: ['02 About Us Section', 'Tablet About Us Section', 'Mobile About Us Section'],
    },
    {
      label: 'THE CREW',
      links: [
        'Nav The Crew',
        'Nav Link CREW',
        'Footer Link THE CREW',
        'Footer Nav THE CREW',
        'Mobile Footer Link CREW',
      ],
      targets: ['04 The Crew Section', 'Tablet The Crew Section', 'Mobile The Crew Section'],
    },
    {
      label: 'BOOK NOW',
      links: [
        'Nav Book Now',
        'Nav Link BOOK',
        'Footer Link BOOK NOW',
        'Footer Nav BOOK NOW',
        'Mobile Footer Link BOOK',
      ],
      targets: ['10 Book Now Section', 'Tablet Book Now Section', 'Mobile Book Now Section'],
    },
  ];

  const BOOK_SCROLL_CTAS = ['Hero Primary CTA', 'Mobile Hero Primary CTA'];
  const BOOK_TARGETS = ['10 Book Now Section', 'Tablet Book Now Section', 'Mobile Book Now Section'];

  const WA_CTAS = [
    { name: 'WhatsApp CTA', cls: 'pen-wa-btn' },
    { name: 'Navbar WhatsApp Button', cls: 'pen-wa-btn' },
    { name: 'Mobile Nav WhatsApp Button', cls: 'pen-wa-btn' },
    { name: 'Footer WhatsApp Pill', cls: 'pen-cta' },
  ];

  const BOOKING_VARIANTS = [
    {
      submitName: 'Booking Submit CTA',
      helperName: 'Booking Helper',
      fields: [
        { name: 'Field Nama Input', key: 'nama', label: 'Nama', type: 'text', autocomplete: 'name' },
        { name: 'Field Tanggal Input', key: 'tanggal', label: 'Tanggal', type: 'text' },
        { name: 'Field Email Input', key: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
        { name: 'Field Lokasi Input', key: 'lokasi', label: 'Lokasi / Alamat', type: 'text', autocomplete: 'street-address' },
        { name: 'Field Pesan Input', key: 'pesan', label: 'Detail Proyek', type: 'textarea' },
      ],
    },
    {
      submitName: 'Book Now WhatsApp CTA',
      helperName: 'Book Now Helper',
      fields: [
        { name: 'Input Nama', key: 'nama', label: 'Nama', type: 'text', autocomplete: 'name' },
        { name: 'Input Tanggal', key: 'tanggal', label: 'Tanggal', type: 'text' },
        { name: 'Input Email', key: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
        { name: 'Input Alamat', key: 'lokasi', label: 'Alamat / Lokasi', type: 'text', autocomplete: 'street-address' },
        { name: 'Input Catatan', key: 'pesan', label: 'Detail Proyek', type: 'textarea' },
      ],
    },
    {
      submitName: 'Mobile Book Now Submit CTA',
      helperName: 'Mobile Book Now Helper',
      fields: [
        { name: 'Mobile Field Input 1', key: 'nama', label: 'Nama', type: 'text', autocomplete: 'name' },
        { name: 'Mobile Field Input 2', key: 'tanggal', label: 'Tanggal', type: 'text' },
        { name: 'Mobile Field Input 3', key: 'email', label: 'Email', type: 'email', autocomplete: 'email' },
        { name: 'Mobile Field Input 4', key: 'lokasi', label: 'Alamat / Lokasi', type: 'text', autocomplete: 'street-address' },
        { name: 'Mobile Field Input 5', key: 'pesan', label: 'Detail Proyek', type: 'textarea' },
      ],
    },
  ];

  const HERO_ENTRANCE_ORDER = [
    ['CCMM Back', 'CCMM Outline', 'Hero CCMM Back', 'Hero CCMM Outline', 'Mobile Hero CCMM Gold', 'Mobile Hero CCMM Outline'],
    ['Hero Riders', 'Hero Riders Cutout', 'Mobile Hero Riders Cutout'],
    ['Hero Subtitle Pill', 'Hero Subtitle', 'Mobile Hero Subtitle', 'Mobile Hero Capabilities'],
    ['Hero Primary CTA', 'Mobile Hero Primary CTA'],
  ];

  const PARALLAX_NAMES = ['Hero Riders', 'Hero Riders Cutout', 'Mobile Hero Riders Cutout'];

  const REVEAL_NAMES = [
    'About Team',
    'About Leader',
    'About Team Waist-Up',
    'Mobile About Team Waist-Up',
    'About Manifesto Bar',
    'About Manifesto Card',
    'Mobile About Manifesto Block',
    'Leader Bio Col',
    'Leader Bio Card',
    'Mobile Leader Director Copy Block',
    'Leader Portrait',
    'Leader Portrait Cutout',
    'Mobile Leader Director Portrait',
    'Crew 5 Photo',
    'The Crew 5 Students',
    'Mobile The Crew Team Waist-Up',
    'Designer Putra',
    'Designer Stunt',
    'Designer Portrait Cutout',
    'Mobile Designer Portrait',
    'Designer Bio',
    'Designer Bio Card',
    'Mobile Designer Copy Block',
    'Creator Camel',
    'Creator Rafa',
    'Content Creator Portrait Cutout',
    'Mobile Content Creator Portrait',
    'Creator Bio',
    'Content Creator Bio Card',
    'Mobile Content Creator Copy Block',
    'Drone Bima',
    'Aerial Drone Portrait Cutout',
    'Mobile Aerial Drone Portrait',
    'Drone Bio',
    'Aerial Drone Bio Card',
    'Mobile Aerial Drone Copy Block',
    'Talent Yusuf',
    'Talent BW Portrait',
    'Talent & Commander Portrait Cutout',
    'Mobile Talent & Commander Portrait',
    'Talent Bio',
    'Talent & Commander Bio Card',
    'Mobile Talent & Commander Copy Block',
    'IT Hasan',
    'IT Helmet',
    'IT Solution Portrait Cutout',
    'Mobile IT Solution Portrait',
    'IT Bio',
    'IT Solution Bio Card',
    'Mobile IT Solution Copy Block',
    'Booking Card',
    'Book Now Elevated Card',
    'Mobile Book Now Card',
    'Thanks Team',
    'Thanks Leader',
    'Footer Thanks Team',
    'Mobile Thanks Team Cutout',
  ];

  const byName = (name) => document.querySelector(`[data-pencil-name="${CSS.escape(name)}"]`);

  const findFirst = (names) => {
    for (const name of names) {
      const el = byName(name);
      if (el) return el;
    }
    return null;
  };

  const scrollToElement = (target) => {
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({
      top: Math.max(0, Math.round(top)),
      behavior: REDUCED_MOTION ? 'auto' : 'smooth',
    });
  };

  let syncScale = () => {};

  const setupScaling = () => {
    const root = document.querySelector('[data-pencil-name^="CCMM Landing Page"]');
    if (!root || !root.parentNode) return null;

    const shell = document.createElement('div');
    shell.className = 'pen-scale-shell';
    root.parentNode.insertBefore(shell, root);
    shell.appendChild(root);

    const baseW = parseFloat(root.style.width) || 1920;

    const updateScale = () => {
      const vw = document.documentElement.clientWidth || window.innerWidth;
      const scale = vw / baseW;
      root.style.transformOrigin = 'top left';
      root.style.transform = `scale(${scale})`;
      shell.style.height = `${Math.ceil(root.scrollHeight * scale)}px`;
    };

    syncScale = updateScale;
    updateScale();
    window.addEventListener('resize', updateScale, { passive: true });
    window.addEventListener('load', updateScale, { passive: true });

    if (typeof ResizeObserver === 'function') {
      new ResizeObserver(updateScale).observe(root);
    }

    return root;
  };

  const setupProgressAndParallax = () => {
    const bar = document.createElement('div');
    bar.className = 'pen-scroll-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    const parallaxEl = REDUCED_MOTION ? null : findFirst(PARALLAX_NAMES);
    let ticking = false;

    const update = () => {
      ticking = false;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const progress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      bar.style.transform = `scaleX(${progress})`;

      if (parallaxEl) {
        const offset = Math.min(72, Math.max(0, window.scrollY * 0.14));
        parallaxEl.style.translate = `0 ${offset.toFixed(1)}px`;
      }
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
  };

  const setupHeroAndFloats = () => {
    const floatingIcons = document.querySelectorAll(
      '[data-pencil-name="Hero Ps"], [data-pencil-name="Hero CapCut"], [data-pencil-name="Hero CorelDraw"], [data-pencil-name="Hero Antigravity"], [data-pencil-name="Hero DJI"], [data-pencil-name="Hero Badge Ps"], [data-pencil-name="Hero Badge CapCut"], [data-pencil-name="Hero Badge DJI"], [data-pencil-name*="Icon "]'
    );

    floatingIcons.forEach((el, idx) => {
      el.style.setProperty('--pen-float-delay', `${-((idx * 0.55) % 4).toFixed(2)}s`);
    });

    if (REDUCED_MOTION) return;

    HERO_ENTRANCE_ORDER.forEach((group, step) => {
      group.forEach((name) => {
        const el = byName(name);
        if (!el) return;
        el.classList.add('pen-hero-enter');
        el.style.setProperty('--pen-enter-delay', `${step * 120}ms`);
      });
    });
  };

  const setupScrollReveal = () => {
    const targets = [];
    for (const name of REVEAL_NAMES) {
      const el = byName(name);
      if (el) targets.push(el);
    }

    if (targets.length === 0 || REDUCED_MOTION || typeof IntersectionObserver !== 'function') {
      return;
    }

    targets.forEach((el) => el.classList.add('pen-reveal'));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('pen-revealed');
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  };

  const makeInteractive = (el, className, handler) => {
    if (!el) return;
    el.classList.add(className);
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.addEventListener('click', handler);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handler();
      }
    });
  };

  const setupInteractions = () => {
    for (const route of NAV_ROUTES) {
      const target = findFirst(route.targets);
      if (!target) continue;
      for (const linkName of route.links) {
        const el = byName(linkName);
        if (el) {
          makeInteractive(el, 'pen-nav-link', () => scrollToElement(target));
        }
      }
    }

    const bookTarget = findFirst(BOOK_TARGETS);
    for (const ctaName of BOOK_SCROLL_CTAS) {
      const el = byName(ctaName);
      if (el && bookTarget) {
        makeInteractive(el, 'pen-cta', () => scrollToElement(bookTarget));
      }
    }

    const openWhatsApp = () => window.open(WA_URL, '_blank', 'noopener,noreferrer');
    for (const { name, cls } of WA_CTAS) {
      const el = byName(name);
      if (el) {
        makeInteractive(el, cls, openWhatsApp);
      }
    }

    const mobileMenuBtn = byName('Mobile Nav Menu Button');
    if (mobileMenuBtn) {
      const drawer = document.createElement('nav');
      drawer.className = 'pen-mobile-drawer';
      drawer.setAttribute('aria-label', 'Mobile navigation');

      for (const route of NAV_ROUTES) {
        const target = findFirst(route.targets);
        if (!target) continue;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.textContent = route.label;
        btn.addEventListener('click', () => {
          drawer.classList.remove('open');
          scrollToElement(target);
        });
        drawer.appendChild(btn);
      }

      document.body.appendChild(drawer);
      makeInteractive(mobileMenuBtn, 'pen-wa-btn', () => drawer.classList.toggle('open'));

      document.addEventListener('click', (e) => {
        if (!drawer.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
          drawer.classList.remove('open');
        }
      });
    }
  };

  const setupBookingForm = () => {
    const variant = BOOKING_VARIANTS.find((v) => byName(v.submitName));
    if (!variant) return;

    const submitBtn = byName(variant.submitName);
    const helperEl = byName(variant.helperName);
    if (helperEl) {
      helperEl.textContent = 'Isi detail proyek Anda dan kirim langsung ke WhatsApp tim CCMM.';
    }

    const statusEl = document.createElement('div');
    statusEl.className = 'pen-booking-status';
    statusEl.setAttribute('role', 'status');
    statusEl.setAttribute('aria-live', 'polite');
    statusEl.hidden = true;
    if (submitBtn && submitBtn.parentNode) {
      submitBtn.parentNode.insertBefore(statusEl, submitBtn);
    }

    const setStatus = (type, message) => {
      if (!message) {
        statusEl.hidden = true;
        statusEl.textContent = '';
        statusEl.classList.remove('is-error', 'is-ok');
      } else {
        statusEl.hidden = false;
        statusEl.textContent = message;
        statusEl.classList.toggle('is-error', type === 'error');
        statusEl.classList.toggle('is-ok', type === 'ok');
      }
      syncScale();
    };

    const entries = [];
    let handleSubmit = () => {};

    for (const field of variant.fields) {
      const box = byName(field.name);
      if (!box) continue;

      const placeholderEl = box.firstElementChild;
      const placeholderText = (placeholderEl ? placeholderEl.textContent : '')
        .replace(/\s+/g, ' ')
        .trim();
      const computed = placeholderEl ? window.getComputedStyle(placeholderEl) : null;

      box.innerHTML = '';
      box.classList.add('pen-field-box');

      const control = document.createElement(field.type === 'textarea' ? 'textarea' : 'input');
      if (field.type === 'textarea') {
        control.className = 'pen-field-control pen-field-textarea';
        control.rows = 3;
      } else {
        control.className = 'pen-field-control';
        control.type = field.type;
        if (field.autocomplete) {
          control.autocomplete = field.autocomplete;
        }
      }

      control.name = field.key;
      control.placeholder = placeholderText;
      control.required = true;
      control.setAttribute('aria-label', field.label);

      if (computed) {
        if (computed.fontSize) control.style.fontSize = computed.fontSize;
        if (computed.fontFamily) control.style.fontFamily = computed.fontFamily;
        if (computed.fontWeight) control.style.fontWeight = computed.fontWeight;
        if (computed.lineHeight && field.type !== 'textarea') {
          control.style.lineHeight = computed.lineHeight;
        }
        if (computed.color) {
          control.style.setProperty('--pen-placeholder-color', computed.color);
        }
      }

      control.addEventListener('input', () => {
        box.classList.remove('is-invalid');
        if (statusEl.classList.contains('is-error')) {
          setStatus(null, '');
        }
      });

      if (field.type !== 'textarea') {
        control.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            handleSubmit();
          }
        });
      }

      box.addEventListener('click', (e) => {
        if (e.target === box) control.focus();
      });

      box.appendChild(control);
      entries.push({ field, box, control });
    }

    handleSubmit = () => {
      const values = {};
      let firstInvalid = null;
      let emailFormatOnlyError = false;
      let missingCount = 0;

      for (const entry of entries) {
        const val = entry.control.value.trim();
        values[entry.field.key] = val;

        let valid = val.length > 0;
        if (!valid) {
          missingCount += 1;
        } else if (entry.field.type === 'email') {
          const atIdx = val.indexOf('@');
          const dotIdx = val.lastIndexOf('.');
          valid = atIdx > 0 && dotIdx > atIdx + 1 && dotIdx < val.length - 1 && !/\s/.test(val);
          if (!valid) {
            emailFormatOnlyError = true;
          }
        }

        entry.box.classList.toggle('is-invalid', !valid);
        if (!valid && !firstInvalid) {
          firstInvalid = entry.control;
        }
      }

      if (firstInvalid) {
        firstInvalid.focus();
        const errMsg =
          missingCount === 0 && emailFormatOnlyError
            ? 'Format email tidak valid. Contoh: email@contoh.com'
            : 'Mohon lengkapi semua kolom yang wajib diisi terlebih dahulu.';
        setStatus('error', errMsg);
        return;
      }

      const msg = [
        'Halo tim CCMM, saya ingin booking layanan:',
        '',
        `Nama: ${values.nama || ''}`,
        `Tanggal: ${values.tanggal || ''}`,
        `Email: ${values.email || ''}`,
        `Lokasi / Alamat: ${values.lokasi || ''}`,
        `Detail Proyek: ${values.pesan || ''}`,
      ].join('\n');

      const targetUrl = `${WA_URL}?text=${encodeURIComponent(msg)}`;
      window.open(targetUrl, '_blank', 'noopener');
      setStatus('ok', 'Detail booking siap dikirim! WhatsApp terbuka di tab baru.');
    };

    if (submitBtn) {
      makeInteractive(submitBtn, 'pen-cta', handleSubmit);
    }

    syncScale();
  };

  const setupPartnerLogoLinks = () => {
    const LOGO_LINKS = [
      {
        names: ['Logo Mutu', 'Navbar Logo Mutu', 'Mobile Nav Logo Mutu', 'Footer Logo Mutu', 'Mobile Footer Logo Mutu'],
        href: 'https://smkmbandongan.sch.id/',
        label: 'SMK Muhammadiyah Bandongan',
        external: true,
      },
      {
        names: ['Logo CCMM', 'Navbar Logo CCMM', 'Mobile Nav Logo CCMM', 'Footer Logo CCMM', 'Mobile Footer Logo CCMM'],
        href: '#top',
        label: 'CCMM Home',
        external: false,
      },
      {
        names: ['Footer Logo MuktiLabs', 'Mobile Footer Logo MuktiLabs'],
        href: 'https://muktilabs.my.id/',
        label: 'MuktiLabs',
        external: true,
      },
    ];

    for (const group of LOGO_LINKS) {
      for (const name of group.names) {
        const el = byName(name);
        if (!el || !el.parentNode || el.parentNode.tagName === 'A') continue;
        const a = document.createElement('a');
        a.href = group.href;
        a.setAttribute('aria-label', group.label);
        a.style.cssText = 'display:inline-flex;flex-shrink:0;text-decoration:none;cursor:pointer;transition:transform 0.2s ease,opacity 0.2s ease;';
        if (group.external) {
          a.target = '_blank';
          a.rel = 'noopener noreferrer';
        } else {
          a.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: REDUCED_MOTION ? 'auto' : 'smooth' });
          });
        }
        a.addEventListener('mouseenter', () => { a.style.opacity = '0.88'; });
        a.addEventListener('mouseleave', () => { a.style.opacity = ''; });
        el.parentNode.insertBefore(a, el);
        a.appendChild(el);
      }
    }
  };

  const init = () => {
    setupScaling();
    setupHeroAndFloats();
    setupScrollReveal();
    setupProgressAndParallax();
    setupInteractions();
    setupPartnerLogoLinks();
    setupBookingForm();
    syncScale();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
