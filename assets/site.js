/* QuNab Digital — main site behaviour: header/footer, English/Arabic, WhatsApp links, filters, pricing */
(function () {
  var C = window.QUNAB || {};
  var AR = window.QUNAB_AR || {};
  var root = document.documentElement;
  var base = root.getAttribute('data-base') || '';            // "" on root pages, "../" in sub folders
  var page = root.getAttribute('data-page') || '';

  /* ---------- language ----------
     English pages live at /, /pricing ...  Arabic pages at /ar/, /ar/pricing ...
     The page's own <html lang> decides the language. */
  var lang = (root.getAttribute('lang') || 'en').indexOf('ar') === 0 ? 'ar' : 'en';
  var onWeb = /^https?:/.test(location.protocol);
  function pageUrl(slug, l) { return (l === 'ar' ? '/ar/' : '/') + (slug === 'home' || !slug ? '' : slug); }
  window.QPageUrl = pageUrl;
  (function langRedirect() {
    if (!page || !onWeb) return;
    var q = new URLSearchParams(location.search).get('lang'), saved = null;
    if (q === 'ar' || q === 'en') { try { localStorage.setItem('qunab-lang', q); } catch (e) {} }
    try { saved = localStorage.getItem('qunab-lang'); } catch (e) {}
    var want = q || null;
    // Only English pages auto-switch (saved choice, or an Arabic phone/browser on first visit).
    if (!want && lang === 'en') want = saved || ((navigator.language || '').toLowerCase().indexOf('ar') === 0 ? 'ar' : null);
    if (want && want !== lang) location.replace(pageUrl(page, want) + location.hash);
  })();
  function t(key, en) { return lang === 'ar' && AR[key] ? AR[key] : en; }
  window.QT = t;

  /* ---------- header & footer ---------- */
  var NAV = [
    ['home', 'nav.home', 'Home'],
    ['templates', 'nav.templates', 'Templates'],
    ['services', 'nav.services', 'Services'],
    ['pricing', 'nav.pricing', 'Pricing'],
    ['portfolio', 'nav.portfolio', 'Portfolio'],
    ['about', 'nav.about', 'About'],
    ['contact', 'nav.contact', 'Contact']
  ];
  function href(slug) { return pageUrl(slug, lang); }
  var logoSvg =
    '<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8B73E0"/><stop offset="1" stop-color="#5B43B5"/></linearGradient></defs>' +
    '<rect width="40" height="40" rx="12" fill="#17213A"/><circle cx="19" cy="19" r="9.5" fill="none" stroke="url(#lg)" stroke-width="4.2"/>' +
    '<path d="M23 23l7.5 7.5" stroke="#D6B77A" stroke-width="4.2" stroke-linecap="round"/><circle cx="30.5" cy="9.5" r="2.4" fill="#D6B77A"/></svg>';
  function logo() {
    return '<a class="logo" href="' + href('home') + '" aria-label="QuNab Digital home">' + logoSvg + '<span>QuNab<small>Digital</small></span></a>';
  }
  function waUrl(msg) {
    return 'https://wa.me/' + (C.whatsapp || '') + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }
  window.QWa = waUrl;
  var defaultMsg = function () { return t('wa.default', "Hi QuNab Digital! I'd like a free website preview for my business."); };

  function buildHeader() {
    var h = document.getElementById('site-header');
    if (!h) return;
    var links = NAV.map(function (n) {
      return '<a href="' + href(n[0]) + '"' + (page === n[0] ? ' class="active"' : '') + '>' + t(n[1], n[2]) + '</a>';
    }).join('');
    var to = lang === 'ar' ? 'en' : 'ar';
    var other = lang === 'ar' ? 'English' : '<span class="ar-font" lang="ar">العربية</span>';
    h.className = 'site-header';
    h.innerHTML =
      '<div class="wrap nav">' + logo() +
      '<nav class="nav-links" aria-label="Main">' + links + '</nav>' +
      '<div class="nav-actions">' +
      '<a class="lang-btn" href="' + pageUrl(page || 'home', to) + '" hreflang="' + to + '" data-lang-to="' + to + '" aria-label="' + (to === 'ar' ? 'Arabic' : 'English') + '">' + QIcon('globe', 17) + other + '</a>' +
      '<a class="btn btn-primary btn-sm" href="' + waUrl(defaultMsg()) + '" target="_blank" rel="noopener">' + t('cta.preview', 'Free preview') + '</a>' +
      '<button class="menu-btn" type="button" aria-label="Menu" data-menu>' + QIcon('menu', 22) + '</button>' +
      '</div></div>' +
      '<div class="mobile-nav" id="mobile-nav">' + links +
      '<a class="btn btn-wa btn-block" href="' + waUrl(defaultMsg()) + '" target="_blank" rel="noopener">' + QIcon('wa', 19) + t('cta.waUs', 'Message us on WhatsApp') + '</a></div>';
    h.querySelector('[data-menu]').addEventListener('click', function () {
      var open = document.getElementById('mobile-nav').classList.toggle('open');
      document.body.classList.toggle('nav-open', open);
    });
    window.addEventListener('scroll', function () { h.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
  }

  function buildFooter() {
    var f = document.getElementById('site-footer');
    if (!f) return;
    var social = '';
    if (C.instagram) social += '<li><a href="' + C.instagram + '" target="_blank" rel="noopener me">Instagram</a></li>';
    if (C.facebook) social += '<li><a href="' + C.facebook + '" target="_blank" rel="noopener me">Facebook</a></li>';
    f.className = 'site-footer';
    f.innerHTML =
      '<div class="wrap"><div class="foot-grid">' +
      '<div>' + logo() + '<p class="foot-tag">' + (C.tagline || '') + '</p><p style="max-width:320px;font-size:15px">' +
      t('foot.about', 'Websites for small businesses — restaurants, food trucks, salons, bakeries, contractors, coaches and shops. In English and Arabic.') + '</p></div>' +
      '<div><h4>' + t('foot.site', 'Website') + '</h4><ul>' +
      NAV.slice(0, 4).map(function (n) { return '<li><a href="' + href(n[0]) + '">' + t(n[1], n[2]) + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h4>' + t('foot.company', 'Studio') + '</h4><ul>' +
      NAV.slice(4).map(function (n) { return '<li><a href="' + href(n[0]) + '">' + t(n[1], n[2]) + '</a></li>'; }).join('') +
      '<li><a href="' + href('services') + '#email-templates">' + t('nav.emails', 'Email templates') + '</a></li>' +
      '<li><a href="' + href('privacy') + '">' + t('foot.privacy', 'Privacy policy') + '</a></li></ul></div>' +
      '<div><h4>' + t('foot.talk', 'Talk to us') + '</h4><ul>' +
      '<li><a href="' + waUrl(defaultMsg()) + '" target="_blank" rel="noopener">WhatsApp</a></li>' +
      '<li><a href="mailto:' + C.email + '">' + C.email + '</a></li>' + social +
      '<li>' + t('foot.loc', 'Jeddah, Saudi Arabia · Clients worldwide') + '</li></ul></div>' +
      '</div><div class="foot-bottom"><span>© ' + new Date().getFullYear() + ' QuNab Digital. ' + t('foot.rights', 'All rights reserved.') + '</span>' +
      '<span>' + t('foot.sample', 'Template demos use sample content and sample prices.') + '</span></div></div>';

    var wa = document.createElement('a');
    wa.className = 'wa-float';
    wa.href = waUrl(defaultMsg());
    wa.target = '_blank'; wa.rel = 'noopener';
    wa.setAttribute('aria-label', t('cta.waUs', 'Message us on WhatsApp'));
    wa.innerHTML = QIcon('wa', 28);
    document.body.appendChild(wa);
  }

  /* ---------- apply language to page ---------- */
  function applyLang() {
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (el.__en === undefined) el.__en = el.innerHTML;
      el.innerHTML = lang === 'ar' && AR[k] ? AR[k] : el.__en;
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-aria');
      if (lang === 'ar' && AR[k]) el.setAttribute('aria-label', AR[k]);
    });
    document.querySelectorAll('[data-i18n-ph]').forEach(function (el) {
      var k = el.getAttribute('data-i18n-ph');
      if (el.__enph === undefined) el.__enph = el.placeholder;
      el.placeholder = lang === 'ar' && AR[k] ? AR[k] : el.__enph;
    });
    var tk = root.getAttribute('data-title');
    if (tk) {
      if (!root.__entitle) root.__entitle = document.title;
      document.title = lang === 'ar' && AR[tk] ? AR[tk] : root.__entitle;
    }
    document.querySelectorAll('[data-wa]').forEach(function (el) {
      var msg = lang === 'ar' && el.getAttribute('data-wa-ar') ? el.getAttribute('data-wa-ar') : el.getAttribute('data-wa');
      el.href = waUrl(msg || defaultMsg());
      el.target = '_blank'; el.rel = 'noopener';
    });
    document.querySelectorAll('[data-email]').forEach(function (el) { el.href = 'mailto:' + C.email; el.textContent = C.email; });
    document.querySelectorAll('[data-wa-number]').forEach(function (el) { el.textContent = '+' + C.whatsapp; });
    // keep ?lang on template demo links so demos open in the same language as the site
    buildHeader(); buildFooter();
    QIconsHydrate();
    renderPricing(); renderPortfolio(); renderRecent(); renderTestimonials(); renderTeam();
  }

  // remember the visitor's language choice when they press the language button
  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang-to]');
    if (b) { try { localStorage.setItem('qunab-lang', b.getAttribute('data-lang-to')); } catch (err) {} }
  });

  /* ---------- pricing ---------- */
  var currency = (function () { try { return localStorage.getItem('qunab-cur'); } catch (e) { return null; } })() || (lang === 'ar' ? 'sar' : 'usd');
  function fmt(n) { return typeof n === 'number' ? n.toLocaleString('en-US') : n; }
  function renderPricing() {
    var P = C.pricing || {};
    document.querySelectorAll('[data-price]').forEach(function (el) {
      var p = P[el.getAttribute('data-price')]; if (!p) return;
      var amt = el.querySelector('.amt'), cur = el.querySelector('.cur');
      if (amt) amt.textContent = fmt(p[currency]);
      if (cur) cur.textContent = currency === 'usd' ? 'USD' : t('cur.sar', 'SAR');
    });
    function money(v) {
      if (!v) return '';
      var n = v[currency];
      if (n === 0) return t('ad.free', 'Free');
      return currency === 'usd' ? '$' + fmt(n) : fmt(n) + ' ' + t('cur.sar', 'SAR');
    }
    document.querySelectorAll('[data-days]').forEach(function (el) {
      var p = P[el.getAttribute('data-days')];
      el.textContent = p && p.days ? t('pr.live', 'Live in {d} days').replace('{d}', p.days) : '';
    });
    document.querySelectorAll('[data-faq-days]').forEach(function (el) {
      var d = function (k) { return (P[k] && P[k].days) || ''; };
      el.textContent = t('faq.a2', 'The free preview usually comes within a day or two. After we get your menu or services, photos and logo: Starter is live in {s} days, Business in {b} days and Pro in {p} days.').replace('{s}', d('starter')).replace('{b}', d('business')).replace('{p}', d('pro'));
    });
    var CP = C.carePlans || {};
    document.querySelectorAll('[data-cp]').forEach(function (el) {
      var k = el.getAttribute('data-cp').split('.');
      el.textContent = money((CP[k[0]] || {})[k[1]]);
    });
    var al = document.getElementById('addon-list');
    if (al) al.innerHTML = (C.addons || []).map(function (a) {
      var ar = lang === 'ar', note = ar ? (a.noteAr || a.note) : a.note;
      return '<li><span>' + esc(ar ? (a.nameAr || a.name) : a.name) + (note ? '<small>' + esc(note) + '</small>' : '') + '</span><b' + (a.usd === 0 ? ' class="free"' : '') + '>' + money(a) + '</b></li>';
    }).join('');
    document.querySelectorAll('.cur-toggle button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-cur') === currency); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.cur-toggle button'); if (!b) return;
    currency = b.getAttribute('data-cur');
    try { localStorage.setItem('qunab-cur', currency); } catch (err) {}
    renderPricing();
  });

  /* ---------- portfolio (from config) ---------- */
  function esc(x) { return String(x == null ? '' : x).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function pfCard(p, i) {
    var ar = lang === 'ar';
    var top = p.image ? '<span class="pf-img"><img src="' + base + p.image + '" alt="' + esc(p.title) + ' website" loading="lazy"></span>'
                      : '<div class="ic-box">' + QIcon(p.icon || 'layout', 24) + '</div>';
    var btn = p.link
      ? '<span class="btn btn-ghost btn-sm pf-btn">' + t('pf.visit', 'Visit website') + QIcon('arrow', 16, 'flip') + '</span>'
      : '<span class="btn btn-ghost btn-sm pf-btn">' + QIcon('eye', 16) + t('pf.view', 'View screenshot') + '</span>';
    var open = p.link ? '<a class="card pf has-img pf-link" href="' + p.link + '" target="_blank" rel="noopener">'
                      : '<a class="card pf has-img pf-link" href="#" data-pf="' + i + '">';
    return open + top +
      '<span class="kind">' + esc(ar ? p.kindAr || p.kind : p.kind) + '</span><h3>' + esc(ar ? p.titleAr || p.title : p.title) + '</h3>' +
      '<p>' + esc(ar ? p.textAr || p.text : p.text) + '</p><div class="tags">' + (p.tags || []).map(function (x) { return '<span class="tag">' + esc(x) + '</span>'; }).join('') + '</div>' +
      btn + '</a>';
  }
  function renderPortfolio() {
    var box = document.getElementById('portfolio-list'); if (!box) return;
    var items = (C.portfolio || []).filter(function (p) { return p.show; });
    box.innerHTML = items.map(pfCard).join('');
    box.onclick = function (e) {
      var a = e.target.closest('[data-pf]'); if (!a) return;
      e.preventDefault();
      var p = items[+a.getAttribute('data-pf')];
      var lb = document.createElement('div'); lb.className = 'lightbox';
      lb.innerHTML = '<div class="lb-in"><button class="lb-x" aria-label="Close">' + QIcon('x', 20) + '</button><img src="' + base + p.image + '" alt=""><p>' + esc(lang === 'ar' ? (p.titleAr || p.title) : p.title) + ' · ' + t('pf.soon', 'Live link coming soon') + '</p></div>';
      lb.addEventListener('click', function (ev) { if (ev.target === lb || ev.target.closest('.lb-x')) lb.remove(); });
      document.body.appendChild(lb);
    };
  }

  /* ---------- home: recent work (only real, live websites from config) ---------- */
  function renderRecent() {
    var box = document.getElementById('recent-list'); if (!box) return;
    var items = (C.portfolio || []).filter(function (p) { return p.show && p.link; }).slice(0, 3);
    var sec = box.closest('section');
    if (!items.length) { if (sec) sec.hidden = true; return; }
    box.className = 'grid ' + (items.length === 3 ? 'g-3' : 'g-2') + ' recent-grid';
    box.innerHTML = items.map(pfCard).join('');
  }

  /* ---------- home: testimonials (REAL quotes only, from config) ---------- */
  function renderTestimonials() {
    var box = document.getElementById('testimonial-list'); if (!box) return;
    var sec = box.closest('section');
    var items = (C.testimonials || []).filter(function (x) { return x && x.show !== false && (x.quote || x.quoteAr); });
    if (!items.length) { if (sec) sec.hidden = true; return; }
    if (sec) sec.hidden = false;
    box.className = 'grid ' + (items.length >= 3 ? 'g-3' : items.length === 2 ? 'g-2' : 'g-1') + ' quotes';
    box.innerHTML = items.map(function (x) {
      var q = lang === 'ar' ? (x.quoteAr || x.quote) : (x.quote || x.quoteAr);
      return '<figure class="card quote"><blockquote>“' + esc(q) + '”</blockquote><figcaption><b>' + esc(x.name) + '</b>' +
        (x.business ? '<span>' + esc(x.business) + '</span>' : '') + '</figcaption></figure>';
    }).join('');
  }

  /* ---------- team names (optional) ---------- */
  function renderTeam() {
    var tm = C.team || {};
    document.querySelectorAll('[data-team]').forEach(function (el) {
      var n = tm[el.getAttribute('data-team')];
      el.style.display = n ? '' : 'none';
      if (n) el.textContent = n;
    });
  }

  /* ---------- template filters ---------- */
  document.addEventListener('click', function (e) {
    var f = e.target.closest('.filter'); if (!f) return;
    var cat = f.getAttribute('data-filter');
    document.querySelectorAll('.filter').forEach(function (x) { x.classList.toggle('active', x === f); });
    document.querySelectorAll('[data-cat]').forEach(function (c) {
      c.classList.toggle('hide', cat !== 'all' && c.getAttribute('data-cat').split(' ').indexOf(cat) < 0);
    });
  });

  /* ---------- home "try it" mini demo ---------- */
  function initTryBand() {
    var input = document.getElementById('try-name'); if (!input) return;
    var out = document.getElementById('try-out'), site = document.querySelector('.mini-site'), go = document.getElementById('try-go');
    var color = '#C2410C';
    function upd() {
      var n = input.value.trim() || 'Your Business';
      out.textContent = n;
      go.href = '/templates/food-truck/?name=' + encodeURIComponent(n) + '&p=' + encodeURIComponent(color) + '&try=1';
    }
    input.addEventListener('input', upd);
    document.querySelectorAll('.swatch').forEach(function (s) {
      s.addEventListener('click', function () {
        color = s.getAttribute('data-c');
        site.style.setProperty('--ms', color);
        document.querySelectorAll('.swatch').forEach(function (x) { x.classList.toggle('on', x === s); });
        upd();
      });
    });
    upd();
  }

  /* ---------- contact form -> WhatsApp ---------- */
  function initForm() {
    var f = document.getElementById('contact-form'); if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = new FormData(f), lines = [t('form.msgHead', 'Hi QuNab Digital! I would like a website.')];
      [['name', 'Name'], ['business', 'Business'], ['type', 'Type'], ['city', 'City'], ['message', 'Message']].forEach(function (k) {
        var v = (d.get(k[0]) || '').toString().trim();
        if (v) lines.push(k[1] + ': ' + v);
      });
      if (window.QTrack) window.QTrack('whatsapp_click', { button: 'contact_form' });
      window.open(waUrl(lines.join('\n')), '_blank', 'noopener');
    });
  }

  /* ---------- reveal on scroll ----------
     Fades items up as they come into view (once). Items that appear together
     get a small 80ms stagger. After the animation the class is removed so
     hover effects stay quick. */
  function initReveal() {
    var els = [].slice.call(document.querySelectorAll('.reveal'));
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    function done(el) { el.classList.remove('reveal', 'in'); el.style.transitionDelay = ''; }
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(done); return; }
    var io = new IntersectionObserver(function (en) {
      var batch = en.filter(function (x) { return x.isIntersecting; });
      batch.forEach(function (x, i) {
        var el = x.target;
        el.style.transitionDelay = Math.min(i, 6) * 80 + 'ms';
        el.classList.add('in');
        io.unobserve(el);
        var end = function (ev) { if (ev.target === el && ev.propertyName === 'transform') { el.removeEventListener('transitionend', end); done(el); } };
        el.addEventListener('transitionend', end);
        setTimeout(function () { done(el); }, 1600 + Math.min(i, 6) * 80);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  applyLang();
  initTryBand();
  initForm();
  initReveal();
})();
