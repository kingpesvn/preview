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

// Mẫu Hội cư dân (kiểu D tối giản chữ lớn): ngày họp ban quản trị tới (thứ n trong tháng); tiện ích đang mở / đã đóng / ngoài mùa theo múi giờ;
// tính phí hội (loại nhà, tháng / quý / năm, trích tự động → mỗi kỳ, tổng năm, tiết kiệm, hạn tới, ngày bắt đầu phạt); xin phép sửa nhà
// (công việc → giấy tờ; ngày khởi công → hạn nộp); form gửi ban quản trị: loại yêu cầu đổi các ô, đặt tiện ích chọn ngày + giờ bắt đầu theo giờ mở.
// duesQuote / nextDue / nextMeeting / arcSubmitBy / amenityOpen: bản sao của render.mjs (giữ giống nhau). window.kpNow = { date, min } để thử.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/New_York';
  var locale = body.getAttribute('data-locale') || 'en-US';
  var cur = body.getAttribute('data-currency') || 'USD';
  var clock = (function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { date: p.year + '-' + p.month + '-' + p.day, min: +p.hour * 60 + +p.minute };
  })();
  if (window.kpNow) clock = window.kpNow;
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var ymd = function (y, m, d) { return y + '-' + pad(m) + '-' + pad(d); };
  var toMin = function (s) { var p = String(s).split(':'); return +p[0] * 60 + (+p[1] || 0); };
  var addDays = function (d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var money = function (n) { var i = Math.round(n * 100) % 100 === 0; return new Intl.NumberFormat(locale, { style: 'currency', currency: cur, maximumFractionDigits: i ? 0 : 2, minimumFractionDigits: i ? 0 : 2 }).format(n); };
  var fmtDate = function (d, o) { try { return new Intl.DateTimeFormat(locale, Object.assign({ timeZone: 'UTC' }, o || { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })).format(new Date(d + 'T00:00:00Z')); } catch (e) { return d; } };
  var fmtTime = function (s) { var p = String(s).split(':'); try { return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2027, 0, 1, +p[0], +p[1] || 0))); } catch (e) { return s; } };

  function duesQuote(monthly, freq, autopay, rule) {
    rule = rule || {};
    var per = freq === 'year' ? 12 : freq === 'quarter' ? 3 : 1;
    var base = (Number(monthly) || 0) * per;
    var off = freq === 'year' ? (Number(rule.annualOff) || 0) : 0;
    var auto = autopay ? (Number(rule.autopayOff) || 0) : 0;
    var payment = Math.max(0, r2(base * (1 - off / 100) - auto));
    var year = r2(payment * (12 / per));
    return { per: per, payment: payment, year: year, saved: Math.max(0, r2((Number(monthly) || 0) * 12 - year)), payments: 12 / per };
  }
  function nextDue(today, freq, dueDay, graceDays) {
    var p = today.split('-').map(Number), y = p[0], m = p[1], d = p[2];
    var months = freq === 'year' ? [1] : freq === 'quarter' ? [1, 4, 7, 10] : [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
    var day = Math.min(28, Math.max(1, Number(dueDay) || 1));
    for (var k = 0; k < 25; k++) {
      var mm = ((m - 1 + k) % 12) + 1, yy = y + Math.floor((m - 1 + k) / 12);
      if (months.indexOf(mm) < 0) continue;
      var due = ymd(yy, mm, day);
      if (due >= today || (k === 0 && d <= day)) return { due: due, lateFrom: addDays(due, (Number(graceDays) || 0) + 1) };
    }
    return null;
  }
  function nextMeeting(today, nth, weekday) {
    var p = today.split('-').map(Number), y = p[0], m = p[1];
    for (var k = 0; k < 3; k++) {
      var mm = ((m - 1 + k) % 12) + 1, yy = y + Math.floor((m - 1 + k) / 12);
      var first = new Date(Date.UTC(yy, mm - 1, 1)).getUTCDay();
      var day = 1 + ((Number(weekday) - first + 7) % 7) + 7 * (Math.max(1, Number(nth) || 1) - 1);
      var dim = new Date(Date.UTC(yy, mm, 0)).getUTCDate();
      while (day > dim) day -= 7;
      var date = ymd(yy, mm, day);
      if (date >= today) return date;
    }
    return null;
  }
  function arcSubmitBy(start, reviewDays, today) {
    if (!start) return null;
    var by = addDays(start, -(Number(reviewDays) || 0));
    return { by: by, late: today ? by < today : false };
  }
  function amenityOpen(a, date, nowMin) {
    var md = date.slice(5);
    if (a.season && a.season.from && a.season.to) {
      var inS = a.season.from <= a.season.to ? md >= a.season.from && md <= a.season.to : md >= a.season.from || md <= a.season.to;
      if (!inS) return { open: false, season: false };
    }
    var wd = new Date(date + 'T00:00:00Z').getUTCDay();
    var on = (a.days || [0, 1, 2, 3, 4, 5, 6]).map(Number).indexOf(wd) >= 0;
    return { open: on && nowMin >= toMin(a.open) && nowMin < toMin(a.close), season: true, today: on };
  }
  window.kpHoa = { duesQuote: duesQuote, nextDue: nextDue, nextMeeting: nextMeeting, arcSubmitBy: arcSubmitBy, amenityOpen: amenityOpen, clock: clock };

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Họp ban quản trị tới ──
  var mt = $('[data-meeting]');
  if (mt) {
    var md = nextMeeting(clock.date, mt.getAttribute('data-nth'), mt.getAttribute('data-wd'));
    if (md) $('[data-meeting-text]', mt).textContent = mt.getAttribute('data-tpl').replace('{d}', fmtDate(md, { weekday: 'long', day: 'numeric', month: 'long' })).replace('{t}', mt.getAttribute('data-time'));
  }

  // ── Tiện ích: trạng thái ──
  var al = $('[data-amen]');
  var AM = al ? JSON.parse(al.getAttribute('data-amen')) : [];
  if (al) {
    var AL = JSON.parse(al.getAttribute('data-l'));
    AM.forEach(function (a) {
      var el = $('[data-am="' + a.id + '"] [data-am-status]', al); if (!el) return;
      var s = amenityOpen(a, clock.date, clock.min);
      el.textContent = !s.season ? AL.off : s.open ? AL.open.replace('{t}', fmtTime(a.close)) : AL.closed;
      el.className = 'am-status ' + (s.open ? 'is-open' : 'is-closed');
    });
  }

  // ── Phí hội ──
  var du = $('[data-dues]');
  if (du) {
    var R = JSON.parse(du.getAttribute('data-rule')), DL = JSON.parse(du.getAttribute('data-l'));
    var fNames = {}; $$('[name="freq"]', du).forEach(function (x) { fNames[x.value] = x.parentNode.textContent.trim().replace(/\s*\(.*\)$/, ''); });
    var runD = function () {
      var t = R.types.filter(function (x) { return x.id === du.querySelector('[name="type"]').value; })[0] || R.types[0];
      var freq = (du.querySelector('[name="freq"]:checked') || {}).value || 'month';
      var ap = du.querySelector('[name="autopay"]');
      var q = duesQuote(t.monthly, freq, ap && ap.checked, R);
      var nd = nextDue(clock.date, freq, R.dueDay, R.graceDays);
      $('[data-dues-per]', du).textContent = DL.per.replace('{f}', fNames[freq]);
      $('[data-dues-pay]', du).textContent = money(q.payment);
      var rows = [[DL.payments, q.payments], [DL.year, money(q.year)]];
      if (q.saved) rows.push([DL.saved, money(q.saved)]);
      if (nd) { rows.push([DL.due, fmtDate(nd.due)]); if (R.lateFee) rows.push([DL.late.replace('{a}', money(R.lateFee)), fmtDate(nd.lateFrom)]); }
      $('[data-dues-lines]', du).innerHTML = rows.map(function (r) { return '<li><span>' + r[0] + '</span><b>' + r[1] + '</b></li>'; }).join('');
      return { q: q, nd: nd };
    };
    du.addEventListener('change', runD); runD();
    window.kpHoa.runD = runD;
  }

  // ── Xin phép sửa nhà ──
  var ar = $('[data-arc]');
  if (ar) {
    var ARL = JSON.parse(ar.getAttribute('data-l')), days = +ar.getAttribute('data-days');
    var sel = $('[data-arc-sel]', ar), st = $('[data-arc-start]', ar), out = $('[data-arc-out]', ar);
    st.min = clock.date;
    var runA = function () {
      $$('[data-arc-p]', ar).forEach(function (x) { x.hidden = x.getAttribute('data-arc-p') !== sel.value; });
      var r = arcSubmitBy(st.value, days, clock.date);
      out.textContent = r ? (r.late ? ARL.late : ARL.by).replace('{d}', fmtDate(r.by)).replace('{n}', days) : ARL.pick;
      out.className = 'arc-out' + (r ? (r.late ? ' is-late' : ' is-ok') : '');
      return r;
    };
    ar.addEventListener('change', runA); ar.addEventListener('input', runA); runA();
    window.kpHoa.runA = runA;
  }

  // ── Form gửi ban quản trị ──
  var form = $('[data-req]');
  if (!form) return;
  var amSel = $('[data-am-sel]', form), dIn = $('[data-res-date]', form), tSel = $('[data-res-time]', form), note = $('[data-res-note]', form);
  var need = function () { return (form.querySelector('[name="need"]:checked') || {}).value; };
  var showIf = function () { $$('[data-if]', form).forEach(function (x) { x.hidden = x.getAttribute('data-if') !== need(); }); };
  var aOf = function (id) { return AM.filter(function (a) { return a.id === id; })[0]; };
  var slots = function () {
    if (!amSel) return [];
    var a = aOf(amSel.value); if (!a || !dIn.value) return [];
    var s = amenityOpen(a, dIn.value, -1);
    if (!s.season || !s.today) return null;
    var out = [], step = (a.slotHours || 2) * 60;
    for (var m = toMin(a.open); m + step <= toMin(a.close); m += 60) {
      if (dIn.value === clock.date && m <= clock.min) continue;
      out.push(pad(Math.floor(m / 60)) + ':' + pad(m % 60));
    }
    return out;
  };
  var renderSlots = function () {
    if (!tSel) return;
    var sl = slots();
    tSel.innerHTML = sl && sl.length ? sl.map(function (s) { return '<option value="' + s + '">' + fmtTime(s) + '</option>'; }).join('') : '<option value="">' + (sl === null ? form.getAttribute('data-closed') : form.getAttribute('data-noslot')) + '</option>';
    var a = amSel && aOf(amSel.value);
    note.textContent = a ? a.name + ' · ' + fmtTime(a.open) + '–' + fmtTime(a.close) + ' · ' + (a.slotHours || 2) + ' h' : '';
  };
  if (dIn) { dIn.min = clock.date; dIn.value = addDays(clock.date, 1); }
  form.addEventListener('change', function (e) { showIf(); if (e.target === amSel || e.target === dIn) renderSlots(); });
  $$('[data-reserve]').forEach(function (a) { a.addEventListener('click', function () { var r = form.querySelector('[name="need"][value="reserve"]'); if (r) r.checked = true; if (amSel) amSel.value = a.getAttribute('data-reserve'); showIf(); renderSlots(); }); });
  showIf(); renderSlots();
  window.kpHoa.slots = slots;

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var n = need(), lab = form.querySelector('[name="need"]:checked').parentNode.textContent.trim();
    var product = '', date = '', extra = '';
    if (n === 'reserve' && amSel) { product = amSel.options[amSel.selectedIndex].textContent; date = (dIn.value ? fmtDate(dIn.value) : '') + (tSel.value ? ' · ' + fmtTime(tSel.value) : ''); extra = get('guests') ? '👥 ' + get('guests') : ''; }
    if (n === 'arc') { product = get('project'); date = get('start') ? fmtDate(get('start')) : ''; }
    if (n === 'repair') { product = get('where'); }
    return { need: lab, product: product, date: date, address: get('address'), note: [extra, get('note')].filter(Boolean).join(' · '), name: get('name'), phone: get('phone'), email: get('email'), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website') };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  window.kpHoa.order = function () { return text(order()); };
  var valid = function () {
    var ok = true;
    ['name', 'phone', 'address'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    if (need() === 'reserve' && tSel) { var bad = !tSel.value; tSel.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false; }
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
        if (f) send(f.getAttribute('data-channel'), f.getAttribute('data-href'), msg, $('.form-msg', form), o.need);
      });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.need);
  });
  var edit = $('[data-edit]', form);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
