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

// Mẫu Diễn giả: phí diễn giả (hình thức, số người, vùng, phi lợi nhuận → phí, tài liệu, đi lại, giảm, tổng, cọc; cùng công thức feeQuote trong
// render.mjs), lịch trống 3 tháng (cùng dateStatus; hôm nay theo múi giờ diễn giả), gửi yêu cầu mời (kèm phí và ngày đã chọn).
// Không JS: trang vẫn đủ nội dung, form vẫn có ô ngày.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = body.getAttribute('data-lang') || 'en';
  var cur = body.getAttribute('data-currency') || 'USD';
  var fmt = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (n) { return fmt.format(Math.round(n * 100) / 100); };
  var TZ = body.getAttribute('data-tz') || 'UTC';
  var today = (function () {
    try { var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; }); return p.year + '-' + p.month + '-' + p.day; } catch (e) { return new Date().toISOString().slice(0, 10); }
  })();
  var dayName = function (iso, opt) { return new Intl.DateTimeFormat(lang, Object.assign({ timeZone: 'UTC' }, opt)).format(new Date(iso + 'T12:00:00Z')); };

  // ── Phí diễn giả (cùng công thức feeQuote trong render.mjs) ──
  var feeQuote = function (f, o) {
    var base = Math.round(+(f && f.price) || 0), n = Math.max(0, Math.round(+o.attendees || 0));
    var mat = f && f.seats ? Math.round(n * (+o.materials || 0)) : 0, travel = f && f.virtual ? 0 : Math.round(+o.zoneFee || 0);
    var disc = Math.round(base * (+o.nonprofit || 0) / 100), total = base + mat + travel - disc;
    return { base: base, materials: mat, travel: travel, discount: disc, total: total, deposit: Math.round(total * (+o.deposit || 0) / 100), over: !!(f && f.max && n > f.max) };
  };
  var FQ = null, FF = null, ZONE = null;
  var ff = $('[data-fee]');
  var calRedraw = function () {};
  if (ff) {
    var FD = JSON.parse(ff.getAttribute('data-d')), FL = JSON.parse(ff.getAttribute('data-l'));
    var calc = function () {
      var id = (ff.querySelector('input[name="format"]:checked') || {}).value;
      FF = FD.formats.filter(function (x) { return x.id === id; })[0] || FD.formats[0];
      var zs = ff.elements.zone; ZONE = zs ? FD.zones.filter(function (z) { return z.id === zs.value; })[0] : null;
      var zw = $('[data-zone-wrap]', ff); if (zw) zw.hidden = FF.virtual;
      var np = ff.elements.nonprofit;
      FQ = feeQuote(FF, { zoneFee: ZONE ? ZONE.fee : 0, attendees: ff.elements.attendees.value, materials: FD.materials, nonprofit: np && np.checked ? FD.nonprofit : 0, deposit: FD.deposit });
      $('[data-q-base]', ff).textContent = money(FQ.base);
      $('[data-q-mat]', ff).textContent = money(FQ.materials);
      $('[data-q-travel]', ff).textContent = money(FQ.travel);
      $('[data-q-disc]', ff).textContent = FQ.discount ? '−' + money(FQ.discount) : money(0);
      $('[data-q-total]', ff).textContent = money(FQ.total);
      $('[data-q-dep]', ff).textContent = money(FQ.deposit);
      var w = $('[data-q-over]', ff); w.hidden = !FQ.over; w.textContent = FQ.over ? FL.over.replace('{n}', FF.max) : '';
      calRedraw();
    };
    ff.addEventListener('input', calc); ff.addEventListener('change', calc);
    $$('[data-pick-format]').forEach(function (a) { a.addEventListener('click', function () { var r = ff.querySelector('input[name="format"][value="' + a.getAttribute('data-pick-format') + '"]'); if (r) { r.checked = true; calc(); } }); });
    calc();
  }

  // ── Lịch trống (cùng công thức dateStatus trong render.mjs) ──
  var dayNum = function (s) { return Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5; };
  var dateStatus = function (iso, t, o) {
    var d = dayNum(iso), n = dayNum(t);
    if (d < n) return 'past';
    if (d - n < (+o.lead || 0)) return 'soon';
    if ((o.booked || []).indexOf(iso) >= 0) return 'booked';
    if ((o.held || []).indexOf(iso) >= 0) return 'held';
    for (var i = 1; i <= (+o.travelDays || 0); i++) { if ((o.booked || []).indexOf(new Date((d - i) * 864e5).toISOString().slice(0, 10)) >= 0) return 'travel'; }
    return 'open';
  };
  var PICK = null;
  var cal = $('[data-cal]');
  if (cal) {
    var CD = JSON.parse(cal.getAttribute('data-d')), CL = JSON.parse(cal.getAttribute('data-l'));
    var grid = $('[data-cal-grid]', cal), msg = $('[data-cal-msg]', cal), useDate = $('[data-use-date]', cal);
    var start = today.slice(0, 7), maxMonths = 6;
    var month = new Date((dayNum(today) + (+CD.lead || 0)) * 864e5).toISOString().slice(0, 7);
    var addMonth = function (ym, n) { var d = new Date(Date.UTC(+ym.slice(0, 4), +ym.slice(5, 7) - 1 + n, 1)); return d.toISOString().slice(0, 7); };
    var mdiff = function (a, b) { return (+b.slice(0, 4) - +a.slice(0, 4)) * 12 + (+b.slice(5, 7) - +a.slice(5, 7)); };
    var travelDays = function () { return FF && FF.virtual ? 0 : ZONE ? ZONE.travelDays : 0; };
    var opts = function () { return { booked: CD.booked, held: CD.held, lead: CD.lead, travelDays: travelDays() }; };
    var say = function (iso) {
      var st = dateStatus(iso, today, opts()), nice = dayName(iso, { weekday: 'long', month: 'long', day: 'numeric' });
      msg.textContent = (CL[st] || '').replace('{date}', nice);
      msg.className = 'cal-msg is-' + st;
      useDate.hidden = st !== 'open';
    };
    var draw = function () {
      var y = +month.slice(0, 4), m = +month.slice(5, 7);
      $('[data-cal-title]', cal).textContent = new Intl.DateTimeFormat(lang, { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(new Date(Date.UTC(y, m - 1, 15)));
      var first = new Date(Date.UTC(y, m - 1, 1)).getUTCDay(), days = new Date(Date.UTC(y, m, 0)).getUTCDate();
      var head = [];
      for (var k = 0; k < 7; k++) head.push('<span class="dow">' + new Intl.DateTimeFormat(lang, { weekday: 'narrow', timeZone: 'UTC' }).format(new Date(Date.UTC(2023, 0, 1 + k))) + '</span>');
      var cells = [];
      for (var b = 0; b < first; b++) cells.push('<span></span>');
      var o = opts();
      for (var d = 1; d <= days; d++) {
        var iso = month + '-' + (d < 10 ? '0' : '') + d, st = dateStatus(iso, today, o);
        cells.push('<button type="button" class="day is-' + st + (iso === PICK ? ' is-pick' : '') + (iso === today ? ' is-today' : '') + '" data-iso="' + iso + '"' + (st === 'past' ? ' disabled' : '') + ' aria-label="' + dayName(iso, { weekday: 'long', month: 'long', day: 'numeric' }) + '">' + d + '</button>');
      }
      grid.innerHTML = head.join('') + cells.join('');
      $('[data-cal-prev]', cal).disabled = mdiff(start, month) <= 0;
      $('[data-cal-next]', cal).disabled = mdiff(start, month) >= maxMonths - 1;
      if (PICK) say(PICK);
    };
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('[data-iso]'); if (!b || b.disabled) return;
      PICK = b.getAttribute('data-iso'); draw();
    });
    $('[data-cal-prev]', cal).addEventListener('click', function () { month = addMonth(month, -1); draw(); });
    $('[data-cal-next]', cal).addEventListener('click', function () { month = addMonth(month, 1); draw(); });
    calRedraw = draw;
    draw();
  }

  // ── Dùng phí / ngày → form ──
  var fsel = $('[data-format]'), dateIn = $('[data-date]'), aud = $('[data-aud]'), cfg = $('[data-cfg]');
  var summary = function () {
    if (!FQ || !FF) return '';
    var name = ff ? (ff.querySelector('input[name="format"]:checked').parentNode.querySelector('b') || {}).textContent : '';
    return [name, ZONE && !FF.virtual ? ZONE.n : '', PICK ? dayName(PICK, { month: 'short', day: 'numeric', year: 'numeric' }) : '', money(FQ.total)].filter(Boolean).join(' · ');
  };
  var fill = function () {
    if (fsel && FF) fsel.value = FF.id;
    if (aud && ff) aud.value = ff.elements.attendees.value;
    if (dateIn && PICK) dateIn.value = PICK;
    if (cfg && FQ) { cfg.hidden = false; $('[data-cfg-text]', cfg).textContent = summary(); }
  };
  $$('[data-use-fee],[data-use-date]').forEach(function (a) { a.addEventListener('click', fill); });

  function send(channel, href, text, msgEl, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msgEl) { msgEl.textContent = s; msgEl.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Gửi yêu cầu mời ──
  var form = $('[data-book]');
  if (!form) return;
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var date = get('date');
    var same = FF && fsel && fsel.value === FF.id;
    return {
      name: get('name'), phone: get('phone'), address: get('email'),
      product: fsel ? (fsel.options[fsel.selectedIndex] || {}).textContent : '', qty: get('audience'),
      date: date ? dayName(date, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }) : '',
      size: [get('org'), get('venue')].filter(Boolean).join(' · '),
      note: [get('note'), same && ZONE && !FF.virtual ? ZONE.n : ''].filter(Boolean).join(' | '), price: same && FQ ? money(FQ.total) : '',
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
