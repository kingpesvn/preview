// Script dùng chung phía trình duyệt cho mọi mẫu: trạng thái "đang mở cửa" và gợi ý đổi khu vực/tiền tệ.
// Trang vẫn đầy đủ nội dung khi không có JavaScript. Build ghép file này với <mẫu>/site.js (nếu có).
(function () {
  // Đang mở cửa hay không, tính theo múi giờ của tiệm.
  var el = document.querySelector('[data-open-status]');
  if (el) {
    try {
      var hours = JSON.parse(el.getAttribute('data-hours'));
      var parts = new Intl.DateTimeFormat('en-US', { timeZone: el.getAttribute('data-tz'), weekday: 'short', hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date());
      var get = function (t) { return (parts.find(function (p) { return p.type === t; }) || {}).value; };
      var day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
      var now = get('hour').replace('24', '00') + ':' + get('minute');
      var open = hours.some(function (h) { return h.days.indexOf(day) >= 0 && now >= h.open && now < h.close; });
      el.textContent = el.getAttribute(open ? 'data-open' : 'data-closed');
      el.classList.toggle('is-open', open);
      el.hidden = false;
    } catch (e) { /* bỏ qua: chỉ là thông tin phụ */ }
  }

  // Tạm nghỉ / nghỉ lễ (site.closure, nhúng khi xuất): thanh thông báo từ 7 ngày trước đến hết ngày nghỉ;
  // trong những ngày nghỉ, "Đang mở cửa" đổi thành "Đang tạm nghỉ".
  var cl = document.getElementById('kp-closure');
  if (cl) {
    try {
      var c = JSON.parse(cl.textContent);
      // Ngày hôm nay (YYYY-MM-DD) theo múi giờ của shop; ghép từng phần vì mỗi trình duyệt định dạng ngày khác nhau.
      var dp = new Intl.DateTimeFormat('en-US', { timeZone: c.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
      var part = function (t) { return (dp.find(function (p) { return p.type === t; }) || {}).value; };
      var today = part('year') + '-' + part('month') + '-' + part('day');
      var start = new Date(c.from + 'T00:00:00Z'); start.setUTCDate(start.getUTCDate() - 7);
      var showFrom = start.toISOString().slice(0, 10);
      if (today >= showFrom && today <= c.to) {
        var during = today >= c.from;
        var bar = document.createElement('div');
        bar.className = 'kp-closure';
        bar.setAttribute('role', 'status');
        bar.style.cssText = 'background:var(--ink,#1b1b1b);color:#fff;text-align:center;padding:10px 16px;font-size:14px;line-height:1.45;position:relative;z-index:60';
        bar.textContent = (during ? c.now : c.soon) + (c.note ? ' ' + c.note : '');
        document.body.insertBefore(bar, document.body.firstChild);
        if (during && el) { el.textContent = c.closed; el.classList.remove('is-open'); el.hidden = false; }
      }
    } catch (e) { /* bỏ qua */ }
  }

  // Nút chia sẻ (shareBar trong ui.mjs): link là địa chỉ trang đang xem.
  // Địa chỉ để chia sẻ: trình chỉnh sửa báo qua <meta name="kp-page-url"> (trang xem trước không có địa chỉ);
  // không thì địa chỉ trang (bỏ ?embed=1 / #…); trang mở từ file trên máy thì dùng canonical nếu có.
  var shareUrl = function () {
    var m = document.querySelector('meta[name="kp-page-url"]');
    if (m && m.content) return m.content;
    if (/^https?:$/.test(location.protocol)) return location.origin + location.pathname;
    var c = document.querySelector('link[rel="canonical"]');
    return c && !/site\.invalid/.test(c.href) ? c.href : location.href;
  };
  document.querySelectorAll('[data-share]').forEach(function (box) {
    var url = shareUrl();
    var title = document.title;
    var nat = box.querySelector('[data-share-native]');
    if (nat && navigator.share) {
      nat.hidden = false;
      nat.addEventListener('click', function () { navigator.share({ title: title, url: url }).catch(function () {}); });
    }
    var fb = box.querySelector('[data-share-fb]');
    if (fb) fb.href = 'https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url);
    var cp = box.querySelector('[data-share-copy]');
    if (cp) cp.addEventListener('click', function () {
      var done = function () { var s = cp.querySelector('span'); var old = s.textContent; s.textContent = box.getAttribute('data-copied'); setTimeout(function () { s.textContent = old; }, 1600); };
      // Cách cũ (execCommand) khi trình duyệt không có hoặc chặn clipboard (trang http thường, trong khung…)
      var old = function () { var t = document.createElement('textarea'); t.value = url; t.setAttribute('readonly', ''); t.style.cssText = 'position:fixed;opacity:0'; document.body.appendChild(t); t.select(); var ok = false; try { ok = document.execCommand('copy'); } catch (e) {} t.remove(); if (ok) done(); else window.prompt('', url); };
      if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(url).then(done, old);
      else old();
    });
  });

  // Gợi ý khu vực theo ngôn ngữ trình duyệt (không tự chuyển trang).
  var box = document.getElementById('market-suggest');
  var markets = JSON.parse(document.body.getAttribute('data-markets') || '[]');
  var current = document.body.getAttribute('data-market');
  var key = 'market-suggest-dismissed';
  var dismissed = false;
  try { dismissed = localStorage.getItem(key) === '1'; } catch (e) {}
  // ?embed=1: site đang được nhúng (khung xem thử trên landing, ảnh chụp) → không gợi ý.
  var embedded = /[?&]embed=1\b/.test(location.search);
  if (!box || dismissed || embedded || markets.length < 2) return;
  var prefs = (navigator.languages || [navigator.language || '']).map(function (l) { return l.toLowerCase(); });
  var best = null;
  prefs.some(function (p) {
    var bits = p.split('-');
    return markets.some(function (m) {
      if ((bits[1] && m.country.toLowerCase() === bits[1]) || m.lang === bits[0]) { best = m; return true; }
      return false;
    });
  });
  if (!best || best.id === current) return;
  var fmt = new Intl.NumberFormat(best.lang, { style: 'currency', currency: best.currency }).formatToParts(0).find(function (x) { return x.type === 'currency'; });
  var template = box.getAttribute('data-suggest') || '';
  box.querySelector('[data-text]').textContent = template.replace('{currency}', best.currency + (fmt ? ' (' + fmt.value + ')' : ''));
  box.querySelector('[data-go]').href = best.href;
  box.querySelector('[data-close]').addEventListener('click', function () {
    box.hidden = true;
    try { localStorage.setItem(key, '1'); } catch (e) {}
  });
  box.hidden = false;
})();

// Mẫu Cứu hộ động vật: dòng ngày trên đầu báo (theo múi giờ của trại), số ngày mỗi con đã ở trại, lọc thú (loài, nhóm tuổi, hợp trẻ em / chó / mèo),
// tìm bạn hợp (cùng công thức matchScore trong render.mjs → 3 con hợp nhất), ngày hẹn gặp trong 14 ngày tới theo giờ mở, nút "Gặp …" chọn sẵn con vật,
// máy tính quyên góp / đỡ đầu (một lần / hằng tháng, công ty góp thêm, phí thẻ → tổng năm, "làm được gì"), "trong số tiền bạn góp", ca tình nguyện,
// chép số tài khoản, gửi phiếu hẹn gặp / báo đã góp / tình nguyện (Google Form hoặc kênh liên hệ). Ngày lấy bằng formatToParts theo múi giờ.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var tz = body.getAttribute('data-tz') || 'America/Los_Angeles';
  var mo = JSON.parse(body.getAttribute('data-money') || '{}');
  var NODEC = /^(VND|JPY|KRW|IDR)$/.test(mo.currency || '');
  var money = function (v) { return new Intl.NumberFormat(mo.locale || 'en-US', { style: 'currency', currency: mo.currency || 'USD', maximumFractionDigits: NODEC || Number.isInteger(v) ? 0 : 2 }).format(v); };
  var round2 = function (v) { return NODEC ? Math.round(v) : Math.round(v * 100) / 100; };
  var today = function () { var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; }); return p.year + '-' + p.month + '-' + p.day; };
  var dayNum = function (d) { return Math.round(new Date(d + 'T00:00:00Z').getTime() / 864e5); };
  var addDay = function (d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  var T0 = (window.KP_TODAY || today());

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Dòng ngày trên đầu báo ──
  var td = $('[data-today]');
  if (td) td.textContent = new Intl.DateTimeFormat(td.getAttribute('data-lang') || 'en-US', { timeZone: 'UTC', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }).format(new Date(T0 + 'T12:00:00Z'));

  // ── Thú chờ nhận nuôi: số ngày ở trại, lọc loài / tuổi / hợp với ──
  var pfm = $('[data-pet-filter]');
  var PL = pfm ? JSON.parse(pfm.getAttribute('data-l')) : {};
  $$('[data-since]').forEach(function (el) {
    var n = dayNum(T0) - dayNum(el.getAttribute('data-since'));
    if (n >= 0) el.textContent = n === 0 ? PL.today : PL.days.replace('{n}', n);
  });
  if (pfm) {
    var pfilter = function () {
      var sp = (pfm.querySelector('input[name="species"]:checked') || {}).value || '';
      var ag = (pfm.querySelector('input[name="age"]:checked') || {}).value || '';
      var need = $$('input[name="good"]:checked', pfm).map(function (c) { return c.value; });
      var n = 0;
      $$('[data-pet]').forEach(function (c) {
        var ok = (!sp || c.getAttribute('data-species') === sp) && (!ag || c.getAttribute('data-age') === ag) && need.every(function (k) { return c.getAttribute('data-' + k) === '1'; });
        c.hidden = !ok; if (ok) n++;
      });
      $('[data-pet-count]').textContent = PL.shown.replace('{n}', n);
      $('[data-pet-none]').hidden = n > 0;
    };
    pfm.addEventListener('change', pfilter);
  }

  // ── Tìm bạn hợp (cùng công thức matchScore trong render.mjs) ──
  var matchScore = function (a, q) {
    if (q.species && q.species !== 'any' && a.species !== q.species) return { ok: false, score: 0 };
    var g = a.good || {};
    if ((q.kids === 'young' && !g.kids) || (q.pets === 'dog' && !g.dogs) || (q.pets === 'cat' && !g.cats)) return { ok: false, score: 0 };
    var s = 100 - 18 * Math.abs((+a.energy || 2) - (+q.activity || 2));
    if (a.yard && q.home !== 'yard') s -= 30;
    if (q.home === 'apt' && a.size === 'l') s -= 15;
    var young = +a.ageMonths < 12;
    if (+q.alone === 2) s -= (a.species === 'dog' ? 20 : 0) + (young ? 15 : 0);
    if (+q.alone === 1 && a.species === 'dog' && young) s -= 10;
    if (q.kids === 'older' && !g.kids) s -= 25;
    return { ok: true, score: Math.max(0, Math.min(100, s)) };
  };
  var mf = $('[data-match]');
  if (mf) {
    var MD = JSON.parse(mf.getAttribute('data-d')), ML = JSON.parse(mf.getAttribute('data-l'));
    var mrun = function () {
      var v = function (k) { var r = mf.querySelector('input[name="' + k + '"]:checked'); return r ? r.value : ''; };
      var q = { species: v('species') || 'any', home: v('home'), alone: +v('alone'), kids: v('kids'), pets: v('pets'), activity: +v('activity') };
      var top = MD.map(function (a) { var r = matchScore(a, q); return { a: a, ok: r.ok, score: r.score }; })
        .filter(function (x) { return x.ok && x.score >= 50; })
        .sort(function (x, y) { return y.score - x.score || (x.a.since < y.a.since ? -1 : 1); }).slice(0, 3);
      $('[data-match-out]').innerHTML = top.map(function (x) {
        return '<li>' + (x.a.img ? '<img src="' + esc(x.a.img) + '" alt="" width="72" height="72" loading="lazy">' : '') + '<div><b>' + esc(x.a.n) + '</b><span class="mq-score">' + esc(ML.score.replace('{n}', x.score)) + '</span></div><a class="link" href="#adopt" data-meet="' + esc(x.a.id) + '">' + esc(ML.meet.replace('{name}', x.a.n)) + '</a></li>';
      }).join('');
      $('[data-match-none]').hidden = top.length > 0;
      return top.map(function (x) { return x.a.id + ':' + x.score; });
    };
    mf.addEventListener('change', mrun);
    mrun();
    mf.kpRun = mrun;
  }

  // ── Hẹn gặp: ngày trong 14 ngày tới theo giờ mở; nút "Gặp …" chọn sẵn con vật ──
  var af = $('[data-adopt]');
  if (af) {
    var HRS = JSON.parse(af.getAttribute('data-hours') || '[]');
    var fmtD = new Intl.DateTimeFormat(document.documentElement.lang || 'en', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric' });
    var dsel = $('[data-adopt-day]', af), opts = [];
    for (var di = 0; di < 21 && opts.length < 14; di++) {
      var dd = addDay(T0, di), wdd = new Date(dd + 'T00:00:00Z').getUTCDay();
      if (HRS.some(function (h) { return h.d.indexOf(wdd) >= 0; })) opts.push('<option value="' + dd + '">' + esc(fmtD.format(new Date(dd + 'T12:00:00Z'))) + '</option>');
    }
    dsel.insertAdjacentHTML('beforeend', opts.join(''));
  }
  document.addEventListener('click', function (e) {
    var m = e.target.closest('[data-meet]');
    if (!m || !af) return;
    af.elements.animal.value = m.getAttribute('data-meet');
  });

  // ── Máy tính quyên góp ──
  var calc = $('[data-calc]');
  var state = { amount: 0, freq: 'once', to: '', toName: '', yearly: 0, total: 0, fee: 0 };
  var PER_MONTH = calc ? JSON.parse(calc.getAttribute('data-l')).perMonth || '' : '';
  var spend = $('[data-spend]');
  var paintSpend = function () {
    if (!spend || !state.amount) return;
    var pcts = JSON.parse(spend.getAttribute('data-pcts'));
    $$('[data-sp]', spend).forEach(function (el) { el.textContent = money(round2(state.amount * pcts[+el.getAttribute('data-sp')])); });
    var h = $('[data-spend-head]'); if (h) h.textContent = spend.getAttribute('data-l').replace('{amount}', money(state.amount));
  };
  if (calc) {
    var d = JSON.parse(calc.getAttribute('data-d')), l = JSON.parse(calc.getAttribute('data-l'));
    var other = calc.elements.other;
    var out = function (k) { return $('[data-o="' + k + '"]', calc.closest('.give')); };
    var run = function () {
      var f = calc.elements;
      var pickAmt = calc.querySelector('input[name="amt"]:checked');
      other.hidden = !(pickAmt && pickAmt.value === 'other');
      var a = pickAmt && pickAmt.value !== 'other' ? +pickAmt.value : Math.max(0, +other.value || 0);
      var freq = calc.querySelector('input[name="freq"]:checked'); freq = freq ? freq.value : 'once';
      var match = f.match ? +f.match.value : 0;
      var fee = f.fee && f.fee.checked && d.fee && a ? round2(a * d.fee.pct / 100 + d.fee.fixed) : 0;
      var per = freq === 'monthly' ? 12 : 1;
      var yearly = a * per, total = yearly * (1 + match);
      state = { amount: a, freq: freq, to: f.to.value, toName: f.to.options[f.to.selectedIndex].text, yearly: yearly, total: total, fee: fee };
      out('head').textContent = (freq === 'monthly' ? l.monthly : l.once).replace('{price}', money(round2(a + fee)));
      out('big').textContent = a ? money(round2(total)) : '—';
      var sub = [];
      if (freq === 'monthly') sub.push(l.year.replace('{price}', money(round2(yearly))));
      if (match) sub.push(l.match.replace('{price}', money(round2(yearly * match))));
      if (fee) sub.push(l.fee.replace('{price}', money(fee)));
      out('sub').textContent = sub.length ? sub.join(' · ') : l.total;
      // "Làm được gì": mục đắt nhất trước, tối đa 3 dòng có n ≥ 1.
      var imp = d.imp.slice().sort(function (x, y) { return y.c - x.c; }), lines = [];
      imp.forEach(function (x) { var n = Math.floor(total / x.c); if (n >= 1 && lines.length < 3) lines.push('<li><b>' + n + '</b> ' + esc(x.t) + '</li>'); });
      out('can').innerHTML = lines.length ? '<li class="can-h">' + esc(l.can) + '</li>' + lines.join('') : (a ? '<li>' + esc(l.none) + '</li>' : '');
      var btn = out('btn'); if (btn) btn.textContent = l.btn.replace('{price}', money(round2(a + fee))) + (freq === 'monthly' ? ' ' + l.perMonth : '');
      paintSpend();
      return { amount: a, yearly: round2(yearly), total: round2(total), fee: fee, lines: lines.length };
    };
    calc.addEventListener('change', run);
    calc.addEventListener('input', run);
    run();
    calc.kpCalc = run;
    // "Đỡ đầu" chọn sẵn con vật.
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-give]');
      if (!a) return;
      calc.elements.to.value = a.getAttribute('data-give');
      run();
    });
  }

  // ── Chép số tài khoản ──
  $$('[data-copy]').forEach(function (b) {
    b.addEventListener('click', function () {
      var v = b.getAttribute('data-copy'), lbl = b.textContent;
      var ok = function () { b.textContent = b.getAttribute('data-done-label'); setTimeout(function () { b.textContent = lbl; }, 1800); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(v).then(ok, ok); else ok();
    });
  });

  // ── Ca tình nguyện: ngày trong N tuần tới ──
  var vf = $('[data-vol]');
  if (vf) {
    var sd = JSON.parse(vf.getAttribute('data-d')), weeks = +vf.getAttribute('data-weeks') || 3, vl = JSON.parse(vf.getAttribute('data-l'));
    var fmtDay = new Intl.DateTimeFormat(document.documentElement.lang || 'en', { timeZone: 'UTC', weekday: 'short', month: 'short', day: 'numeric' });
    var slots = [];
    for (var i = 0; i < weeks * 7; i++) {
      var day = addDay(T0, i), wd = new Date(day + 'T00:00:00Z').getUTCDay();
      sd.forEach(function (s) { if (s.d.indexOf(wd) >= 0) slots.push({ day: day, s: s, label: fmtDay.format(new Date(day + 'T12:00:00Z')) }); });
    }
    var box = $('[data-dates]', vf);
    box.innerHTML = slots.length ? slots.map(function (x, k) {
      return '<label class="sd"><input type="radio" name="slot" value="' + k + '"' + (k ? '' : ' checked') + '><span><b>' + esc(x.label) + '</b> ' + esc(x.s.n) + '<small>' + esc(x.s.s + '–' + x.s.e + (x.s.p ? ' · ' + x.s.p : '') + (x.s.age ? ' · ' + vl.age.replace('{n}', x.s.age) : '')) + '</small></span></label>';
    }).join('') : '<p class="small muted">' + esc(vl.none) + '</p>';
    vf.kpSlots = slots;
  }

  // ── Gửi phiếu (báo đã góp / tình nguyện) ──
  function wire(form, build, need) {
    if (!form) return;
    var err = $('[data-err]', form), channel = null, t0 = Date.now();
    $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
    var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
    var valid = function () {
      var ok = true;
      need.forEach(function (k) {
        var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
        var bad = k === 'phone' ? v.replace(/\D/g, '').length < 8 : k === 'email' ? !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v) : !v;
        el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
      });
      err.hidden = ok;
      if (!ok) form.querySelector('[aria-invalid="true"]').focus();
      return ok;
    };
    var gform = form.getAttribute('data-gform'), gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var o = build();
      if (o.website || Date.now() - t0 < 2500) return;
      if (!channel && !valid()) return;
      var msg = text(o), box = $('[data-done]', form);
      var done = function () { $('.order-fields', form).hidden = true; box.hidden = false; box.focus(); $$('button[data-channel]', box).forEach(function (x) { x.setAttribute('data-msg', msg); }); };
      if (!channel) {
        if (!gform) { done(); return; }
        var data = new URLSearchParams();
        Object.keys(gmap).forEach(function (k) { data.append(gmap[k], o[k] || ''); });
        fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(done, done);
        return;
      }
      var b = channel; channel = null;
      send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.product);
    });
    var ed = $('[data-edit]', form);
    if (ed) ed.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
  }
  var pf = $('[data-pledge]');
  wire(pf, function () {
    var g = function (k) { return ((pf.elements[k] || {}).value || '').trim(); };
    return { name: g('name'), phone: g('phone'), email: g('email'), product: state.toName || '', price: state.amount ? money(round2(state.amount + state.fee)) + (state.freq === 'monthly' ? ' ' + PER_MONTH : '') : '', date: T0, qty: '1', note: [g('email'), g('note')].filter(Boolean).join(' · '), page: location.href.split('#')[0], market: pf.getAttribute('data-market'), website: g('website') };
  }, ['name', 'email']);
  wire(vf, function () {
    var g = function (k) { return ((vf.elements[k] || {}).value || '').trim(); };
    var r = vf.querySelector('input[name="slot"]:checked'), x = r && vf.kpSlots ? vf.kpSlots[+r.value] : null;
    return { name: g('name'), phone: g('phone'), email: g('email'), product: x ? x.s.n : g('when'), date: x ? x.day + ' ' + x.s.s + '–' + x.s.e : g('when'), qty: g('qty') || '1', note: [g('email'), vf.elements.ageOk && vf.elements.ageOk.checked ? '✓ age' : ''].filter(Boolean).join(' · '), page: location.href.split('#')[0], market: vf.getAttribute('data-market'), website: g('website') };
  }, ['name', 'phone']);
  wire(af, function () {
    var g = function (k) { return ((af.elements[k] || {}).value || '').trim(); };
    var sel = af.elements.animal, opt = sel.options[sel.selectedIndex], hm = af.elements.home;
    var day = g('day');
    return { name: g('name'), phone: g('phone'), email: g('email'), product: sel.value ? opt.textContent : opt.textContent, price: sel.value ? opt.getAttribute('data-fee') || '' : '', date: (day ? fmtD.format(new Date(day + 'T12:00:00Z')) : g('date')) + (g('window') ? ' · ' + g('window') : ''), qty: hm ? hm.options[hm.selectedIndex].textContent : '', note: [g('email'), g('pets'), g('note')].filter(Boolean).join(' · '), page: location.href.split('#')[0], market: af.getAttribute('data-market'), website: g('website') };
  }, ['name', 'phone']);
})();
