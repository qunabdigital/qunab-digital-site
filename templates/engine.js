/* =====================================================================
   QuNab template engine
   Each template / client preview has ONE <script> with window.CONFIG.
   This file turns that CONFIG into the full website.
   URL options:  ?name=..&phone=..&wa=..&p=%23hex&a=%23hex&tag=..
                 &try=1  (open "Try with your name")   &embed=1 (no ribbon / try button)
   ===================================================================== */
(function () {
  var CFG = window.CONFIG || {};
  var Q = window.QUNAB || {};
  var I = window.QIcon;
  var qs = new URLSearchParams(location.search);
  var EMBED = qs.get('embed') === '1';
  var DEMO = !!CFG.demo;

  /* ---------- labels ---------- */
  var L = {
    en: { call: 'Call now', callOrder: 'Call to Order', order: 'Order on WhatsApp', book: 'Book on WhatsApp', quote: 'Get a free quote', wa: 'WhatsApp',
      menu: 'Menu', hours: 'Opening hours', find: 'Find us', dir: 'Get directions', cart: 'Your order', total: 'Total', send: 'Send order on WhatsApp',
      empty: 'Your order is empty. Tap + to add items.', add: 'Add', view: 'View order', sample: 'Sample prices — final menu coming soon', by: 'Website by',
      areas: 'Areas we serve', hi: 'Hi', want: "I'd like to order:", bookMsg: "I'd like to book an appointment.", quoteMsg: "I'd like a free quote for:",
      infoMsg: "I found you on your website and I'd like more information.", items: 'items', reviews: 'reviews on', clear: 'Clear',
      ribbon: 'Sample website made by', ribbon2: 'Sample content & prices.', back: 'See all templates' },
    ar: { call: 'اتصل الآن', callOrder: 'اتصل للطلب', order: 'اطلب عبر واتساب', book: 'احجز عبر واتساب', quote: 'اطلب عرض سعر مجاني', wa: 'واتساب',
      menu: 'القائمة', hours: 'ساعات العمل', find: 'موقعنا', dir: 'الاتجاهات', cart: 'طلبك', total: 'المجموع', send: 'أرسل الطلب عبر واتساب',
      empty: 'طلبك فارغ. اضغط + لإضافة منتجات.', add: 'أضف', view: 'عرض الطلب', sample: 'أسعار تجريبية — القائمة النهائية قريباً', by: 'تصميم الموقع',
      areas: 'المناطق التي نخدمها', hi: 'مرحباً', want: 'أريد أن أطلب:', bookMsg: 'أريد حجز موعد.', quoteMsg: 'أريد عرض سعر مجاني لـ:',
      infoMsg: 'وجدتكم عبر موقعكم وأريد معلومات أكثر.', items: 'منتجات', reviews: 'تقييم على', clear: 'مسح',
      ribbon: 'موقع تجريبي من تصميم', ribbon2: 'المحتوى والأسعار تجريبية.', back: 'كل القوالب' }
  };
  var lang = CFG.lang === 'ar' ? 'ar' : 'en';
  var T = L[lang];
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  if (CFG.look === 'bold' || CFG.look === 'elegant') document.documentElement.classList.add('look-' + CFG.look);

  /* ---------- styles (fonts per template) ---------- */
  var STYLES = {
    bold:    { font: 'Archivo:wght@700;800;900', hf: '"Archivo"', hw: 900, ht: 'uppercase', hs: '-.01em', r: '18px' },
    elegant: { font: 'Playfair+Display:wght@600;700', hf: '"Playfair Display"', hw: 700, ht: 'none', hs: '-.01em', r: '22px' },
    strong:  { font: 'Barlow+Condensed:wght@700;800', hf: '"Barlow Condensed"', hw: 800, ht: 'uppercase', hs: '0', r: '10px' },
    warm:    { font: 'Fraunces:opsz,wght@9..144,700;9..144,800', hf: '"Fraunces"', hw: 800, ht: 'none', hs: '-.02em', r: '24px' },
    calm:    { font: 'DM+Serif+Display', hf: '"DM Serif Display"', hw: 400, ht: 'none', hs: '-.01em', r: '20px' },
    clean:   { font: 'Manrope:wght@700;800', hf: '"Manrope"', hw: 800, ht: 'none', hs: '-.03em', r: '16px' }
  };
  var S = STYLES[CFG.style] || STYLES.clean;
  var fl = document.createElement('link');
  fl.rel = 'stylesheet';
  fl.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Tajawal:wght@400;500;700;800&family=Cairo:wght@700;800&family=' + S.font + '&display=swap';
  document.head.appendChild(fl);

  /* ---------- state (CONFIG + URL overrides + Try panel) ---------- */
  var base = {
    name: CFG.name, tagline: CFG.tagline, phone: CFG.phone, whatsapp: CFG.whatsapp || Q.whatsapp,
    p: CFG.colors.primary, a: CFG.colors.accent, d: CFG.colors.dark, l: CFG.colors.light
  };
  var st = JSON.parse(JSON.stringify(base));
  if (qs.get('name')) st.name = qs.get('name');
  if (qs.get('tag')) st.tagline = qs.get('tag');
  if (qs.get('phone')) st.phone = qs.get('phone');
  if (qs.get('wa')) st.whatsapp = qs.get('wa').replace(/\D/g, '');
  else if (qs.get('phone')) st.whatsapp = qs.get('phone').replace(/\D/g, '');
  if (/^#[0-9a-f]{6}$/i.test(qs.get('p') || '')) st.p = qs.get('p');
  if (/^#[0-9a-f]{6}$/i.test(qs.get('a') || '')) st.a = qs.get('a');
  if (/^#[0-9a-f]{6}$/i.test(qs.get('d') || '')) st.d = qs.get('d');

  var activeTab = 0;
  var cart = {};   // key "tab|idx" -> qty

  /* ---------- helpers ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function tel() { return 'tel:' + String(st.phone || '').replace(/[^\d+]/g, ''); }
  function wa(msg) { return 'https://wa.me/' + String(st.whatsapp || '').replace(/\D/g, '') + (msg ? '?text=' + encodeURIComponent(msg) : ''); }
  function money(n) { var c = CFG.currency || '$'; var v = (Math.round(n * 100) / 100).toFixed(n % 1 ? 2 : 0); return CFG.currencyAfter ? v + ' ' + c : c + v; }
  function initials(n) { return (String(n || '?').trim().match(/[A-Za-z؀-ۿ0-9]/) || ['?'])[0].toUpperCase(); }
  function mix(hex, to, amt) {
    var h = hex.replace('#', ''), t = to.replace('#', '');
    var r = [0, 2, 4].map(function (i) { return Math.round(parseInt(h.substr(i, 2), 16) * (1 - amt) + parseInt(t.substr(i, 2), 16) * amt); });
    return '#' + r.map(function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
  }
  function applyTheme() {
    var r = document.documentElement.style;
    r.setProperty('--p', st.p); r.setProperty('--a', st.a); r.setProperty('--d', st.d);
    r.setProperty('--l', st.l || mix(st.p, '#ffffff', .93));
    r.setProperty('--hf', S.hf + ',system-ui,sans-serif'); r.setProperty('--hw', S.hw); r.setProperty('--ht', S.ht);
    r.setProperty('--hs', S.hs); r.setProperty('--r', S.r);
    if (lang === 'ar') { r.removeProperty('--ht'); r.setProperty('--hf', '"Cairo","Tajawal",sans-serif'); r.setProperty('--hs', '0'); }
    var mt = document.querySelector('meta[name=theme-color]'); if (mt) mt.content = st.d;
    document.title = st.name + (st.tagline ? ' — ' + st.tagline : '');
  }
  function mark() {
    if (CFG.logo) return '<span class="mono logo"><img src="' + esc(CFG.logo) + '" alt=""></span>';
    return '<span class="mono">' + (CFG.logoIcon ? I(CFG.logoIcon, 20) : esc(initials(st.name))) + '</span>';
  }
  function price(it) { return typeof it.price === 'number' ? money(it.price) : esc(it.price || ''); }
  function canAdd(it) { return CFG.cart && typeof it.price === 'number'; }
  function primaryCta(cls) {
    var k = (CFG.hero && CFG.hero.cta) || 'call';
    if (k === 'order') return '<a class="b ' + cls + '" href="#menu" data-go="menu">' + I('utensils', 19) + T.order + '</a>';
    if (k === 'book') return '<a class="b ' + cls + '" href="' + wa(T.hi + '! ' + T.bookMsg) + '" target="_blank" rel="noopener">' + I('calendar', 19) + T.book + '</a>';
    if (k === 'quote') return '<a class="b ' + cls + '" href="' + wa(T.hi + '! ' + T.quoteMsg + ' ') + '" target="_blank" rel="noopener">' + I('ruler', 19) + T.quote + '</a>';
    return '<a class="b ' + cls + '" href="' + tel() + '">' + I('phone', 19) + (CFG.callLabel || T.callOrder) + '</a>';
  }

  /* ---------- sections ---------- */
  var R = {};
  R.ribbon = function () {
    if (CFG.preview && CFG.hideRibbon) return '';
    if (CFG.preview && CFG.previewText && !EMBED) {
      return '<div class="ribbon"><span>' + esc(CFG.previewText) + '</span>' + (CFG.confirmWa ? '<a href="' + esc(CFG.confirmWa) + '" target="_blank" rel="noopener">' + I('check', 15) + ' ' + (lang === 'ar' ? 'أعجبني، لنبدأ' : 'I like it, go ahead') + '</a>' : '') + '</div>';
    }
    if (CFG.preview && !EMBED) {
      return '<div class="ribbon"><span>' + (lang === 'ar' ? 'معاينة مجانية مصممة لـ ' : 'Free website preview made for ') + '<b>' + esc(CFG.name) + '</b> ' + (lang === 'ar' ? 'من QuNab Digital. القائمة والأسعار تجريبية.' : 'by QuNab Digital. Menu & prices are samples.') + '</span></div>';
    }
    if (!DEMO || EMBED) return '';
    var home = CFG.qunabHome || '/templates';
    var homeBtn = '<a class="rb-home" href="' + (lang === 'ar' ? '/ar/' : '/') + '"><span class="rb-arr" aria-hidden="true">' + (lang === 'ar' ? '→' : '←') + '</span>' + (lang === 'ar' ? 'الرئيسية QuNab Digital' : 'QuNab Digital home') + '</a>';
    return '<div class="ribbon">' + homeBtn + '<span>' + T.ribbon + ' <b>QuNab Digital</b>. ' + T.ribbon2 + '</span><a href="' + home + '">' + T.back + '</a></div>';
  };
  R.header = function () {
    var nav = (CFG.nav || []).map(function (n) { return '<a href="#' + n[0] + '">' + esc(n[1]) + '</a>'; }).join('');
    return '<header class="hd"><div class="w"><a class="brand" href="#top">' + mark() + '<span>' + esc(st.name) + '</span></a>' +
      '<nav>' + nav + '</nav>' + (CFG.altLang ? '<a class="lsw" href="' + esc(CFG.altLang.href) + '"' + (CFG.altLang.lang === 'ar' ? ' lang="ar"' : '') + '>' + esc(CFG.altLang.label) + '</a>' : '') + '<a class="b b-p b-s call" href="' + tel() + '" aria-label="' + T.call + '">' + I('phone', 16) + '<span class="ct">' + T.call + '</span></a></div></header>';
  };
  R.hero = function () {
    var h = CFG.hero || {};
    var facts = (h.facts || []).map(function (f) { return '<span class="fact">' + I(f[0], 16) + esc(f[1]) + '</span>'; }).join('');
    if (CFG.rating && CFG.rating.value) {
      facts = '<span class="fact rate">' + I('star', 16) + CFG.rating.value + ' · ' + esc(CFG.rating.count || '') + ' ' + T.reviews + ' ' + esc(CFG.rating.source || 'Google') + '</span>' + facts;
    }
    var sec = h.secondary === 'wa'
      ? '<a class="b b-o" href="' + wa(T.hi + '! ' + T.infoMsg) + '" target="_blank" rel="noopener">' + I('wa', 19) + T.wa + '</a>'
      : '<a class="b b-o" href="#' + (h.secondaryTarget || 'menu') + '">' + esc(h.secondaryLabel || T.menu) + '</a>';
    var chips = (h.chips || []).slice(0, 2).map(function (c, i) { return '<div class="chip c' + (i + 1) + '">' + I(c[0], 17) + esc(c[1]) + '</div>'; }).join('');
    return '<section class="hero' + (CFG.heroImage ? ' has-photo' : '') + '" id="top"><div class="w"><div>' +
      (h.badge ? '<span class="badge">' + I(h.badgeIcon || 'sparkles', 15) + esc(h.badge) + '</span>' : '') +
      '<h1>' + esc(st.name) + '</h1><p class="sub">' + esc(st.tagline) + '</p>' +
      '<div class="ctas">' + primaryCta('b-p') + sec + '</div><div class="facts">' + facts + '</div></div>' +
      (CFG.heroImage ? '<div class="art photo"><img src="' + esc(CFG.heroImage) + '" alt="' + esc(st.name) + '">' + chips + '</div>' : '<div class="art"><div class="disc"></div><div class="big">' + I(CFG.heroIcon || 'sparkles', 120) + '</div>' + chips + '</div>') + '</div></section>';
  };
  R.strip = function () {
    var s = (CFG.strip || []).map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('');
    return s ? '<div class="strip" aria-hidden="true"><div class="track">' + s + s + s + s + '</div></div>' : '';
  };
  function head(o, fallback) {
    o = o || {};
    return '<div class="sh reveal">' + (o.kicker ? '<span class="k">' + esc(o.kicker) + '</span>' : '') + '<h2>' + esc(o.title || fallback) + '</h2>' + (o.text ? '<p>' + esc(o.text) + '</p>' : '') + '</div>';
  }
  R.menu = function () {
    var m = CFG.menu; if (!m) return '';
    var tabs = m.tabs.length > 1 ? '<div class="tabs" role="tablist">' + m.tabs.map(function (t, i) {
      return '<button class="tab' + (i === activeTab ? ' on' : '') + '" role="tab" data-tab="' + i + '">' + (t.icon ? I(t.icon, 17) : '') + esc(t.name) + '</button>';
    }).join('') + '</div>' : '';
    var tab = m.tabs[activeTab] || m.tabs[0];
    var list;
    if (m.layout === 'grid') {
      list = '<div class="prods">' + tab.items.map(function (it, j) {
        var key = activeTab + '|' + j;
        return '<div class="prod"><div class="pi">' + I(it.icon || tab.icon || 'bag', 64) + '</div><div class="pb">' + (it.tag ? '<span class="tagx">' + esc(it.tag) + '</span>' : '') +
          '<h3>' + esc(it.name) + '</h3>' + (it.desc ? '<p>' + esc(it.desc) + '</p>' : '') +
          '<div class="row"><span class="price">' + price(it) + '</span>' + (canAdd(it) ? '<button class="add' + (cart[key] ? ' has' : '') + '" data-add="' + key + '" aria-label="' + T.add + '">' + (cart[key] ? '<b>' + cart[key] + '</b>' : I('plus', 18)) + '</button>' : '') + '</div></div></div>';
      }).join('') + '</div>';
    } else {
      list = '<div class="items">' + tab.items.map(function (it, j) {
        var key = activeTab + '|' + j;
        return '<div class="item"><div class="thumb">' + I(it.icon || tab.icon || CFG.heroIcon, 32) + '</div><div class="it-b">' + (it.tag ? '<span class="tagx">' + esc(it.tag) + '</span>' : '') +
          '<h3>' + esc(it.name) + '</h3>' + (it.desc ? '<p>' + esc(it.desc) + '</p>' : '') + '</div><div class="it-r"><span class="price">' + price(it) + (it.unit ? '<small>' + esc(it.unit) + '</small>' : '') + '</span>' +
          (canAdd(it) ? '<button class="add' + (cart[key] ? ' has' : '') + '" data-add="' + key + '" aria-label="' + T.add + '">' + (cart[key] ? '<b>' + cart[key] + '</b>' : I('plus', 18)) + '</button>' : '') + '</div></div>';
      }).join('') + '</div>';
    }
    var note = m.sampleNote === false ? '' : '<div class="sample">' + I('sparkles', 14) + esc(m.sampleNote || T.sample) + '</div>';
    return '<section class="sec" id="menu"><div class="w">' + head(m, T.menu).replace('</div>', note + '</div>') + tabs + list + '</div></section>';
  };
  R.why = function () {
    var w = CFG.why; if (!w) return '';
    return '<section class="sec alt" id="why"><div class="w">' + head(w) + '<div class="feats">' + w.items.map(function (f) {
      return '<div class="feat reveal"><div class="fi">' + I(f[0], 22) + '</div><div><h3>' + esc(f[1]) + '</h3><p>' + esc(f[2]) + '</p></div></div>';
    }).join('') + '</div></div></section>';
  };
  R.steps = function () {
    var s = CFG.steps; if (!s) return '';
    return '<section class="sec" id="how"><div class="w">' + head(s) + '<div class="steps">' + s.items.map(function (f) {
      return '<div class="stp reveal"><h3>' + esc(f[0]) + '</h3><p>' + esc(f[1]) + '</p></div>';
    }).join('') + '</div></div></section>';
  };
  R.gallery = function () {
    var g = CFG.gallery; if (!g) return '';
    return '<section class="sec" id="gallery"><div class="w">' + head(g) + '<div class="gal">' + g.items.map(function (t) {
      if (t[2]) return '<div class="tile ph reveal"><img src="' + esc(t[2]) + '" alt="' + esc(t[1] || '') + '" loading="lazy">' + (t[1] ? '<b>' + esc(t[1]) + '</b>' : '') + '</div>';
      return '<div class="tile reveal">' + I(t[0], 56) + '<b>' + esc(t[1]) + '</b>' + (g.badge ? '<small>' + esc(g.badge) + '</small>' : '') + '</div>';
    }).join('') + '</div></div></section>';
  };
  R.about = function () {
    var a = CFG.about; if (!a) return '';
    return '<section class="sec alt" id="about"><div class="w about"><div class="reveal">' + head(a).replace('<div class="sh reveal">', '<div class="sh">') +
      (a.body ? '<p>' + esc(a.body) + '</p>' : '') + '<ul class="pts">' + (a.points || []).map(function (p) { return '<li>' + I('check', 18) + esc(p) + '</li>'; }).join('') + '</ul></div>' +
      '<div class="about-art reveal">' + I(a.icon || CFG.heroIcon, 110) + '</div></div></section>';
  };
  R.info = function () {
    var h = CFG.hours || [], loc = CFG.location || {};
    var mq = /^https:\/\//.test(loc.mapUrl || '') ? loc.mapUrl : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(loc.mapQuery || loc.address || st.name);
    return '<section class="sec alt" id="visit"><div class="w">' + head(CFG.visit || {}, T.find) + '<div class="info">' +
      (h.length ? '<div class="box reveal"><h3>' + I('clock', 20) + T.hours + '</h3><table class="hrs">' + h.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td>' + esc(r[1]) + '</td></tr>'; }).join('') + '</table>' + (CFG.hoursNote ? '<p class="sample" style="margin-top:14px">' + esc(CFG.hoursNote) + '</p>' : '') + '</div>' : '') +
      '<div class="box reveal"><h3>' + I('pin', 20) + esc(loc.label || T.find) + '</h3><p class="addr">' + esc(loc.address || '') + '</p>' + (loc.note ? '<p style="color:var(--m);margin:0 0 14px">' + esc(loc.note) + '</p>' : '') +
      (CFG.areas ? '<b style="font-size:14px">' + T.areas + '</b><div class="areas">' + CFG.areas.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</div>' : '') +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><a class="b b-p b-s" href="' + mq + '" target="_blank" rel="noopener">' + I('pin', 16) + T.dir + '</a>' + (st.phone ? '<a class="b b-o b-s" href="' + tel() + '">' + I('phone', 16) + '<span dir="ltr">' + esc(st.phone) + '</span></a>' : '') + '</div></div>' +
      '</div></div></section>';
  };
  R.cta = function () {
    var c = CFG.cta || {};
    return '<section class="sec"><div class="w"><div class="ctab reveal"><h2>' + esc(c.title || st.name) + '</h2><p>' + esc(c.text || '') + '</p><div class="row">' +
      primaryCta('b-w') + '<a class="b b-wa" href="' + wa(T.hi + '! ' + T.infoMsg) + '" target="_blank" rel="noopener">' + I('wa', 19) + T.wa + '</a></div></div></div></section>';
  };
  R.footer = function () {
    var home = CFG.qunabSite || ('https://' + (Q.domain || 'qunabdigital.com'));
    return '<footer class="ft"><div class="w"><span class="brand">' + mark() + '<span>' + esc(st.name) + '</span></span>' +
      '<span>' + esc(st.tagline) + '</span><span dir="ltr">' + esc(st.phone) + '</span>' +
      (CFG.footerNote ? '<span style="opacity:.7;font-size:12.5px">' + esc(CFG.footerNote) + '</span>' : '') +
      '<a class="by" href="' + home + '" target="_blank" rel="noopener">' + T.by + ' <b>QuNab Digital</b></a></div></footer>';
  };
  R.bar = function () {
    var n = cartCount();
    var right = CFG.cart
      ? '<button class="b b-p" data-open-cart>' + I('cart', 19) + (n ? T.view + ' <span class="cnt">' + n + '</span>' : T.order) + '</button>'
      : '<a class="b b-wa" href="' + wa(T.hi + '! ' + ((CFG.hero && CFG.hero.cta === 'book') ? T.bookMsg : (CFG.hero && CFG.hero.cta === 'quote') ? T.quoteMsg + ' ' : T.infoMsg)) + '" target="_blank" rel="noopener">' + I('wa', 19) + T.wa + '</a>';
    return '<div class="bar"><a class="b b-o" style="color:var(--d)" href="' + tel() + '">' + I('phone', 19) + T.call + '</a>' + right + '</div>';
  };

  /* ---------- cart ---------- */
  function cartItems() {
    var out = [];
    Object.keys(cart).forEach(function (k) {
      if (!cart[k]) return;
      var p = k.split('|'), it = CFG.menu.tabs[+p[0]].items[+p[1]];
      out.push({ k: k, it: it, q: cart[k] });
    });
    return out;
  }
  function cartCount() { return cartItems().reduce(function (s, x) { return s + x.q; }, 0); }
  function cartTotal() { return cartItems().reduce(function (s, x) { return s + x.q * (+x.it.price || 0); }, 0); }
  function renderCart() {
    var list = document.getElementById('dl'), items = cartItems();
    list.innerHTML = items.length ? items.map(function (x) {
      return '<div class="ci"><span class="n">' + esc(x.it.name) + '<small>' + money(+x.it.price) + '</small></span><div class="qty"><button data-dec="' + x.k + '" aria-label="-">' + I('minus', 16) + '</button><b>' + x.q + '</b><button data-inc="' + x.k + '" aria-label="+">' + I('plus', 16) + '</button></div></div>';
    }).join('') : '<p class="empty">' + T.empty + '</p>';
    document.getElementById('tot').textContent = money(cartTotal());
    var msg = T.hi + ' ' + st.name + '! ' + T.want + '\n' + items.map(function (x) { return x.q + ' × ' + x.it.name + ' — ' + money(x.q * x.it.price); }).join('\n') + '\n' + T.total + ': ' + money(cartTotal());
    var send = document.getElementById('send');
    send.href = wa(msg);
    send.style.opacity = items.length ? 1 : .5;
    send.style.pointerEvents = items.length ? 'auto' : 'none';
  }
  function openCart(on) {
    document.getElementById('ov').classList.toggle('on', on);
    document.getElementById('drawer').classList.toggle('on', on);
    if (on) renderCart();
  }

  /* ---------- render ---------- */
  var app = document.getElementById('app') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'app' }));
  function render() {
    applyTheme();
    var order = CFG.sections || ['hero', 'strip', 'menu', 'why', 'gallery', 'info', 'cta'];
    var html = R.ribbon() + R.header() + order.map(function (s) { return R[s] ? R[s]() : ''; }).join('') + R.footer() + R.bar();
    var y = window.scrollY;
    app.innerHTML = html;
    window.scrollTo(0, y);
    observe();
  }
  function renderMenuOnly() {
    var el = document.getElementById('menu'); if (!el) return render();
    var tmp = document.createElement('div'); tmp.innerHTML = R.menu();
    el.replaceWith(tmp.firstChild);
    var bar = document.querySelector('.bar'); if (bar) { var b2 = document.createElement('div'); b2.innerHTML = R.bar(); bar.replaceWith(b2.firstChild); }
  }
  function observe() {
    var els = document.querySelectorAll('.reveal:not(.in)');
    if (!('IntersectionObserver' in window)) return els.forEach(function (e) { e.classList.add('in'); });
    var io = new IntersectionObserver(function (en) { en.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add('in'); io.unobserve(x.target); } }); }, { rootMargin: '0px 0px -6% 0px' });
    els.forEach(function (e) { io.observe(e); });
  }

  /* static UI: cart drawer, try panel */
  function mountStatic() {
    if (CFG.cart) {
      var d = document.createElement('div');
      d.innerHTML = '<div class="ov" id="ov"></div><div class="drawer" id="drawer" role="dialog" aria-label="' + T.cart + '"><div class="dh"><h3>' + T.cart + '</h3><button class="x" data-close-cart aria-label="Close">' + I('x', 18) + '</button></div><div class="dl" id="dl"></div><div class="df"><div class="tot"><span>' + T.total + '</span><span id="tot"></span></div><a class="b b-wa" id="send" target="_blank" rel="noopener">' + I('wa', 19) + T.send + '</a>' + (CFG.menu.sampleNote === false ? '' : '<p style="margin:0;text-align:center;font-size:12px;color:var(--m)">' + esc(CFG.menu.sampleNote || T.sample) + '</p>') + '</div></div>';
      document.body.appendChild(d);
    }
    if (DEMO && !EMBED) mountTry();
  }

  /* ---------- Try with your name ---------- */
  var PALS = CFG.palettes || [
    ['#C2410C', '#FBBF24', '#1C1917'], ['#7055C9', '#D6B77A', '#17213A'], ['#0F766E', '#F59E0B', '#0B2724'],
    ['#B91C1C', '#FCD34D', '#1F1414'], ['#BE185D', '#F9A8D4', '#2A1020'], ['#1D4ED8', '#38BDF8', '#0B1530']
  ];
  function mountTry() {
    var tl = lang === 'ar'
      ? { fab: 'جرّب باسمك', h: 'جرّب هذا الموقع باسمك', s: 'كل شيء يتغير مباشرة', name: 'اسم النشاط', tag: 'الوصف القصير', phone: 'رقم الهاتف / واتساب', col: 'الألوان', main: 'رئيسي', acc: 'ثانوي', share: 'نسخ الرابط', reset: 'إعادة', want: 'أريد هذا الموقع', note: 'لا يتم حفظ أي شيء — هذا للعرض فقط.', copied: 'تم نسخ الرابط' }
      : { fab: 'Try with your name', h: 'Try this website with your name', s: 'Everything updates live', name: 'Business name', tag: 'Short description', phone: 'Phone / WhatsApp', col: 'Colours', main: 'Main', acc: 'Accent', share: 'Copy link', reset: 'Reset', want: 'I want this website', note: 'Nothing is saved — this is only a preview.', copied: 'Link copied' };
    var w = document.createElement('div');
    w.innerHTML =
      '<button class="try-fab" id="try-fab">' + I('sparkles', 17) + tl.fab + '</button>' +
      '<div class="try" id="try" role="dialog" aria-label="' + tl.h + '"><div class="try-h">' + I('palette', 22) + '<div><b>' + tl.h + '</b><small>' + tl.s + '</small></div><button class="x" id="try-x" aria-label="Close">' + I('x', 18) + '</button></div>' +
      '<div class="try-b">' +
      '<div><label for="t-name">' + tl.name + '</label><input type="text" id="t-name" maxlength="40"></div>' +
      '<div><label for="t-tag">' + tl.tag + '</label><input type="text" id="t-tag" maxlength="80"></div>' +
      '<div><label for="t-phone">' + tl.phone + '</label><input type="tel" id="t-phone" maxlength="20" dir="ltr"></div>' +
      '<div><label>' + tl.col + '</label><div class="pals">' + PALS.map(function (p, i) { return '<button class="pal" data-pal="' + i + '" aria-label="Colours ' + (i + 1) + '"><i style="background:' + p[0] + '"></i><i style="background:' + p[1] + '"></i></button>'; }).join('') + '</div></div>' +
      '<div class="custom"><label>' + '<input type="color" id="t-p">' + tl.main + '</label><label><input type="color" id="t-a">' + tl.acc + '</label></div>' +
      '<div class="acts"><button class="b b-g" id="t-share">' + I('copy', 16) + tl.share + '</button><button class="b b-n" id="t-reset">' + I('refresh', 16) + tl.reset + '</button>' +
      '<a class="b b-q" id="t-want" target="_blank" rel="noopener">' + I('wa', 17) + tl.want + '</a></div><p class="tiny">' + tl.note + '</p></div></div><div class="toast" id="toast"></div>';
    document.body.appendChild(w);
    var $ = function (id) { return document.getElementById(id); };
    function sync() {
      $('t-name').value = st.name; $('t-tag').value = st.tagline || ''; $('t-phone').value = st.phone || '';
      $('t-p').value = st.p; $('t-a').value = st.a;
      document.querySelectorAll('.pal').forEach(function (b) { b.classList.toggle('on', PALS[+b.dataset.pal][0].toLowerCase() === st.p.toLowerCase()); });
      wantLink();
    }
    function shareUrl() {
      var u = new URL(location.href.split('?')[0]);
      if (st.name !== base.name) u.searchParams.set('name', st.name);
      if (st.tagline !== base.tagline) u.searchParams.set('tag', st.tagline);
      if (st.phone !== base.phone) u.searchParams.set('phone', st.phone);
      if (st.p !== base.p) u.searchParams.set('p', st.p);
      if (st.a !== base.a) u.searchParams.set('a', st.a);
      if (st.d !== base.d) u.searchParams.set('d', st.d);
      return u.toString();
    }
    function wantLink() {
      var m = (lang === 'ar' ? 'مرحباً QuNab Digital! أريد موقعاً مثل قالب «' : "Hi QuNab Digital! I'd like a website like your \"") + (CFG.templateName || document.title) +
        (lang === 'ar' ? '». اسم نشاطي: ' : '" template. My business name: ') + st.name + '\n' + shareUrl();
      $('t-want').href = 'https://wa.me/' + (Q.whatsapp || '') + '?text=' + encodeURIComponent(m);
    }
    var tmr;
    function live() { clearTimeout(tmr); tmr = setTimeout(function () { render(); wantLink(); }, 60); }
    $('t-name').addEventListener('input', function (e) { st.name = e.target.value || base.name; live(); });
    $('t-tag').addEventListener('input', function (e) { st.tagline = e.target.value; live(); });
    $('t-phone').addEventListener('input', function (e) { st.phone = e.target.value || base.phone; st.whatsapp = (e.target.value.replace(/\D/g, '')) || base.whatsapp; live(); });
    $('t-p').addEventListener('input', function (e) { st.p = e.target.value; st.l = null; live(); });
    $('t-a').addEventListener('input', function (e) { st.a = e.target.value; live(); });
    document.querySelectorAll('.pal').forEach(function (b) {
      b.addEventListener('click', function () { var p = PALS[+b.dataset.pal]; st.p = p[0]; st.a = p[1]; st.d = p[2]; st.l = null; render(); sync(); });
    });
    $('t-reset').addEventListener('click', function () { st = JSON.parse(JSON.stringify(base)); render(); sync(); });
    $('t-share').addEventListener('click', function () {
      var u = shareUrl();
      (navigator.clipboard ? navigator.clipboard.writeText(u) : Promise.reject()).catch(function () { prompt('Link', u); }).then(function () {
        var t = $('toast'); t.textContent = tl.copied; t.classList.add('on'); setTimeout(function () { t.classList.remove('on'); }, 1800);
      });
    });
    function open(on) { $('try').classList.toggle('on', on); $('try-fab').style.display = on ? 'none' : ''; if (on) sync(); }
    $('try-fab').addEventListener('click', function () { open(true); });
    $('try-x').addEventListener('click', function () { open(false); });
    sync();
    if (qs.get('try') === '1') setTimeout(function () { open(true); }, 400);
    window.QTryOpen = open;
  }

  /* ---------- events ---------- */
  document.addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-tab]'))) { activeTab = +t.dataset.tab; renderMenuOnly(); return; }
    if ((t = e.target.closest('[data-add]'))) { var k = t.dataset.add; cart[k] = (cart[k] || 0) + 1; renderMenuOnly(); return; }
    if ((t = e.target.closest('[data-inc]'))) { cart[t.dataset.inc]++; renderCart(); renderMenuOnly(); return; }
    if ((t = e.target.closest('[data-dec]'))) { cart[t.dataset.dec]--; renderCart(); renderMenuOnly(); return; }
    if (e.target.closest('[data-open-cart]')) { openCart(true); return; }
    if (e.target.closest('[data-close-cart]') || e.target.id === 'ov') { openCart(false); return; }
    if ((t = e.target.closest('[data-go]'))) { e.preventDefault(); document.getElementById(t.dataset.go).scrollIntoView({ behavior: 'smooth' }); }
  });

  // tap marks for recording preview videos: add ?taps=1
  if (qs.get('taps') === '1') {
    document.addEventListener('pointerdown', function (e) {
      var d = document.createElement('div'); d.className = 'tap'; d.style.left = e.clientX + 'px'; d.style.top = e.clientY + 'px';
      document.body.appendChild(d); setTimeout(function () { d.remove(); }, 750);
    }, true);
  }

  mountStatic();
  render();
})();
