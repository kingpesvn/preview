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

// Mẫu Vệ sinh hồ bơi (kiểu B): tính giá gói bảo dưỡng (gói × cỡ hồ × tần suất + dịch vụ thêm; cùng công thức planQuote trong render.mjs),
// kiểm tra chỉ số nước (cùng waterCheck), tra khu vực phục vụ theo ZIP / postcode (cùng areaFor), nút "Xin báo giá" mang gói xuống form.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { var i = Math.round(v * 100) % 100 === 0; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: i ? 0 : 2, maximumFractionDigits: i ? 0 : 2 }).format(v); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Gói bảo dưỡng ──
  var pf = $('[data-planner]'), est = null;
  if (pf) {
    var D = JSON.parse(pf.getAttribute('data-d')), PL = JSON.parse(pf.getAttribute('data-l'));
    var find = function (list, id) { return list.filter(function (x) { return x.id === id; })[0]; };
    var val = function (n) { var el = pf.querySelector('input[name="' + n + '"]:checked'); return el ? el.value : ''; };
    var run = function () {
      var p = find(D.plans, val('plan')), s = find(D.sizes, val('size')), f = find(D.freq, val('freq'));
      if (!p || !s || !f) return;
      var ads = $$('input[name="addon"]:checked', pf).map(function (x) { return find(D.addons, x.value); }).filter(Boolean);
      var service = r2(p.p * (1 + s.pct / 100) * f.factor);
      var extra = r2(ads.reduce(function (a, x) { return a + x.p; }, 0));
      var monthly = Math.round(service + extra), perVisit = r2(monthly / f.v);
      $$('.plan', pf).forEach(function (l) { l.classList.toggle('is-on', l.querySelector('input').checked); });
      $('[data-monthly]', pf).textContent = money(monthly);
      $('[data-visit]', pf).textContent = PL.visit.replace('{price}', money(perVisit)) + ' · ' + PL.visits.replace('{n}', (Math.round(f.v * 10) / 10).toLocaleString(loc));
      $('[data-l-plan]', pf).textContent = p.n + ' · ' + s.n + ' · ' + f.n;
      $('[data-s-plan]', pf).textContent = money(service);
      $('[data-row-extra]', pf).hidden = !ads.length;
      $('[data-s-extra]', pf).textContent = money(extra);
      est = { plan: p, size: s, freq: f, addons: ads, monthly: monthly };
    };
    pf.addEventListener('change', run); pf.addEventListener('input', run);
    run();
  }

  // ── Kiểm tra nước ──
  var wf = $('[data-water]');
  if (wf) {
    var R = JSON.parse(wf.getAttribute('data-r')), WL = JSON.parse(wf.getAttribute('data-l'));
    var wrun = function () {
      var bad = [], filled = 0;
      Object.keys(R).forEach(function (k) {
        var el = wf.querySelector('[name="' + k + '"]'), o = $('[data-st="' + k + '"]', wf), v = el.value.trim();
        if (v === '' || isNaN(+v)) { o.textContent = ''; o.className = ''; return; }
        filled++;
        var st = +v < R[k][0] ? 'low' : +v > R[k][1] ? 'high' : 'ok';
        o.textContent = WL[st]; o.className = 'st st--' + st;
        if (st !== 'ok') bad.push(WL.tip[k + '_' + st]);
      });
      var out = $('[data-water-out]', wf);
      out.textContent = !filled ? WL.empty : bad.length ? WL.bad + ' ' + bad.join(' ') : WL.allOk;
      out.className = 'water-out' + (filled ? (bad.length ? ' is-bad' : ' is-ok') : '');
    };
    wf.addEventListener('input', wrun);
    wrun();
  }

  // ── Khu vực phục vụ ──
  var af = $('[data-area]');
  if (af) {
    var A = JSON.parse(af.getAttribute('data-areas')), AL = JSON.parse(af.getAttribute('data-l'));
    af.addEventListener('submit', function (e) {
      e.preventDefault();
      var c = ($('[data-code]', af).value || '').replace(/\D/g, ''), out = $('[data-area-out]', af);
      if (c.length < 4) { out.textContent = AL.short; out.className = 'area-out is-bad'; return; }
      var a = A.filter(function (x) { return x.codes.indexOf(c) >= 0; })[0];
      out.textContent = a ? AL.yes.replace('{area}', a.n).replace('{day}', AL.days[a.day] || '') : AL.no;
      out.className = 'area-out ' + (a ? 'is-ok' : 'is-bad');
      var fc = $('[data-req] input[name="code"]'); if (fc) fc.value = c;
    });
  }

  // ── Xin báo giá ──
  var form = $('[data-req]');
  if (!form) return;
  var chosen = $('[data-chosen]', form);
  var go = $('[data-to-contact]');
  if (go) go.addEventListener('click', function () {
    if (!est || !chosen) return;
    chosen.textContent = PL.summary.replace('{plan}', est.plan.n).replace('{size}', est.size.n).replace('{freq}', est.freq.n).replace('{price}', money(est.monthly));
    chosen.hidden = false;
    form.plan.value = est.plan.id;
  });
  var err = $('[data-err]', form), channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var sel = form.plan.options[form.plan.selectedIndex];
    var same = est && chosen && !chosen.hidden && est.plan.id === get('plan');
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: sel ? sel.text : '', date: get('code'),
      size: same ? [est.size.n, est.freq.n].concat(est.addons.map(function (a) { return a.n; })).join(' · ') : '',
      price: same ? money(est.monthly) : '', note: get('note'), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    err.hidden = ok; if (!ok) form.querySelector('[aria-invalid="true"]').focus();
    return ok;
  };
  var gform = form.getAttribute('data-gform');
  var gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null;
  var t0 = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = order();
    if (o.website || Date.now() - t0 < 2500) return;
    if (!channel && !valid()) return;
    var msg = text(o), box = $('[data-done]', form);
    var done = function () { $('.order-fields', form).hidden = true; box.hidden = false; box.focus(); $$('button[data-channel]', box).forEach(function (x) { x.setAttribute('data-msg', msg); }); };
    if (!channel) {
      if (!gform) { done(); return; }
      var data = new URLSearchParams();
      Object.keys(gmap).forEach(function (k) { data.append(gmap[k], o[k] || ''); });
      var btn = $('[data-submit]', form); btn.disabled = true;
      fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () {
        btn.disabled = false; var f3 = box.querySelector('button[data-channel]');
        if (f3) send(f3.getAttribute('data-channel'), f3.getAttribute('data-href'), msg, $('.form-msg', form), o.product);
      });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.product);
  });
  var edit = $('[data-edit]', form);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
