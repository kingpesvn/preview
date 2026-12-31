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

// Mẫu Hostel: lọc phòng (tất cả / ký túc / phòng riêng / chỉ nữ); ô "Tối nay ở hostel" + tô ô hôm nay trong lịch tuần (theo múi giờ của hostel);
// ô tìm giường ở đầu trang điền sẵn form; form đặt: ngày đến (không trước hôm nay), số đêm → ngày đi, số khách, ăn sáng, thuê khăn →
// tạm tính (giường × khách hoặc phòng × ⌈khách / sức chứa⌉, phụ thu mùa + cuối tuần, giảm ở dài, thuế, cọc đêm đầu);
// nhắc số đêm tối thiểu / nhóm lớn / phòng chỉ nữ; gửi Google Form hoặc tin nhắn soạn sẵn.
// seasonPct / hostelQuote: bản sao của render.mjs (giữ giống nhau).
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/Chicago';
  var lang = document.documentElement.lang || 'en';
  var now = (function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { date: p.year + '-' + p.month + '-' + p.day, hm: p.hour + ':' + p.minute };
  })();
  var today = now.date;
  var dow = new Date(today + 'T00:00:00Z').getUTCDay();
  var fmtDate = function (d, o) { try { return new Intl.DateTimeFormat(lang, Object.assign({ timeZone: 'UTC' }, o)).format(new Date(d + 'T00:00:00Z')); } catch (e) { return d; } };
  var long = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  var r2 = function (v) { return Math.round(v * 100) / 100; };
  var addDays = function (d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };

  function seasonPct(date, seasons) {
    var md = String(date).slice(5, 10);
    for (var i = 0; i < (seasons || []).length; i++) {
      var s = seasons[i];
      if (!s || !s.from || !s.to) continue;
      var hit = s.from <= s.to ? md >= s.from && md <= s.to : md >= s.from || md <= s.to;
      if (hit) return Number(s.pct) || 0;
    }
    return 0;
  }
  function hostelQuote(room, q, r) {
    r = r || {};
    var n = Math.max(1, Math.floor(Number(q.nights) || 1));
    var guests = Math.max(1, Math.floor(Number(q.guests) || 1));
    var units = room.cat === 'dorm' ? guests : Math.ceil(guests / Math.max(1, Number(room.sleeps) || 1));
    var wk = (r.weekendDays || [5, 6]).map(Number);
    var base = 0, wkN = 0, first = 0;
    for (var i = 0; i < n; i++) {
      var d = addDays(q.arrive, i);
      var isWk = wk.indexOf(new Date(d + 'T00:00:00Z').getUTCDay()) >= 0;
      if (isWk) wkN++;
      var night = r2(room.price * (1 + (seasonPct(d, r.seasons) + (isWk ? Number(r.weekendPct) || 0 : 0)) / 100));
      if (!i) first = night * units;
      base += night * units;
    }
    base = r2(base);
    var lng = Number(r.longNights) && n >= Number(r.longNights) ? r2(base * (Number(r.longPct) || 0) / 100) : 0;
    var breakfast = q.breakfast ? r2(guests * n * (Number(r.breakfast) || 0)) : 0;
    var linen = q.linen ? r2(guests * (Number(r.linen) || 0)) : 0;
    var sub = r2(base - lng + breakfast + linen);
    var tax = r2(sub * (Number(r.taxPct) || 0) / 100);
    var total = r2(sub + tax);
    return { nights: n, guests: guests, units: units, wkN: wkN, base: base, long: lng, breakfast: breakfast, linen: linen, sub: sub, tax: tax, total: total, deposit: r2(Math.min(total, first)), checkout: addDays(q.arrive, n), short: n < (Number(r.minNights) || 1), group: Number(r.groupMax) > 0 && guests > Number(r.groupMax) };
  }
  window.kpHostel = { seasonPct: seasonPct, hostelQuote: hostelQuote, today: today };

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

  // ── Tối nay + lịch tuần ──
  var EV = []; try { EV = JSON.parse(body.getAttribute('data-events') || '[]'); } catch (e) { EV = []; }
  var DAYS = []; try { DAYS = JSON.parse(body.getAttribute('data-days') || '[]'); } catch (e) { DAYS = []; }
  $$('.week .day').forEach(function (li) { var on = +li.getAttribute('data-day') === dow; li.classList.toggle('is-today', on); $('.today', li).hidden = !on; });
  var tn = $('[data-tonight]');
  if (tn && EV.length) {
    var Lb = JSON.parse(tn.getAttribute('data-l'));
    var pick = null, isToday = false;
    var todays = EV.filter(function (e) { return e.d === dow && (!e.tm || e.tm >= now.hm); }).sort(function (a, b) { return a.tm < b.tm ? -1 : 1; });
    if (todays.length) { pick = todays[0]; isToday = true; }
    else for (var k = 1; k <= 7 && !pick; k++) { var dd = (dow + k) % 7; var l = EV.filter(function (e) { return e.d === dd; }).sort(function (a, b) { return a.tm < b.tm ? -1 : 1; }); if (l.length) pick = l[0]; }
    if (pick) {
      $('[data-tn-k]', tn).textContent = isToday ? Lb.tonight : Lb.next;
      $('[data-tn-n]', tn).textContent = pick.n;
      $('[data-tn-t]', tn).textContent = (isToday ? '' : (DAYS[pick.d] || '') + ' · ') + pick.tm;
      tn.setAttribute('data-today', isToday ? '1' : '0');
    }
  }

  // ── Lọc phòng ──
  var f = '';
  var chips = $('[data-chips]'), none = $('[data-rooms-none]');
  var cards = $$('.room[data-room]');
  function paint() {
    var n = 0;
    cards.forEach(function (li) {
      var ok = !f || (f === 'female' ? li.getAttribute('data-female') === '1' : li.getAttribute('data-cat') === f);
      li.hidden = !ok; if (ok) n++;
    });
    if (chips) $$('[data-f]', chips).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-f') === f)); });
    if (none) none.hidden = n > 0;
  }
  if (chips) chips.addEventListener('click', function (e) { var b = e.target.closest('[data-f]'); if (!b) return; f = b.getAttribute('data-f'); paint(); });
  $$('[data-arrive]').forEach(function (i) { i.min = today; if (!i.value) i.value = addDays(today, 1); });

  // ── Đặt giường ──
  var form = $('[data-book]');
  var finder = $('[data-finder]');
  if (!form) { if (finder) finder.addEventListener('submit', function (e) { e.preventDefault(); }); return; }
  var RM = JSON.parse(form.getAttribute('data-rooms')), R = JSON.parse(form.getAttribute('data-rules'));
  var fmt = new Intl.NumberFormat(form.getAttribute('data-lang') || 'en', { style: 'currency', currency: form.getAttribute('data-currency') });
  var money = function (v) { return fmt.format(v); };
  var sel = $('[data-room-sel]', form);
  var rOf = function (id) { return RM.filter(function (x) { return x.id === id; })[0] || RM[0]; };
  var num = function (k) { return parseInt(form.querySelector('[name="' + k + '"]').value, 10) || 0; };
  var sum = $('.sum', form), SL = JSON.parse(sum.getAttribute('data-l'));
  var warn = $('[data-warn]', form), WL = JSON.parse(warn.getAttribute('data-l'));
  var row = function (k, v, neg) { var r = $('[data-s-' + k + '-row]', form); if (r) r.hidden = !v; var d = $('[data-s-' + k + ']', form); if (d) d.textContent = (neg ? '− ' : '') + money(v); };
  var chk = function (k) { var el = form.querySelector('[name="' + k + '"]'); return !!(el && el.checked); };
  function calc() {
    var rm = rOf(sel.value);
    var arrive = form.arrive.value && form.arrive.value >= today ? form.arrive.value : addDays(today, 1);
    var q = hostelQuote(rm, { arrive: arrive, nights: num('nights'), guests: num('guests'), breakfast: chk('breakfast'), linen: chk('linen') }, R);
    $('[data-s-base-l]', form).textContent = (rm.cat === 'dorm' ? SL.bed : SL.room).replace('{u}', q.units).replace('{n}', q.nights).replace('{p}', money(rm.price)) + (q.wkN && Number(R.weekendPct) ? ' · ' + SL.wk.replace('{n}', q.wkN) : '');
    $('[data-s-base]', form).textContent = money(q.base);
    row('long', q.long, true); row('bf', q.breakfast); row('linen', q.linen); row('tax', q.tax);
    $('[data-s-total]', form).textContent = money(q.total);
    $('[data-s-dep]', form).textContent = money(q.deposit);
    var co = $('[data-checkout]', form); co.textContent = co.getAttribute('data-tpl').replace('{d}', fmtDate(q.checkout, long)).replace('{n}', q.nights);
    var w = [q.short ? WL.min : '', q.group ? WL.group : '', rm.female ? WL.female : ''].filter(Boolean);
    warn.hidden = !w.length; warn.textContent = w.join(' ');
    return { q: q, rm: rm, arrive: arrive };
  }
  $$('[data-step]', form).forEach(function (st) {
    var input = $('input', st);
    $$('button', st).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = (parseInt(input.value, 10) || 0) + +b.getAttribute('data-d');
        input.value = Math.min(+input.max, Math.max(+input.min, v)); calc();
      });
    });
  });
  form.addEventListener('change', calc);
  form.addEventListener('input', calc);
  calc();
  $$('[data-pick]').forEach(function (a) { a.addEventListener('click', function () { sel.value = a.getAttribute('data-pick'); calc(); }); });
  if (finder) finder.addEventListener('submit', function (e) {
    e.preventDefault();
    if (finder.arrive.value) form.arrive.value = finder.arrive.value;
    var n = parseInt(finder.nights.value, 10); if (n > 0) form.nights.value = Math.min(30, n);
    var g = parseInt(finder.guests.value, 10); if (g > 0) form.guests.value = Math.min(20, g);
    calc();
    var target = $('#book');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var c = calc(), q = c.q;
    var extras = $$('.addons input:checked', form).map(function (x) { return x.parentNode.querySelector('span').textContent; });
    var df = { day: 'numeric', month: 'numeric', year: 'numeric' };
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: c.rm.n,
      version: fmtDate(c.arrive, df) + ' → ' + fmtDate(q.checkout, df) + ' (' + q.nights + ')',
      size: String(q.guests), note: [extras.length ? '+ ' + extras.join(', ') : '', get('note')].filter(Boolean).join(' · '),
      price: money(q.total) + ' · ' + money(q.deposit), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 8 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    var badDate = !form.arrive.value || form.arrive.value < today;
    form.arrive.setAttribute('aria-invalid', badDate ? 'true' : 'false'); if (badDate) ok = false;
    err.hidden = ok;
    if (!ok) form.querySelector('[aria-invalid="true"]').focus();
    return ok;
  };
  window.kpHostel.order = function () { return text(order()); };
  var gform = form.getAttribute('data-gform');
  var gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null;
  var t0 = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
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
        var fb = box.querySelector('button[data-channel]');
        if (fb) send(fb.getAttribute('data-channel'), fb.getAttribute('data-href'), msg, $('.form-msg', form), o.product);
      });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.product);
  });
  var edit = $('[data-edit]', form);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
