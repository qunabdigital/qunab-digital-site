/* QuNab Preview Maker — shared code for the maker, the preview viewer and the zip export.
   A preview link carries all its data after the "#", compressed. Nothing is stored on a server. */
(function () {
  var QN = window.QUNAB || {};
  var OWNER_WA = (QN.whatsapp || '966556929516').replace(/\D/g, '');

  /* ---------- link encode / decode ---------- */
  function b64u(bytes) {
    var s = '', i, CH = 0x8000;
    for (i = 0; i < bytes.length; i += CH) s += String.fromCharCode.apply(null, bytes.subarray(i, i + CH));
    return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
  }
  function unb64u(str) {
    str = str.replace(/-/g, '+').replace(/_/g, '/');
    while (str.length % 4) str += '=';
    var bin = atob(str), out = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }
  function pipe(bytes, stream) {
    return new Response(new Blob([bytes]).stream().pipeThrough(stream)).arrayBuffer().then(function (b) { return new Uint8Array(b); });
  }
  function clean(d) {
    var o = {};
    Object.keys(d).forEach(function (k) {
      var v = d[k];
      if (v === '' || v == null || (Array.isArray(v) && !v.length)) return;
      o[k] = v;
    });
    return o;
  }
  function encode(d) {
    var bytes = new TextEncoder().encode(JSON.stringify(clean(d)));
    if (typeof CompressionStream === 'undefined') return Promise.resolve('j' + b64u(bytes));
    return pipe(bytes, new CompressionStream('deflate-raw')).then(function (z) { return 'z' + b64u(z); });
  }
  function decode(s) {
    s = String(s || '').replace(/^#/, '');
    var m = s.match(/(?:^|&)d=([^&]+)/); if (m) s = m[1];
    var kind = s.charAt(0), bytes;
    try { bytes = unb64u(s.slice(1)); } catch (e) { return Promise.reject(e); }
    var p = kind === 'z' ? pipe(bytes, new DecompressionStream('deflate-raw')) : Promise.resolve(bytes);
    return p.then(function (b) { return JSON.parse(new TextDecoder().decode(b)); });
  }
  function slug(n) {
    return String(n || 'preview').toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '')
      .replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 40) || 'preview';
  }

  /* ---------- text helpers ---------- */
  function digits(s) {
    return String(s || '').replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; })
      .replace(/[۰-۹]/g, function (c) { return c.charCodeAt(0) - 1776; });
  }
  // Menu text:  "# Category"  then  "Item | price | description | tag"
  function parseMenu(txt, iconDefault) {
    var tabs = [], cur = null;
    String(txt || '').split(/\r?\n/).forEach(function (line) {
      line = line.trim(); if (!line) return;
      if (/^#/.test(line)) { cur = { name: line.replace(/^#+\s*/, ''), icon: iconDefault, items: [] }; tabs.push(cur); return; }
      if (!cur) { cur = { name: '', icon: iconDefault, items: [] }; tabs.push(cur); }
      var p = line.split('|').map(function (x) { return x.trim(); });
      var pr = digits(p[1] || '').replace(/,/g, '');
      var it = { name: p[0], desc: p[2] || '', price: /^\d+(\.\d+)?$/.test(pr) ? +pr : (p[1] || '') };
      if (p[3]) it.tag = p[3];
      cur.items.push(it);
    });
    tabs = tabs.filter(function (t) { return t.items.length; });
    if (tabs.length === 1 && !tabs[0].name) tabs[0].name = '-';
    return tabs;
  }
  // Hours text: "Day | time" per line
  function parseHours(txt) {
    return String(txt || '').split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean).map(function (l) {
      var p = l.split('|'); return [p[0].trim(), (p[1] || '').trim()];
    });
  }
  var CUR_AR = { SAR: 'ر.س', AED: 'د.إ', QAR: 'ر.ق', KWD: 'د.ك', OMR: 'ر.ع', BHD: 'د.ب' };
  function mix(hex, to, amt) {
    var h = hex.replace('#', ''), t = to.replace('#', '');
    return '#' + [0, 2, 4].map(function (i) {
      var v = Math.round(parseInt(h.substr(i, 2), 16) * (1 - amt) + parseInt(t.substr(i, 2), 16) * amt);
      return ('0' + v.toString(16)).slice(-2);
    }).join('');
  }
  function okHex(c) { return /^#[0-9a-f]{6}$/i.test(c || ''); }

  /* ---------- build the website CONFIG from the maker data ----------
     d    = data from the maker / link
     lang = 'en' | 'ar'
     opt  = { mode: 'preview' | 'site', img: function(key, dataUrl) -> src, alt: {href,label,lang} } */
  function build(d, lang, opt) {
    opt = opt || {};
    var T = (window.QTYPES || {})[d.t] || window.QTYPES.food;
    var X = T[lang] || T.en;
    var ar = lang === 'ar';
    var img = opt.img || function (k, v) { return v; };
    var name = (ar ? d.na || d.n : d.n || d.na) || (ar ? 'اسم نشاطك' : 'Your Business');
    var tagline = (ar ? d.ga : d.g) || X.tagline;
    var p = okHex(d.p) ? d.p : T.palette[0], a = okHex(d.a) ? d.a : T.palette[1];
    var dk = okHex(d.d) ? d.d : (d.p ? mix(p, '#0b0b0f', .82) : T.palette[2]);
    var cur = d.cu || T.currency;
    if (ar && CUR_AR[cur]) cur = CUR_AR[cur];
    var after = !/^[$£€]$/.test(cur);

    var own = parseMenu(ar ? (d.ma || d.mn) : (d.mn || d.ma), T.menu && T.menu.tabs && T.menu.tabs[0] && T.menu.tabs[0].icon || T.heroIcon);
    var menu = JSON.parse(JSON.stringify(X.menu));
    if (T.layout) menu.layout = T.layout;
    if (own.length) {
      own.forEach(function (t, i) { var bt = X.menu.tabs[i]; t.icon = bt ? bt.icon : (T.menu || {}).icon || X.menu.tabs[0].icon; });
      menu.tabs = own; menu.sampleNote = false;
    }
    if (d.mk) menu.title = d.mk;

    var hours = parseHours(d.hr);
    var city = (ar ? d.ca || d.c : d.c || d.ca) || '';
    var facts = [];
    if (city) facts.push(['pin', city]);
    if (hours.length) facts.push(['clock', hours[0][0] + (hours[0][1] ? ' · ' + hours[0][1] : '')]);
    X.facts.forEach(function (f) { if (facts.length < 2) facts.push(f); });

    var wa = digits(d.w || d.ph).replace(/\D/g, '');
    var photos = (d.im || []).map(function (src, i) { return img('photo' + (i + 1), src); });
    var sections = T.sections.slice();
    var gal = JSON.parse(JSON.stringify(X.gallery));
    if (photos.length) {
      gal.items = photos.map(function (src, i) { var base = X.gallery.items[i] || X.gallery.items[0]; return [base[0], '', src]; });
      if (sections.indexOf('gallery') < 0) sections.splice(sections.indexOf('info'), 0, 'gallery');
    } else if (opt.mode === 'site') {
      sections = sections.filter(function (s) { return s !== 'gallery'; });   // no empty "your photo here" boxes on a real site
    }
    var nav = X.nav.filter(function (n) { return n[0] === 'visit' || n[0] === 'menu' || sections.indexOf(n[0] === 'how' ? 'steps' : n[0]) >= 0; });

    var C = {
      demo: false, preview: opt.mode !== 'site', lang: lang, look: d.lk || 'classic',
      style: d.s || (d.lk === 'bold' ? 'bold' : d.lk === 'elegant' ? 'elegant' : T.style),
      templateName: T.label[lang] || T.label.en,
      name: name, tagline: tagline, phone: d.ph || '', whatsapp: wa,
      currency: cur, currencyAfter: after,
      colors: { primary: p, accent: a, dark: dk, light: mix(p, '#ffffff', .93) },
      heroIcon: T.heroIcon, logoIcon: T.logoIcon,
      logo: d.lo ? img('logo', d.lo) : '', heroImage: d.hi ? img('hero', d.hi) : '',
      nav: nav,
      hero: { badge: city ? X.badge + ' · ' + city : X.badge, badgeIcon: T.badgeIcon, cta: T.cta, facts: facts, chips: X.chips,
        secondaryLabel: X.secondaryLabel, secondaryTarget: X.secondaryTarget },
      rating: null, strip: X.strip, cart: T.cart, menu: menu,
      why: X.why, steps: X.steps, about: X.about, gallery: gal,
      hours: hours,
      location: { label: X.loc, address: d.ad || city, mapQuery: [d.ad, city, name].filter(Boolean).join(', '), mapUrl: d.mp || '' },
      cta: X.cta, sections: sections, altLang: opt.alt || null
    };
    if (d.cu === 'none') { C.currency = ''; }
    if (C.preview) {
      var sample = !own.length;
      C.previewText = ar
        ? 'معاينة مجانية لموقع ' + name + ' من تصميم QuNab Digital.' + (sample ? ' القائمة والأسعار تجريبية.' : '')
        : 'Free website preview for ' + name + ', made by QuNab Digital.' + (sample ? ' Menu & prices are samples.' : '');
      var msg = ar ? 'السلام عليكم QuNab Digital! أعجبتني معاينة موقع ' + name + '. لنبدأ.'
                   : 'Assalam o Alaikum QuNab Digital! I like the website preview for ' + name + ". Let's go ahead.";
      C.confirmWa = 'https://wa.me/' + OWNER_WA + '?text=' + encodeURIComponent(msg);
    }
    return C;
  }
  function langs(d) {
    var l = d.l || 'en';
    return l === 'ar' ? ['ar'] : l === 'enar' ? ['en', 'ar'] : l === 'aren' ? ['ar', 'en'] : ['en'];
  }

  window.QPM = { encode: encode, decode: decode, build: build, langs: langs, slug: slug, parseMenu: parseMenu, mix: mix, OWNER_WA: OWNER_WA };
})();
