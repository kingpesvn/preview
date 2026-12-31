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

// Mẫu Lớp vẽ (kiểu D tối giản chữ lớn): còn n ngày tới khai giảng + giảm giá sớm còn hạn; lọc lớp theo tuổi + chất liệu;
// tính học phí (lớp → các buổi trong khóa bỏ ngày nghỉ, số học viên, giảm anh chị em, giảm sớm, bộ dụng cụ → tổng); nút "Tính học phí" / "Ghi danh"
// trên từng lớp điền sẵn; form ghi danh đổi ô theo loại (ghi danh / chờ / học thử / xưởng mở / tiệc sinh nhật / hỏi).
// sessionDates / tuitionQuote: bản sao của render.mjs (giữ giống nhau). ?today=YYYY-MM-DD để thử ngày.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/New_York';
  var locale = body.getAttribute('data-locale') || 'en-US';
  var cur = body.getAttribute('data-currency') || 'USD';
  var today = (function () {
    var q = /[?&]today=(\d{4}-\d{2}-\d{2})/.exec(location.search); if (q) return q[1];
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); }
  })();
  var addDays = function (d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  var diff = function (a, b) { return Math.round((new Date(b + 'T00:00:00Z') - new Date(a + 'T00:00:00Z')) / 864e5); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var money = function (n) { var i = Math.round(n * 100) % 100 === 0; return new Intl.NumberFormat(locale, { style: 'currency', currency: cur, maximumFractionDigits: i ? 0 : 2, minimumFractionDigits: i ? 0 : 2 }).format(n); };
  var fmtDate = function (d, o) { try { return new Intl.DateTimeFormat(locale, Object.assign({ timeZone: 'UTC' }, o || { weekday: 'short', day: 'numeric', month: 'short' })).format(new Date(d + 'T00:00:00Z')); } catch (e) { return d; } };
  var L = function (el) { try { return JSON.parse(el.getAttribute('data-l') || '{}'); } catch (e) { return {}; } };
  var fill = function (s, o) { return String(s || '').replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); };

  function sessionDates(start, weekday, weeks, closed) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(start || '')) return [];
    var wd = new Date(start + 'T00:00:00Z').getUTCDay();
    var d = addDays(start, (Number(weekday) - wd + 7) % 7), out = [];
    for (var k = 0; out.length < (Number(weeks) || 0) && k < 60; k++, d = addDays(d, 7)) if ((closed || []).indexOf(d) < 0) out.push(d);
    return out;
  }
  function tuitionQuote(o) {
    var n = Math.max(1, Math.floor(Number(o.students) || 1));
    var base = r2(o.price * n), sibling = r2(o.price * (n - 1) * (Number(o.siblingPct) || 0) / 100);
    var early = o.early ? r2((base - sibling) * (Number(o.earlyPct) || 0) / 100) : 0;
    var kit = o.kit ? r2((Number(o.materials) || 0) * n) : 0;
    return { base: base, sibling: sibling, early: early, kit: kit, total: r2(base - sibling - early + kit) };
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

  window.kpArt = { today: today };

  // ── Khai giảng ──
  var tm = $('[data-term]');
  if (tm) {
    var tl = L(tm), st = tm.getAttribute('data-start'), eb = tm.getAttribute('data-early'), n = diff(today, st);
    $('[data-term-in]', tm).textContent = n > 0 ? '· ' + fill(tl.in, { n: n }) : n === 0 ? '· ' + tl.today : '· ' + tl.started;
    var te = $('[data-term-early]', tm); if (te && eb && today > eb) te.hidden = true;
    window.kpArt.termIn = n;
  }

  // ── Lọc lớp ──
  var fd = $('[data-finder]');
  if (fd) {
    var fl = L(fd), CL = JSON.parse(fd.getAttribute('data-cls'));
    var runF = function () {
      var age = +$('[data-f-age]', fd).value || 0, med = (fd.querySelector('[name="medium"]:checked') || {}).value || 'any', k = 0;
      CL.forEach(function (c) {
        var ok = (!age || (age >= c.ageMin && age <= c.ageMax)) && (med === 'any' || c.medium === med);
        var li = $('[data-class="' + c.id + '"]'); if (li) li.hidden = !ok; if (ok) k++;
      });
      $('[data-f-count]', fd).textContent = fill(fl.count, { n: k });
      $('[data-f-none]').hidden = k > 0;
      window.kpArt.shown = k;
    };
    fd.addEventListener('input', runF); fd.addEventListener('change', runF); runF();
  }

  // ── Học phí ──
  var tu = $('[data-tuition]'), quote = null;
  if (tu) {
    var R = JSON.parse(tu.getAttribute('data-rule')), ul = L(tu);
    var sel = $('[data-t-cls]', tu), nIn = $('[data-t-n]', tu), kit = $('[data-t-kit]', tu);
    var runT = function () {
      var c = R.classes.filter(function (x) { return x.id === sel.value; })[0] || R.classes[0];
      var n = Math.max(1, Math.min(6, Math.floor(+nIn.value || 1)));
      var early = !!(R.earlyBy && R.earlyPct && today <= R.earlyBy);
      var q = tuitionQuote({ price: c.price, students: n, siblingPct: R.siblingPct, earlyPct: R.earlyPct, early: early, materials: c.kit, kit: kit.checked });
      var ds = sessionDates(R.start, c.weekday, c.weeks, R.closed);
      var all = []; if (ds.length) for (var d = ds[0]; d <= ds[ds.length - 1]; d = addDays(d, 7)) all.push(d);
      var skipped = all.filter(function (d) { return R.closed.indexOf(d) >= 0; });
      $('[data-t-kit-l]', tu).textContent = $('[data-t-kit-l]', tu).textContent.replace(/\s*·.*$/, '') + (c.kit ? ' · ' + money(c.kit) : '');
      kit.disabled = !c.kit; if (!c.kit) kit.checked = false;
      $('[data-t-per]', tu).textContent = fill(ul.per, { n: ds.length, d: c.day });
      $('[data-t-total]', tu).textContent = money(q.total);
      var rows = [[fill(ul.base, { n: n, a: money(c.price) }), money(q.base)]];
      if (q.sibling) rows.push([ul.sibling, '− ' + money(q.sibling)]);
      if (q.early) rows.push([ul.early, '− ' + money(q.early)]);
      if (q.kit) rows.push([ul.kit, money(q.kit)]);
      $('[data-t-lines]', tu).innerHTML = rows.map(function (r) { return '<li><span>' + r[0] + '</span><b>' + r[1] + '</b></li>'; }).join('');
      $('[data-t-dates]', tu).textContent = ds.length ? fill(ul.dates, { a: fmtDate(ds[0]), b: fmtDate(ds[ds.length - 1]) }) + (skipped.length ? ' ' + fill(ul.skip, { d: skipped.map(function (d) { return fmtDate(d, { day: 'numeric', month: 'short' }); }).join(', ') }) : '') : '';
      quote = { cls: c, n: n, q: q, dates: ds };
      window.kpArt.quote = quote;
    };
    tu.addEventListener('input', runT); tu.addEventListener('change', runT); runT();
    $$('[data-quote]').forEach(function (a) { a.addEventListener('click', function () { sel.value = a.getAttribute('data-quote'); runT(); }); });
  }

  // ── Form ghi danh ──
  var form = $('[data-req]');
  if (!form) return;
  var need = function () { return (form.querySelector('[name="need"]:checked') || {}).value; };
  var setNeed = function (v) { var r = form.querySelector('[name="need"][value="' + v + '"]'); if (r) r.checked = true; showIf(); };
  var rCls = $('[data-r-cls]', form), rFirst = $('[data-r-first]', form), rN = $('[data-r-n]', form), rPrice = $('[data-r-price]', form);
  var pd = $('[data-r-pdate]', form); if (pd) { pd.min = addDays(today, 7); pd.value = addDays(today, 14); }
  var showIf = function () { $$('[data-if]', form).forEach(function (x) { x.hidden = x.getAttribute('data-if').split(' ').indexOf(need()) < 0; }); };
  var fillFirst = function () {
    if (!rCls || !tu) return;
    var c = R.classes.filter(function (x) { return x.id === rCls.value; })[0];
    var ds = c ? sessionDates(R.start, c.weekday, c.weeks, R.closed) : [];
    rFirst.value = ds.length ? fmtDate(ds[0]) : '';
  };
  form.addEventListener('change', function (e) { showIf(); if (e.target === rCls) fillFirst(); });
  $$('[data-enroll]').forEach(function (a) { a.addEventListener('click', function () { setNeed(a.getAttribute('data-need')); rCls.value = a.getAttribute('data-enroll'); fillFirst(); }); });
  $$('[data-enroll-open]').forEach(function (a) { a.addEventListener('click', function () { setNeed('open'); var p = $('[data-r-pack]', form); if (p) p.value = a.getAttribute('data-enroll-open'); }); });
  $$('[data-pick-need]').forEach(function (a) { a.addEventListener('click', function () { setNeed(a.getAttribute('data-pick-need')); }); });
  var go = $('[data-t-go]');
  if (go) go.addEventListener('click', function () { setNeed('enroll'); rCls.value = quote.cls.id; rN.value = quote.n; rPrice.value = money(quote.q.total); fillFirst(); });
  showIf(); fillFirst();

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var n = need(), lab = form.querySelector('[name="need"]:checked').parentNode.textContent.trim();
    var product = '', date = '', qty = get('students') + (get('ages') ? ' · ' + get('ages') : '');
    if (n === 'enroll' || n === 'waitlist' || n === 'trial') { product = rCls.options[rCls.selectedIndex].textContent; date = rFirst.value; }
    if (n === 'open') { var p = $('[data-r-pack]', form); product = p.options[p.selectedIndex].textContent; }
    if (n === 'party') { date = get('pdate') ? fmtDate(get('pdate')) : ''; product = '👥 ' + get('kids'); }
    return { need: lab, product: product, date: date, qty: qty, price: n === 'enroll' ? get('price') : '', note: get('note'), name: get('name'), phone: get('phone'), email: get('email'), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website') };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  window.kpArt.order = function () { return text(order()); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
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
