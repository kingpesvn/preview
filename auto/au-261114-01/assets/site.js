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

// Mẫu Showroom ô tô cũ: **lọc kho xe** (kiểu xe, nhiên liệu, giá tối đa, số dặm tối đa — số dặm lưu bằng dặm, khu vực metric chọn km rồi đổi),
// sắp xếp (mới nhất, giá thấp, ít dặm); **bảng tính trả góp**: tiền vay = giá × (1 + thuế %) + phí giấy tờ − trả trước − xe cũ đổi,
// mỗi tháng = P × r / (1 − (1 + r)^−n) với r = lãi năm / 12, tổng lãi = mỗi tháng × n − tiền vay; các nút "Tính trả góp", "Giữ xe", "Lái thử"
// ở từng xe chọn sẵn xe trong bảng tính / hộp giữ xe / form; "Đặt lịch với kết quả này" ghi kết quả trả góp vào form; link cọc Stripe gắn mã xe (client_reference_id).
// Form gửi Google Form hoặc tin nhắn soạn sẵn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency'), loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { v = Math.round(v); return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(v); };
  var FIN = JSON.parse(body.getAttribute('data-fin') || '{}');
  var C = []; try { C = JSON.parse(($('#car-data') || {}).textContent || '[]'); } catch (e) { C = []; }
  var byId = {}; C.forEach(function (c) { byId[c.id] = c; });

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Lọc + sắp xếp kho xe ──
  var grid = $('[data-grid]');
  if (grid) {
    var rows = $$('li[data-id]', grid);
    var state = { b: 'all', f: 'all' };
    var maxP = $('[data-max-price]'), maxM = $('[data-max-miles]'), sortEl = $('[data-sort]'), count = $('[data-count]'), empty = $('[data-empty]');
    var run = function () {
      var mp = +(maxP && maxP.value) || 0, mm = +(maxM && maxM.value) || 0, n = 0;
      rows.forEach(function (li) {
        var c = byId[li.getAttribute('data-id')] || {};
        var ok = (state.b === 'all' || c.b === state.b) && (state.f === 'all' || c.f === state.f) && (!mp || c.p <= mp) && (!mm || c.m <= mm);
        li.hidden = !ok; if (ok) n++;
      });
      var s = sortEl ? sortEl.value : 'new';
      rows.slice().sort(function (a, b) {
        var x = byId[a.getAttribute('data-id')], y = byId[b.getAttribute('data-id')];
        return s === 'low' ? x.p - y.p : s === 'miles' ? x.m - y.m : y.y - x.y || x.m - y.m;
      }).forEach(function (li) { grid.appendChild(li); });
      if (count) count.textContent = count.getAttribute('data-tpl').replace('{n}', n);
      if (empty) empty.hidden = n > 0;
    };
    $$('.chip[data-f]').forEach(function (b) {
      b.addEventListener('click', function () {
        var g = b.getAttribute('data-f');
        $$('.chip[data-f="' + g + '"]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        state[g] = b.getAttribute('data-v'); run();
      });
    });
    [maxP, maxM, sortEl].forEach(function (el) { if (el) el.addEventListener('change', run); });
    run();
  }

  // ── Bảng tính trả góp ──
  var cf = $('[data-calc-form]');
  var last = null;
  var calc = function () {};
  if (cf) {
    var CL = JSON.parse(cf.getAttribute('data-l') || '{}');
    var carSel = cf.querySelector('[name="car"]');
    calc = function () {
      var g = function (n) { return Math.max(0, +(cf.querySelector('[name="' + n + '"]').value) || 0); };
      var price = g('price'), down = g('down'), trade = g('trade');
      var term = +cf.querySelector('[name="term"]').value || FIN.term || 60;
      var tierEl = cf.querySelector('[name="tier"]:checked'), apr = tierEl ? +tierEl.value : 7;
      var tax = price * (FIN.tax || 0) / 100;
      var loan = price + tax + (FIN.fees || 0) - down - trade;
      var w = $('[data-r-warn]', cf);
      w.hidden = loan > 0; w.textContent = loan > 0 ? '' : CL.downTooBig;
      loan = Math.max(0, loan);
      var r = apr / 100 / 12;
      var m = loan <= 0 ? 0 : r ? loan * r / (1 - Math.pow(1 + r, -term)) : loan / term;
      var interest = m * term - loan;
      var set = function (k, v) { var el = $('[data-r-' + k + ']', cf); if (el) el.textContent = v; };
      set('month', money(m)); set('term', (CL.months || '{n}').replace('{n}', term) + ' · APR ' + apr + '%');
      set('tax', money(tax)); set('loan', money(loan)); set('int', money(interest));
      set('total', money(down + trade + m * term));
      var car = byId[carSel.value];
      last = { car: car ? car.n : '', month: money(m), term: term, apr: apr, loan: money(loan), down: money(down) };
    };
    carSel.addEventListener('change', function () {
      var c = byId[carSel.value]; if (!c) return;
      cf.querySelector('[name="price"]').value = c.p;
      cf.querySelector('[name="down"]').value = Math.round(c.p * (FIN.down || 10) / 100 / 100) * 100;
      calc();
    });
    cf.addEventListener('input', calc); cf.addEventListener('change', calc);
    calc();
  }

  // ── Nút ở từng xe chọn sẵn xe ──
  var pick = function (sel, id) { var el = $(sel); if (el && id) { el.value = id; el.dispatchEvent(new Event('change', { bubbles: true })); } };
  $$('[data-calc]').forEach(function (a) { a.addEventListener('click', function () { pick('[data-calc-form] [name="car"]', a.getAttribute('data-calc')); }); });
  $$('[data-hold]').forEach(function (a) { a.addEventListener('click', function () { pick('[data-hold-car]', a.getAttribute('data-hold')); }); });
  $$('[data-drive]').forEach(function (a) { a.addEventListener('click', function () { pick('[data-order] [name="car"]', a.getAttribute('data-drive')); var r = $('[data-order] [name="want"][value="drive"]'); if (r) r.checked = true; }); });
  // Link Stripe Payment Link nhận client_reference_id → chủ xe biết khách cọc xe nào.
  var pay = $('[data-pay]'), hc0 = $('[data-hold-car]');
  if (pay && hc0 && /^https:\/\/buy\.stripe\.com\//.test(pay.href)) {
    var setRef = function () { var u = new URL(pay.href); u.searchParams.set('client_reference_id', hc0.value); pay.href = u.toString(); };
    hc0.addEventListener('change', setRef); setRef();
  }
  var hf = $('[data-hold-form]');
  if (hf) hf.addEventListener('click', function () { var hc = $('[data-hold-car]'); pick('[data-order] [name="car"]', hc && hc.value); var r = $('[data-order] [name="want"][value="hold"]'); if (r) r.checked = true; });

  // ── Form hẹn lái thử / hỏi xe ──
  var form = $('[data-order]');
  if (!form) return;
  var dateEl = $('[data-date]', form);
  var today = new Date(); var iso = today.getFullYear() + '-' + ('0' + (today.getMonth() + 1)).slice(-2) + '-' + ('0' + today.getDate()).slice(-2);
  if (dateEl) { dateEl.min = iso; if (!dateEl.value) dateEl.value = iso; }
  var note = $('[data-calc-note]', form), useCalc = false;
  var use = $('[data-use-calc]');
  if (use) use.addEventListener('click', function () {
    calc(); if (!last) return; useCalc = true;
    pick('[data-order] [name="car"]', $('[data-calc-form] [name="car"]').value);
    var lb = form.querySelector('[name="loan"]'); if (lb) lb.checked = true;
    note.textContent = last.month + ' × ' + last.term + ' · APR ' + last.apr + '% · ' + last.down; note.hidden = false;
  });
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var car = byId[get('car')] || {};
    var wantEl = form.querySelector('[name="want"]:checked');
    var extra = [wantEl ? wantEl.nextElementSibling.textContent.trim() : '', d.get('trade') ? form.querySelector('[name="trade"]').nextElementSibling.textContent.trim() : '', d.get('loan') ? form.querySelector('[name="loan"]').nextElementSibling.textContent.trim() : ''].filter(Boolean).join(' · ');
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: car.n || '—', date: [get('date'), get('time')].filter(Boolean).join(' · '),
      version: extra, price: car.p ? money(car.p) : '', note: [get('note'), useCalc && !note.hidden ? note.textContent : ''].filter(Boolean).join(' · '),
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
