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

// Mẫu Lớp nhạc, piano (kiểu app): tab theo #hash (Trang chủ · Khóa học · Học thử · Thông tin), giữ vị trí cuộn mỗi tab.
// Trang chủ: buổi biểu diễn tới còn n ngày; tìm khóa theo tuổi + trình độ. Khóa học: học phí tháng = giá × số buổi (số ngày thứ học trong tháng
//   trừ ngày nghỉ) × học viên − giảm anh chị em + phí ghi danh, sách tháng đầu. Học thử: ngày còn giờ trống trong 14 ngày tới (báo trước n ngày,
//   trừ giờ đã đặt, ngày nghỉ) → giờ + giáo viên. Gửi Google Form hoặc tin nhắn soạn sẵn. ?today=YYYY-MM-DD để thử ngày.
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

  // ── Tab ──
  var views = $$('[data-view]');
  var ids = views.map(function (v) { return v.id; });
  var scrolls = {}, current = null;
  var show = function (id, anchor) {
    if (ids.indexOf(id) < 0) id = ids[0];
    if (current && current !== id) scrolls[current] = window.scrollY;
    views.forEach(function (v) { v.hidden = v.id !== id; });
    $$('[data-tab]').forEach(function (a) { if (a.getAttribute('data-tab') === id) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    var changed = current !== id; current = id;
    if (anchor) { var el = document.getElementById(anchor); if (el) { el.scrollIntoView(); return; } }
    if (changed) window.scrollTo(0, scrolls[id] || 0);
  };
  var route = function () {
    var h = location.hash.slice(1);
    if (ids.indexOf(h) >= 0) { show(h); return; }
    var el = h && document.getElementById(h);
    var v = el && el.closest('[data-view]');
    show(v ? v.id : ids[0], v ? h : null);
  };
  window.addEventListener('hashchange', route);
  route();

  // ── Ngày ──
  var dayN = function (s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5 : null; };
  var isoOf = function (n) { return new Date(n * 864e5).toISOString().slice(0, 10); };
  var today = (function () {
    var q = /[?&]today=(\d{4}-\d{2}-\d{2})/.exec(location.search); if (q) return q[1];
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: D.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); }
  })();
  var fmtDay = function (s, o) { var n = dayN(s); return n == null ? '' : new Intl.DateTimeFormat(loc, Object.assign({ timeZone: 'UTC' }, o)).format(new Date(n * 864e5)); };
  var fmtTime = function (s) { var m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); if (!m) return s; return new Intl.DateTimeFormat(loc, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2000, 0, 1, +m[1], +m[2]))); };
  var lessonsInMonth = function (ym, wd) {
    var m = /^(\d{4})-(\d{2})$/.exec(ym || ''); if (!m) return { n: 0, off: [] };
    var y = +m[1], mo = +m[2] - 1, days = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate(), n = 0, off = [];
    for (var d = 1; d <= days; d++) {
      var dt = new Date(Date.UTC(y, mo, d)), iso = dt.toISOString().slice(0, 10);
      if (dt.getUTCDay() === +wd) { if ((D.closed || []).indexOf(iso) >= 0) off.push(iso); else n++; }
    }
    return { n: n, off: off };
  };
  window.kpPiano = { today: today, lessonsInMonth: lessonsInMonth };

  // ── Stepper ──
  $$('[data-step]').forEach(function (st) {
    var el = $('input', st);
    var clamp = function (v) { return Math.max(+el.min || 0, Math.min(+el.max || 99, Math.floor(+v || 0))); };
    $$('button[data-d]', st).forEach(function (b) { b.addEventListener('click', function () { el.value = clamp((+el.value || 0) + +b.getAttribute('data-d')); el.dispatchEvent(new Event('input', { bubbles: true })); }); });
    el.addEventListener('change', function () { el.value = clamp(el.value); });
  });
  var progOf = function (id) { return D.programs.filter(function (p) { return p.id === id; })[0] || D.programs[0]; };

  // ── Buổi biểu diễn tới ──
  var rc = $('[data-recital]');
  var nextRc = (D.recitals || []).filter(function (r) { var k = dayN(r.d) - dayN(today); return k >= 0 && k <= 366; }).sort(function (a, b) { return dayN(a.d) - dayN(b.d); })[0];
  if (rc && nextRc) {
    var RL = JSON.parse(rc.getAttribute('data-l')), dd = dayN(nextRc.d) - dayN(today);
    $('[data-rc-t]', rc).textContent = nextRc.t;
    $('[data-rc-d]', rc).textContent = (dd === 0 ? RL.today : dd === 1 ? RL.tomorrow : RL.days.replace('{n}', dd)) + ' · ' + fmtDay(nextRc.d, { month: 'long', day: 'numeric' });
    rc.hidden = false;
  }

  // ── Tìm khóa ──
  var finder = $('[data-finder]'), match = null;
  if (finder) {
    var FL = JSON.parse(finder.getAttribute('data-l'));
    var find = function () {
      var a = +$('[data-qty="age"]', finder).value || 0, lv = $('[data-level]', finder).value;
      var fit = D.programs.filter(function (p) { return a >= p.a[0] && a <= p.a[1]; });
      var group = fit.filter(function (p) { return p.k === 'group'; }), priv = fit.filter(function (p) { return p.k !== 'group'; });
      if (!fit.length) match = null;
      else if (lv === 'new' && group.length) match = group[0];
      else {
        var list = (priv.length ? priv : fit).slice().sort(function (x, y) { return x.m - y.m; });
        match = lv === 'advanced' ? list[list.length - 1] : lv === 'some' ? list[Math.min(1, list.length - 1)] : list[0];
      }
      $('[data-m-name]', finder).textContent = match ? match.n : FL.none;
      $('[data-m-meta]', finder).textContent = match ? FL.why.replace('{min}', match.m).replace('{price}', money(match.p)) : '';
      $('[data-m-go]', finder).hidden = !match;
    };
    $$('input, select', finder).forEach(function (el) { el.addEventListener('input', find); el.addEventListener('change', find); });
    $('[data-m-go]', finder).addEventListener('click', function () {
      if (!match) return; var s = $('[data-tr-prog]'); if (s) { s.value = match.id; s.dispatchEvent(new Event('change')); }
      var ag = $('[data-tr-age]'); if (ag) ag.value = $('[data-qty="age"]', finder).value;
    });
    find();
  }

  // ── Học phí tháng ──
  var tf = $('[data-tuition]'), est = null;
  if (tf) {
    var TL = JSON.parse(tf.getAttribute('data-l'));
    var msel = $('[data-t-month]', tf), t0 = dayN(today), d0 = new Date(t0 * 864e5);
    for (var i = 0; i < 4; i++) {
      var dt = new Date(Date.UTC(d0.getUTCFullYear(), d0.getUTCMonth() + i, 1)), ym = dt.toISOString().slice(0, 7);
      var o = document.createElement('option'); o.value = ym; o.textContent = new Intl.DateTimeFormat(loc, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(dt); msel.appendChild(o);
    }
    if (d0.getUTCDate() > 20) msel.selectedIndex = 1;
    var tset = function (k, v) { var el = $('[data-t-' + k + ']', tf); if (el) el.textContent = v; };
    var trow = function (k, on) { var el = $('[data-t-' + k + '-row]', tf); if (el) el.hidden = !on; };
    var calcT = function () {
      var p = progOf($('[data-t-prog]', tf).value), wd = +$('[data-t-day]', tf).value, ym = msel.value;
      var s = Math.max(1, Math.min(4, Math.floor(+$('[data-qty="students"]', tf).value || 1))), first = $('[data-t-first]', tf).checked;
      var lm = lessonsInMonth(ym, wd);
      var sub = r2(p.p * lm.n * s), sib = s > 1 ? r2(p.p * lm.n * (s - 1) * D.sib / 100) : 0;
      var reg = first ? r2(D.reg * s) : 0, books = first ? r2(D.books * s) : 0, total = r2(sub - sib + reg + books);
      var dayName = $('[data-t-day]', tf).selectedOptions[0].textContent, mName = msel.selectedOptions[0].textContent;
      tset('count-l', TL.count.replace('{n}', lm.n).replace('{day}', dayName).replace('{s}', s).replace('{price}', money(p.p)));
      tset('sub', money(sub));
      trow('sib', sib > 0); tset('sib', '− ' + money(sib));
      trow('reg', reg > 0); tset('reg-l', TL.reg.replace('{n}', s)); tset('reg', money(reg));
      trow('books', books > 0); tset('books-l', TL.books.replace('{n}', s)); tset('books', money(books));
      tset('total', lm.n ? money(total) : '—');
      tset('closed', lm.off.length ? TL.none.replace('{dates}', lm.off.map(function (x) { return fmtDay(x, { month: 'short', day: 'numeric' }); }).join(', ')) : '');
      est = { id: p.id, n: p.n, total: total, text: TL.summary.replace('{total}', money(total)).replace('{month}', mName).replace('{n}', lm.n).replace('{day}', dayName) };
      body.setAttribute('data-total', total);
    };
    $$('input, select', tf).forEach(function (el) { el.addEventListener('input', calcT); el.addEventListener('change', calcT); });
    tf.addEventListener('submit', function (e) { e.preventDefault(); });
    $$('[data-pick-prog]').forEach(function (a) { a.addEventListener('click', function () { $('[data-t-prog]', tf).value = a.getAttribute('data-pick-prog'); calcT(); }); });
    calcT();
  }

  // ── Học thử ──
  var form = $('[data-req]');
  if (!form) return;
  var PL = JSON.parse(form.getAttribute('data-l'));
  var daysBox = $('[data-tr-days]', form), timesBox = $('[data-tr-times]', form);
  var picked = { date: '', time: '', teacher: '' };
  var slots = (function () {
    var f = dayN(today), out = [];
    for (var n = f + D.lead; n < f + D.days; n++) {
      var iso = isoOf(n), wd = new Date(n * 864e5).getUTCDay();
      if ((D.closed || []).indexOf(iso) >= 0) continue;
      D.slots.forEach(function (s) { if (s.day === wd) s.times.forEach(function (t) { if (((D.booked || {})[iso] || []).indexOf(t) < 0) out.push({ date: iso, time: t, teacher: s.teacher }); }); });
    }
    return out.sort(function (a, b) { return (a.date + a.time) < (b.date + b.time) ? -1 : 1; });
  })();
  window.kpPiano.slots = slots;
  var dates = slots.map(function (s) { return s.date; }).filter(function (d, i, a) { return a.indexOf(d) === i; });
  var renderTimes = function () {
    timesBox.innerHTML = '';
    var list = slots.filter(function (s) { return s.date === picked.date; });
    if (!picked.date) { var p = document.createElement('p'); p.className = 'hint'; p.textContent = PL.pick; timesBox.appendChild(p); return; }
    list.forEach(function (s) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'chip'; b.setAttribute('role', 'radio');
      b.setAttribute('aria-checked', picked.time === s.time && picked.teacher === s.teacher ? 'true' : 'false');
      b.setAttribute('data-time', s.time); b.innerHTML = '<b></b><small></small>';
      b.querySelector('b').textContent = fmtTime(s.time); b.querySelector('small').textContent = PL.with.replace('{name}', s.teacher);
      b.addEventListener('click', function () { picked.time = s.time; picked.teacher = s.teacher; $('[data-tr-err]', form).hidden = true; renderTimes(); });
      timesBox.appendChild(b);
    });
  };
  if (!dates.length) { var p0 = document.createElement('p'); p0.className = 'hint'; p0.textContent = PL.none; daysBox.appendChild(p0); }
  dates.forEach(function (d) {
    var b = document.createElement('button'); b.type = 'button'; b.className = 'daychip'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false'); b.setAttribute('data-date', d);
    b.innerHTML = '<small></small><b></b>';
    b.querySelector('small').textContent = fmtDay(d, { weekday: 'short' }); b.querySelector('b').textContent = fmtDay(d, { day: 'numeric', month: 'short' });
    b.addEventListener('click', function () {
      picked = { date: d, time: '', teacher: '' };
      $$('[data-date]', daysBox).forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
      renderTimes();
    });
    daysBox.appendChild(b);
  });

  var chosen = $('[data-chosen]', form);
  var go = $('[data-t-go]');
  if (go) go.addEventListener('click', function () {
    if (!est) return;
    chosen.textContent = est.n + ' · ' + est.text; chosen.hidden = false;
    var s = $('[data-tr-prog]', form); if (s) s.value = est.id;
  });
  var err = $('[data-err]', form), channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var p = progOf(get('program'));
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: p ? p.n : '',
      version: picked.time ? fmtTime(picked.time) + ' · ' + picked.teacher : '', date: picked.date, qty: get('age'),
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
    err.hidden = ok;
    var noTime = !picked.time; $('[data-tr-err]', form).hidden = !noTime; if (noTime) ok = false;
    if (!ok) { var bad = form.querySelector('[aria-invalid="true"]'); (bad || daysBox).scrollIntoView({ block: 'center' }); if (bad) bad.focus(); }
    return ok;
  };
  var gform = form.getAttribute('data-gform');
  var gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null;
  var tStart = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = order();
    if (o.website || Date.now() - tStart < 2500) return;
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
