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

// Mẫu Tàu câu cá thuê: chuyến còn chỗ gần nhất (đầu trang, theo múi giờ của bến); lọc chuyến (chip); mùa cá theo tháng (chọn sẵn tháng hiện tại);
// form đặt chuyến: chuyến → cả tàu / ghép → ngày (30 ngày tới, theo ngày chạy) → giờ khởi hành (bỏ giờ đã qua + báo trước) → người lớn / trẻ em
// → báo giá (giá tàu / giá người, phụ thu người thêm, thuế, đặt cọc, phần còn lại) → tin nhắn soạn sẵn / Google Form;
// mang theo gì tick được (localStorage, có try/catch) + in.
// tripQuote / departures / biting: bản sao của render.mjs (giữ giống nhau).
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/Chicago';
  var locale = body.getAttribute('data-locale') || 'en-US';
  var P = JSON.parse(body.getAttribute('data-trips') || '[]');
  var R = JSON.parse(body.getAttribute('data-rule') || '{}');
  var clock = (function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { date: p.year + '-' + p.month + '-' + p.day, min: +p.hour * 60 + +p.minute };
  })();
  if (window.kpNow) clock = window.kpNow;
  var toMin = function (s) { var p = String(s).split(':'); return +p[0] * 60 + (+p[1] || 0); };
  var addDays = function (d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  var wday = function (d) { return new Date(d + 'T00:00:00Z').getUTCDay(); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var fmtDate = function (d, o) { try { return new Intl.DateTimeFormat(locale, Object.assign({ timeZone: 'UTC' }, o)).format(new Date(d + 'T00:00:00Z')); } catch (e) { return d; } };
  var fmtTime = function (s) { var p = String(s).split(':'); try { return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2027, 0, 1, +p[0], +p[1] || 0))); } catch (e) { return s; } };
  var cur = body.getAttribute('data-currency') || 'USD';
  var money = function (n) { return new Intl.NumberFormat(locale, { style: 'currency', currency: cur, maximumFractionDigits: n % 1 ? 2 : 0, minimumFractionDigits: n % 1 ? 2 : 0 }).format(n); };
  var longD = { weekday: 'short', day: 'numeric', month: 'short' };

  function tripQuote(trip, opts, rule) {
    opts = opts || {}; rule = rule || {};
    var adults = Math.max(0, Math.floor(Number(opts.adults) || 0));
    var kids = Math.max(0, Math.floor(Number(opts.kids) || 0));
    var n = adults + kids;
    var max = Number(trip.maxAnglers) || 6;
    var shared = opts.mode === 'shared' && Number(trip.sharedPrice) > 0;
    var base = 0, extra = 0, extraN = 0;
    if (shared) {
      var kp = Number(rule.kidsPct == null ? 100 : rule.kidsPct) / 100;
      base = r2(Number(trip.sharedPrice) * adults + Number(trip.sharedPrice) * kp * kids);
    } else {
      base = Number(trip.basePrice) || 0;
      extraN = Math.max(0, n - (Number(trip.includedAnglers) || max));
      extra = r2(extraN * (Number(trip.extraAngler) || 0));
    }
    var sub = r2(base + extra);
    var tax = r2(sub * (Number(rule.taxPct) || 0) / 100);
    var total = r2(sub + tax);
    var deposit = Math.round(total * (Number(rule.depositPct) || 0) / 100);
    return { mode: shared ? 'shared' : 'private', anglers: n, base: base, extra: extra, extraN: extraN, sub: sub, tax: tax, total: total, deposit: deposit, balance: r2(total - deposit), ok: adults >= 1 && n <= max };
  }
  function departures(trip, today, nowMin, leadMin, count, span) {
    leadMin = leadMin || 0; count = count || 40; span = span || 30;
    var out = [];
    for (var i = 0; i < span && out.length < count; i++) {
      var d = addDays(today, i);
      if ((trip.days || [0, 1, 2, 3, 4, 5, 6]).map(Number).indexOf(wday(d)) < 0) continue;
      (trip.departs || []).forEach(function (t) { if (i * 1440 + toMin(t) - nowMin >= leadMin) out.push({ date: d, time: t }); });
    }
    return out.slice(0, count);
  }
  function biting(species, m) {
    m = Number(m);
    return (species || []).filter(function (s) { return (s.months || []).map(Number).indexOf(m) >= 0; })
      .map(function (s) { return Object.assign({}, s, { peak: (s.peak || []).map(Number).indexOf(m) >= 0 }); })
      .sort(function (a, b) { return Number(b.peak) - Number(a.peak); });
  }
  window.kpFc = { tripQuote: tripQuote, departures: departures, biting: biting, clock: clock };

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

  // ── Chuyến gần nhất ──
  var nx = $('[data-next]');
  if (nx) {
    var L0 = JSON.parse(nx.getAttribute('data-l'));
    var soon = P.map(function (p) { var s = departures(p, clock.date, clock.min, R.leadMin, 1)[0]; return s ? { p: p, s: s } : null; }).filter(Boolean)
      .sort(function (a, b) { return (a.s.date + a.s.time).localeCompare(b.s.date + b.s.time); });
    var s0 = soon[0];
    var day = s0 ? (s0.s.date === clock.date ? L0.today : s0.s.date === addDays(clock.date, 1) ? L0.tomorrow : L0.on.replace('{d}', fmtDate(s0.s.date, longD))) : '';
    $('[data-next-text]', nx).textContent = s0 ? s0.p.name + ': ' + day.replace('{t}', fmtTime(s0.s.time)) : L0.none;
    nx.hidden = false;
  }

  // ── Lọc chuyến ──
  var chips = $('[data-cats]');
  if (chips) chips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]'); if (!b) return;
    var c = b.getAttribute('data-cat');
    $$('[data-cat]', chips).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    $$('.prog').forEach(function (li) { li.hidden = !!c && li.getAttribute('data-cat') !== c; });
  });

  // ── Mùa cá ──
  var so = $('[data-season]'), mb = $('[data-months]');
  if (so && mb) {
    var SP = JSON.parse(so.getAttribute('data-species')), names = JSON.parse(so.getAttribute('data-names'));
    var head = $('[data-season-head]', so), ul = $('.fish', so);
    var showM = function (m) {
      var list = biting(SP, m);
      $$('[data-m]', mb).forEach(function (x) { x.setAttribute('aria-pressed', String(+x.getAttribute('data-m') === m)); });
      $$('[data-sp]', ul).forEach(function (li) { li.hidden = true; });
      list.forEach(function (s) { var li = $('[data-sp="' + s.id + '"]', ul); if (!li) return; li.hidden = false; $('.peak', li).hidden = !s.peak; ul.appendChild(li); });
      head.textContent = list.length ? so.getAttribute('data-head').replace('{m}', names[m - 1]).replace('{n}', list.length).replace('{p}', list.filter(function (s) { return s.peak; }).length) : so.getAttribute('data-none');
      return list;
    };
    mb.addEventListener('click', function (e) { var b = e.target.closest('[data-m]'); if (b) showM(+b.getAttribute('data-m')); });
    showM(+clock.date.slice(5, 7));
    window.kpFc.showM = showM;
  }

  // ── Ô tăng giảm ──
  $$('[data-step]').forEach(function (st) {
    var input = $('input', st);
    $$('button', st).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = (parseInt(input.value, 10) || 0) + +b.getAttribute('data-d');
        input.value = Math.min(+input.max, Math.max(+input.min, v));
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });
  });

  // ── Mang theo gì ──
  var bring = $('[data-bring]');
  if (bring) {
    var key = body.getAttribute('data-store') + '-bring', saved = [];
    try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { saved = []; }
    var boxes = $$('input[type="checkbox"]', bring), cnt = $('[data-bring-count]');
    var paint = function () { cnt.textContent = cnt.getAttribute('data-tpl').replace('{a}', boxes.filter(function (b) { return b.checked; }).length).replace('{b}', boxes.length); };
    boxes.forEach(function (b) {
      b.checked = saved.indexOf(+b.getAttribute('data-i')) >= 0;
      b.addEventListener('change', function () {
        try { localStorage.setItem(key, JSON.stringify(boxes.filter(function (x) { return x.checked; }).map(function (x) { return +x.getAttribute('data-i'); }))); } catch (e) { /* chặn lưu: vẫn tick được */ }
        paint();
      });
    });
    paint();
    var pr = $('[data-print]'); if (pr) pr.addEventListener('click', function () { window.print(); });
  }

  // ── Đặt chuyến ──
  var form = $('[data-book]');
  if (!form) return;
  var tripSel = $('[data-trip-sel]', form), dateSel = $('[data-date-sel]', form), timeSel = $('[data-time-sel]', form);
  var modeNote = $('[data-mode-note]', form), sharedOpt = $('[data-shared-opt]', form), maxErr = $('[data-max-err]', form), qBox = $('[data-quote]', form);
  var QL = JSON.parse(qBox.getAttribute('data-l'));
  var pOf = function (id) { return P.filter(function (x) { return x.id === id; })[0] || P[0]; };
  var mode = function () { return (form.querySelector('[name="mode"]:checked') || {}).value || 'private'; };
  var num = function (k) { return parseInt(form.querySelector('[name="' + k + '"]').value, 10) || 0; };
  var deps = [];
  var renderTimes = function () {
    var list = deps.filter(function (d) { return d.date === dateSel.value; });
    timeSel.innerHTML = list.length ? list.map(function (d) { return '<option value="' + d.time + '">' + fmtTime(d.time) + '</option>'; }).join('') : '<option value="">' + form.getAttribute('data-noslot') + '</option>';
  };
  var renderTrip = function () {
    var p = pOf(tripSel.value);
    var canShare = Number(p.sharedPrice) > 0;
    sharedOpt.hidden = !canShare;
    if (!canShare) form.querySelector('[name="mode"][value="private"]').checked = true;
    deps = departures(p, clock.date, clock.min, R.leadMin);
    var days = deps.map(function (d) { return d.date; }).filter(function (d, i, a) { return a.indexOf(d) === i; });
    var keep = dateSel.value;
    dateSel.innerHTML = days.map(function (d) { return '<option value="' + d + '">' + fmtDate(d, longD) + '</option>'; }).join('');
    if (days.indexOf(keep) >= 0) dateSel.value = keep;
    renderTimes(); quote();
  };
  var sumEl = $('[data-sum]', form);
  var last = null;
  var quote = function () {
    var p = pOf(tripSel.value), m = mode();
    var q = tripQuote(p, { mode: m, adults: num('adults'), kids: num('kids') }, R);
    modeNote.textContent = (Number(p.sharedPrice) > 0 ? modeNote.getAttribute(m === 'shared' ? 'data-shared' : 'data-private') : modeNote.getAttribute('data-noshare')).replace('{n}', p.includedAnglers || p.maxAnglers).replace('{m}', p.maxAnglers).replace('{x}', money(Number(p.extraAngler) || 0));
    maxErr.hidden = q.ok || num('adults') < 1; maxErr.textContent = maxErr.getAttribute('data-tpl').replace('{n}', p.maxAnglers);
    var rows = [];
    if (q.mode === 'shared') rows.push([QL.people.replace('{n}', q.anglers), q.base]);
    else { rows.push([QL.boat, q.base]); if (q.extraN) rows.push([QL.extra.replace('{n}', q.extraN), q.extra]); }
    if (q.tax) rows.push([QL.tax.replace('{p}', R.taxPct), q.tax]);
    qBox.innerHTML = '<dl>' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + money(r[1]) + '</dd></div>'; }).join('') +
      '<div class="q-total"><dt>' + QL.total + '</dt><dd>' + money(q.total) + '</dd></div>' +
      (q.deposit ? '<div><dt>' + QL.deposit.replace('{p}', R.depositPct) + '</dt><dd>' + money(q.deposit) + '</dd></div><div><dt>' + QL.balance + '</dt><dd>' + money(q.balance) + '</dd></div>' : '') + '</dl>';
    qBox.classList.toggle('is-bad', !q.ok);
    sumEl.textContent = sumEl.getAttribute('data-tpl').replace('{p}', p.name).replace('{d}', dateSel.value ? fmtDate(dateSel.value, longD) : '—').replace('{t}', timeSel.value ? fmtTime(timeSel.value) : '—').replace('{n}', q.anglers).replace('{a}', money(q.total));
    last = q;
    return q;
  };
  window.kpFc.quote = quote;
  tripSel.addEventListener('change', renderTrip);
  dateSel.addEventListener('change', function () { renderTimes(); quote(); });
  form.addEventListener('input', quote); form.addEventListener('change', function (e) { if (e.target !== tripSel && e.target !== dateSel) quote(); });
  $$('[data-pick]').forEach(function (a) { a.addEventListener('click', function () { tripSel.value = a.getAttribute('data-pick'); renderTrip(); }); });
  renderTrip();

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var p = pOf(tripSel.value), q = quote();
    var modeTxt = form.querySelector('[name="mode"]:checked').parentNode.textContent.trim();
    var notes = [modeTxt, QL.total + ' ' + money(q.total) + (q.deposit ? ' (' + QL.deposit.replace('{p}', R.depositPct) + ' ' + money(q.deposit) + ')' : ''), get('note')].filter(Boolean).join(' · ');
    return {
      product: p.name, date: (dateSel.value ? fmtDate(dateSel.value, longD) : '') + ' · ' + (timeSel.value ? fmtTime(timeSel.value) : ''),
      size: num('adults') + ' + ' + num('kids'), note: notes, name: get('name'), phone: get('phone'), email: get('email'),
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  window.kpFc.order = function () { return text(order()); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    [dateSel, timeSel].forEach(function (el) { var bad = !el.value; el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false; });
    if (last && !last.ok) ok = false;
    err.hidden = ok;
    if (!ok) { var f = form.querySelector('[aria-invalid="true"]'); if (f) f.focus(); }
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
