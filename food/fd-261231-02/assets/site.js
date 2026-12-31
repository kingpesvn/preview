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

// Mẫu Quán sushi (kiểu C): ghế omakase còn trống tối nay (theo ngày ở múi giờ quán), lọc thực đơn (loại + món chín / không giáp xác / chay),
// giỏ mang về lưu trong localStorage, giờ lấy hàng (cùng công thức pickupSlots trong render.mjs), tạm tính + thuế (orderTotal), đặt chỗ omakase
// (seatsLeft, omakaseTotal) — chọn xong thì mang xuống form cùng giỏ. Gửi Google Form hoặc tin nhắn soạn sẵn. Thử bằng ?today=YYYY-MM-DD&now=HH:MM.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/Los_Angeles';
  var form = $('[data-order-form]');
  var cur = form ? form.getAttribute('data-currency') : 'USD';
  var lang = (form && form.getAttribute('data-locale')) || 'en';
  var fmt = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (n) { return fmt.format(Math.round(n * 100) / 100); };
  var dataEl = $('#kp-items');
  var ITEMS = dataEl ? JSON.parse(dataEl.textContent) : [];
  var find = function (id) { return ITEMS.filter(function (x) { return x.id === id; })[0]; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var qs = new URLSearchParams(location.search);
  var parts = function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p;
  };
  var P = parts();
  var todayIso = /^\d{4}-\d{2}-\d{2}$/.test(qs.get('today') || '') ? qs.get('today') : P.year + '-' + P.month + '-' + P.day;
  var nowMin = /^\d{2}:\d{2}$/.test(qs.get('now') || '') ? +qs.get('now').slice(0, 2) * 60 + +qs.get('now').slice(3) : +P.hour * 60 + +P.minute;
  var addDays = function (iso, n) { var d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  var wday = function (iso) { return new Date(iso + 'T12:00:00Z').getUTCDay(); };
  var toMin = function (s) { var a = String(s).split(':'); return +a[0] * 60 + (+a[1] || 0); };
  var hhmm = function (n) { return ('0' + Math.floor(n / 60) % 24).slice(-2) + ':' + ('0' + n % 60).slice(-2); };
  var seatsLeft = function (D, date, time) {
    if (D.days.length && D.days.indexOf(wday(date)) < 0) return -1;
    return Math.max(0, D.seats - (((D.booked || {})[date] || {})[time] || 0));
  };
  var flash = function (btn) {
    var lab = btn.querySelector('span') || btn, orig = lab.textContent;
    lab.textContent = btn.getAttribute('data-added') || orig; btn.classList.add('is-added');
    setTimeout(function () { lab.textContent = orig; btn.classList.remove('is-added'); }, 1600);
  };

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Ghế omakase tối nay ──
  var tn = $('[data-tonight]');
  if (tn) {
    var TD = { seats: +tn.getAttribute('data-seats'), days: JSON.parse(tn.getAttribute('data-days')), booked: JSON.parse(tn.getAttribute('data-booked')) };
    var TL = JSON.parse(tn.getAttribute('data-l'));
    $('[data-tonight-list]', tn).innerHTML = JSON.parse(tn.getAttribute('data-seatings')).map(function (s) {
      var n = seatsLeft(TD, todayIso, s);
      return '<li class="' + (n > 0 ? '' : 'is-full') + '"><b>' + esc(s) + '</b><span>' + esc(n < 0 ? TL.closed : n ? TL.left.replace('{n}', n) : TL.full) + '</span></li>';
    }).join('');
  }

  // ── Giỏ hàng ──
  var KEY = body.getAttribute('data-store') || 'kp-sushi';
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]').filter(function (x) { return find(x.id); }); } catch (e) { cart = []; }
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* trình duyệt chặn lưu */ } };
  var addItem = function (id) { var row = cart.filter(function (x) { return x.id === id; })[0]; if (row) row.q++; else cart.push({ id: id, q: 1 }); save(); renderCart(); };

  var grid = $('[data-grid]');
  if (grid) {
    var cards = $$('.pcard', grid), chips = $('[data-chips]'), emptyEl = $('[data-empty]');
    var apply = function () {
      var d = new FormData(chips), cat = d.get('cat') || '', tags = d.getAll('tag'), n = 0;
      cards.forEach(function (c) {
        var have = ' ' + c.getAttribute('data-tags') + ' ';
        var ok = (!cat || c.getAttribute('data-cat') === cat) && tags.every(function (g) { return have.indexOf(' ' + g + ' ') >= 0; });
        c.hidden = !ok; if (ok) n++;
      });
      emptyEl.hidden = n > 0;
    };
    chips.addEventListener('change', apply); apply();
    $$('.buy-row', grid).forEach(function (row) {
      var btn = $('[data-add]', row);
      btn.addEventListener('click', function () { addItem(row.getAttribute('data-item')); flash(btn); });
    });
  }

  var list = $('[data-q-items]'), emptyQ = $('[data-q-empty]');
  function totals() {
    var sub = Math.round(cart.reduce(function (a, x) { return a + find(x.id).p * x.q; }, 0) * 100) / 100;
    var taxEl = $('[data-sum-tax]'), pct = taxEl ? +taxEl.getAttribute('data-pct') : 0;
    var tax = Math.round(sub * pct) / 100;
    return { sub: sub, tax: tax, total: Math.round((sub + tax) * 100) / 100 };
  }
  function renderCart() {
    var n = cart.reduce(function (a, x) { return a + x.q; }, 0);
    $$('[data-count]').forEach(function (el) { el.textContent = n; el.hidden = !n; });
    if (!list) return;
    list.innerHTML = cart.map(function (x, i) {
      var it = find(x.id);
      return '<li class="q-item"><div><b>' + esc(it.name) + '</b>' + (it.pc ? '<small>' + esc(it.pc) + '</small>' : '') + '</div>' +
        '<div class="qty"><button type="button" data-dec="' + i + '" aria-label="−">−</button><span>' + x.q + '</span><button type="button" data-inc="' + i + '" aria-label="+">+</button></div>' +
        '<b class="q-p">' + money(it.p * x.q) + '</b></li>';
    }).join('');
    emptyQ.hidden = cart.length > 0;
    var t = totals();
    $('[data-sum-sub]').textContent = money(t.sub);
    var te = $('[data-sum-tax]'); if (te) te.textContent = money(t.tax);
    $('[data-sum-total]').textContent = money(t.total);
  }
  if (list) list.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var i = +(b.getAttribute('data-inc') || b.getAttribute('data-dec'));
    if (b.hasAttribute('data-inc')) cart[i].q++; else if (--cart[i].q <= 0) cart.splice(i, 1);
    save(); renderCart();
  });
  renderCart();

  // ── Đặt chỗ omakase ──
  var of = $('[data-omakase]'), book = null;
  if (of) {
    var OD = JSON.parse(of.getAttribute('data-d')), OL = JSON.parse(of.getAttribute('data-l'));
    var dEl = $('[data-odate]', of), gEl = $('[data-oguests]', of), pEl = $('[data-opair]', of), msg = $('[data-o-msg]', of);
    dEl.min = todayIso; dEl.max = addDays(todayIso, 60);
    var first = todayIso; for (var k = 0; k < 14 && OD.days.length && OD.days.indexOf(wday(first)) < 0; k++) first = addDays(first, 1);
    dEl.value = first;
    var orun = function () {
      book = null;
      var date = dEl.value, time = (of.querySelector('input[name="otime"]:checked') || {}).value;
      OD.seatings.forEach(function (s) {
        var n = date ? seatsLeft(OD, date, s) : OD.seats, em = $('[data-left="' + s + '"]', of), inp = of.querySelector('input[name="otime"][value="' + s + '"]');
        em.textContent = n < 0 ? OL.closed : n ? OL.left.replace('{n}', n) : OL.full;
        inp.disabled = n <= 0;
      });
      if (!date) { msg.textContent = OL.pick; return; }
      var cur = of.querySelector('input[name="otime"]:checked');
      if (!cur || cur.disabled) { var alt = of.querySelector('input[name="otime"]:not(:disabled)'); if (alt) { alt.checked = true; cur = alt; } }
      if (!cur || cur.disabled) { msg.textContent = seatsLeft(OD, date, OD.seatings[0]) < 0 ? OL.closed : OL.full; $('[data-o-total]', of).textContent = '—'; var dz = $('[data-o-dep]', of); if (dz) dz.textContent = '—'; return; }
      time = cur.value;
      var left = seatsLeft(OD, date, time);
      $$('option', gEl).forEach(function (o) { o.disabled = +o.value > left; });
      if (+gEl.value > left) gEl.value = String(left);
      var g = +gEl.value || 1, pp = pEl ? Math.min(g, +pEl.value || 0) : 0;
      if (pEl && +pEl.value > g) pEl.value = String(g);
      var total = Math.round((OD.price * g + OD.pairing * pp) * 100) / 100, dep = Math.round(OD.deposit * g * 100) / 100;
      $('[data-o-total]', of).textContent = money(total);
      var de = $('[data-o-dep]', of); if (de) de.textContent = money(dep);
      msg.textContent = OL.left.replace('{n}', left);
      book = { date: date, time: time, guests: g, pairing: pp, total: total, dep: dep };
      book.text = OL.summary.replace('{date}', date).replace('{time}', time).replace('{n}', g).replace('{price}', money(total));
    };
    of.addEventListener('change', orun); of.addEventListener('input', orun);
    orun();
    $('[data-o-book]', of).addEventListener('click', function () {
      var ch = $('[data-o-chosen]'); if (!ch || !book) return;
      ch.textContent = book.text; ch.hidden = false; ch.setAttribute('data-on', '1');
    });
  }

  // ── Giờ lấy hàng ──
  if (!form) return;
  var timeSel = $('[data-time]', form);
  var HOURS = JSON.parse(form.getAttribute('data-hours') || '[]'), FL = JSON.parse(form.getAttribute('data-l'));
  var lead = +form.getAttribute('data-lead') || 30, step = +form.getAttribute('data-step') || 15;
  var slotsFor = function (iso, from) {
    var out = [];
    HOURS.filter(function (h) { return h.days.indexOf(wday(iso)) >= 0; }).forEach(function (h) {
      var o = toMin(h.open), c = toMin(h.close); if (c <= o) c += 1440;
      for (var s = Math.max(o, Math.ceil((from + lead) / step) * step); s <= c - step; s += step) out.push(hhmm(s));
    });
    return out;
  };
  var opts = slotsFor(todayIso, nowMin).map(function (s) { return [FL.today + ' ' + s, s]; });
  var label = FL.today;
  if (!opts.length) { for (var j = 1; j < 7 && !opts.length; j++) { var dd = addDays(todayIso, j); opts = slotsFor(dd, -lead).map(function (s) { return [(j === 1 ? FL.tomorrow : dd) + ' ' + s, s]; }); } }
  timeSel.innerHTML = opts.length ? opts.map(function (o) { return '<option>' + esc(o[0]) + '</option>'; }).join('') : '<option value="">' + esc(FL.none) + '</option>';

  var err = $('[data-err]', form), channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var t = totals();
    var ch = $('[data-o-chosen]');
    var om = book && ch && !ch.hidden ? book.text : '';
    return {
      name: get('name'), phone: get('phone'), email: get('email'),
      items: cart.map(function (x) { var it = find(x.id); return x.q + '× ' + it.name; }).join(', '),
      total: cart.length ? money(t.total) : '', date: get('time'), omakase: om,
      note: [get('sticks') ? $('[name="sticks"]', form).parentNode.textContent.trim() : '', get('note')].filter(Boolean).join(' · '),
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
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
    var ch = $('[data-o-chosen]');
    var hasOm = book && ch && !ch.hidden;
    if (ok && !cart.length && !hasOm) { err.textContent = err.getAttribute('data-empty-msg'); err.hidden = false; return false; }
    err.textContent = err.getAttribute('data-req-msg'); err.hidden = ok;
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
    var msg = text(o), box = $('[data-done]', form);
    var done = function () { $('.order-fields', form).hidden = true; box.hidden = false; box.focus(); $$('button[data-channel]', box).forEach(function (x) { x.setAttribute('data-msg', msg); }); };
    if (!channel) {
      if (!gform) { done(); return; }
      var data = new URLSearchParams();
      Object.keys(gmap).forEach(function (k) { data.append(gmap[k], o[k] || ''); });
      var btn = $('[data-order-submit]', form); btn.disabled = true;
      fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () {
        btn.disabled = false; var f3 = box.querySelector('button[data-channel]');
        if (f3) send(f3.getAttribute('data-channel'), f3.getAttribute('data-href'), msg, $('.form-msg', form), o.items);
      });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.items);
  });
  var edit = $('[data-edit]', form);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
