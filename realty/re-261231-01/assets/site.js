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

// Mẫu Kho chứa đồ (kiểu A): gợi ý cỡ kho (theo nhà hoặc đồ đạc tick + số thùng; cùng công thức sizeFor trong render.mjs),
// lọc bảng kho theo loại, báo giá ngày dọn vào (tháng đầu tính theo ngày còn lại, giảm % tháng đầu, bảo hiểm, ổ khóa, phí giấy tờ, thuế;
// cùng công thức moveInQuote), trạng thái cổng ra vào theo giờ và múi giờ của kho, nút "Giữ chỗ" mang báo giá xuống form. Gửi Google Form hoặc tin nhắn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { var i = Math.round(v * 100) % 100 === 0; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: i ? 0 : 2, maximumFractionDigits: i ? 0 : 2 }).format(v); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var tz = body.getAttribute('data-tz') || 'America/Boise';
  var now = function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { iso: p.year + '-' + p.month + '-' + p.day, dow: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: (+p.hour % 24) * 60 + +p.minute };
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

  // ── Gợi ý cỡ kho ──
  var sz = $('[data-sizer]');
  var pickUnit = null;
  if (sz) {
    var SU = JSON.parse(sz.getAttribute('data-units')), CF = JSON.parse(sz.getAttribute('data-cfg')), SL = JSON.parse(sz.getAttribute('data-l'));
    var itemsBox = $('[data-items-box]', sz), boxes = $('[data-boxes]', sz);
    var sizeFor = function (need) {
      if (!need) return null;
      var list = SU.filter(function (u) { return u.type !== 'parking'; }).map(function (u) { return { u: u, cap: Math.floor(u.w * u.d * CF.height * CF.fill) }; })
        .sort(function (a, b) { return a.cap - b.cap || a.u.p - b.u.p; });
      for (var i = 0; i < list.length; i++) if (list[i].cap >= need) return list[i];
      return null;
    };
    var sPaint = function () {
      var h = sz.querySelector('input[name="home"]:checked');
      var useItems = !h || h.value === '0';
      if (itemsBox) itemsBox.hidden = !useItems;
      var need = useItems ? $$('.items input:checked', sz).reduce(function (a, x) { return a + +x.value; }, 0) + (Math.max(0, +(boxes && boxes.value) || 0)) * CF.box : +h.value;
      var fit = sizeFor(need);
      $('[data-need]', sz).textContent = need ? SL.need.replace('{n}', Math.round(need)) : SL.empty;
      $('[data-fit-name]', sz).textContent = fit ? fit.u.n : need ? SL.none : '—';
      $('[data-fit-sub]', sz).textContent = fit ? SL.fit.replace('{cap}', fit.cap).replace('{sqm}', Math.round(fit.u.w * fit.u.d * 0.092903 * 10) / 10) + ' · ' + (fit.u.left ? SL.left.replace('{n}', fit.u.left) : SL.wait) : '';
      pickUnit = fit ? fit.u.id : null;
      $('[data-fit-go]', sz).hidden = !fit;
    };
    sz.addEventListener('change', sPaint); sz.addEventListener('input', sPaint);
    sPaint();
  }

  // ── Bảng kho: lọc loại ──
  var ul = $('[data-units-list]');
  $$('.seg--tabs button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.seg--tabs button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var k = b.getAttribute('data-type');
      $$('.unit', ul).forEach(function (li) { li.hidden = k !== 'all' && li.getAttribute('data-type') !== k; });
    });
  });

  // ── Báo giá ngày dọn vào (cùng công thức moveInQuote trong render.mjs) ──
  var calc = $('[data-calc]'), est = null;
  if (calc) {
    var Q = JSON.parse(calc.getAttribute('data-q')), QU = JSON.parse(calc.getAttribute('data-units')), QL = JSON.parse(calc.getAttribute('data-l'));
    var startIn = $('[data-start]', calc);
    if (!startIn.value) startIn.value = now().iso;
    startIn.min = now().iso;
    var run = function () {
      var u = QU.filter(function (x) { return x.id === calc.unit.value; })[0]; if (!u) return;
      var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(startIn.value) || /^(\d{4})-(\d{2})-(\d{2})$/.exec(now().iso);
      var dim = new Date(Date.UTC(+m[1], +m[2], 0)).getUTCDate(), d = +m[3];
      var days = Q.prorate ? dim - d + 1 : dim, factor = Q.prorate ? days / dim : 1;
      var cov = calc.querySelector('input[name="cover"]:checked'), cover = cov ? +cov.value : 0;
      var lockOn = !!(calc.lock && calc.lock.checked), lock = lockOn ? Q.lock : 0;
      var rent = r2(u.p * factor), promo = r2(rent * Q.promo / 100), prot = r2(cover * factor), tx = Q.tax / 100;
      var tax = r2((rent - promo + prot + Q.admin + lock) * tx);
      var due = r2(rent - promo + prot + Q.admin + lock + tax);
      var monthly = r2((u.p + cover) * (1 + tx));
      var n = Math.max(1, Math.floor(+calc.months.value || 1));
      var total = r2(due + (n - 1) * monthly);
      $('[data-due]', calc).textContent = money(due);
      $('[data-l-rent]', calc).textContent = factor < 1 ? QL.rent.replace('{d}', days).replace('{m}', dim) : QL.rentFull;
      $('[data-s-rent]', calc).textContent = money(rent);
      var pr = $('[data-s-promo]', calc); if (pr) pr.textContent = '−' + money(promo);
      $('[data-row-cover]', calc).hidden = !cover;
      $('[data-l-cover]', calc).textContent = cov ? QL.cover.replace('{amount}', cov.getAttribute('data-amount')) : '';
      $('[data-s-cover]', calc).textContent = money(prot);
      $('[data-row-lock]', calc).hidden = !lockOn;
      var st = $('[data-s-tax]', calc); if (st) st.textContent = money(tax);
      $('[data-then]', calc).textContent = QL.then.replace('{price}', money(monthly));
      $('[data-total]', calc).textContent = QL.total.replace('{n}', n).replace('{price}', money(total));
      $('[data-wait]', calc).hidden = u.left > 0;
      est = { unit: u, start: startIn.value, months: n, due: due, monthly: monthly, total: total, cover: cov ? cov.getAttribute('data-amount') : '', lock: lockOn };
    };
    calc.addEventListener('input', run); calc.addEventListener('change', run);
    var choose = function (id) { if (!id) return; calc.unit.value = id; run(); };
    $$('[data-pick-unit]').forEach(function (a) { a.addEventListener('click', function () { choose(a.getAttribute('data-pick-unit')); }); });
    var fg = $('[data-fit-go]'); if (fg) fg.addEventListener('click', function () { choose(pickUnit); });
    run();
  }

  // ── Cổng ra vào: đang mở / đã đóng theo giờ kho ──
  var gate = $('[data-gate]');
  if (gate) {
    var GH = JSON.parse(gate.getAttribute('data-hours')), GL = JSON.parse(gate.getAttribute('data-l'));
    var toMin = function (s) { var m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : null; };
    var tick = function () {
      var n = now(), h = GH.filter(function (x) { return x.days.indexOf(n.dow) >= 0; })[0];
      var open = !!h && n.min >= toMin(h.from) && n.min < toMin(h.to);
      var el = $('[data-gate-st]', gate); el.textContent = open ? GL.open : GL.closed; el.className = 'gate-st ' + (open ? 'is-open' : 'is-closed');
    };
    tick(); setInterval(tick, 60000);
  }

  // ── Giữ chỗ ──
  var form = $('[data-req]');
  if (!form) return;
  var chosen = $('[data-chosen]', form);
  var syncChosen = function () {
    if (!est || !chosen) return;
    var L = JSON.parse(calc.getAttribute('data-l'));
    chosen.textContent = L.summary.replace('{unit}', est.unit.label).replace('{due}', money(est.due)).replace('{price}', money(est.monthly));
    chosen.hidden = false;
    form.unit.value = est.unit.id;
    form.date.value = est.start;
  };
  var go = $('[data-to-contact]'); if (go) go.addEventListener('click', syncChosen);
  var err = $('[data-err]', form), channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var sel = form.unit.options[form.unit.selectedIndex];
    var same = est && chosen && !chosen.hidden && est.unit.id === get('unit');
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: sel ? sel.text : '', date: get('date'),
      qty: same ? String(est.months) : '', size: same ? [est.cover, est.lock ? 'lock' : ''].filter(Boolean).join(' · ') : '',
      price: same ? money(est.due) + ' / ' + money(est.monthly) : '', note: get('note'), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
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
    err.hidden = ok; if (!ok) form.querySelector('[aria-invalid="true"]').focus();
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
