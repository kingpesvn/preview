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

// Mẫu Dọn đồ bỏ, rác cồng kềnh (kiểu J):
//   Dòng đầu trang: còn trước giờ chốt lấy trong ngày (và hôm nay làm việc, còn khung giờ ≥ 60 phút tới) → "Lấy trong ngày: đặt trước {time}";
//     không thì khung giờ đến gần nhất (theo giờ làm, ngày nghỉ, múi giờ của tiệm).
//   Ước tính (cùng công thức loadQuote trong render.mjs): thể tích = Σ thể tích món × số lượng; phần xe = thể tích / sức chứa;
//     số xe đầy = phần nguyên, phần còn lại lấy mức tải nhỏ nhất đủ chứa; cộng phí xử lý từng món, phí khiêng (nhân số tầng nếu có), phí lấy trong ngày.
//   % quyên góp / tái chế = thể tích món có fate donate|recycle / tổng thể tích.
//   Lấy trong ngày chỉ bật được khi ngày chọn là hôm nay và chưa quá giờ chốt.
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
  var cutoff = body.getAttribute('data-cutoff') || '';
  var qs = new URLSearchParams(location.search);
  var now = function () {
    var fake = qs.get('now'); // ?now=2026-12-21T10:30 để thử
    if (fake && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(fake)) return { date: fake.slice(0, 10), min: +fake.slice(11, 13) * 60 + +fake.slice(14, 16) };
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { date: p.year + '-' + p.month + '-' + p.day, min: +p.hour * 60 + +p.minute };
  };
  var D = function (iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); };
  var iso = function (d) { return d.toISOString().slice(0, 10); };
  var add = function (d, n) { var x = new Date(d.getTime()); x.setUTCDate(x.getUTCDate() + n); return x; };
  var toMin = function (s) { var p = String(s).split(':'); return +p[0] * 60 + +p[1]; };
  var dayHours = function (wd) {
    if (closed.indexOf(wd) >= 0) return null;
    var h = hours.filter(function (x) { return (x.days || []).indexOf(wd) >= 0; })[0];
    return h ? { open: toMin(h.open), close: toMin(h.close) } : null;
  };
  var dayFmt = new Intl.DateTimeFormat(locale, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
  /** Hôm nay còn lấy trong ngày được không: ngày làm việc, trước giờ chốt, còn khung giờ cách bây giờ ≥ 60 phút. */
  var sameDayOk = function (n) {
    if (!cutoff) return false;
    var h = dayHours(D(n.date).getUTCDay());
    if (!h || n.min >= toMin(cutoff)) return false;
    return slots.some(function (s) { var m = toMin(s); return m >= n.min + 60 && m < h.close; });
  };

  // ── Dòng đầu trang ──
  var ns = $('[data-next-slot]');
  if (ns) {
    var nl = JSON.parse(ns.getAttribute('data-l')), n0 = now(), out = '';
    if (sameDayOk(n0)) out = nl.same.replace('{time}', cutoff);
    else if (slots.length) {
      var d0 = D(n0.date), found = null;
      for (var i = 0; i < 14 && !found; i++) {
        var d = add(d0, i), h = dayHours(d.getUTCDay());
        if (!h) continue;
        for (var j = 0; j < slots.length; j++) {
          var m = toMin(slots[j]);
          if (m < h.open || m >= h.close || (i === 0 && m < n0.min + 60)) continue;
          found = { i: i, d: d, s: slots[j] }; break;
        }
      }
      if (found) out = nl.next + ' ' + (found.i === 0 ? nl.today : found.i === 1 ? nl.tomorrow : dayFmt.format(found.d)) + ' · ' + found.s;
    }
    if (out) { $('[data-next-text]', ns).textContent = out; ns.hidden = false; }
  }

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
  var nf = new Intl.NumberFormat(locale, { maximumFractionDigits: 1 });
  var vol = function (v) { return nf.format(Math.round(v * 10) / 10) + ' ' + Dt.unit; };
  var pf = new Intl.NumberFormat(locale, { style: 'percent', maximumFractionDigits: 0 });

  // ── Lọc nhóm đồ ──
  var gEl = $('[data-groups]', form);
  if (gEl) gEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-group]'); if (!b) return;
    var g = b.getAttribute('data-group');
    $$('[data-group]', gEl).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    $$('[data-row]', form).forEach(function (r) { r.hidden = !!g && r.getAttribute('data-g') !== g && !r.classList.contains('is-on'); });
  });

  var dateEl = $('[data-date]', form), slotEl = form.querySelector('select[name="slot"]'), sameEl = $('[data-same]', form);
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
  var clamp = function (el) { var v = Math.max(0, Math.min(+el.max || 20, Math.floor(+el.value || 0))); el.value = v; return v; };

  // Cùng công thức với loadQuote() trong render.mjs.
  var quote = function (volume, fees, acc, same) {
    var loads = Dt.loads;
    if (!(volume > 0) || !loads.length) return { fill: 0, full: 0, rest: null, haul: 0, total: 0 };
    var fill = volume / Dt.cap, top = loads[loads.length - 1];
    var full = Math.floor(fill + 1e-9), left = fill - full, rest = null;
    if (left > 1e-9) { rest = loads.filter(function (l) { return l.fill + 1e-9 >= left; })[0] || top; }
    if (rest && rest.fill >= 1) { full += 1; rest = null; }
    var fullPrice = top.fill >= 1 ? top.price : Math.round(top.price / top.fill);
    var haul = full * fullPrice + (rest ? rest.price : 0);
    return { fill: fill, full: full, fullPrice: fullPrice, rest: rest, haul: haul, total: haul + fees + acc + same };
  };

  var last = null;
  var fab = $('[data-fab-n]');
  var floorsWrap = $('[data-floors]', form);
  var truckFill = $('.truck--big .truck-fill', form), trucksEl = $('[data-trucks]', form);
  var run = function () {
    var items = Dt.items.map(function (x) { var el = qtyIn(x.id); return { x: x, qty: el ? clamp(el) : 0 }; }).filter(function (r) { return r.qty > 0; });
    var volume = items.reduce(function (s, r) { return s + r.x.v * r.qty; }, 0);
    var green = items.reduce(function (s, r) { return s + (r.x.fate === 'donate' || r.x.fate === 'recycle' ? r.x.v * r.qty : 0); }, 0);
    var feeRows = items.filter(function (r) { return r.x.f > 0; });
    var fees = feeRows.reduce(function (s, r) { return s + r.x.f * r.qty; }, 0);
    var accId = (form.querySelector('input[name="access"]:checked') || {}).value;
    var acc = Dt.access.filter(function (a) { return a.id === accId; })[0] || null;
    var floors = form.floors ? +form.floors.value || 1 : 1;
    if (floorsWrap) floorsWrap.hidden = !(acc && acc.floor);
    var accFee = acc ? acc.price * (acc.floor ? floors : 1) : 0;
    // Lấy trong ngày: chỉ khi ngày chọn là hôm nay và còn trước giờ chốt.
    var n1 = now(), canSame = dateEl.value === n1.date && sameDayOk(n1);
    if (sameEl) { sameEl.disabled = !canSame; if (!canSame) sameEl.checked = false; }
    var sameFee = sameEl && sameEl.checked ? Dt.same : 0;
    var r = quote(volume, fees, volume > 0 ? accFee : 0, volume > 0 ? sameFee : 0);
    var lines = [];
    if (r.full) lines.push({ n: Lb.full.replace('{n}', r.full), v: r.full * r.fullPrice });
    if (r.rest) lines.push({ n: Lb.load.replace('{name}', r.rest.n), v: r.rest.price });
    feeRows.forEach(function (x) { lines.push({ n: Lb.fee.replace('{name}', x.x.fn || x.x.n).replace('{n}', x.qty), v: x.x.f * x.qty }); });
    if (volume > 0 && acc && accFee) lines.push({ n: acc.floor && floors > 1 ? Lb.floors.replace('{name}', acc.n).replace('{n}', floors) : Lb.acc.replace('{name}', acc.n), v: accFee });
    if (volume > 0 && sameFee) lines.push({ n: Lb.same, v: sameFee });
    last = { items: items, r: r, volume: volume, acc: acc, floors: floors };
    $('[data-empty]', form).hidden = volume > 0;
    $('[data-lines]', form).innerHTML = lines.map(function (x) { return '<div><dt>' + esc(x.n) + '</dt><dd>' + esc(money(x.v)) + '</dd></div>'; }).join('');
    $('[data-total]', form).textContent = volume > 0 ? money(r.total) : '—';
    $('[data-vol]', form).textContent = vol(volume);
    $('[data-fill]', form).textContent = Lb.fillOf.replace('{pct}', pf.format(r.fill)).replace('{cap}', vol(Dt.cap));
    // Thùng xe: tô phần xe cuối cùng; nhiều xe thì hiện "×N".
    var partial = r.fill - Math.floor(r.fill + 1e-9);
    if (truckFill) truckFill.style.width = (volume > 0 ? (partial > 1e-9 ? partial : 1) * 100 : 0) + '%';
    var nTrucks = Math.ceil(r.fill - 1e-9);
    if (trucksEl) { trucksEl.hidden = nTrucks < 2; trucksEl.textContent = Lb.trucks.replace('{n}', nTrucks); }
    var gEl2 = $('[data-green]', form);
    gEl2.hidden = !(volume > 0 && green > 0);
    $('span', gEl2).textContent = volume > 0 ? Lb.diverted.replace('{pct}', pf.format(green / volume)) : '';
    var cnt = items.reduce(function (s, x) { return s + x.qty; }, 0);
    if (fab) { fab.textContent = cnt; fab.hidden = !cnt; }
    $$('[data-row]', form).forEach(function (row) { var el = qtyIn(row.getAttribute('data-row')); row.classList.toggle('is-on', !!el && +el.value > 0); });
    if (slotEl) {
      $$('option', slotEl).forEach(function (op) { op.disabled = dateEl.value === n1.date && toMin(op.value) < n1.min + 60; });
      if (slotEl.options[slotEl.selectedIndex] && slotEl.options[slotEl.selectedIndex].disabled) {
        var free = $$('option', slotEl).filter(function (op) { return !op.disabled; })[0];
        if (free) slotEl.value = free.value;
      }
    }
    var msg = '';
    if (dateEl.value) {
      var dh = dayHours(D(dateEl.value).getUTCDay());
      if (!dh) msg = Lb.closed;
      else if (dateEl.value === n1.date && slotEl && toMin(slotEl.value) < n1.min) msg = Lb.past;
      else if (sameEl && dateEl.value === n1.date && !canSame) msg = Lb.sameOff;
    }
    var w = $('[data-when-msg]', form); w.textContent = msg; w.hidden = !msg;
  };
  form.addEventListener('input', run); form.addEventListener('change', run);
  dateEl.addEventListener('change', function () { if (dateEl.value && dateEl.value < today) dateEl.value = today; run(); });
  form.addEventListener('click', function (e) {
    var b = e.target.closest('[data-step]'); if (!b) return;
    var el = b.parentNode.querySelector('input'); el.value = (+el.value || 0) + +b.getAttribute('data-step'); clamp(el); run();
  });
  run();

  var err = $('[data-err]', form), reqText = err.textContent;
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var g = function (k) { return (d.get(k) || '').toString().trim(); };
    var r = last.r;
    return {
      product: last.items.map(function (x) { return x.x.n + (x.qty > 1 ? ' × ' + x.qty : ''); }).join(', ') || '—',
      version: (r.full ? Lb.full.replace('{n}', r.full) : '') + (r.full && r.rest ? ' + ' : '') + (r.rest ? Lb.load.replace('{name}', r.rest.n) : ''),
      size: last.acc ? last.acc.n + (last.acc.floor ? ' (' + last.floors + ')' : '') : '—',
      date: (dateEl.value || '—') + ' · ' + (slotEl ? slotEl.options[slotEl.selectedIndex].text : '') + (sameEl && sameEl.checked ? ' · ' + Lb.same : ''),
      address: g('address'), qty: vol(last.volume),
      name: g('name'), phone: g('phone'), note: g('note'), price: last.volume > 0 ? money(r.total) : '—',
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
    var empty = !(last && last.volume > 0);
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
  // Nút nổi trên điện thoại: ẩn khi form đang trong màn hình.
  var fabEl = $('[data-fab]');
  if (fabEl && 'IntersectionObserver' in window) new IntersectionObserver(function (es) { fabEl.classList.toggle('is-off', es[0].isIntersecting); }, { threshold: 0.15 }).observe(form);
})();
