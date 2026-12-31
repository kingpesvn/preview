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

// Mẫu Thợ đa năng (handyman), kiểu J:
//   Khung giờ đến gần nhất: khung đầu tiên còn cách bây giờ ≥ 60 phút, trong ngày làm việc (giờ của thợ, theo múi giờ thợ).
//   Bảng việc: lọc theo loại; nút "Thêm vào danh sách" tăng số lượng việc đó trong form và cuộn tới form.
//   Báo giá (cùng công thức handyQuote trong render.mjs): tiền việc = Σ giá trọn gói × số lượng + giá giờ × giờ việc khác;
//   phí đến nhà (miễn khi tiền việc ≥ freeOver); tiền việc nhỏ hơn giá tối thiểu (giá giờ × minHours) thì tính giá tối thiểu;
//   buổi rẻ nhất có đủ giờ (nửa ngày / cả ngày, đã gồm phí đến) rẻ hơn thì chọn buổi và báo tiết kiệm.
//   Thời gian: Σ phút × số lượng + giờ việc khác; xong lúc: từ đầu khung giờ đến, chỉ tính trong giờ làm, hết giờ thì sang ngày làm kế tiếp; quá một ngày → số lần đến.
//   Form không cho chọn ngày đã qua, báo ngày nghỉ, khung đã qua của hôm nay; cần ít nhất một việc; gửi Google Form hoặc tin nhắn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var tz = body.getAttribute('data-tz') || 'America/New_York';
  var locale = body.getAttribute('data-locale') || 'en-US';
  var hours = JSON.parse(body.getAttribute('data-hours') || '[]');
  var slots = JSON.parse(body.getAttribute('data-slots') || '[]');
  var closed = JSON.parse(body.getAttribute('data-closed') || '[]');
  var now = function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { date: p.year + '-' + p.month + '-' + p.day, min: +p.hour * 60 + +p.minute };
  };
  var D = function (iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); };
  var iso = function (d) { return d.toISOString().slice(0, 10); };
  var add = function (d, n) { var x = new Date(d.getTime()); x.setUTCDate(x.getUTCDate() + n); return x; };
  var toMin = function (s) { var p = String(s).split(':'); return +p[0] * 60 + +p[1]; };
  var hm = function (m) { return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
  var dayHours = function (wd) {
    if (closed.indexOf(wd) >= 0) return null;
    var h = hours.filter(function (x) { return (x.days || []).indexOf(wd) >= 0; })[0];
    return h ? { open: toMin(h.open), close: toMin(h.close) } : null;
  };
  var nextOpen = function (d) { for (var i = 1; i < 15; i++) { var x = add(d, i); var h = dayHours(x.getUTCDay()); if (h) return { d: x, h: h }; } return null; };
  var finish = function (d, start, need) {
    var h = dayHours(d.getUTCDay());
    if (!h) return null;
    var t = Math.max(start, h.open), left = need;
    for (var i = 0; i < 30; i++) {
      var can = h.close - t;
      if (left <= can) return { d: d, m: t + left, days: i };
      left -= Math.max(0, can);
      var n = nextOpen(d); if (!n) return null;
      d = n.d; h = n.h; t = h.open;
    }
    return null;
  };
  var dayFmt = new Intl.DateTimeFormat(locale, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });

  // ── Khung giờ đến gần nhất ──
  var ns = $('[data-next-slot]');
  if (ns && slots.length) {
    var nl = JSON.parse(ns.getAttribute('data-l')), n0 = now(), d0 = D(n0.date), found = null;
    for (var i = 0; i < 14 && !found; i++) {
      var d = add(d0, i), h = dayHours(d.getUTCDay());
      if (!h) continue;
      for (var j = 0; j < slots.length; j++) {
        var m = toMin(slots[j]);
        if (m < h.open || m >= h.close) continue;
        if (i === 0 && m < n0.min + 60) continue;
        found = { i: i, d: d, s: slots[j] }; break;
      }
    }
    if (found) {
      $('[data-next-text]', ns).textContent = (found.i === 0 ? nl.today : found.i === 1 ? nl.tomorrow : dayFmt.format(found.d)) + ' · ' + found.s;
      ns.hidden = false;
    }
  }

  // ── Lọc loại việc ──
  var kindsEl = $('[data-kinds]'), list = $('[data-tasks]');
  if (kindsEl && list) kindsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-kind]'); if (!b) return;
    var k = b.getAttribute('data-kind');
    $$('[data-kind]', kindsEl).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    $$('.svc-card', list).forEach(function (c) { c.hidden = !!k && c.getAttribute('data-kind') !== k; });
  });

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    } else show(text);
  }

  var form = $('[data-book]');
  if (!form) return;
  var Dt = JSON.parse(form.getAttribute('data-d')), Lb = JSON.parse(form.getAttribute('data-l'));
  var f0 = new Intl.NumberFormat(locale, { style: 'currency', currency: form.getAttribute('data-currency'), maximumFractionDigits: 0 });
  var money = function (v) { return f0.format(v); };
  var dur = function (m) { return m >= 60 ? Lb.hours.replace('{n}', String(Math.round(m / 6) / 10)) : Lb.minutes.replace('{n}', m); };
  var dateEl = $('[data-date]', form), slotEl = form.querySelector('select[name="slot"]');
  var today = now().date;
  dateEl.min = today;
  if (!dateEl.value) {
    var nn = now(), dd = D(today);
    for (var k = 0; k < 14; k++) {
      var hh = dayHours(add(dd, k).getUTCDay());
      if (hh && (k > 0 || slots.some(function (s) { return toMin(s) >= nn.min + 60 && toMin(s) < hh.close; }))) { dateEl.value = iso(add(dd, k)); break; }
    }
  }
  var qtyIn = function (id) { return form.querySelector('input[name="q_' + id + '"]'); };
  var clamp = function (el) { var v = Math.max(0, Math.min(+el.max || 10, Math.floor(+el.value || 0))); el.value = v; return v; };

  // Cùng công thức với handyQuote() trong render.mjs.
  var quote = function (items, extraHours) {
    var work = items.reduce(function (s, x) { return s + x.p * x.qty; }, 0) + Dt.rate * extraHours;
    var minutes = items.reduce(function (s, x) { return s + x.m * x.qty; }, 0) + Math.round(extraHours * 60);
    var fee = +Dt.trip.fee || 0, freeOver = +Dt.trip.freeOver || 0;
    var tripOn = fee > 0 && !(freeOver > 0 && work >= freeOver);
    var minCharge = Dt.rate * Dt.minHours;
    var minApplied = work > 0 && work < minCharge;
    var itemsTotal = work > 0 ? Math.max(work, minCharge) + (tripOn ? fee : 0) : 0;
    var hrs = minutes / 60;
    var fit = Dt.blocks.filter(function (b) { return b.hours >= hrs && b.price > 0; }).sort(function (a, b) { return a.price - b.price; })[0] || null;
    var useBlock = !!(fit && work > 0 && fit.price < itemsTotal);
    var day = Math.max.apply(null, Dt.blocks.map(function (b) { return b.hours; }).concat([8]));
    return { work: work, minutes: minutes, trip: tripOn ? fee : 0, tripWaived: fee > 0 && !tripOn, minCharge: minCharge, minApplied: minApplied, itemsTotal: itemsTotal, block: fit, useBlock: useBlock, total: useBlock ? fit.price : itemsTotal, save: useBlock ? itemsTotal - fit.price : 0, visits: Math.max(1, Math.ceil(hrs / day)) };
  };

  var last = null;
  var fab = $('[data-fab-n]');
  var run = function () {
    var items = Dt.tasks.map(function (t) { var el = qtyIn(t.id); return { id: t.id, n: t.n, p: t.p, m: t.m, qty: el ? clamp(el) : 0 }; }).filter(function (x) { return x.qty > 0; });
    var xh = form.otherHours ? +form.otherHours.value || 0 : 0;
    var r = quote(items, xh);
    var lines = items.map(function (x) { return { n: x.n + (x.qty > 1 ? ' × ' + x.qty : ''), v: x.p * x.qty }; });
    if (xh) lines.push({ n: Lb.other.replace('{n}', xh), v: Dt.rate * xh });
    if (r.minApplied) lines.push({ n: Lb.min.replace('{price}', money(r.minCharge)), v: r.minCharge - r.work });
    if (r.work > 0 && (+Dt.trip.fee || 0) > 0) lines.push({ n: r.tripWaived ? Lb.tripFree : Lb.trip, v: r.trip, free: r.tripWaived });
    last = { items: items, xh: xh, r: r };
    $('[data-empty]', form).hidden = r.work > 0;
    $('[data-lines]', form).innerHTML = lines.map(function (x) { return '<div><dt>' + esc(x.n) + '</dt><dd>' + (x.free ? '<s>' + esc(money(+Dt.trip.fee)) + '</s> ' : '') + esc(money(x.v)) + '</dd></div>'; }).join('');
    var cmp = $('[data-compare]', form);
    cmp.hidden = !(r.work > 0 && r.block);
    if (r.block) {
      var pi = $('[data-cmp-items]', cmp), pb = $('[data-cmp-block]', cmp);
      $('b', pi).textContent = money(r.itemsTotal);
      $('span', pb).textContent = Lb.block.replace('{name}', r.block.n);
      $('b', pb).textContent = money(r.block.price);
      pi.classList.toggle('is-best', !r.useBlock); pb.classList.toggle('is-best', r.useBlock);
    }
    $('[data-total]', form).textContent = r.work > 0 ? money(r.total) : '—';
    var sv = $('[data-save]', form);
    sv.hidden = !r.useBlock;
    sv.textContent = r.useBlock ? Lb.save.replace('{name}', r.block.n).replace('{save}', money(r.save)) : '';
    $('[data-dur]', form).textContent = r.minutes ? dur(r.minutes) + (r.visits > 1 ? ' · ' + Lb.visits.replace('{n}', r.visits) : '') : '—';
    var fin = r.minutes && dateEl.value && slotEl ? finish(D(dateEl.value), toMin(slotEl.value), r.minutes) : null;
    $('[data-ready]', form).textContent = fin ? (fin.days ? Lb.readyNext.replace('{day}', dayFmt.format(fin.d)).replace('{time}', hm(fin.m)) : Lb.ready.replace('{time}', hm(fin.m))) : '—';
    var cnt = items.reduce(function (s, x) { return s + x.qty; }, 0) + (xh ? 1 : 0);
    if (fab) { fab.textContent = cnt; fab.hidden = !cnt; }
    $$('[data-row]', form).forEach(function (row) { var el = qtyIn(row.getAttribute('data-row')); row.classList.toggle('is-on', el && +el.value > 0); });
    var msg = '', n1 = now();
    if (dateEl.value) {
      var dh = dayHours(D(dateEl.value).getUTCDay());
      if (!dh) msg = Lb.closed;
      else if (dateEl.value === n1.date && slotEl && toMin(slotEl.value) < n1.min) msg = Lb.past;
    }
    var w = $('[data-when-msg]', form); w.textContent = msg; w.hidden = !msg;
    if (slotEl) $$('option', slotEl).forEach(function (op) { op.disabled = dateEl.value === n1.date && toMin(op.value) < n1.min; });
  };
  form.addEventListener('input', run); form.addEventListener('change', run);
  dateEl.addEventListener('change', function () { if (dateEl.value && dateEl.value < today) dateEl.value = today; run(); });
  form.addEventListener('click', function (e) {
    var b = e.target.closest('[data-step]'); if (!b) return;
    var el = b.parentNode.querySelector('input'); el.value = (+el.value || 0) + +b.getAttribute('data-step'); clamp(el); run();
  });
  $$('[data-add-task]').forEach(function (a) { a.addEventListener('click', function () {
    var el = qtyIn(a.getAttribute('data-add-task')); if (!el) return;
    el.value = (+el.value || 0) + 1; clamp(el); run();
    var row = el.closest('[data-row]');
    form.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    if (row) { row.classList.add('is-flash'); setTimeout(function () { row.classList.remove('is-flash'); }, 1200); }
  }); });
  run();

  var err = $('[data-err]', form), reqText = err.textContent;
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var g = function (k) { return (d.get(k) || '').toString().trim(); };
    var r = last.r;
    return {
      product: last.items.map(function (x) { return x.n + (x.qty > 1 ? ' × ' + x.qty : ''); }).join(', ') || '—',
      version: last.xh ? g('other') + ' (' + Lb.other.replace('{n}', last.xh) + ')' : '—',
      size: r.useBlock ? Lb.block.replace('{name}', r.block.n) : Lb.items,
      date: (dateEl.value || '—') + ' · ' + (slotEl ? slotEl.options[slotEl.selectedIndex].text : ''), address: g('address'), qty: $('[data-dur]', form).textContent + ' · ' + $('[data-ready]', form).textContent,
      name: g('name'), phone: g('phone'), note: g('note'), price: r.work > 0 ? money(r.total) : '—',
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: g('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'phone', 'address'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    var empty = !(last && last.r.work > 0);
    if (empty) ok = false;
    err.textContent = empty ? Lb.empty : reqText;
    err.hidden = ok;
    if (!ok) { var bad = form.querySelector('[aria-invalid="true"]') || form.querySelector('input[name^="q_"]'); if (bad) bad.focus(); }
    return ok;
  };
  var gform = form.getAttribute('data-gform');
  var gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null;
  var t0 = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    run();
    var o = order();
    if (o.website || Date.now() - t0 < 2500) return;
    if (!channel && !valid()) return;
    var msg = text(o);
    var box = $('[data-done]', form);
    var done = function () {
      $('.order-fields', form).hidden = true;
      box.hidden = false; box.focus();
      $$('button[data-channel]', box).forEach(function (x) { x.setAttribute('data-msg', msg); });
    };
    if (!channel) {
      if (!gform) { done(); return; }
      var data = new URLSearchParams();
      Object.keys(gmap).forEach(function (k) { data.append(gmap[k], o[k] || ''); });
      var btn = $('[data-submit]', form);
      btn.disabled = true;
      fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () {
        btn.disabled = false;
        var f = box.querySelector('button[data-channel]');
        if (f) send(f.getAttribute('data-channel'), f.getAttribute('data-href'), msg, $('.form-msg', form), o.product);
      });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.product);
  });
  var edit = $('[data-edit]', form);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
