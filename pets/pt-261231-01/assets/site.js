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

// Mẫu Dắt chó & trông thú (kiểu B): lịch đi dạo hàng tuần (cùng công thức careQuote trong render.mjs), trông qua đêm khi đi xa (cùng sitQuote),
// tra khu vực theo ZIP / postcode (cùng areaFor), nút "Đặt lịch" mang lựa chọn xuống form.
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

  // ── Lịch đi dạo hàng tuần ──
  var pf = $('[data-planner]'), est = null;
  if (pf) {
    var D = JSON.parse(pf.getAttribute('data-d')), PL = JSON.parse(pf.getAttribute('data-l'));
    var find = function (list, id) { return list.filter(function (x) { return x.id === id; })[0]; };
    var val = function (n) { var el = pf.querySelector('input[name="' + n + '"]:checked'); return el ? el.value : ''; };
    var run = function () {
      var s = find(D.svc, val('svc')), n = +val('visits') || 1, pets = +val('pets') || 1;
      if (!s) return;
      var ads = $$('input[name="addon"]:checked', pf).map(function (x) { return find(D.addons, x.value); }).filter(Boolean);
      var each = r2(s.p + ads.reduce(function (a, x) { return a + x.p; }, 0) + Math.max(0, pets - 1) * (D.extraPet || 0));
      var gross = r2(each * n);
      var tier = D.bundles.filter(function (b) { return n >= b.from; }).sort(function (a, b) { return b.from - a.from; })[0];
      var pct = tier ? tier.pct : 0, off = r2(gross * pct / 100), weekly = r2(gross - off);
      var monthly = Math.round(weekly * D.weeks);
      $$('.plan', pf).forEach(function (l) { l.classList.toggle('is-on', l.querySelector('input').checked); });
      $('[data-weekly]', pf).textContent = money(weekly);
      $('[data-visit]', pf).textContent = PL.visit.replace('{price}', money(r2(weekly / n)));
      $('[data-l-plan]', pf).textContent = s.n + ' · ' + PL.times.replace('{n}', n) + ' · ' + PL.pets.replace('{n}', pets);
      $('[data-s-gross]', pf).textContent = money(gross);
      $('[data-row-off]', pf).hidden = !pct;
      $('[data-l-off]', pf).textContent = PL.off.replace('{pct}', pct);
      $('[data-s-off]', pf).textContent = '−' + money(off);
      $('[data-s-month]', pf).textContent = money(monthly);
      est = { kind: 'walk', id: s.id, n: s.n, size: [PL.times.replace('{n}', n), PL.pets.replace('{n}', pets)].concat(ads.map(function (a) { return a.n; })).join(' · '), price: money(weekly) };
      est.text = PL.summary.replace('{svc}', s.n).replace('{times}', PL.times.replace('{n}', n)).replace('{price}', money(weekly));
    };
    pf.addEventListener('change', run); pf.addEventListener('input', run);
    run();
  }

  // ── Trông qua đêm ──
  var sf = $('[data-sit]'), sest = null;
  if (sf) {
    var S = JSON.parse(sf.getAttribute('data-d')), SL = JSON.parse(sf.getAttribute('data-l'));
    var st = $('[data-start]', sf), en = $('[data-end]', sf);
    var iso = function (d) { return d.toISOString().slice(0, 10); };
    var now = new Date(); st.min = iso(now); en.min = iso(now);
    var srun = function () {
      var tot = $('[data-sit-total]', sf), sub = $('[data-sit-sub]', sf);
      sest = null;
      if (st.value) en.min = st.value;
      if (!st.value || !en.value) return;
      var nights = Math.round((Date.parse(en.value + 'T00:00:00Z') - Date.parse(st.value + 'T00:00:00Z')) / 86400000);
      if (!(nights > 0)) { tot.textContent = '—'; sub.textContent = SL.bad; return; }
      if (nights < S.min) { tot.textContent = '—'; sub.textContent = SL.min.replace('{n}', S.min); return; }
      var pets = +((sf.querySelector('input[name="spets"]:checked') || {}).value || 1);
      var per = r2(S.rate + Math.max(0, pets - 1) * (S.extraPet || 0)), hol = 0;
      for (var i = 0; i < nights; i++) { var d = new Date(st.value + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + i); var k = iso(d); if (S.holidays.indexOf(k) >= 0 || S.holidays.indexOf(k.slice(5)) >= 0) hol++; }
      var total = r2(per * nights + per * hol * S.pct / 100);
      tot.textContent = money(total);
      sub.textContent = SL.nights.replace('{n}', nights).replace('{price}', money(per)) + (hol ? ' · ' + SL.holiday.replace('{n}', hol).replace('{pct}', S.pct) : '');
      sest = { kind: 'sit', id: S.id, n: S.n, size: SL.nights.replace('{n}', nights).replace('{price}', money(per)), price: money(total), start: st.value };
      sest.text = SL.summary.replace('{n}', nights).replace('{start}', st.value).replace('{price}', money(total));
    };
    sf.addEventListener('change', srun); sf.addEventListener('input', srun);
    srun();
  }

  // ── Khu vực ──
  var outward = function (code) {
    var raw = String(code || '').toUpperCase().trim();
    if (/^\d/.test(raw)) { var d = raw.replace(/\D/g, ''); return d.length >= 5 ? d.slice(0, 5) : ''; }
    var s = raw.replace(/[^A-Z0-9 ]/g, '');
    if (s.indexOf(' ') >= 0) return s.split(/\s+/)[0];
    return s.length >= 5 ? s.slice(0, -3) : s.length >= 2 ? s : '';
  };
  var af = $('[data-area]');
  if (af) {
    var A = JSON.parse(af.getAttribute('data-areas')), AL = JSON.parse(af.getAttribute('data-l'));
    af.addEventListener('submit', function (e) {
      e.preventDefault();
      var raw = $('[data-code]', af).value || '', c = outward(raw), out = $('[data-area-out]', af);
      if (!c) { out.textContent = AL.short; out.className = 'area-out is-bad'; return; }
      var a = A.filter(function (x) { return x.codes.indexOf(c) >= 0; })[0];
      out.textContent = a ? AL.yes.replace('{area}', a.n).replace('{slots}', a.slots) : AL.no;
      out.className = 'area-out ' + (a ? 'is-ok' : 'is-bad');
      var fc = $('[data-req] input[name="code"]'); if (fc) fc.value = raw.trim().toUpperCase();
    });
  }

  // ── Đặt lịch ──
  var form = $('[data-req]');
  if (!form) return;
  var chosen = $('[data-chosen]', form), pick = null;
  $$('[data-to-contact]').forEach(function (go) {
    go.addEventListener('click', function () {
      var e = go.getAttribute('data-to-contact') === 'sit' ? sest : est;
      if (!e || !chosen) return;
      pick = e; chosen.textContent = e.text; chosen.hidden = false;
      form.service.value = e.id;
      if (e.start) form.start.value = e.start;
    });
  });
  var err = $('[data-err]', form), channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var sel = form.service.options[form.service.selectedIndex];
    var same = pick && chosen && !chosen.hidden && pick.id === get('service');
    var note = [get('pet'), get('code'), get('note')].filter(Boolean).join(' · ');
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: sel ? sel.text : '', date: get('start'),
      size: same ? pick.size : '', price: same ? pick.price : '', note: note, page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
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
