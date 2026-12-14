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
  var logoBase = (function(){ var sc=document.querySelector('script[src*="site.js"]'); return sc ? sc.getAttribute('src').replace(/site\.js.*$/, '') : '/assets/'; })();
  var logoSvg = '<img class="logo-mark" src="' + logoBase + 'logo-mark.png" width="38" height="38" alt="" aria-hidden="true">';
  function logo() {
    return '<a class="logo" href="' + href('home') + '" aria-label="QuNab Digital home">' + logoSvg + '<span>QuNab<small>Digital</small></span></a>';
  }
  function waUrl(msg) {
    return 'https://wa.me/' + (C.whatsapp || '') + (msg ? '?text=' + encodeURIComponent(msg) : '');
  }
  window.QWa = waUrl;
  // Instagram: config may hold a username ("qunabdigital", "@qunabdigital") or a profile link.
  var igUser = (function (v) {
    v = String(v || '').trim();
    var m = v.match(/instagram\.com\/([A-Za-z0-9._]+)/i) || v.match(/^@?([A-Za-z0-9._]+)\/?$/);
    return m ? m[1] : '';
  })(C.instagram);
  // All Instagram buttons and links open the profile page.
  var igDm = igUser ? 'https://instagram.com/' + igUser : '';
  var igProfile = igDm;
  function igBtn(size) {
    return '<a class="btn btn-ig btn-block" href="' + igDm + '" target="_blank" rel="noopener" data-track-ig="menu">' + QIcon('ig', size || 19) + t('cta.igUs', 'Message us on Instagram') + '</a>';
  }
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
      '<a class="btn btn-wa btn-block" href="' + waUrl(defaultMsg()) + '" target="_blank" rel="noopener">' + QIcon('wa', 19) + t('cta.waUs', 'Message us on WhatsApp') + '</a>' +
      (igUser ? igBtn(19) : '') + '</div>';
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
    if (igUser) social += '<li><a href="' + igDm + '" target="_blank" rel="noopener" data-track-ig="footer">Instagram <span dir="ltr">@' + igUser + '</span></a></li>';
    if (C.facebook) social += '<li><a href="' + C.facebook + '" target="_blank" rel="noopener me">Facebook</a></li>';
    f.className = 'site-footer';
    f.innerHTML =
      '<div class="wrap"><div class="foot-grid">' +
      '<div>' + logo() + '<p class="foot-tag">' + (C.tagline || '') + '</p><p style="max-width:320px;font-size:15px">' +
      t('foot.about', 'Websites for any business or creative — restaurants, salons, shops, contractors, coaches, artists and more. In English and Arabic.') + '</p></div>' +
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

    var oldIg = document.querySelector('.ig-float'); if (oldIg) oldIg.remove();
    if (igUser) {
      var ig = document.createElement('a');
      ig.className = 'ig-float';
      ig.href = igDm;
      ig.target = '_blank'; ig.rel = 'noopener';
      ig.setAttribute('data-track-ig', 'float');
      ig.setAttribute('aria-label', t('cta.igUs', 'Message us on Instagram'));
      ig.innerHTML = QIcon('ig', 22);
      document.body.appendChild(ig);
      document.body.classList.add('has-ig');
    }

    // Phones: slide the floating buttons away while scrolling down through the
    // page, so they never sit on top of cards and pictures; they come back when
    // scrolling up, near the top and at the end of the page.
    var lastY = scrollY, mq = window.matchMedia('(max-width:640px)');
    window.addEventListener('scroll', function () {
      var y = scrollY, nearEnd = y + innerHeight > document.documentElement.scrollHeight - 160;
      var hide = mq.matches && y > 240 && y > lastY + 2 && !nearEnd;
      if (hide || y < lastY - 2 || y <= 240 || nearEnd) document.body.classList.toggle('float-away', hide);
      lastY = y;
    }, { passive: true });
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
    // Instagram blocks on the page (contact page): hidden until a username is set in config.js
    document.querySelectorAll('[data-ig]').forEach(function (el) {
      el.hidden = !igUser;
      if (igUser && el.tagName === 'A') { el.href = igDm; el.target = '_blank'; el.rel = 'noopener'; }
    });
    document.querySelectorAll('[data-ig-handle]').forEach(function (el) {
      el.innerHTML = igUser ? '<a href="' + igProfile + '" target="_blank" rel="noopener">@' + igUser + '</a>' : '';
    });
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
      var shots = items.filter(function (x) { return x.image; });
      openLightbox(shots.map(function (x) { var nm = lang === 'ar' ? (x.titleAr || x.title) : x.title; return { src: base + x.image, cap: nm + (x.link ? '' : ' · ' + t('pf.soon', 'Live link coming soon')) }; }), shots.indexOf(p));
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
    var line = site.querySelector('.ms-top span');
    var ar = lang === 'ar';
    /* sample names only: [template, EN name, AR name, EN line, AR line, colour] */
    var EX = [
      ['salon', 'Bloom Beauty Studio', 'استوديو بلوم للتجميل', 'Beauty salon · Book on WhatsApp', 'صالون تجميل · احجز عبر واتساب', '#BE185D'],
      ['contractor', 'Prime Build Contracting', 'برايم للمقاولات', 'Building & repairs · Free quote', 'بناء وصيانة · عرض سعر مجاني', '#D97706'],
      ['shop', 'Noor Calligraphy', 'نور للخط العربي', 'Handmade art · Order online', 'فن يدوي · اطلب أونلاين', '#4F46E5'],
      ['bakery', 'Golden Crumb Bakery', 'مخبز الكرمة الذهبية', 'Home bakery · Order on WhatsApp', 'مخبز منزلي · اطلب عبر واتساب', '#B45309'],
      ['coach', 'Bright Minds Academy', 'أكاديمية العقول المشرقة', 'Classes & tutoring · Book a free call', 'دروس وتدريب · احجز مكالمة مجانية', '#0F766E'],
      ['food-truck', 'Olive Grill House', 'مشويات الزيتون', 'Fresh food · Call to order', 'أكل طازج · اتصل للطلب', '#C2410C']
    ];
    var i = 0, picked = null, timer = null;
    var eg = ar ? 'مثال: ' : 'e.g. ';
    function upd() {
      var x = EX[i];
      var n = input.value.trim() || (ar ? 'اسم نشاطك' : 'Your Business');
      out.textContent = n;
      line.textContent = ar ? x[4] : x[3];
      var color = picked || x[5];
      site.style.setProperty('--ms', color);
      var typed = input.value.trim();
      go.href = '/templates/' + x[0] + '/?' + (typed ? 'name=' + encodeURIComponent(typed) + '&' : '') + 'p=' + encodeURIComponent(color) + '&try=1';
    }
    function show(k) { i = k; input.placeholder = eg + (ar ? EX[i][2] : EX[i][1]); upd(); }
    function stop() { clearInterval(timer); timer = null; }
    input.addEventListener('input', function () { stop(); upd(); });
    input.addEventListener('focus', stop);
    document.querySelectorAll('.swatch').forEach(function (s) {
      s.addEventListener('click', function () {
        picked = s.getAttribute('data-c');
        document.querySelectorAll('.swatch').forEach(function (x) { x.classList.toggle('on', x === s); });
        upd();
      });
    });
    show(0);
    var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) timer = setInterval(function () { if (!input.value) show((i + 1) % EX.length); }, 3000);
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
        el.style.transitionDelay = Math.min(i, 6) * 90 + 'ms';
        el.classList.add('in');
        io.unobserve(el);
        var end = function (ev) { if (ev.target === el && ev.propertyName === 'transform') { el.removeEventListener('transitionend', end); done(el); } };
        el.addEventListener('transitionend', end);
        setTimeout(function () { done(el); }, 1600 + Math.min(i, 6) * 90);
      });
    }, { threshold: 0.25 });
    els.forEach(function (e) { io.observe(e); });
  }

  var REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- hero: text drifts up and fades a little on scroll ---------- */
  function initHeroParallax() {
    var hc = document.querySelector('.hero-copy');
    if (!hc || REDUCE) return;
    var ticking = false;
    function draw() {
      ticking = false;
      var y = window.scrollY || 0, h = window.innerHeight || 800;
      if (y > h * 1.2) return;
      var k = Math.min(y / h, 1);
      hc.style.transform = 'translate3d(0,' + (y * 0.18).toFixed(1) + 'px,0)';
      hc.style.opacity = (1 - k * 0.6).toFixed(3);
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
  }

  /* ---------- hero phone: a different sample website every few seconds ---------- */
  function initHeroPhone() {
    var box = document.getElementById('heroPhone');
    if (!box) return;
    var ar = lang === 'ar';
    /* [type, English name, Arabic name, primary, accent, dark] — sample businesses, not real clients */
    var S = [
      ['restaurant', 'Olive & Thyme', 'زيتون وزعتر', '#3F6212', '#E9C46A', '#1A2E05'],
      ['salon', 'Velvet Rose', 'فيلفت روز', '#BE185D', '#F4C9A8', '#2A1622'],
      ['clinic', 'CarePlus Clinic', 'عيادة كير بلس', '#0E7490', '#7DD3FC', '#0B2530'],
      ['bakery', 'Sugar & Saffron', 'سكر وزعفران', '#B45309', '#F9C784', '#3B2418'],
      ['artist', 'Ink & Gold', 'حبر وذهب', '#A16207', '#FDE68A', '#1C1917'],
      ['contractor', 'Pro Build Works', 'برو بيلد', '#D97706', '#FCD34D', '#0F172A'],
      ['coach', 'Bright Path Learning', 'طريق النور للتعليم', '#0F766E', '#F2C14E', '#13293D'],
      ['shop', 'Noor Boutique', 'بوتيك نور', '#4F46E5', '#D6B77A', '#1E1B2E'],
      ['food', 'Smoky Tandoor', 'سموكي تندور', '#DC2626', '#FBBF24', '#1C1917']
    ];
    function url(x) {
      return '/preview/hero/?t=' + x[0] + '&n=' + encodeURIComponent(ar ? x[2] : x[1]) + '&l=' + (ar ? 'ar' : 'en') +
        '&p=' + encodeURIComponent(x[3]) + '&a=' + encodeURIComponent(x[4]) + '&d=' + encodeURIComponent(x[5]) + '&embed=1';
    }
    function light(h) { /* very light tint of the main colour, same as the templates use */
      var n = parseInt(h.slice(1), 16), r = n >> 16, g = n >> 8 & 255, b = n & 255, k = .93;
      return 'rgb(' + Math.round(r + (255 - r) * k) + ',' + Math.round(g + (255 - g) * k) + ',' + Math.round(b + (255 - b) * k) + ')';
    }
    var sw = document.getElementById('heroSw');
    function swatch(x) { if (!sw) return; var c = [x[3], x[4], x[5], light(x[3])]; [].forEach.call(sw.children, function (el, i) { el.style.background = c[i]; }); }
    var title = t('hero.phoneT', 'Sample website');
    var cur = box.querySelector('iframe'), idx = 0;
    cur.title = title; cur.src = url(S[0]); swatch(S[0]);
    if (REDUCE) return;
    var MS = window.innerWidth < 700 ? 5500 : 4500, timer = null, busy = false, visible = true;
    function next() {
      if (busy) return;
      if (!visible || document.hidden) { timer = setTimeout(next, 1000); return; }
      busy = true;
      var i = (idx + 1) % S.length, f = document.createElement('iframe');
      f.title = title; f.tabIndex = -1; f.setAttribute('aria-hidden', 'true');
      var done = false;
      function show() {
        if (done) return; done = true;
        setTimeout(function () {   /* give fonts a moment, then crossfade */
          f.classList.add('on'); swatch(S[i]);
          var old = cur; cur = f; idx = i;
          setTimeout(function () { old.remove(); busy = false; timer = setTimeout(next, MS); }, 900);
        }, 350);
      }
      f.addEventListener('load', show);
      setTimeout(show, 6000);
      f.src = url(S[i]);
      box.appendChild(f);
    }
    timer = setTimeout(next, MS);
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(box);
  }

  /* ---------- moving strip: copy the list once so the loop has no gap ---------- */
  function initMarquee() {
    [].forEach.call(document.querySelectorAll('.mq-track'), function (tr) {
      var set = tr.querySelector('.mq-set');
      if (!set || tr.children.length > 1) return;
      var c = set.cloneNode(true);
      c.setAttribute('aria-hidden', 'true');
      [].forEach.call(c.querySelectorAll('a,button'), function (a) { a.tabIndex = -1; });
      tr.appendChild(c);
    });
  }

  /* ---------- the 6 templates (used by the home gallery, portfolio panels and lightbox) ---------- */
  function tplData() {
    var tb = logoBase + 'thumbs/';
    return [
      ['food-truck', 'tpl.food', 'Food Truck & Restaurant', 'tpl.foodLong', "Bold design with menu tabs, today's location, opening hours, a \"Call to Order\" button and WhatsApp ordering."],
      ['salon', 'tpl.salon', 'Salon & Beauty', 'tpl.salonLong', 'Soft, elegant design. Services grouped by category with price and time, plus booking on WhatsApp.'],
      ['contractor', 'tpl.trade', 'Contractor & Workshop', 'tpl.tradeLong', 'Strong, trustworthy design for aluminium, glass, steel, AC, car workshops and building work. Services, projects and a free quote.'],
      ['bakery', 'tpl.bakery', 'Home Bakery', 'tpl.bakeryLong', 'Warm, sweet design for home bakers. Cakes and boxes with a cart that sends the order on WhatsApp.'],
      ['coach', 'tpl.coach', 'Coach, Tutor & Courses', 'tpl.coachLong', 'Calm, professional design for coaches, tutors and art or Quran teachers. Programs, session prices and "Book a free call".'],
      ['shop', 'tpl.shop', 'Online Shop', 'tpl.shopLong', 'Clean product catalogue with categories and a cart. Orders arrive on WhatsApp — no monthly platform fees.']
    ].map(function (r) { return { slug: r[0], name: t(r[1], r[2]), text: t(r[3], r[4]), img: tb + r[0] + '.jpg' }; });
  }

  /* ---------- portfolio: expanding template panels ----------
     One template is open and big, the others are narrow strips. Tap a strip
     to open it; tap the open picture to see it full screen. */
  function initTplPanels() {
    var root = document.getElementById('tpl-panels');
    if (!root) return;
    var T = tplData(), idx = 0;
    function esc2(x) { return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    var zoom = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg>';
    var html = '<div class="xp reveal" role="list">' + T.map(function (x, i) {
      return '<div class="xp-item' + (i === 0 ? ' open' : '') + '" role="listitem" data-i="' + i + '">' +
        '<button type="button" class="xp-pic" aria-expanded="' + (i === 0) + '" aria-label="' + esc2(x.name) + '"><img src="' + x.img + '" alt="' + esc2(x.name) + '"' + (i ? ' loading="lazy"' : '') + '>' +
        '<span class="xp-zoom">' + zoom + '</span><span class="xp-name">' + esc2(x.name) + '</span></button>' +
        '<div class="xp-body"><h3>' + esc2(x.name) + '</h3><p>' + esc2(x.text) + '</p><div class="tpl-actions">' +
        '<a class="btn btn-primary btn-sm" href="/templates/' + x.slug + '/">' + esc2(t('sc.live', 'View live')) + '</a>' +
        '<a class="btn btn-ghost btn-sm" href="/templates/' + x.slug + '/?try=1">' + esc2(t('btn.try', 'Try with your name')) + '</a></div></div></div>';
    }).join('') + '</div>';
    var fb = root.querySelector('.xp-fallback'); if (fb) fb.remove();
    root.insertAdjacentHTML('afterbegin', html);
    var items = root.querySelectorAll('.xp-item');
    root.addEventListener('click', function (e) {
      var b = e.target.closest('.xp-pic'); if (!b) return;
      var i = +b.parentNode.dataset.i;
      if (i === idx) { openLightbox(T.map(function (x) { return { src: x.img, cap: x.name }; }), i); return; }
      items[idx].classList.remove('open'); items[idx].querySelector('.xp-pic').setAttribute('aria-expanded', 'false');
      items[i].classList.add('open'); b.setAttribute('aria-expanded', 'true');
      idx = i;
      if (window.innerWidth < 760 && !REDUCE) setTimeout(function () {
        var r = items[i].getBoundingClientRect();
        if (r.top < 80 || r.bottom > innerHeight) window.scrollBy({ top: r.top - 90, behavior: 'smooth' });
      }, 420);
    });
  }

  /* ---------- numbers that count up when they come into view ---------- */
  function initCountUp() {
    var pfN = (C.portfolio || []).filter(function (p) { return p.show; }).length;
    [].forEach.call(document.querySelectorAll('[data-count-from="portfolio"]'), function (el) { el.setAttribute('data-count', pfN); el.textContent = pfN; });
    var els = [].slice.call(document.querySelectorAll('[data-count]'));
    if (!els.length || REDUCE || !('IntersectionObserver' in window)) return;
    function run(el) {
      var end = parseInt(el.getAttribute('data-count'), 10) || 0, t0 = performance.now(), dur = 1200;
      (function f(now) {
        var k = Math.min((now - t0) / dur, 1);
        el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(f);
      })(t0);
    }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { io.unobserve(x.target); run(x.target); } });
    }, { threshold: 0.6 });
    els.forEach(function (el) { el.textContent = '0'; io.observe(el); });
  }

  /* ---------- templates gallery: one big template at a time ---------- */
  function initShowcase() {
    var root = document.getElementById('showcase');
    if (!root) return;
    var T = tplData();
    function esc(x) { return String(x).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
    var MS = 3200, idx = 0, timer = null, hold = 0, rtl = document.documentElement.dir === 'rtl';
    var prevL = t('sc.prev', 'Previous template'), nextL = t('sc.next', 'Next template'), openL = t('sc.open', 'View larger');
    var arrow = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
    var html = '<div class="sc reveal" style="--sc-ms:' + MS + 'ms">' +
      '<div class="sc-stage"><button type="button" class="sc-media" aria-label="' + esc(openL) + '">' +
      T.map(function (x, i) { return '<img src="' + x.img + '" alt="' + esc(x.name) + '"' + (i ? ' loading="lazy"' : '') + (i === 0 ? ' class="on"' : '') + '>'; }).join('') +
      '<span class="sc-zoom" aria-hidden="true"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M11 8v6M8 11h6"/></svg></span></button>' +
      '<div class="sc-info sc-fade" aria-live="polite"><h3></h3><p></p><div class="tpl-actions"><a class="btn btn-primary btn-sm sc-live"></a><a class="btn btn-ghost btn-sm sc-try"></a></div></div></div>' +
      '<div><div class="sc-list" role="tablist" aria-label="' + esc(t('sc.label', 'Website templates')) + '">' +
      T.map(function (x, i) { return '<button type="button" class="sc-tab" role="tab" aria-selected="' + (i === 0) + '" tabindex="' + (i === 0 ? 0 : -1) + '" data-i="' + i + '"><img src="' + x.img + '" alt="" loading="lazy"><span><b>' + esc(x.name) + '</b><small>' + esc(x.text) + '</small></span><span class="sc-bar"></span></button>'; }).join('') +
      '</div><div class="sc-nav"><button type="button" class="sc-prev" aria-label="' + esc(prevL) + '">' + arrow + '</button><button type="button" class="sc-next" aria-label="' + esc(nextL) + '"><span style="display:inline-flex;transform:scaleX(-1)">' + arrow + '</span></button></div></div></div>';
    var fb = root.querySelector('.sc-fallback');
    if (fb) fb.remove();
    root.insertAdjacentHTML('afterbegin', html);
    var sc = root.querySelector('.sc'), imgs = sc.querySelectorAll('.sc-media img'), tabs = sc.querySelectorAll('.sc-tab'),
      info = sc.querySelector('.sc-info'), h3 = info.querySelector('h3'), p = info.querySelector('p'),
      live = info.querySelector('.sc-live'), tryB = info.querySelector('.sc-try');
    function fill(i) {
      var x = T[i];
      h3.textContent = x.name; p.textContent = x.text;
      live.href = '/templates/' + x.slug + '/'; live.textContent = t('sc.live', 'View live');
      tryB.href = '/templates/' + x.slug + '/?try=1'; tryB.textContent = t('btn.try', 'Try with your name');
    }
    function bar() {
      [].forEach.call(sc.querySelectorAll('.sc-bar'), function (b) { b.classList.remove('run'); });
      if (REDUCE || hold) return;
      var b = tabs[idx].querySelector('.sc-bar'); void b.offsetWidth; b.classList.add('run');
    }
    function go(i, focus) {
      i = (i + T.length) % T.length;
      if (i !== idx) {
        imgs[idx].classList.remove('on'); imgs[i].classList.add('on');
        tabs[idx].setAttribute('aria-selected', 'false'); tabs[idx].tabIndex = -1;
        tabs[i].setAttribute('aria-selected', 'true'); tabs[i].tabIndex = 0;
        var prev = idx; idx = i;
        if (REDUCE) fill(i);
        else { info.classList.add('out'); setTimeout(function () { if (idx === i) fill(i); info.classList.remove('out'); }, 260); }
        var list = tabs[i].parentNode;
        if (list.scrollWidth > list.clientWidth + 4) list.scrollTo({ left: tabs[i].offsetLeft - list.offsetLeft - 8, behavior: REDUCE ? 'auto' : 'smooth' });
      }
      if (focus) tabs[i].focus();
      schedule();
    }
    function schedule() {
      clearTimeout(timer); bar();
      if (REDUCE || hold) return;
      timer = setTimeout(function () { if (!hold && visible) go(idx + 1); else schedule(); }, MS);
    }
    function pause() { hold++; sc.classList.add('paused'); clearTimeout(timer); }
    function resume() { hold = Math.max(0, hold - 1); if (!hold) { sc.classList.remove('paused'); schedule(); } }
    fill(0);
    [].forEach.call(tabs, function (b) { b.addEventListener('click', function () { go(+b.dataset.i); }); });
    sc.querySelector('.sc-prev').addEventListener('click', function () { go(idx - 1); });
    sc.querySelector('.sc-next').addEventListener('click', function () { go(idx + 1); });
    sc.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
      var fwd = (e.key === 'ArrowRight') !== rtl;
      e.preventDefault(); go(idx + (fwd ? 1 : -1), e.target.classList.contains('sc-tab'));
    });
    sc.addEventListener('mouseenter', pause); sc.addEventListener('mouseleave', resume);
    sc.addEventListener('focusin', pause); sc.addEventListener('focusout', function (e) { if (!sc.contains(e.relatedTarget)) resume(); });
    /* touch: pause while touching, swipe on the big image to change */
    var sx = 0, sy = 0, touching = false;
    var stage = sc.querySelector('.sc-stage');
    sc.addEventListener('touchstart', function (e) { if (!touching) { touching = true; pause(); } sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    sc.addEventListener('touchend', function (e) {
      var c = e.changedTouches[0], dx = c.clientX - sx, dy = c.clientY - sy;
      if (stage.contains(e.target) && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { go(idx + ((dx < 0) !== rtl ? 1 : -1)); swiped = Date.now(); }
      setTimeout(function () { if (touching) { touching = false; resume(); } }, 2500);
    }, { passive: true });
    var swiped = 0, visible = true;
    if ('IntersectionObserver' in window) new IntersectionObserver(function (en) { visible = en[0].isIntersecting; }).observe(sc);
    sc.querySelector('.sc-media').addEventListener('click', function () { if (Date.now() - swiped > 500) openLightbox(T.map(function (x) { return { src: x.img, cap: x.name }; }), idx); });
    schedule();
  }

  /* ---------- lightbox gallery ----------
     openLightbox(src, caption)  or  openLightbox([{src, cap}, ...], startIndex)
     Arrows, swipe and keyboard move between pictures; "2 / 6" shows where you are. */
  function openLightbox(list, start) {
    if (typeof list === 'string') list = [{ src: list, cap: start || '' }], start = 0;
    var n = list.length, i = start || 0, last = document.activeElement, rtl = root.dir === 'rtl';
    var arrow = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6"/></svg>';
    var lb = document.createElement('div');
    lb.className = 'lb'; lb.setAttribute('role', 'dialog'); lb.setAttribute('aria-modal', 'true');
    lb.innerHTML = '<img alt=""><button type="button" class="lb-close" aria-label="' + t('sc.close', 'Close') + '">&times;</button>' +
      (n > 1 ? '<button type="button" class="lb-nav lb-prev" aria-label="' + t('lb.prev', 'Previous picture') + '">' + arrow + '</button>' +
               '<button type="button" class="lb-nav lb-next" aria-label="' + t('lb.next', 'Next picture') + '">' + arrow + '</button>' : '') +
      '<div class="lb-cap"><span class="lb-t"></span>' + (n > 1 ? '<span class="lb-n" dir="ltr"></span>' : '') + '</div>';
    var img = lb.querySelector('img'), cap = lb.querySelector('.lb-t'), cnt = lb.querySelector('.lb-n');
    function show(k, dir) {
      i = (k + n) % n;
      var x = list[i];
      if (dir && !REDUCE) { img.classList.remove('slide-l', 'slide-r'); void img.offsetWidth; img.classList.add(dir > 0 ? 'slide-l' : 'slide-r'); }
      img.src = x.src; img.alt = x.cap || ''; cap.textContent = x.cap || '';
      lb.setAttribute('aria-label', x.cap || '');
      if (cnt) cnt.textContent = (i + 1) + ' / ' + n;
      if (n > 1) { var nx = new Image(); nx.src = list[(i + 1) % n].src; }
    }
    show(i);
    document.body.appendChild(lb);
    var ov = document.body.style.overflow; document.body.style.overflow = 'hidden';
    requestAnimationFrame(function () { lb.classList.add('open'); });
    var btn = lb.querySelector('.lb-close'); btn.focus();
    var btns = [].slice.call(lb.querySelectorAll('button'));
    function close() {
      document.removeEventListener('keydown', key); document.body.style.overflow = ov;
      lb.classList.remove('open'); setTimeout(function () { lb.remove(); }, REDUCE ? 0 : 300);
      if (last && last.focus) last.focus();
    }
    function key(e) {
      if (e.key === 'Escape') close();
      else if (n > 1 && (e.key === 'ArrowRight' || e.key === 'ArrowLeft')) { var f = (e.key === 'ArrowRight') !== rtl ? 1 : -1; show(i + f, f); }
      else if (e.key === 'Tab') { e.preventDefault(); var k = btns.indexOf(document.activeElement); btns[(k + (e.shiftKey ? -1 : 1) + btns.length) % btns.length].focus(); }
    }
    document.addEventListener('keydown', key);
    lb.addEventListener('click', function (e) {
      if (e.target.closest('.lb-prev')) return show(i - 1, -1);
      if (e.target.closest('.lb-next')) return show(i + 1, 1);
      if (e.target !== img) close();
    });
    var sx = 0, sy = 0;
    lb.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
    lb.addEventListener('touchend', function (e) {
      var c = e.changedTouches[0], dx = c.clientX - sx, dy = c.clientY - sy;
      if (n > 1 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) { var f = (dx < 0) !== rtl ? 1 : -1; show(i + f, f); }
    }, { passive: true });
  }

  applyLang();
  initTryBand();
  initForm();
  initHeroPhone();
  initMarquee();
  initShowcase();
  initTplPanels();
  initCountUp();
  initHeroParallax();
  initReveal();
})();
