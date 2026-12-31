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

// Mẫu Công ty bảo vệ (kiểu A): tự tính chi phí bảo vệ — giờ ca (qua đêm), giờ đêm cộng %, thứ Bảy/CN cộng %, ca ngắn tính tối thiểu,
// có vũ trang cộng %, tuần tra xe (lượt mỗi đêm × số đêm × giá); cố định theo tuần (× 52 / 12 ra tháng, số bảo vệ trong danh sách trực)
// hoặc một ngày (sự kiện). Nút "Xin khảo sát" mang ước tính xuống form liên hệ. Gửi Google Form hoặc tin nhắn soạn sẵn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { var i = Math.round(v * 100) % 100 === 0; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: i ? 0 : 2, maximumFractionDigits: i ? 0 : 2 }).format(v); };
  var num = function (v) { return new Intl.NumberFormat(loc, { maximumFractionDigits: 2 }).format(v); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var D = JSON.parse(body.getAttribute('data-d') || '{}');

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  var toMin = function (s) { var m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : null; };
  var shiftHours = function (a, b) { a = toMin(a); b = toMin(b); if (a == null || b == null) return 0; var d = (b - a + 1440) % 1440; return (d || 1440) / 60; };
  var nightHours = function (start, end, from, to) {
    var a = toMin(start), len = shiftHours(start, end) * 60, f = toMin(from), t = toMin(to), n = 0;
    if (a == null || !len || f == null || t == null) return 0;
    for (var m = a; m < a + len; m += 15) { var x = m % 1440; if (f > t ? x >= f || x < t : x >= f && x < t) n += 15; }
    return n / 60;
  };

  var calc = $('[data-calc]');
  var est = null;
  if (calc) {
    var L = JSON.parse(calc.getAttribute('data-l'));
    var parse = function (s) { var p = (s || '').split('-'); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; };
    var run = function () {
      var svc = D.svc.filter(function (s) { return s.id === calc.svc.value; })[0] || D.svc[0];
      var guards = Math.max(1, Math.min(20, Math.floor(+calc.guards.value || 1)));
      var once = (calc.querySelector('input[name="term"]:checked') || {}).value === 'once';
      $('[data-days-box]', calc).hidden = once; $('[data-date-box]', calc).hidden = !once;
      var days;
      if (once) { var d = parse($('[data-event-date]', calc).value); days = [d ? d.getDay() : 5]; }
      else days = $$('input[name="day"]:checked', calc).map(function (x) { return +x.value; });
      var start = calc.start.value, end = calc.end.value, Q = D.q;
      var h = shiftHours(start, end), nh = Math.min(h, nightHours(start, end, Q.nightFrom, Q.nightTo)), billed = Math.max(h, Q.minHours);
      var base = 0, night = 0, weekend = 0, gh = 0;
      days.forEach(function (d) {
        var b = billed * svc.p * guards, n = nh * svc.p * guards * Q.nightPct / 100;
        base += b; night += n; gh += billed * guards;
        if (d === 0 || d === 6) weekend += (b + n) * Q.weekendPct / 100;
      });
      var armedEl = $('[data-armed]', calc), armed = armedEl && armedEl.checked ? (base + night + weekend) * D.armed / 100 : 0;
      var patEl = $('[data-patrol]', calc), vbox = $('[data-visits-box]', calc), visits = 0, pat = 0;
      if (vbox) { vbox.hidden = !(patEl && patEl.checked); visits = patEl && patEl.checked ? Math.max(1, Math.floor(+$('[data-visits]', calc).value || 1)) : 0; pat = D.patrol * visits * (once ? 1 : days.length); }
      var total = r2(base + night + weekend + armed + pat);
      var set = function (k, v) { var el = $('[data-' + k + ']', calc); if (el) el.textContent = v; };
      var row = function (k, on) { var el = $('[data-row-' + k + ']', calc); if (el) el.hidden = !on; };
      var none = !once && !days.length;
      set('shift-note', (h ? num(h) + ' h' : '') + (toMin(end) <= toMin(start) ? ' · ' + L.overnight : ''));
      set('out-label', once ? L.once : L.perWeek);
      set('out-total', none ? '—' : money(total));
      set('out-month', none ? L.noDays : once ? '' : L.summary.replace('{month}', money(Math.round(total * 52 / 12))));
      set('l-hours', L.hours.replace('{n}', num(gh)).replace('{price}', money(svc.p)));
      set('s-base', money(r2(base)));
      row('night', night > 0); set('l-night', L.night.replace('{n}', num(nh * guards * days.length)).replace('{pct}', Q.nightPct)); set('s-night', '+' + money(r2(night)));
      row('weekend', weekend > 0); set('s-weekend', '+' + money(r2(weekend)));
      row('armed', armed > 0); set('s-armed', '+' + money(r2(armed)));
      row('patrol', pat > 0); set('l-patrol', L.patrol.replace('{n}', visits * (once ? 1 : days.length))); set('s-patrol', money(r2(pat)));
      var roster = once ? guards : Math.ceil(gh / (Q.fte || 40));
      set('roster', none ? '' : (once ? L.rosterOnce : L.roster).replace('{n}', roster).replace('{h}', num(gh)));
      var mn = $('[data-min-note]', calc); mn.hidden = !(h > 0 && h < Q.minHours); mn.textContent = L.min.replace('{n}', Q.minHours);
      est = none ? null : { svc: svc.n, guards: guards, shift: start + '–' + end, days: once ? $('[data-event-date]', calc).value : days.length, once: once, total: total, month: once ? total : Math.round(total * 52 / 12) };
      body.setAttribute('data-total', total);
    };
    $$('input, select', calc).forEach(function (el) { el.addEventListener('input', run); el.addEventListener('change', run); });
    calc.addEventListener('submit', function (e) { e.preventDefault(); });
    $$('[data-pick-svc]').forEach(function (a) { a.addEventListener('click', function () { calc.svc.value = a.getAttribute('data-pick-svc'); run(); }); });
    run();
  }

  // ── Liên hệ ──
  var form = $('[data-req]');
  if (!form) return;
  var chosen = $('[data-chosen]', form);
  var syncChosen = function () {
    if (!est || !chosen) return;
    var L = JSON.parse(calc.getAttribute('data-l'));
    chosen.textContent = (est.once ? L.summaryOnce : L.summary.replace('{month}', money(est.month))).replace('{total}', money(est.total)) + ' · ' + est.svc + ' · ' + est.guards + ' × ' + est.shift;
    chosen.hidden = false;
    var sel = form.querySelector('select[name="service"]');
    if (sel) for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === est.svc) sel.selectedIndex = i;
  };
  var go = $('[data-to-contact]'); if (go) go.addEventListener('click', syncChosen);
  var err = $('[data-err]', form), channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: get('service') + (get('company') ? ' · ' + get('company') : ''),
      qty: est ? String(est.guards) : '', size: est ? est.shift + ' · ' + (est.once ? est.days : est.days + '/7') : '', date: get('date'), address: get('address'),
      price: chosen && !chosen.hidden && est ? money(est.total) : '', note: get('note'), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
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
