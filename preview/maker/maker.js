/* QuNab Preview Maker — form, images, links, "My previews", and website zip export */
(function () {
  var $ = function (id) { return document.getElementById(id); };
  var TY = window.QTYPES;
  var FIELDS = ['n', 'na', 'g', 'ga', 'ph', 'w', 'c', 'ca', 'ad', 'mp', 'hr', 'mn', 'ma', 's', 'cu'];
  var D = blank();
  var orig = { im: [] };          // original image files (this visit only) for a sharp website download
  var code = '', timer;
  var EXTRA_PALS = [['#7055C9', '#D6B77A', '#17213A'], ['#0E7490', '#FDE68A', '#0B1F2A'], ['#166534', '#FACC15', '#0B1F14'], ['#B91C1C', '#FCD34D', '#1F1414'],
    ['#1D4ED8', '#38BDF8', '#0B1530'], ['#111827', '#D4AF37', '#0A0A0A'], ['#9D174D', '#F9A8D4', '#2A1020'], ['#EA580C', '#22C55E', '#1C1917']];

  function blank() { return { t: 'food', l: 'en', im: [] }; }
  function toast(t) { var el = $('toast'); el.textContent = t; el.classList.add('on'); clearTimeout(el._t); el._t = setTimeout(function () { el.classList.remove('on'); }, 2200); }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function store(k, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(k) || 'null'); localStorage.setItem(k, JSON.stringify(v)); } catch (e) { return null; } }

  /* ---------- type cards, language, palettes ---------- */
  $('types').innerHTML = Object.keys(TY).map(function (k) {
    return '<button type="button" class="type" data-t="' + k + '"><b>' + esc(TY[k].label.en) + '</b><small>' + esc(TY[k].label.ar) + '</small></button>';
  }).join('');
  $('types').addEventListener('click', function (e) {
    var b = e.target.closest('[data-t]'); if (!b) return;
    var oldPal = TY[D.t].palette;
    D.t = b.dataset.t;
    if (!D.p || (D.p === oldPal[0] && D.a === oldPal[1])) { D.p = TY[D.t].palette[0]; D.a = TY[D.t].palette[1]; D.d = TY[D.t].palette[2]; }
    sync(); changed();
  });
  $('lk').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; D.lk = b.dataset.v === 'classic' ? '' : b.dataset.v; sync(); changed(); });
  $('l').addEventListener('click', function (e) { var b = e.target.closest('[data-v]'); if (!b) return; D.l = b.dataset.v; sync(); changed(); });
  function pals() { var own = Object.keys(TY).map(function (k) { return TY[k].palette; }); return own.concat(EXTRA_PALS); }
  $('pals').innerHTML = pals().map(function (p, i) { return '<button type="button" class="pal" data-pal="' + i + '" aria-label="Colours ' + (i + 1) + '"><i style="background:' + p[0] + '"></i><i style="background:' + p[1] + '"></i><i style="background:' + p[2] + '"></i></button>'; }).join('');
  $('pals').addEventListener('click', function (e) { var b = e.target.closest('[data-pal]'); if (!b) return; var p = pals()[+b.dataset.pal]; D.p = p[0]; D.a = p[1]; D.d = p[2]; sync(); changed(); });
  ['p', 'a', 'd'].forEach(function (k) { $(k).addEventListener('input', function (e) { D[k] = e.target.value; markPal(); changed(); }); });
  function markPal() { document.querySelectorAll('.pal').forEach(function (b) { var p = pals()[+b.dataset.pal]; b.classList.toggle('on', (D.p || '').toLowerCase() === p[0].toLowerCase() && (D.a || '').toLowerCase() === p[1].toLowerCase()); }); }

  FIELDS.forEach(function (k) { $(k).addEventListener('input', function (e) { D[k] = e.target.value; changed(); }); });

  /* ---------- fill the form from D ---------- */
  function sync() {
    var T = TY[D.t] || TY.food;
    document.querySelectorAll('.type').forEach(function (b) { b.classList.toggle('on', b.dataset.t === D.t); });
    document.querySelectorAll('#lk button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === (D.lk || 'classic')); });
    document.querySelectorAll('#l button').forEach(function (b) { b.classList.toggle('on', b.dataset.v === (D.l || 'en')); });
    FIELDS.forEach(function (k) { var el = $(k); if (el.value !== (D[k] || '')) el.value = D[k] || ''; });
    if (!D.cu) $('cu').value = T.currency;
    $('p').value = D.p || T.palette[0]; $('a').value = D.a || T.palette[1]; $('d').value = D.d || T.palette[2];
    markPal();
    var both = D.l === 'enar' || D.l === 'aren';
    $('ma-box').style.display = both ? '' : 'none';
    $('mn-l').textContent = D.l === 'ar' ? 'Menu (Arabic)' : 'Menu (English)';
    $('mn').dir = D.l === 'ar' ? 'rtl' : 'ltr';
    var ph = T.en.menu.tabs.slice(0, 2).map(function (t) { return '# ' + t.name + '\n' + t.items.slice(0, 2).map(function (it) { return it.name + ' | ' + it.price + (it.desc ? ' | ' + it.desc : ''); }).join('\n'); }).join('\n');
    $('mn').placeholder = D.l === 'ar' ? menuText(T.ar.menu, 2) : ph;
    images();
  }
  function menuText(m, max) {
    return m.tabs.slice(0, max || 9).map(function (t) {
      return '# ' + t.name + '\n' + t.items.map(function (it) { return [it.name, it.price, it.desc || ''].join(' | ').replace(/ \| $/, ''); }).join('\n');
    }).join('\n');
  }
  $('fill-menu').addEventListener('click', function () {
    var T = TY[D.t];
    if ((D.mn || D.ma) && !window.confirmFill) { window.confirmFill = 1; toast('Tap again to replace your menu with the sample'); return; }
    window.confirmFill = 0;
    D.mn = menuText(D.l === 'ar' ? T.ar.menu : T.en.menu);
    if (D.l === 'enar' || D.l === 'aren') D.ma = menuText(T.ar.menu);
    sync(); changed();
  });

  /* ---------- images ---------- */
  function loadImg(file) {
    return new Promise(function (res, rej) {
      var u = URL.createObjectURL(file), im = new Image();
      im.onload = function () { res(im); }; im.onerror = rej; im.src = u;
    });
  }
  function shrink(im, max, q, white) {
    var sc = Math.min(1, max / Math.max(im.naturalWidth, im.naturalHeight));
    var c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(im.naturalWidth * sc)); c.height = Math.max(1, Math.round(im.naturalHeight * sc));
    var x = c.getContext('2d');
    if (white) { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }
    x.drawImage(im, 0, 0, c.width, c.height);
    var u = c.toDataURL('image/webp', q);
    if (u.indexOf('data:image/webp') !== 0) {
      if (!white) return shrink(im, max, q, true);
      u = c.toDataURL('image/jpeg', q);
    }
    return u;
  }
  var SIZE = { lo: [150, .8], hi: [520, .42], im: [360, .4] };
  var BIG = { lo: [512, .9], hi: [1600, .8], im: [1200, .78] };
  function pick(kind, file, idx) {
    if (!file) return;
    loadImg(file).then(function (im) {
      var u = shrink(im, SIZE[kind][0], SIZE[kind][1]);
      if (kind === 'im') { D.im = D.im || []; if (idx == null) idx = D.im.length; D.im[idx] = u; orig.im[idx] = file; }
      else { D[kind] = u; orig[kind] = file; }
      if (kind === 'lo') { $('from-logo').disabled = false; if (!D.colorsSet) logoColours(true); }
      images(); changed();
    }).catch(function () { toast('This photo could not be opened. Try a JPG or PNG.'); });
  }
  $('lo').addEventListener('change', function (e) { pick('lo', e.target.files[0]); e.target.value = ''; });
  $('hi').addEventListener('change', function (e) { pick('hi', e.target.files[0]); e.target.value = ''; });
  function thumb(box, src, label, rmKey) {
    var old = box.querySelector('img'); if (old) old.remove();
    var oldR = box.querySelector('.rm'); if (oldR) oldR.remove();
    box.querySelector('.ph-in').style.display = src ? 'none' : '';
    if (!src) return;
    var i = new Image(); i.src = src; i.alt = label; box.appendChild(i);
    var r = document.createElement('button'); r.type = 'button'; r.className = 'rm'; r.textContent = '✕'; r.setAttribute('aria-label', 'Remove ' + label); r.dataset.rm = rmKey;
    box.appendChild(r);
  }
  function images() {
    thumb($('drop-lo'), D.lo, 'logo', 'lo');
    thumb($('drop-hi'), D.hi, 'main photo', 'hi');
    $('from-logo').disabled = !D.lo;
    var im = D.im || [];
    var html = im.map(function (s, i) { return '<label class="drop" data-i="' + i + '"><input type="file" accept="image/*"><span class="ph-in"></span></label>'; }).join('');
    if (im.length < 3) html += '<label class="drop" data-i="' + im.length + '"><input type="file" accept="image/*" multiple><span class="ph-in">+ Photo</span></label>';
    $('gal').innerHTML = html;
    im.forEach(function (s, i) { thumb($('gal').children[i], s, 'photo ' + (i + 1), 'im' + i); });
    $('gal').querySelectorAll('input').forEach(function (inp) {
      inp.addEventListener('change', function (e) {
        var i = +inp.parentNode.dataset.i, fs = [].slice.call(e.target.files || []);
        fs.slice(0, 3 - i).forEach(function (f, j) { setTimeout(function () { pick('im', f, i + j); }, j * 60); });
      });
    });
  }
  document.addEventListener('click', function (e) {
    var r = e.target.closest('[data-rm]'); if (!r) return;
    e.preventDefault(); e.stopPropagation();
    var k = r.dataset.rm;
    if (k === 'lo' || k === 'hi') { D[k] = ''; orig[k] = null; }
    else { var i = +k.slice(2); D.im.splice(i, 1); orig.im.splice(i, 1); }
    images(); changed();
  }, true);

  /* colours from the logo */
  function logoColours(auto) {
    if (!D.lo) return;
    var im = new Image();
    im.onload = function () {
      var c = document.createElement('canvas'); c.width = c.height = 48;
      var x = c.getContext('2d'); x.drawImage(im, 0, 0, 48, 48);
      var px = x.getImageData(0, 0, 48, 48).data, buckets = {};
      for (var i = 0; i < px.length; i += 4) {
        if (px[i + 3] < 200) continue;
        var r = px[i], g = px[i + 1], b = px[i + 2], mx = Math.max(r, g, b), mn = Math.min(r, g, b);
        if (mx - mn < 40 || mx < 40 || mn > 225) continue;              // skip white, black and grey
        var h = hue(r, g, b), key = Math.round(h / 20) + '-' + Math.round(mx / 64);
        var k = buckets[key] || (buckets[key] = { n: 0, r: 0, g: 0, b: 0, h: h });
        k.n++; k.r += r; k.g += g; k.b += b;
      }
      var list = Object.keys(buckets).map(function (k) { var o = buckets[k]; return { n: o.n, h: o.h, c: hex(o.r / o.n, o.g / o.n, o.b / o.n) }; }).sort(function (a, b) { return b.n - a.n; });
      if (!list.length) { if (!auto) toast('No clear colours in this logo. Pick colours below.'); return; }
      var main = list[0], acc = list.filter(function (o) { return Math.min(Math.abs(o.h - main.h), 360 - Math.abs(o.h - main.h)) > 35 && o.n > list[0].n * .08; })[0];
      D.p = main.c; D.a = acc ? acc.c : QPM.mix(main.c, '#ffffff', .55); D.d = QPM.mix(main.c, '#0b0b0f', .82);
      D.colorsSet = 1; sync(); changed();
      toast('Colours taken from the logo');
    };
    im.src = D.lo;
  }
  function hue(r, g, b) { r /= 255; g /= 255; b /= 255; var mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, h = 0; if (!d) return 0; if (mx === r) h = ((g - b) / d) % 6; else if (mx === g) h = (b - r) / d + 2; else h = (r - g) / d + 4; h *= 60; return h < 0 ? h + 360 : h; }
  function hex(r, g, b) { return '#' + [r, g, b].map(function (v) { return ('0' + Math.round(v).toString(16)).slice(-2); }).join(''); }
  $('from-logo').addEventListener('click', function () { logoColours(false); });

  /* ---------- link ---------- */
  function linkFor(c) { return location.origin + '/preview/v/?' + QPM.slug(D.n || D.na) + '#' + c; }
  function changed() {
    store('qpm-draft', D);
    clearTimeout(timer);
    timer = setTimeout(update, 450);
  }
  function update() {
    return QPM.encode(D).then(function (c) {
      code = c;
      var len = linkFor(c).length, cls = 'ok', txt = 'short and easy to send';
      if (len > 60000) { cls = 'bad'; txt = 'too long for WhatsApp, remove a photo'; }
      else if (len > 30000) { cls = 'warn'; txt = 'long because of photos, it still works'; }
      else if (len > 8000) { cls = 'ok'; txt = 'fine'; }
      $('meter').innerHTML = 'Link size: <b class="' + cls + '">' + (len / 1000).toFixed(1) + 'K · ' + txt + '</b>';
      var fr = $('frame'), live = $('live');
      if (getComputedStyle(live).display !== 'none') fr.src = '../v/?' + QPM.slug(D.n || D.na) + '#' + c;
      $('live-l').textContent = D.n || D.na || '';
      return c;
    });
  }
  function ready() { return update().then(function () { return linkFor(code); }); }
  function needPhone() { if (!D.ph && !D.w) { toast('Add the phone number first'); $('ph').focus(); return true; } if (!D.n && !D.na) { toast('Add the business name first'); $('n').focus(); return true; } return false; }
  function remember(url) {
    var list = store('qpm-list') || [], key = QPM.slug(D.n || D.na);
    list = list.filter(function (x) { return x.k !== key; });
    list.unshift({ k: key, n: D.n || D.na, t: D.t, p: D.p || TY[D.t].palette[0], url: url, at: Date.now() });
    store('qpm-list', list.slice(0, 40));
  }

  /* ---------- bottom bar ---------- */
  $('b-prev').addEventListener('click', function () {
    update().then(function (c) { $('live').classList.add('open'); $('frame').src = '../v/?' + QPM.slug(D.n || D.na) + '#' + c; });
  });
  $('live-x').addEventListener('click', function () { $('live').classList.remove('open'); });
  function copy(text) {
    return (navigator.clipboard && window.isSecureContext ? navigator.clipboard.writeText(text) : Promise.reject()).catch(function () {
      var t = document.createElement('textarea'); t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
      document.body.appendChild(t); t.select(); t.setSelectionRange(0, text.length);
      var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
      t.remove(); if (!ok) throw new Error('copy');
    });
  }
  $('b-copy').addEventListener('click', function () {
    if (needPhone()) return;
    ready().then(function (url) {
      remember(url);
      copy(url).then(function () { toast('Link copied. Paste it in WhatsApp.'); }).catch(function () {
        sheet('Copy this link', '<textarea rows="6" dir="ltr" readonly onclick="this.select()">' + esc(url) + '</textarea>');
      });
    });
  });
  function msgFor(url) {
    var name = D.n || D.na, ar = D.l === 'ar' || D.l === 'aren';
    return ar ? 'السلام عليكم! صممنا لكم معاينة مجانية لموقع ' + (D.na || name) + ':\n' + url
              : 'Assalam o Alaikum! We made a free website preview for ' + name + ':\n' + url;
  }
  $('b-send').addEventListener('click', function () {
    if (needPhone()) return;
    ready().then(function (url) {
      remember(url);
      var to = String(D.w || D.ph || '').replace(/[٠-٩]/g, function (c) { return c.charCodeAt(0) - 1632; }).replace(/\D/g, '');
      var wa = 'https://wa.me/' + to + '?text=' + encodeURIComponent(msgFor(url));
      sheet('Send the preview',
        '<p>The client will see their website on <b>qunabdigital.com</b>. At the top there is a button for them to say yes.</p>' +
        (to ? '<a class="big wa" href="' + esc(wa) + '" target="_blank" rel="noopener">Send to ' + esc(D.w || D.ph) + ' on WhatsApp</a>' : '') +
        (navigator.share ? '<button type="button" class="big" id="sh-share">Share… (choose app)</button>' : '') +
        '<button type="button" class="big alt" id="sh-copy">Copy message</button>' +
        '<a class="big alt" href="' + esc(url) + '" target="_blank" rel="noopener">Open preview in a new tab</a>');
      var s = $('sh-share');
      if (s) s.onclick = function () { navigator.share({ text: msgFor(url) }).catch(function () {}); };
      $('sh-copy').onclick = function () { copy(msgFor(url)).then(function () { toast('Message copied'); }).catch(function () { toast('Copy did not work, use Copy link'); }); };
    });
  });
  $('b-zip').addEventListener('click', function () {
    if (needPhone()) return;
    var sharp = !!(orig.lo || orig.hi || orig.im.some(Boolean));
    sheet('Download the website',
      '<p>When the client says yes, download the real website (no “preview” bar). Then:</p>' +
      '<ol class="steps-zip"><li>Open <b>app.netlify.com/drop</b> (log in to Netlify).</li><li>Drop the zip file there (or tap “browse to upload”).</li>' +
      '<li>Site settings → <b>Domain management</b> → add the client’s domain.</li></ol>' +
      ((D.lo || D.hi || (D.im || []).length) && !sharp ? '<p><b>Tip:</b> for sharper photos, choose the photos again on this page before downloading.</p>' : '') +
      '<button type="button" class="big" id="zip-go">Download website (.zip)</button>');
    $('zip-go').onclick = function () {
      var b = $('zip-go'); b.disabled = true; b.textContent = 'Making the website…';
      ready().then(remember).then(makeZip).then(function () { b.textContent = 'Downloaded ✓'; }).catch(function (e) {
        console.error(e); b.disabled = false; b.textContent = 'Try again'; toast('Download failed. Check internet and try again.');
      });
    };
  });

  /* ---------- sheets: list, new, old link ---------- */
  function sheet(title, html) { $('sheet-t').textContent = title; $('sheet-c').innerHTML = html; $('sheet').hidden = false; }
  $('sheet-x').addEventListener('click', function () { $('sheet').hidden = true; });
  $('sheet').addEventListener('click', function (e) { if (e.target.id === 'sheet') $('sheet').hidden = true; });
  $('btn-list').addEventListener('click', function () {
    var list = store('qpm-list') || [];
    sheet('My previews', list.length ? '<p>Saved on this phone. Tap Edit to change one.</p><div class="list">' + list.map(function (x, i) {
      return '<div class="li"><span class="sw" style="background:' + esc(x.p) + '"></span><div><b>' + esc(x.n) + '</b><small>' + esc((TY[x.t] || TY.food).label.en) + ' · ' + new Date(x.at).toLocaleDateString() + '</small></div>' +
        '<button type="button" data-open="' + i + '">Edit</button><button type="button" data-del="' + i + '" aria-label="Delete">✕</button></div>';
    }).join('') + '</div>' : '<p>No previews yet. They appear here after you copy or send a link.</p>');
  });
  $('sheet-c').addEventListener('click', function (e) {
    var list = store('qpm-list') || [], b;
    if ((b = e.target.closest('[data-open]'))) { openLink(list[+b.dataset.open].url); $('sheet').hidden = true; }
    if ((b = e.target.closest('[data-del]'))) { list.splice(+b.dataset.del, 1); store('qpm-list', list); $('btn-list').click(); }
  });
  $('btn-new').addEventListener('click', function () {
    var go = function () { D = blank(); orig = { im: [] }; sync(); changed(); window.scrollTo(0, 0); toast('New preview'); };
    if (D.n || D.na) ready().then(function (u) { remember(u); go(); }); else go();
  });
  function openLink(url) {
    var h = String(url || '').split('#')[1];
    if (!h) { toast('That is not a full preview link'); return; }
    QPM.decode(h).then(function (d) { D = Object.assign(blank(), d); orig = { im: [] }; sync(); changed(); window.scrollTo(0, 0); toast('Preview opened. You can edit it now.'); })
      .catch(function () { toast('That link is broken or cut. Copy the full link again.'); });
  }
  $('old-go').addEventListener('click', function () { openLink($('old').value.trim()); $('old').value = ''; });

  /* ---------- website zip ---------- */
  function bytesOf(dataUrl) { var b = atob(dataUrl.split(',')[1]), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u; }
  function sharpImages() {
    var out = {}, jobs = [];
    function one(key, file, kind) { if (!file) return; jobs.push(loadImg(file).then(function (im) { out[key] = shrink(im, BIG[kind][0], BIG[kind][1]); })); }
    one('logo', orig.lo, 'lo'); one('hero', orig.hi, 'hi');
    (D.im || []).forEach(function (s, i) { one('photo' + (i + 1), orig.im[i], 'im'); });
    return Promise.all(jobs).then(function () { return out; });
  }
  function page(C, lang, files, iconPath) {
    var desc = C.tagline || '';
    var fav = iconPath ? '<link rel="icon" href="' + iconPath + '">' :
      '<link rel="icon" href="data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="' + C.colors.primary + '"/><text x="32" y="43" font-family="Arial" font-weight="700" font-size="32" fill="#fff" text-anchor="middle">' + esc((C.name.trim()[0] || 'W').toUpperCase()) + '</text></svg>') + '">';
    var json = JSON.stringify(C, null, 2).replace(/<\//g, '<\\/');
    return '<!doctype html>\n<html lang="' + lang + '" dir="' + (lang === 'ar' ? 'rtl' : 'ltr') + '">\n<head>\n<meta charset="utf-8">\n<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
      '<meta name="theme-color" content="' + C.colors.dark + '">\n<title>' + esc(C.name + (desc ? ' — ' + desc : '')) + '</title>\n<meta name="description" content="' + esc(desc) + '">\n' +
      '<meta property="og:title" content="' + esc(C.name) + '">\n<meta property="og:description" content="' + esc(desc) + '">\n' + (C.heroImage ? '<meta property="og:image" content="' + C.heroImage + '">\n' : '') +
      fav + '\n<link rel="stylesheet" href="engine.css">\n</head>\n<body>\n<div id="app"><noscript><h1>' + esc(C.name) + '</h1><p>' + esc(desc) + '</p><p>' + esc(C.phone) + '</p></noscript></div>\n' +
      '<script>window.QUNAB = { domain: "qunabdigital.com", whatsapp: "" };<\/script>\n<script src="icons.js"><\/script>\n' +
      '<script>\n/* Website settings: change text, prices, phone or colours here */\nwindow.CONFIG = ' + json + ';\n<\/script>\n<script src="engine.js"><\/script>\n</body>\n</html>\n';
  }
  function makeZip() {
    return Promise.all([
      fetch('../../templates/engine.js?v=' + Date.now()).then(function (r) { if (!r.ok) throw 0; return r.text(); }),
      fetch('../../templates/engine.css?v=' + Date.now()).then(function (r) { if (!r.ok) throw 0; return r.text(); }),
      fetch('../../assets/icons.js?v=' + Date.now()).then(function (r) { if (!r.ok) throw 0; return r.text(); }),
      sharpImages()
    ]).then(function (r) {
      var sharp = r[3], files = [], imgs = {};
      function img(key, small) {
        var src = sharp[key] || small, ext = (src.match(/^data:image\/(\w+)/) || [0, 'webp'])[1].replace('jpeg', 'jpg');
        var path = 'img/' + key + '.' + ext; imgs[path] = src; return path;
      }
      var ls = QPM.langs(D);
      ls.forEach(function (lang, i) {
        var other = ls[1 - i];
        var alt = ls.length > 1 ? { href: i === 0 ? other + '.html' : 'index.html', label: other === 'ar' ? 'عربي' : 'English', lang: other } : null;
        var C = QPM.build(D, lang, { mode: 'site', img: img, alt: alt });
        files.push([i === 0 ? 'index.html' : lang + '.html', page(C, lang, files, C.logo)]);
      });
      files.push(['engine.js', r[0]], ['engine.css', r[1]], ['icons.js', r[2]]);
      Object.keys(imgs).forEach(function (p) { files.push([p, bytesOf(imgs[p])]); });
      files.push(['README.txt', 'Website for ' + (D.n || D.na) + '\nMade by QuNab Digital — https://qunabdigital.com\n\n' +
        'Put it online:\n1. Open https://app.netlify.com/drop\n2. Drop this zip (or the unzipped folder)\n3. Site configuration > Domain management > add the domain\n\n' +
        'Change text, prices, phone or colours: open index.html' + (ls.length > 1 ? ' (and ' + ls[1] + '.html)' : '') + ' and edit the CONFIG block.\n']);
      var blob = zip(files);
      var a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = QPM.slug(D.n || D.na) + '-website.zip';
      document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
      toast('Website downloaded');
    });
  }
  /* tiny zip writer (no compression) */
  var CRC = (function () { var t = new Uint32Array(256); for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
  function crc32(u) { var c = 0xFFFFFFFF; for (var i = 0; i < u.length; i++) c = CRC[(c ^ u[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(files) {
    var enc = new TextEncoder(), parts = [], central = [], off = 0;
    var d = new Date(), time = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), date = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
    files.forEach(function (f) {
      var name = enc.encode(f[0]), data = typeof f[1] === 'string' ? enc.encode(f[1]) : f[1], crc = crc32(data);
      var h = new DataView(new ArrayBuffer(30));
      h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true); h.setUint16(8, 0, true);
      h.setUint16(10, time, true); h.setUint16(12, date, true); h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true);
      h.setUint16(26, name.length, true); h.setUint16(28, 0, true);
      parts.push(h, name, data);
      var c = new DataView(new ArrayBuffer(46));
      c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true); c.setUint16(10, 0, true);
      c.setUint16(12, time, true); c.setUint16(14, date, true); c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true);
      c.setUint16(28, name.length, true); c.setUint32(42, off, true);
      central.push(c, name);
      off += 30 + name.length + data.length;
    });
    var size = central.reduce(function (s, x) { return s + x.byteLength; }, 0);
    var e = new DataView(new ArrayBuffer(22));
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true); e.setUint32(12, size, true); e.setUint32(16, off, true);
    return new Blob(parts.concat(central, [e]), { type: 'application/zip' });
  }

  /* ---------- start ---------- */
  var h = location.hash.slice(1);
  if (h.length > 4) { openLink('#' + h); history.replaceState(null, '', location.pathname); }
  else { var saved = store('qpm-draft'); if (saved && saved.t) D = Object.assign(blank(), saved); sync(); update(); }
  window.QPMdebug = { get D() { return D; }, makeZip: makeZip };
})();
