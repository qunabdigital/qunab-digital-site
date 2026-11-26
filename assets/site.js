/* QuNab Digital — main site behaviour: header/footer, English/Arabic, WhatsApp links, filters, pricing */
(function () {
  var C = window.QUNAB || {};
  var AR = window.QUNAB_AR || {};
  var root = document.documentElement;
  var base = root.getAttribute('data-base') || '';            // "" on root pages, "../" in sub folders
  var page = root.getAttribute('data-page') || '';

  /* ---------- language ---------- */
  function getLang() {
    var q = new URLSearchParams(location.search).get('lang');
    if (q === 'ar' || q === 'en') { try { localStorage.setItem('qunab-lang', q); } catch (e) {} return q; }
    try { var s = localStorage.getItem('qunab-lang'); if (s) return s; } catch (e) {}
    return (navigator.language || '').toLowerCase().indexOf('ar') === 0 ? 'ar' : 'en';
  }
  var lang = getLang();
  function t(key, en) { return lang === 'ar' && AR[key] ? AR[key] : en; }
  window.QT = t;

  /* ---------- header & footer ---------- */
  var NAV = [
    ['index.html', 'nav.home', 'Home', 'home'],
    ['templates.html', 'nav.templates', 'Templates', 'templates'],
    ['services.html', 'nav.services', 'Services', 'services'],
    ['pricing.html', 'nav.pricing', 'Pricing', 'pricing'],
    ['portfolio.html', 'nav.portfolio', 'Portfolio', 'portfolio'],
    ['about.html', 'nav.about', 'About', 'about'],
    ['contact.html', 'nav.contact', 'Contact', 'contact']
  ];
  var logoSvg =
    '<svg class="logo-mark" viewBox="0 0 40 40" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8B73E0"/><stop offset="1" stop-color="#5B43B5"/></linearGradient></defs>' +
    '<rect width="40" height="40" rx="12" fill="#17213A"/><circle cx="19" cy="19" r="9.5" fill="none" stroke="url(#lg)" stroke-width="4.2"/>' +
    '<path d="M23 23l7.5 7.5" stroke="#D6B77A" stroke-width="4.2" stroke-linecap="round"/><circle cx="30.5" cy="9.5" r="2.4" fill="#D6B77A"/></svg>';
  function logo() {
    return '<a class="logo" href="' + base + 'index.html" aria-label="QuNab Digital home">' + logoSvg + '<span>QuNab<small>Digital</small></span></a>';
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
      return '<a href="' + base + n[0] + '"' + (page === n[3] ? ' class="active"' : '') + '>' + t(n[1], n[2]) + '</a>';
    }).join('');
    var other = lang === 'ar' ? 'English' : '<span class="ar-font">العربية</span>';
    h.className = 'site-header';
    h.innerHTML =
      '<div class="wrap nav">' + logo() +
      '<nav class="nav-links" aria-label="Main">' + links + '</nav>' +
      '<div class="nav-actions">' +
      '<button class="lang-btn" type="button" data-lang-toggle aria-label="Change language">' + QIcon('globe', 17) + other + '</button>' +
      '<a class="btn btn-primary btn-sm" href="' + waUrl(defaultMsg()) + '" target="_blank" rel="noopener">' + t('cta.preview', 'Free preview') + '</a>' +
      '<button class="menu-btn" type="button" aria-label="Menu" data-menu>' + QIcon('menu', 22) + '</button>' +
      '</div></div>' +
      '<div class="mobile-nav" id="mobile-nav">' + links +
      '<a class="btn btn-wa btn-block" href="' + waUrl(defaultMsg()) + '" target="_blank" rel="noopener">' + QIcon('wa', 19) + t('cta.waUs', 'Message us on WhatsApp') + '</a></div>';
    h.querySelector('[data-menu]').addEventListener('click', function () {
      document.getElementById('mobile-nav').classList.toggle('open');
    });
    window.addEventListener('scroll', function () { h.classList.toggle('scrolled', scrollY > 8); }, { passive: true });
  }

  function buildFooter() {
    var f = document.getElementById('site-footer');
    if (!f) return;
    var social = '';
    if (C.instagram) social += '<li><a href="' + C.instagram + '" target="_blank" rel="noopener">Instagram</a></li>';
    if (C.facebook) social += '<li><a href="' + C.facebook + '" target="_blank" rel="noopener">Facebook</a></li>';
    f.className = 'site-footer';
    f.innerHTML =
      '<div class="wrap"><div class="foot-grid">' +
      '<div>' + logo() + '<p class="foot-tag">' + (C.tagline || '') + '</p><p style="max-width:320px;font-size:15px">' +
      t('foot.about', 'Websites for small businesses — restaurants, food trucks, salons, bakeries, contractors, coaches and shops. In English and Arabic.') + '</p></div>' +
      '<div><h4>' + t('foot.site', 'Website') + '</h4><ul>' +
      NAV.slice(0, 4).map(function (n) { return '<li><a href="' + base + n[0] + '">' + t(n[1], n[2]) + '</a></li>'; }).join('') + '</ul></div>' +
      '<div><h4>' + t('foot.company', 'Studio') + '</h4><ul>' +
      NAV.slice(4).map(function (n) { return '<li><a href="' + base + n[0] + '">' + t(n[1], n[2]) + '</a></li>'; }).join('') +
      '<li><a href="' + base + 'services.html#email-templates">' + t('nav.emails', 'Email templates') + '</a></li></ul></div>' +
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
    wa.setAttribute('aria-label', 'WhatsApp');
    wa.innerHTML = QIcon('wa', 28);
    document.body.appendChild(wa);
  }

  /* ---------- apply language to page ---------- */
  function applyLang() {
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var k = el.getAttribute('data-i18n');
      if (el.__en === undefined) el.__en = el.innerHTML;
      el.innerHTML = lang === 'ar' && AR[k] ? AR[k] : el.__en;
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
    renderPricing(); renderPortfolio(); renderTeam();
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-lang-toggle]');
    if (!b) return;
    lang = lang === 'ar' ? 'en' : 'ar';
    try { localStorage.setItem('qunab-lang', lang); } catch (err) {}
    var old = document.querySelector('.wa-float'); if (old) old.remove();
    applyLang();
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
    document.querySelectorAll('[data-care]').forEach(function (el) {
      var c = P.care || {};
      el.textContent = currency === 'usd' ? '$' + c.usd : c.sar + ' ' + t('cur.sar', 'SAR');
    });
    document.querySelectorAll('.cur-toggle button').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-cur') === currency); });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.cur-toggle button'); if (!b) return;
    currency = b.getAttribute('data-cur');
    try { localStorage.setItem('qunab-cur', currency); } catch (err) {}
    renderPricing();
  });

  /* ---------- portfolio (from config) ---------- */
  function renderPortfolio() {
    var box = document.getElementById('portfolio-list'); if (!box) return;
    var items = (C.portfolio || []).filter(function (p) { return p.show; });
    box.innerHTML = items.map(function (p, i) {
      var ar = lang === 'ar';
      var top = p.image ? '<span class="pf-img"><img src="' + base + p.image + '" alt="' + p.title + ' website" loading="lazy"></span>'
                        : '<div class="ic-box">' + QIcon(p.icon || 'layout', 24) + '</div>';
      var btn = p.link
        ? '<span class="btn btn-ghost btn-sm pf-btn">' + t('pf.visit', 'Visit website') + QIcon('arrow', 16, 'flip') + '</span>'
        : '<span class="btn btn-ghost btn-sm pf-btn">' + QIcon('eye', 16) + t('pf.view', 'View screenshot') + '</span>';
      var open = p.link ? '<a class="card pf reveal in has-img pf-link" href="' + p.link + '" target="_blank" rel="noopener">'
                        : '<a class="card pf reveal in has-img pf-link" href="#" data-pf="' + i + '">';
      return open + top +
        '<span class="kind">' + (ar ? p.kindAr || p.kind : p.kind) + '</span><h3>' + (ar ? p.titleAr || p.title : p.title) + '</h3>' +
        '<p>' + (ar ? p.textAr || p.text : p.text) + '</p><div class="tags">' + (p.tags || []).map(function (x) { return '<span class="tag">' + x + '</span>'; }).join('') + '</div>' +
        btn + '</a>';
    }).join('');
    box.onclick = function (e) {
      var a = e.target.closest('[data-pf]'); if (!a) return;
      e.preventDefault();
      var p = items[+a.getAttribute('data-pf')];
      var lb = document.createElement('div'); lb.className = 'lightbox';
      lb.innerHTML = '<div class="lb-in"><button class="lb-x" aria-label="Close">' + QIcon('x', 20) + '</button><img src="' + base + p.image + '" alt=""><p>' + (lang === 'ar' ? (p.titleAr || p.title) : p.title) + ' · ' + t('pf.soon', 'Live link coming soon') + '</p></div>';
      lb.addEventListener('click', function (ev) { if (ev.target === lb || ev.target.closest('.lb-x')) lb.remove(); });
      document.body.appendChild(lb);
    };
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
      go.href = base + 'templates/food-truck/index.html?name=' + encodeURIComponent(n) + '&p=' + encodeURIComponent(color) + '&try=1';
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
      window.open(waUrl(lines.join('\n')), '_blank', 'noopener');
    });
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var els = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) { els.forEach(function (e) { e.classList.add('in'); }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  applyLang();
  initTryBand();
  initForm();
  initReveal();
})();
