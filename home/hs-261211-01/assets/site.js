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

// Mẫu Chăm cỏ, cắt cỏ (kiểu A cổ điển): báo giá cắt cỏ (cùng công thức mowQuote trong render.mjs): diện tích m² đổi ra ft² (× 10,764);
// mỗi lần = max(tối thiểu, phí cố định + giá mỗi 1.000 ft² × ft² / 1.000) × hệ số tần suất × (1 + dốc %) + viền + gom cỏ; lần đầu nhân hệ số tình trạng;
// mỗi tháng = mỗi lần × số lần / tháng; cả mùa = tháng × số tháng cắt; chăm thêm = max(tối thiểu, giá / 1.000 ft²) × số lần / năm.
// Bảng so sánh tần suất; giá gói chăm cỏ (trung bình mỗi tháng của cả năm) đổi theo diện tích; lịch 12 tháng tô tháng hiện tại (múi giờ tiệm);
// form báo giá: ZIP / postcode trong vùng phục vụ, ngày bắt đầu từ ngày mai (bỏ ngày nghỉ), gửi Google Form hoặc tin nhắn soạn sẵn kèm báo giá.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(v); };
  var num = function (v) { return new Intl.NumberFormat(loc).format(v); };
  var round = function (v) { return v >= 10000 ? Math.round(v / 100) * 100 : Math.round(v / 10) * 10; };

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Báo giá cắt cỏ ──
  var est = $('[data-est]');
  var quote = { freq: '', text: '' };
  var Q = est ? JSON.parse(est.getAttribute('data-q') || '{}') : {}, QLb = est ? JSON.parse(est.getAttribute('data-l') || '{}') : {};
  var mowQuote = function (sqft, f, cond, slope, edging, bagging, treats) {
    var core = Math.max(Q.min, Q.base + Q.per1000 * sqft / 1000) * f.mult * (1 + slope / 100);
    var visit = Math.round(core + edging + bagging), first = Math.round(core * cond + edging + bagging);
    var month = Math.round(visit * f.perMonth), season = f.perMonth >= 1 ? month * Q.months : visit;
    var extra = 0;
    treats.forEach(function (x) { extra += Math.round(Math.max(x.min || 0, x.per1000 * sqft / 1000)) * (x.times || 1); });
    return { visit: visit, first: first, month: month, season: season, extra: extra, year: season + extra };
  };
  var state = function () {
    var f = $('[data-est-form]', est);
    var a = Math.max(0, +$('[data-area]', f).value || 0);
    var sqft = Q.m2 ? a * 10.764 : a;
    var fe = $('[name="freq"]:checked', f), fid = fe ? fe.value : Q.freqs[0].id;
    var ce = $('[name="cond"]:checked', f), cond = ce ? +ce.value : 1;
    var sl = $('[data-slope]', f), ed = $('[data-edging]', f), bg = $('[data-bagging]', f);
    var ids = $$('[data-treat]:checked', f).map(function (x) { return x.value; });
    return { a: a, sqft: sqft, fid: fid, cond: cond, slope: sl && sl.checked ? Q.slope : 0, edging: ed && ed.checked ? Q.edging : 0, bagging: bg && bg.checked ? Q.bagging : 0,
      treats: Q.treatments.filter(function (x) { return ids.indexOf(x.id) >= 0; }) };
  };
  var fq = function (id) { return Q.freqs.filter(function (x) { return x.id === id; })[0] || Q.freqs[0]; };
  var calc = function () {
    if (!est) return;
    var s = state();
    var f = fq(s.fid);
    Q.freqs.forEach(function (x) {
      var r = mowQuote(s.sqft, x, 1, s.slope, s.edging, s.bagging, []), row = $('[data-cmp="' + x.id + '"]', est);
      $('[data-c-visit]', row).textContent = money(r.visit);
      $('[data-c-month]', row).textContent = x.perMonth >= 1 ? money(r.month) : QLb.oneTime;
      row.classList.toggle('is-sel', x.id === f.id);
    });
    var r = mowQuote(s.sqft, f, s.cond, s.slope, s.edging, s.bagging, s.treats);
    var once = f.perMonth < 1;
    $('[data-q-visit]', est).textContent = money(r.visit);
    $('[data-q-month]', est).textContent = once ? QLb.oneTime : money(r.month);
    $('[data-q-season]', est).textContent = once ? '—' : money(r.season);
    $('[data-q-first]', est).textContent = money(r.first);
    $('[data-q-extra-row]', est).hidden = !s.treats.length;
    $('[data-q-extra]', est).textContent = money(r.extra);
    $('[data-q-year]', est).textContent = money(r.year);
    quote.freq = f.name; quote.fid = f.id;
    quote.text = money(r.visit) + ' ' + QLb.perVisit + (once ? '' : ', ' + money(r.month) + ' ' + QLb.perMonthS) + ' (' + num(s.a) + ' ' + QLb.unit + ', ' + f.name + (s.treats.length ? ' + ' + s.treats.map(function (x) { return x.name; }).join(', ') : '') + ')';
    // Gói chăm cỏ: trung bình mỗi tháng của cả năm theo diện tích đang nhập.
    $$('[data-plan]').forEach(function (p) {
      var ids = JSON.parse(p.getAttribute('data-treats') || '[]');
      var pf = fq(p.getAttribute('data-freq'));
      var pr = mowQuote(s.sqft, pf, 1, s.slope, s.edging, 0, Q.treatments.filter(function (x) { return ids.indexOf(x.id) >= 0; }));
      var el = $('[data-plan-price]', p); if (el) el.textContent = money(pf.perMonth >= 1 ? Math.round(pr.year / 12) : pr.visit);
      var fo = $('[data-plan-for]', p); if (fo) fo.textContent = fo.getAttribute('data-tpl').replace('{area}', num(s.a) + ' ' + QLb.unit);
    });
  };
  if (est) {
    est.addEventListener('input', calc); est.addEventListener('change', calc);
    $$('[data-lot]', est).forEach(function (b) { b.addEventListener('click', function () { $('[data-area]', est).value = b.getAttribute('data-lot'); calc(); }); });
    calc();
  }
  var chosen = function (s) { var ch = $('[data-chosen]'); if (ch && s) { ch.textContent = s; ch.hidden = false; } };
  var toBook = $('[data-to-book]');
  if (toBook) toBook.addEventListener('click', function () { quote.plan = ''; chosen(quote.text); var sel = $('[data-freq-sel]'); if (sel && quote.fid) sel.value = quote.fid; });
  $$('[data-pick-plan]').forEach(function (b) { b.addEventListener('click', function () {
    var p = b.closest('[data-plan]'), pr = p && $('[data-plan-price]', p), unit = p && $('.plan-price span', p);
    quote.plan = b.getAttribute('data-pick-plan');
    chosen(quote.plan + (pr ? ' · ' + pr.textContent + (unit ? ' ' + unit.textContent : '') : ''));
    var sel = $('[data-freq-sel]'); if (sel && p) sel.value = p.getAttribute('data-freq');
  }); });

  // ── Lịch chăm cỏ: tô tháng hiện tại theo múi giờ tiệm, liệt kê việc tháng này ──
  var now = $('[data-now]');
  if (now) {
    var tz = body.getAttribute('data-tz');
    var m;
    try { m = +new Intl.DateTimeFormat('en-US', { month: 'numeric', timeZone: tz || undefined }).format(new Date()); } catch (e) { m = new Date().getMonth() + 1; }
    $$('.cal [data-m="' + m + '"]').forEach(function (c) { c.classList.add('is-now'); });
    var cal = JSON.parse(now.getAttribute('data-cal') || '[]'), NL = JSON.parse(now.getAttribute('data-l') || '{}');
    var th = $('.cal thead [data-m="' + m + '"]'), mn = th ? th.textContent : String(m);
    var list = cal.filter(function (r) { return r.months.indexOf(m) >= 0; }).map(function (r) { return r.name; });
    now.textContent = list.length ? NL.now.replace('{month}', mn).replace('{tasks}', list.join(', ')) : NL.none.replace('{month}', mn);
    now.hidden = false;
  }

  // ── Form báo giá ──
  var form = $('[data-req]');
  if (!form) return;
  var QL = JSON.parse(form.getAttribute('data-l') || '{}');
  var areas = JSON.parse(form.getAttribute('data-areas') || '[]').map(function (a) { return a.toLowerCase().replace(/\s+/g, ' ').trim(); });
  var zipEl = $('[data-zip]', form), areaMsg = $('[data-area-msg]', form);
  var inArea = function (v) {
    v = (v || '').toLowerCase().replace(/\s+/g, ' ').trim(); if (!v || !areas.length) return null;
    var vz = v.replace(/\s/g, '');
    return areas.some(function (a) {
      if (/^\d/.test(a)) return vz.indexOf(a.replace(/\s/g, '')) === 0; // ZIP Mỹ / postcode Úc: so đầu chuỗi
      return v.indexOf(a) >= 0;                                          // tên thành phố / khu
    });
  };
  if (zipEl) zipEl.addEventListener('input', function () {
    var ia = inArea(zipEl.value);
    areaMsg.hidden = ia === null; areaMsg.textContent = ia ? QL.inArea : QL.out; areaMsg.classList.toggle('is-bad', ia === false);
  });
  var dateEl = $('[data-date]', form), dateMsg = $('[data-date-msg]', form);
  var closed = JSON.parse(form.getAttribute('data-closed') || '[]');
  var pad = function (x) { return (x < 10 ? '0' : '') + x; };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  if (dateEl) {
    var now = new Date();
    var first = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    for (var k = 0; k < 7 && closed.indexOf(first.getDay()) >= 0; k++) first.setDate(first.getDate() + 1);
    dateEl.min = iso(first); dateEl.value = iso(first);
    var checkDate = function () {
      var p = (dateEl.value || '').split('-'); if (p.length < 3) { dateMsg.hidden = true; return; }
      var d = new Date(+p[0], +p[1] - 1, +p[2]);
      var msg = closed.indexOf(d.getDay()) >= 0 ? QL.closed : '';
      dateMsg.textContent = msg; dateMsg.hidden = !msg;
    };
    dateEl.addEventListener('change', checkDate); checkDate();
  }
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    calc();
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: [quote.plan, get('issue'), get('gate')].filter(Boolean).join(' · '), version: (function () { var s = $('[data-freq-sel]', form); return s ? s.options[s.selectedIndex].text : quote.freq; })(),
      date: get('date'), address: get('address'), qty: get('zip'), note: get('note'), price: quote.text,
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
