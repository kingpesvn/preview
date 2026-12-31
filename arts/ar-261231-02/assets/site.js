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

// Mẫu Phòng tranh (kiểu A): trạng thái triển lãm theo ngày hôm nay (múi giờ của phòng tranh) + ô "Đang trưng bày" trên ảnh đầu trang,
// lọc bộ sưu tập (chất liệu, giá tối đa, chỉ tranh còn bán), tính giá mang tranh về nhà (khung theo chu vi, giao hàng, thuế, trả góp không lãi),
// nút "Giữ tác phẩm" mang kèm xuống form hẹn xem; form chặn ngày phòng tranh nghỉ. Gửi Google Form hoặc tin nhắn soạn sẵn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { var i = Math.round(v * 100) % 100 === 0; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: i ? 0 : 2, maximumFractionDigits: i ? 0 : 2 }).format(v); };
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

  // Ngày hôm nay theo múi giờ phòng tranh ('YYYY-MM-DD'); ?today=YYYY-MM-DD để thử.
  var today = (function () {
    var q = /[?&]today=(\d{4}-\d{2}-\d{2})/.exec(location.search); if (q) return q[1];
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: D.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); }
  })();
  var dayN = function (s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5 : null; };
  var status = function (a, b) {
    var t = dayN(today), x = dayN(a), y = dayN(b);
    if (t == null || x == null || y == null) return { state: 'past', days: 0 };
    if (t < x) return { state: 'soon', days: x - t };
    if (t <= y) return { state: 'now', days: y - t + 1 };
    return { state: 'past', days: t - y };
  };
  var fmt = function (s) { var d = dayN(s); return d == null ? '' : new Intl.DateTimeFormat(loc, { day: 'numeric', month: 'long', timeZone: 'UTC' }).format(new Date(d * 864e5)); };
  window.kpGallery = { today: today, status: status };

  // ── Triển lãm ──
  var list = $('.shows');
  if (list) {
    var SL = JSON.parse(list.getAttribute('data-l'));
    var label = function (s) {
      if (s.state === 'now') return s.days === 1 ? SL.lastDay : SL.left.replace('{n}', s.days);
      if (s.state === 'soon') return s.days === 1 ? SL.tomorrow : SL.opens.replace('{n}', s.days);
      return SL.past;
    };
    var counts = { now: 0, soon: 0, past: 0 };
    $$('[data-show]', list).forEach(function (li) {
      var s = status(li.getAttribute('data-start'), li.getAttribute('data-end'));
      li.setAttribute('data-state', s.state); counts[s.state]++;
      var b = $('[data-badge]', li); b.textContent = label(s); b.className = 'badge badge--' + s.state;
    });
    // Sắp: đang trưng bày theo ngày kết thúc gần nhất, sắp mở theo ngày mở gần nhất, đã qua mới nhất trước.
    var items = $$('[data-show]', list);
    items.sort(function (a, b) {
      var sa = a.getAttribute('data-state'), sb = b.getAttribute('data-state');
      var k = sa === 'past' ? -dayN(a.getAttribute('data-end')) : sa === 'now' ? dayN(a.getAttribute('data-end')) : dayN(a.getAttribute('data-start'));
      var j = sb === 'past' ? -dayN(b.getAttribute('data-end')) : sb === 'now' ? dayN(b.getAttribute('data-end')) : dayN(b.getAttribute('data-start'));
      return k - j;
    }).forEach(function (li) { list.appendChild(li); });
    var none = $('[data-show-none]');
    var tab = function (k) {
      $$('[data-tab]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-tab') === k ? 'true' : 'false'); });
      var n = 0; items.forEach(function (li) { var on = li.getAttribute('data-state') === k; li.hidden = !on; if (on) n++; });
      if (none) none.hidden = n > 0;
    };
    $$('[data-tab]').forEach(function (b) { b.addEventListener('click', function () { tab(b.getAttribute('data-tab')); }); });
    tab(counts.now ? 'now' : counts.soon ? 'soon' : 'past');
    // Ô "Đang trưng bày" trên ảnh đầu trang (triển lãm kết thúc sớm nhất trong các triển lãm đang mở).
    var now = (D.shows || []).filter(function (x) { return status(x.a, x.b).state === 'now'; }).sort(function (a, b) { return dayN(a.b) - dayN(b.b); })[0];
    var card = $('[data-now]');
    if (card && now) {
      $('[data-now-label]', card).textContent = SL.onView;
      $('[data-now-title]', card).textContent = now.t;
      $('[data-now-meta]', card).textContent = now.by + ' · ' + SL.until.replace('{date}', fmt(now.b));
      card.hidden = false;
    }
  }

  // ── Bộ sưu tập: lọc ──
  var filters = $('[data-filters]');
  if (filters) {
    var medium = 'all';
    var applyF = function () {
      var max = +($('[data-max]', filters).value || 0), avail = $('[data-avail]', filters).checked, n = 0;
      $$('[data-art]').forEach(function (li) {
        var ok = (medium === 'all' || li.getAttribute('data-medium') === medium) && (!max || +li.getAttribute('data-price') <= max) && (!avail || li.getAttribute('data-status') === 'available');
        li.hidden = !ok; if (ok) n++;
      });
      var none = $('[data-art-none]'); if (none) none.hidden = n > 0;
    };
    $$('[data-medium]', filters).forEach(function (b) {
      b.addEventListener('click', function () {
        medium = b.getAttribute('data-medium');
        $$('[data-medium]', filters).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
        applyF();
      });
    });
    $$('select, input', filters).forEach(function (el) { el.addEventListener('change', applyF); });
    filters.addEventListener('submit', function (e) { e.preventDefault(); });
  }

  // ── Tính giá mang tranh về nhà ──
  var toUnit = function (cm, u) { return u === 'in' ? Math.round((+cm || 0) / 2.54 * 10) / 10 : Math.round(+cm || 0); };
  var quote = function (art, frameId, shipId, months) {
    var price = art.p, perimeter = Math.ceil(2 * (toUnit(art.w, D.unit) + toUnit(art.h, D.unit)));
    var f = (D.frames || []).filter(function (x) { return x.id === frameId; })[0];
    var frame = f ? r2(f.base + f.rate * perimeter) : 0;
    var s = (D.ships || []).filter(function (x) { return x.id === shipId; })[0];
    var ship = s ? r2(s.fee + price * s.pct / 100) : 0;
    var tax = r2((price + frame) * D.tax / 100), total = r2(price + frame + ship + tax);
    var planOk = total >= (D.plan.min || 0), m = planOk && D.plan.months.indexOf(+months) >= 0 ? +months : 0;
    return { price: price, perimeter: perimeter, frame: frame, ship: ship, tax: tax, total: total, months: m, monthly: m ? r2(total / m) : 0, planOk: planOk, f: f, s: s };
  };
  window.kpGallery.quote = quote;
  var calc = $('[data-calc]'), est = null;
  if (calc) {
    var QL = JSON.parse(calc.getAttribute('data-l'));
    var set = function (k, v) { var el = $('[data-' + k + ']', calc); if (el) el.textContent = v; };
    var row = function (k, on) { var el = $('[data-row-' + k + ']', calc); if (el) el.hidden = !on; };
    var run = function () {
      var art = D.arts.filter(function (a) { return a.id === calc.art.value; })[0] || D.arts[0];
      var fr = (calc.querySelector('input[name="frame"]:checked') || {}).value || '';
      var mo = calc.months ? calc.months.value : 0;
      var q = quote(art, fr, calc.ship.value, mo);
      set('size', QL.size.replace('{size}', toUnit(art.h, D.unit) + ' × ' + toUnit(art.w, D.unit) + ' ' + D.unit).replace('{p}', q.perimeter).replace('{unit}', D.unit));
      set('s-price', money(q.price));
      row('frame', !!q.f); set('l-frame', QL.frame.replace('{p}', q.perimeter).replace('{unit}', D.unit)); set('s-frame', '+' + money(q.frame));
      row('ship', !!q.s && q.ship > 0); set('l-ship', q.s ? QL.ship.replace('{name}', q.s.n) : ''); set('s-ship', '+' + money(q.ship));
      set('s-tax', '+' + money(q.tax));
      set('out-total', money(q.total));
      set('out-month', q.months ? QL.monthly.replace('{n}', q.months).replace('{price}', money(q.monthly)) : '');
      var pn = $('[data-plan-note]', calc); if (pn) { pn.hidden = q.planOk || !(+mo); pn.textContent = QL.planMin.replace('{min}', money(D.plan.min)); }
      $('[data-reserved]', calc).hidden = art.st !== 'reserved';
      est = { art: art.n + ' · ' + art.by, frame: q.f ? q.f.n : '—', ship: q.s ? q.s.n : '—', plan: q.months ? QL.monthly.replace('{n}', q.months).replace('{price}', money(q.monthly)) : QL.full, total: q.total };
      body.setAttribute('data-total', q.total);
    };
    $$('input, select', calc).forEach(function (el) { el.addEventListener('input', run); el.addEventListener('change', run); });
    calc.addEventListener('submit', function (e) { e.preventDefault(); });
    $$('[data-pick-art]').forEach(function (a) { a.addEventListener('click', function () { calc.art.value = a.getAttribute('data-pick-art'); run(); }); });
    run();
  }

  // ── Hẹn xem / hỏi tranh ──
  var form = $('[data-req]');
  if (!form) return;
  var chosen = $('[data-chosen]', form);
  var syncChosen = function () {
    if (!est || !chosen) return;
    chosen.textContent = est.art + ' · ' + est.frame + ' · ' + est.ship + ' · ' + money(est.total) + ' · ' + est.plan;
    chosen.hidden = false;
    var sel = form.querySelector('select[name="art"]');
    if (sel) for (var i = 0; i < sel.options.length; i++) if (sel.options[i].text === est.art) sel.selectedIndex = i;
  };
  var go = $('[data-to-contact]'); if (go) go.addEventListener('click', syncChosen);
  var err = $('[data-err]', form), channel = null;
  var closed = JSON.parse($('[data-submit]', form).getAttribute('data-closed') || '[]');
  var dateEl = $('[data-visit-date]', form), cErr = $('[data-closed-err]', form);
  var badDay = function () { var d = dayN(dateEl && dateEl.value); return d != null && closed.indexOf(new Date(d * 864e5).getUTCDay()) >= 0; };
  if (dateEl) { dateEl.min = today; dateEl.addEventListener('change', function () { cErr.hidden = !badDay(); dateEl.setAttribute('aria-invalid', badDay() ? 'true' : 'false'); }); }
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var withEst = chosen && !chosen.hidden && est;
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: get('art'),
      qty: withEst ? est.frame : '', size: withEst ? est.ship : '', date: get('date'), address: withEst ? est.plan : '',
      price: withEst ? money(est.total) : '', note: get('note'), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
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
    err.hidden = ok;
    if (badDay()) { cErr.hidden = false; ok = false; }
    if (!ok) (form.querySelector('[aria-invalid="true"]') || dateEl).focus();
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
