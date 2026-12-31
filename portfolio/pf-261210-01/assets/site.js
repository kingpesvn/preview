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

// Mẫu Thiết kế đồ họa tự do:
//   Lịch nhận việc: tuần bắt đầu = thứ Hai đầu tiên sau (hôm nay + lead ngày) không nằm trong booked/off; dải 8 tuần từ thứ Hai tới.
//   Ước tính: Σ giá × số lượng + vòng sửa thêm (quá số vòng có sẵn) → tạm tính; phụ phí tốc độ = tạm tính × pct%; cọc = tổng × deposit%.
//   Ngày làm = ⌈Σ ngày × số lượng × hệ số tốc độ⌉ + ngày mỗi vòng sửa thêm; ngày giao = cộng ngày làm việc (bỏ thứ Bảy, Chủ nhật, tuần nghỉ) từ tuần bắt đầu.
//   Lọc dự án theo loại, hộp case study, "Gửi brief với ước tính này" điền vào form; form không cho chọn hạn chót đã qua; gửi Google Form hoặc tin nhắn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var cur = body.getAttribute('data-currency');
  var lang = body.getAttribute('data-lang') || 'en';
  // Số nguyên hiện không có phần lẻ ($600 thay vì $600.00); số lẻ giữ 2 chữ số.
  var fmt0 = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, minimumFractionDigits: 0, maximumFractionDigits: 0 });
  var fmt2 = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var money = function (v) { return (Math.round(v * 100) % 100 === 0 || /^(VND|JPY|KRW|IDR|PHP)$/.test(cur) ? fmt0 : fmt2).format(v); };
  var E = JSON.parse(body.getAttribute('data-est') || '{}');
  var tz = body.getAttribute('data-tz') || 'America/Chicago';
  var parts = {};
  new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { parts[x.type] = x.value; });
  var today = parts.year + '-' + parts.month + '-' + parts.day;

  // ── Ngày (UTC để không lệch múi giờ) ──
  var D = function (iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); };
  var iso = function (d) { return d.toISOString().slice(0, 10); };
  var add = function (d, n) { var x = new Date(d.getTime()); x.setUTCDate(x.getUTCDate() + n); return x; };
  var monday = function (d) { return add(d, -((d.getUTCDay() + 6) % 7)); };
  var dateFmt = new Intl.DateTimeFormat(lang, { month: 'short', day: 'numeric', timeZone: 'UTC' });
  var longFmt = new Intl.DateTimeFormat(lang, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
  var cal = E.cal || { booked: [], off: [], lead: 0 };
  var state = function (mon) { var k = iso(mon); return cal.off.indexOf(k) >= 0 ? 'off' : cal.booked.indexOf(k) >= 0 ? 'booked' : 'open'; };
  var earliest = add(D(today), cal.lead || 0);
  var start = monday(earliest);
  if (start < earliest) start = add(start, 7);
  for (var g = 0; g < 104 && state(start) !== 'open'; g++) start = add(start, 7);
  // Cộng n ngày làm việc tính từ ngày bắt đầu (ngày bắt đầu là ngày làm thứ nhất).
  var workEnd = function (from, n) {
    var d = from, left = Math.max(1, n);
    for (var guard = 0; guard < 3000; guard++) {
      var wd = d.getUTCDay();
      if (wd !== 0 && wd !== 6 && state(monday(d)) !== 'off') { left--; if (!left) return d; }
      d = add(d, 1);
    }
    return d;
  };
  
  var av = $('[data-avail]');
  if (av) {
    var al = JSON.parse(av.getAttribute('data-l'));
    $('[data-avail-next]', av).textContent = al.next.replace('{date}', dateFmt.format(start));
    var first = monday(add(D(today), 7));
    var html = '';
    for (var i = 0; i < 8; i++) {
      var m = add(first, i * 7), st = state(m);
      html += '<li class="w-' + st + (iso(m) === iso(start) ? ' is-next' : '') + '" title="' + esc(dateFmt.format(m) + ' · ' + al[st]) + '"><span>' + esc(dateFmt.format(m)) + '</span></li>';
    }
    $('[data-weeks]', av).innerHTML = html;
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

  // ── Ước tính ──
  var byId = function (list, id) { return (list || []).filter(function (x) { return x.id === id; })[0]; };
  function estimate(o) {
    var lines = [], sub = 0, days = 0;
    (E.items || []).forEach(function (x) {
      var q = Math.max(0, Math.min(x.max, Math.floor(+o.q[x.id] || 0)));
      if (!q) return;
      lines.push({ n: x.n + (q > 1 ? ' × ' + q : ''), v: x.p * q, id: x.id, q: q });
      sub += x.p * q; days += x.d * q;
    });
    if (!lines.length) return null;
    var sp = byId(E.speeds, o.speed) || (E.speeds || [])[0] || { pct: 0, f: 1, n: '' };
    var extraRev = Math.max(0, Math.min(8, Math.floor(+o.rev || 0)) - (E.rev.inc || 0));
    if (extraRev) { lines.push({ k: 'rev', n: extraRev, v: extraRev * E.rev.p }); sub += extraRev * E.rev.p; }
    var fee = Math.round(sub * sp.pct) / 100;
    if (fee) lines.push({ k: 'speed', n: sp.n, pct: sp.pct, v: fee });
    var total = sub + fee;
    var work = Math.max(1, Math.ceil(days * sp.f - 1e-9)) + extraRev * (E.rev.d || 0);
    return { lines: lines, sub: sub, fee: fee, total: total, deposit: Math.round(total * E.deposit) / 100, work: work, start: start, end: workEnd(start, work), speed: sp, extraRev: extraRev };
  }

  var ef = $('[data-est-form]'), res = $('[data-result]');
  var last = null;
  if (ef && res) {
    var labels = JSON.parse(res.getAttribute('data-l'));
    var run = function () {
      var q = {};
      $$('[data-item]', ef).forEach(function (x) { q[x.getAttribute('data-item')] = x.value; });
      var sp = ef.querySelector('[name="speed"]:checked');
      var e = estimate({ q: q, rev: ef.rev.value, speed: sp ? sp.value : '' });
      last = e;
      $('[data-r-empty]', res).hidden = !!e;
      $('[data-r-lines]', res).innerHTML = e ? e.lines.map(function (x) {
        var k = x.k === 'rev' ? labels.rev.replace('{n}', x.n) : x.k === 'speed' ? labels.speed.replace('{name}', x.n).replace('{n}', x.pct) : x.n;
        return '<div><dt>' + esc(k) + '</dt><dd>' + esc(money(x.v)) + '</dd></div>';
      }).join('') : '';
      $('[data-r-total]', res).textContent = e ? money(e.total) : '—';
      $('[data-r-dep]', res).textContent = e ? money(e.deposit) : '—';
      $('[data-r-start]', res).textContent = e ? longFmt.format(e.start) : '—';
      $('[data-r-end]', res).textContent = e ? longFmt.format(e.end) + ' · ' + labels.days.replace('{n}', e.work) : '—';
    };
    ef.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-step]'); if (!b) return;
      var inp = b.parentNode.querySelector('input');
      inp.value = Math.max(0, Math.min(+inp.max || 99, (+inp.value || 0) + +b.getAttribute('data-step')));
      run();
    });
    ef.addEventListener('input', run); ef.addEventListener('change', run);
    run();
  }

  // Giá nhanh (đầu trang)
  var quick = $('[data-quick]');
  if (quick && E.items && E.items.length) {
    var qRun = function () {
      var x = byId(E.items, quick.qitem.value) || E.items[0];
      $('[data-q-price]', quick).textContent = money(x.p);
      var d = $('[data-q-days]', quick); d.textContent = d.getAttribute('data-tpl').replace('{n}', x.d);
      $('[data-q-unit]', quick).textContent = x.u;
    };
    quick.addEventListener('change', qRun);
    quick.addEventListener('submit', function (e) { e.preventDefault(); });
    $('[data-q-more]', quick).addEventListener('click', function () {
      if (!ef) return;
      var inp = ef.querySelector('[data-item="' + quick.qitem.value + '"]');
      if (inp && !(+inp.value)) { inp.value = 1; ef.dispatchEvent(new Event('change')); }
    });
    qRun();
  }

  // ── Dự án: lọc + case study ──
  var grid = $('[data-work]');
  if (grid) {
    var filter = $('[data-filter]');
    if (filter) filter.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-cat]'); if (!b) return;
      var cat = b.getAttribute('data-cat'), n = 0;
      $$('[data-cat]', filter).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      $$(':scope > li', grid).forEach(function (li) { var on = !cat || li.getAttribute('data-cat') === cat; li.hidden = !on; if (on) n++; });
      grid.classList.toggle('is-filtered', !!cat);
      $('[data-work-empty]').hidden = n > 0;
    });
    var dlg = $('[data-case-dialog]'), cb = $('[data-case-body]');
    grid.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-proj]'); if (!b || !dlg || !dlg.showModal) return;
      var tpl = b.parentNode.querySelector('template[data-case]');
      cb.innerHTML = ''; cb.appendChild(tpl.content.cloneNode(true));
      dlg.showModal();
    });
    if (dlg) {
      $('[data-case-close]', dlg).addEventListener('click', function () { dlg.close(); });
      dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); if (e.target.closest('[data-case-cta]')) dlg.close(); });
    }
  }

  // ── Brief ──
  var form = $('[data-brief]');
  if (!form) return;
  var cfgBox = $('[data-cfg]', form), cfgText = $('[data-cfg-text]', form), cfgInput = $('[data-cfg-input]', form);
  var setCfg = function (text) { cfgInput.value = text; cfgText.textContent = text; cfgBox.hidden = !text; };
  var useEst = $('[data-use-est]');
  if (useEst) useEst.addEventListener('click', function () {
    if (!last) return;
    setCfg(last.lines.filter(function (x) { return !x.k; }).map(function (x) { return x.n; }).join(', ') + (last.extraRev ? ' · +' + last.extraRev + ' rev' : '') + ' · ' + last.speed.n + ' · ' + money(last.total) + ' · ' + longFmt.format(last.end));
  });
  $$('[data-pick-pkg]').forEach(function (a) { a.addEventListener('click', function () {
    var name = a.getAttribute('data-pick-pkg'); setCfg(name);
    $$('option', form.kind).forEach(function (o) { if (o.text === name) o.selected = true; });
  }); });
  var dateEl = $('[data-date]', form);
  dateEl.min = today;
  dateEl.addEventListener('change', function () { if (dateEl.value && dateEl.value < today) dateEl.value = today; });

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    return {
      name: get('name'), email: get('email'), company: get('company'), kind: get('kind'), budget: get('budget') || '—', date: get('deadline') || '—',
      links: get('links') || '—', product: get('cfg') || get('kind'), note: get('note'), price: last && get('cfg').indexOf(money(last.total)) >= 0 ? money(last.total) : '—',
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/[ \t]+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'email'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : !v;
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
      var btn = $('[data-order-submit]', form);
      btn.disabled = true;
      fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () {
        btn.disabled = false;
        var f = box.querySelector('button[data-channel]');
        if (f) send(f.getAttribute('data-channel'), f.getAttribute('data-href'), msg, $('.form-msg', form), o.kind);
      });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.kind);
  });
  var edit = $('[data-edit]', form);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
