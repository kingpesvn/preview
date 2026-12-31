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

// Mẫu Rửa xe, chăm sóc xe:
//   Giờ trống gần nhất: mốc nhận xe đầu tiên còn cách bây giờ ≥ 30 phút, trong ngày mở cửa (giờ của tiệm, theo múi giờ tiệm).
//   Giá: giá gói theo cỡ xe × (1 + % tình trạng), làm tròn tới đơn vị tiền; + dịch vụ thêm; + phí rửa tận nơi.
//   Thời gian: giờ của gói + phút của dịch vụ thêm. Xe xong: cộng từ giờ nhận xe, chỉ tính trong giờ mở cửa; hết giờ thì làm tiếp từ giờ mở cửa của ngày mở cửa kế tiếp.
//   Cỡ xe ở bảng gói làm nổi cột giá; câu lạc bộ: số lần rửa × giá gói rửa của cỡ xe so với phí tháng, hòa vốn từ lần thứ mấy.
//   Form không cho chọn ngày đã qua, báo ngày nghỉ, mốc đã qua của hôm nay, gói không làm tận nơi; gửi Google Form hoặc tin nhắn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var tz = body.getAttribute('data-tz') || 'America/Denver';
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
  // Giờ mở cửa của một ngày (thứ 0–6) → { open, close } phút, hoặc null nếu nghỉ.
  var dayHours = function (wd) {
    if (closed.indexOf(wd) >= 0) return null;
    var h = hours.filter(function (x) { return (x.days || []).indexOf(wd) >= 0; })[0];
    return h ? { open: toMin(h.open), close: toMin(h.close) } : null;
  };
  var nextOpen = function (d) { for (var i = 1; i < 15; i++) { var x = add(d, i); var h = dayHours(x.getUTCDay()); if (h) return { d: x, h: h }; } return null; };
  // Xe xong: bắt đầu ngày d lúc start (phút), làm need phút trong giờ mở cửa.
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

  // ── Giờ trống gần nhất ──
  var ns = $('[data-next-slot]');
  if (ns && slots.length) {
    var nl = JSON.parse(ns.getAttribute('data-l')), n0 = now(), d0 = D(n0.date), found = null;
    for (var i = 0; i < 14 && !found; i++) {
      var d = add(d0, i), h = dayHours(d.getUTCDay());
      if (!h) continue;
      for (var j = 0; j < slots.length; j++) {
        var m = toMin(slots[j]);
        if (m < h.open || m >= h.close) continue;
        if (i === 0 && m < n0.min + 30) continue;
        found = { i: i, d: d, s: slots[j] }; break;
      }
    }
    if (found) {
      $('[data-next-text]', ns).textContent = (found.i === 0 ? nl.today : found.i === 1 ? nl.tomorrow : dayFmt.format(found.d)) + ' · ' + found.s;
      ns.hidden = false;
    }
  }

  // ── Cỡ xe ở bảng gói ──
  var sizesEl = $('[data-sizes]'), pk = $('[data-pkgs]');
  var setSize = function (id) {
    if (sizesEl) $$('[data-size]', sizesEl).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-size') === id ? 'true' : 'false'); });
    if (pk) $$('.tiers > div', pk).forEach(function (x) { x.classList.toggle('is-on', x.getAttribute('data-size') === id); });
  };
  if (sizesEl) {
    sizesEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-size]'); if (!b) return;
      var id = b.getAttribute('data-size'); setSize(id);
      var r = form && form.querySelector('input[name="size"][value="' + id + '"]'); if (r) { r.checked = true; run(); }
      var cs = club && club.querySelector('select[name="size"]'); if (cs) { cs.value = id; clubRun(); }
    });
    var first = $('[data-size]', sizesEl); if (first) setSize(first.getAttribute('data-size'));
  }

  // ── Câu lạc bộ ──
  var form = $('[data-book]');
  var club = $('[data-club]');
  var clubRun = function () {};
  if (club) {
    var cp = +club.getAttribute('data-price'), per = JSON.parse(club.getAttribute('data-per')), cl = JSON.parse(club.getAttribute('data-l'));
    var cur = form ? form.getAttribute('data-currency') : 'USD';
    var cfmt = new Intl.NumberFormat(locale, { style: 'currency', currency: cur, maximumFractionDigits: 0 });
    clubRun = function () {
      var sz = club.size ? club.size.value : Object.keys(per)[0];
      var p = per[sz] || per[Object.keys(per)[0]] || 0, n = Math.max(1, Math.min(30, Math.floor(+club.washes.value || 1)));
      var go = p * n, diff = go - cp;
      $('[data-cl-go-l]', club).textContent = cl.payGo.replace('{n}', n);
      $('[data-cl-go]', club).textContent = cfmt.format(go);
      $('[data-cl-label]', club).textContent = diff >= 0 ? cl.save : cl.more;
      $('[data-cl-diff]', club).textContent = cfmt.format(Math.abs(diff));
      $('[data-cl-even]', club).textContent = p ? cl.even.replace('{n}', Math.ceil(cp / p)) : '';
      club.setAttribute('data-even', p ? Math.ceil(cp / p) : '');
    };
    club.addEventListener('input', clubRun); club.addEventListener('change', clubRun);
    clubRun();
  }

  // ── Form đặt lịch ──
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
  var run = function () {};
  if (!form) return;
  var Dt = JSON.parse(form.getAttribute('data-d')), Lb = JSON.parse(form.getAttribute('data-l'));
  var cur2 = form.getAttribute('data-currency');
  var f0 = new Intl.NumberFormat(locale, { style: 'currency', currency: cur2, maximumFractionDigits: 0 });
  var money = function (v) { return f0.format(v); };
  var byId = function (list, id) { return (list || []).filter(function (x) { return x.id === id; })[0]; };
  var dur = function (m) { return m >= 60 ? Lb.hours.replace('{n}', String(Math.round(m / 6) / 10)) : Lb.minutes.replace('{n}', m); };
  var get = function (n) { var x = form.querySelector('[name="' + n + '"]:checked'); return x ? x.value : ''; };
  var dateEl = $('[data-date]', form), slotEl = form.querySelector('select[name="slot"]');
  var today = now().date;
  dateEl.min = today;
  if (!dateEl.value) {
    // Mặc định: ngày mở cửa gần nhất còn mốc trống.
    var nn = now(), dd = D(today);
    for (var k = 0; k < 14; k++) {
      var hh = dayHours(add(dd, k).getUTCDay());
      if (hh && (k > 0 || slots.some(function (s) { return toMin(s) >= nn.min + 30 && toMin(s) < hh.close; }))) { dateEl.value = iso(add(dd, k)); break; }
    }
  }
  var last = null;
  var calc = function (o) {
    var p = byId(Dt.pkgs, o.pkg) || Dt.pkgs[0];
    var base = p.v[o.size]; if (base == null) base = p.v[Object.keys(p.v)[0]];
    var c = byId(Dt.conds, o.cond) || { pct: 0, n: '' };
    var pkgPrice = Math.round(base * (1 + c.pct / 100));
    var lines = [{ n: p.n, v: base }];
    if (c.pct) lines.push({ n: Lb.cond.replace('{name}', c.n).replace('{n}', c.pct), v: pkgPrice - base });
    var mins = Math.round(p.h * 60);
    (o.addons || []).forEach(function (id) { var a = byId(Dt.addons, id); if (a) { lines.push({ n: a.n, v: a.p }); mins += a.min; } });
    var mobile = o.where === 'mobile' && p.m;
    if (mobile) lines.push({ n: Lb.mobile, v: Dt.mobile });
    var total = lines.reduce(function (s, x) { return s + x.v; }, 0);
    var fin = o.date && o.slot ? finish(D(o.date), toMin(o.slot), mins) : null;
    return { p: p, lines: lines, total: total, mins: mins, fin: fin, mobileBlocked: o.where === 'mobile' && !p.m, mobile: mobile };
  };
  var readOpts = function () {
    return { size: get('size'), pkg: get('pkg'), cond: form.cond ? form.cond.value : '', addons: $$('input[name="addon"]:checked', form).map(function (x) { return x.value; }), where: get('where'), date: dateEl.value, slot: slotEl ? slotEl.value : '' };
  };
  run = function () {
    var o = readOpts(), r = calc(o);
    last = { o: o, r: r };
    // Giá gói theo cỡ xe đang chọn
    Dt.pkgs.forEach(function (p) { var el = form.querySelector('[data-pkg-price="' + p.id + '"]'); if (el && p.v[o.size] != null) el.textContent = money(p.v[o.size]); });
    setSize(o.size);
    $('[data-lines]', form).innerHTML = r.lines.map(function (x) { return '<div><dt>' + esc(x.n) + '</dt><dd>' + esc(money(x.v)) + '</dd></div>'; }).join('');
    $('[data-total]', form).textContent = money(r.total);
    $('[data-dur]', form).textContent = dur(r.mins);
    $('[data-ready]', form).textContent = r.fin ? (r.fin.days ? Lb.readyNext.replace('{day}', dayFmt.format(r.fin.d)).replace('{time}', hm(r.fin.m)) : Lb.ready.replace('{time}', hm(r.fin.m))) : '—';
    // Tại tiệm / tận nơi
    $('[data-addr]', form).hidden = o.where !== 'mobile';
    var wm = $('[data-where-msg]', form); wm.hidden = !r.mobileBlocked; wm.textContent = r.mobileBlocked ? Lb.shopOnly : '';
    // Ngày nghỉ, mốc đã qua
    var msg = '', nn = now();
    if (o.date) {
      var dh = dayHours(D(o.date).getUTCDay());
      if (!dh) msg = Lb.closed;
      else if (o.date === nn.date && o.slot && toMin(o.slot) < nn.min) msg = Lb.past;
    }
    var w = $('[data-when-msg]', form); w.textContent = msg; w.hidden = !msg;
    if (slotEl) $$('option', slotEl).forEach(function (op) { op.disabled = o.date === nn.date && toMin(op.value) < nn.min; });
  };
  form.addEventListener('input', run); form.addEventListener('change', run);
  dateEl.addEventListener('change', function () { if (dateEl.value && dateEl.value < today) dateEl.value = today; run(); });
  $$('[data-pick-pkg]').forEach(function (a) { a.addEventListener('click', function () {
    var r = form.querySelector('input[name="pkg"][value="' + a.getAttribute('data-pick-pkg') + '"]'); if (r) r.checked = true;
    if (a.hasAttribute('data-pick-club') && form.note && !/club/i.test(form.note.value)) form.note.value = (form.note.value ? form.note.value + ' · ' : '') + (club ? club.closest('section').querySelector('h2').textContent : '');
    run();
  }); });
  run();

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var g = function (k) { return (d.get(k) || '').toString().trim(); };
    var o = last.o, r = last.r;
    var szIn = form.querySelector('input[name="size"]:checked'), pkIn = form.querySelector('input[name="pkg"]:checked');
    var adds = $$('input[name="addon"]:checked', form).map(function (x) { return x.parentNode.textContent.replace(/\s*\+.*$/, '').trim(); });
    return {
      product: (pkIn ? pkIn.getAttribute('data-label') : '') + (szIn ? ' · ' + szIn.getAttribute('data-label') : ''),
      version: adds.join(', ') || '—', size: form.cond ? form.cond.options[form.cond.selectedIndex].text : '—',
      date: (o.date || '—') + ' · ' + (o.slot || ''), address: r.mobile ? g('address') : Lb.shop, qty: $('[data-ready]', form).textContent,
      name: g('name'), phone: g('phone'), note: [g('car'), g('note')].filter(Boolean).join(' · '), price: money(r.total),
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: g('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].concat(last && last.r.mobile ? ['address'] : []).forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    err.hidden = ok;
    if (!ok) form.querySelector('[aria-invalid="true"]').focus();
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
