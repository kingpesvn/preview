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

// Mẫu Trợ lý ảo: ô giờ làm chung (múi giờ của khách hoặc tự nhận → số giờ trùng với ngày làm việc của khách, dải 24 giờ, giờ hiện tại hai bên;
// cùng công thức overlap trong render.mjs), lập kế hoạch giờ (việc + giờ mỗi tuần → giờ mỗi tháng → gói rẻ nhất gồm phí vượt giờ, so với trả
// theo giờ; cùng công thức planFor), chọn gói → form, đặt cuộc gọi làm quen (giờ gọi của trợ lý đổi sang giờ của khách trong 14 ngày tới).
// Không có JavaScript thì trang vẫn đủ nội dung (kết quả tính sẵn theo múi giờ và việc mặc định).
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = body.getAttribute('data-lang') || 'en';
  var cur = body.getAttribute('data-currency') || 'USD';
  var fmt = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (n) { return fmt.format(Math.round(n * 100) / 100); };
  var TIME = JSON.parse(body.getAttribute('data-time') || '{}');
  var VA = TIME.va || { tz: 'Asia/Manila', from: '09:00', to: '18:00', days: [1, 2, 3, 4, 5] };
  var DAY = TIME.day || { from: '09:00', to: '17:00' };
  var toMin = function (s) { var m = /^(\d{1,2}):(\d{2})/.exec(s || ''); return m ? (+m[1] % 24) * 60 + +m[2] : null; };
  var localTz = (function () { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || 'UTC'; } catch (e) { return 'UTC'; } })();
  var realTz = function (v) { return v === 'auto' || !v ? localTz : v; };

  // ── Múi giờ (cùng công thức tzOffset / overlap trong render.mjs) ──
  var tzOffset = function (tz, date) {
    try {
      var p = {};
      new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(date).forEach(function (x) { p[x.type] = x.value; });
      var asUtc = Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute);
      return Math.round((asUtc - Math.floor(date.getTime() / 60000) * 60000) / 60000);
    } catch (e) { return 0; }
  };
  var ring = function (from, to, off) {
    var a = (((from - off) % 1440) + 1440) % 1440, len = ((to - from + 1440) % 1440) || 1440;
    return a + len <= 1440 ? [[a, a + len]] : [[a, 1440], [0, a + len - 1440]];
  };
  var overlap = function (va, cl) {
    var A = ring(va.from, va.to, va.offset), B = ring(cl.from, cl.to, cl.offset), spans = [], minutes = 0;
    A.forEach(function (x) { B.forEach(function (y) {
      var s = Math.max(x[0], y[0]), e = Math.min(x[1], y[1]);
      if (e > s) { minutes += e - s; spans.push([((s + cl.offset) % 1440 + 1440) % 1440, ((e + cl.offset) % 1440 + 1440) % 1440 || 1440]); }
    }); });
    spans.sort(function (a, b) { return a[0] - b[0]; });
    return { minutes: minutes, spans: spans };
  };
  var clock = function (tz, d) { try { return new Intl.DateTimeFormat(lang, { timeZone: tz, hour: 'numeric', minute: '2-digit', weekday: 'short' }).format(d || new Date()); } catch (e) { return ''; } };
  var hm = function (m) { var d = new Date(Date.UTC(2024, 0, 1, Math.floor(m / 60) % 24, m % 60)); return new Intl.DateTimeFormat(lang, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(d); };

  var ovEl = $('[data-overlap]'), tzSel = $('[data-tz]'), bookTz = $('[data-book-tz]');
  var calcOverlap = function () {
    if (!ovEl) return;
    var tz = realTz(tzSel.value), now = new Date();
    var r = overlap({ from: toMin(VA.from), to: toMin(VA.to), offset: tzOffset(VA.tz, now) }, { from: toMin(DAY.from), to: toMin(DAY.to), offset: tzOffset(tz, now) });
    var hrs = Math.round(r.minutes / 6) / 10;
    var big = $('[data-ov-hours]', ovEl), txt = $('[data-ov-text]', ovEl);
    if (!big.getAttribute('data-tpl')) big.setAttribute('data-tpl', big.textContent.replace(/[\d.,]+/, '{n}'));
    big.textContent = big.getAttribute('data-tpl').replace('{n}', new Intl.NumberFormat(lang).format(hrs));
    txt.textContent = r.spans.length ? txt.getAttribute('data-tpl').replace('{from}', hm(r.spans[0][0])).replace('{to}', hm(r.spans[r.spans.length - 1][1])) : txt.getAttribute('data-none');
    $('[data-ov-spans]', ovEl).innerHTML = r.spans.map(function (s) { return '<i style="left:' + (s[0] / 14.4).toFixed(2) + '%;width:' + ((s[1] - s[0]) / 14.4).toFixed(2) + '%"></i>'; }).join('');
    var d0 = toMin(DAY.from), d1 = toMin(DAY.to), day = $('[data-ov-day]', ovEl);
    day.style.left = (d0 / 14.4).toFixed(2) + '%'; day.style.width = (((d1 - d0 + 1440) % 1440) / 14.4).toFixed(2) + '%';
    $('[data-ov-va]', ovEl).textContent = clock(VA.tz, now);
    $('[data-ov-cl]', ovEl).textContent = clock(tz, now);
  };
  if (ovEl) {
    // Múi giờ của trình duyệt trùng một lựa chọn thì chọn sẵn.
    var hit = $$('option', tzSel).filter(function (o) { return o.value === localTz; })[0];
    if (hit) tzSel.value = localTz;
    tzSel.addEventListener('change', function () { calcOverlap(); if (bookTz && bookTz.value !== tzSel.value) { bookTz.value = tzSel.value; buildDays(); } });
    calcOverlap();
    setInterval(calcOverlap, 60000);
  }

  // ── Lập kế hoạch giờ (cùng công thức planFor trong render.mjs) ──
  var planner = $('[data-planner]'), result = $('[data-result]');
  var plan = { text: '', cost: 0, hours: 0 };
  var planSel = $('[data-plan]'), cfg = $('[data-cfg]');
  var planFor = function (hours, plans, hourly) {
    var hourlyCost = hours * hourly, best = { id: 'hourly', cost: hourlyCost, over: 0, left: 0 };
    plans.slice().sort(function (a, b) { return a.hours - b.hours; }).forEach(function (p) {
      var over = Math.max(0, hours - p.hours), cost = p.price + over * hourly;
      if (cost < best.cost - 0.001) best = { id: p.id, cost: cost, over: over, left: Math.max(0, p.hours - hours) };
    });
    best.hourlyCost = hourlyCost; best.save = Math.max(0, hourlyCost - best.cost);
    return best;
  };
  if (planner && result) {
    var D = JSON.parse(planner.getAttribute('data-d'));
    var Lr = JSON.parse(result.getAttribute('data-l'));
    var calcPlan = function () {
      var wk = 0;
      $$('[data-task]', planner).forEach(function (c) {
        var h = planner.querySelector('[data-hours="' + c.getAttribute('data-task') + '"]');
        c.closest('li').classList.toggle('is-off', !c.checked);
        if (c.checked) wk += Math.max(0, +h.value || 0);
      });
      var hours = Math.round(wk * D.weeks);
      var r = planFor(hours, D.plans, D.hourly);
      var p = D.plans.filter(function (x) { return x.id === r.id; })[0];
      $('[data-r-hours]', result).textContent = Lr.hours.replace('{n}', hours);
      $('[data-r-plan]', result).textContent = hours ? (p ? p.n : Lr.hourlyName) : '—';
      var ex = '';
      if (r.over) ex = Lr.over.replace('{n}', Math.round(r.over * 10) / 10).replace('{price}', money(D.hourly));
      else if (p && r.left && p.roll) ex = Lr.roll.replace('{n}', Math.min(r.left, p.roll));
      $('[data-r-extra]', result).textContent = hours ? ex : Lr.none;
      $('[data-r-total]', result).textContent = money(r.cost);
      $('[data-r-hourly]', result).textContent = money(r.hourlyCost);
      $('[data-r-save]', result).textContent = r.save ? Lr.save.replace('{price}', money(r.save)) : Lr.same;
      plan = { text: (p ? p.n : Lr.hourlyName) + ' · ' + Lr.hours.replace('{n}', hours) + ' · ' + money(r.cost), cost: r.cost, hours: hours, name: p ? p.n : Lr.hourlyName };
    };
    $$('[data-step]', planner).forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = b.parentNode.querySelector('input');
        inp.value = Math.min(40, Math.max(0, (+inp.value || 0) + 0.5 * +b.getAttribute('data-step')));
        var box = b.closest('li').querySelector('[data-task]'); if (box && +inp.value > 0) box.checked = true;
        calcPlan();
      });
    });
    planner.addEventListener('input', calcPlan);
    planner.addEventListener('change', calcPlan);
    calcPlan();
    var use = $('[data-use-est]', result);
    if (use) use.addEventListener('click', function () {
      if (planSel) $$('option', planSel).forEach(function (o) { if (o.textContent === plan.name) planSel.value = o.value; });
      if (cfg) { cfg.hidden = false; $('[data-cfg-text]', cfg).textContent = plan.text; }
    });
  }
  $$('[data-pick-plan]').forEach(function (a) {
    a.addEventListener('click', function () {
      var n = a.getAttribute('data-pick-plan');
      if (planSel) $$('option', planSel).forEach(function (o) { if (o.textContent === n) planSel.value = o.value; });
      if (cfg) cfg.hidden = true;
      plan = { text: n, cost: 0, hours: 0, name: n };
    });
  });

  // ── Giờ gọi làm quen theo múi giờ của khách ──
  var daySel = $('[data-day]'), timeSel = $('[data-time-slot]'), note = $('[data-slot-note]');
  var options = {};
  /** Ngày giờ UTC của "ngày iso + HH:MM theo múi giờ tz". */
  var zoned = function (iso, minutes, tz) {
    var guess = new Date(Date.parse(iso + 'T00:00:00Z') + minutes * 60000);
    return new Date(guess.getTime() - tzOffset(tz, guess) * 60000);
  };
  var isoIn = function (d, tz) { var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(d).forEach(function (x) { p[x.type] = x.value; }); return p.year + '-' + p.month + '-' + p.day; };
  var buildDays = function () {
    if (!daySel) return;
    var tz = realTz(bookTz ? bookTz.value : 'auto'), now = new Date(), min = now.getTime() + 12 * 3600000;
    var slots = (TIME.slots || []).map(toMin).filter(function (x) { return x != null; });
    var todayVa = isoIn(now, VA.tz);
    options = {};
    for (var i = 0; i < 15; i++) {
      var iso = new Date(Date.parse(todayVa + 'T12:00:00Z') + i * 86400000).toISOString().slice(0, 10);
      var dow = new Date(iso + 'T12:00:00Z').getUTCDay();
      if ((VA.days || []).indexOf(dow) < 0) continue;
      slots.forEach(function (m) {
        // Giờ gọi sau nửa đêm thuộc cùng ca làm của ngày trước (ca đêm): cộng một ngày.
        var shiftFrom = toMin(VA.from), dayAdd = shiftFrom != null && m < shiftFrom && toMin(VA.to) < shiftFrom ? 1 : 0;
        var at = zoned(iso, m + dayAdd * 1440, VA.tz);
        if (at.getTime() < min) return;
        var key = isoIn(at, tz);
        (options[key] = options[key] || []).push(at);
      });
    }
    var keys = Object.keys(options).sort().slice(0, 10);
    var keep = daySel.value;
    daySel.innerHTML = daySel.options[0].outerHTML + keys.map(function (k) {
      return '<option value="' + k + '">' + new Intl.DateTimeFormat(lang, { weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(k + 'T12:00:00Z')) + '</option>';
    }).join('');
    daySel.value = options[keep] ? keep : (keys[0] || '');
    buildTimes();
  };
  var buildTimes = function () {
    if (!timeSel) return;
    var tz = realTz(bookTz ? bookTz.value : 'auto'), list = options[daySel.value] || [];
    timeSel.innerHTML = list.length ? list.map(function (d) {
      return '<option value="' + d.toISOString() + '">' + new Intl.DateTimeFormat(lang, { hour: 'numeric', minute: '2-digit', timeZone: tz }).format(d) + '</option>';
    }).join('') : '<option value="">—</option>';
    if (note && list.length) note.textContent = note.getAttribute('data-tpl').replace('{va}', clock(VA.tz, list[0])).replace('{you}', clock(tz, list[0]));
  };
  if (daySel) {
    if (bookTz) {
      var hit2 = $$('option', bookTz).filter(function (o) { return o.value === localTz; })[0];
      if (hit2) bookTz.value = localTz; else if (tzSel) bookTz.value = tzSel.value;
      bookTz.addEventListener('change', function () { buildDays(); if (tzSel && tzSel.value !== bookTz.value) { tzSel.value = bookTz.value; calcOverlap(); } });
    }
    daySel.addEventListener('change', buildTimes);
    timeSel.addEventListener('change', function () {
      var d = new Date(timeSel.value);
      if (note && !isNaN(d)) note.textContent = note.getAttribute('data-tpl').replace('{va}', clock(VA.tz, d)).replace('{you}', clock(realTz(bookTz.value), d));
    });
    buildDays();
  }

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Gửi yêu cầu cuộc gọi ──
  var form = $('[data-book]');
  if (!form) return;
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var tz = realTz(get('tz'));
    var at = timeSel && timeSel.value ? new Date(timeSel.value) : null;
    return {
      name: get('name'), phone: get('email'), address: get('company'),
      product: plan.text && cfg && !cfg.hidden ? plan.text : get('plan'), qty: plan.hours ? String(plan.hours) : '',
      date: at && !isNaN(at) ? new Intl.DateTimeFormat(lang, { dateStyle: 'medium', timeStyle: 'short', timeZone: tz }).format(at) + ' (' + tz + ')' : '',
      size: tz, note: get('note'), price: plan.cost ? money(plan.cost) : '',
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'email'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]');
      var v = (el.value || '').trim();
      var bad = k === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) ok = false;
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
