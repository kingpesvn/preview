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

// Mẫu Sửa máy tính, IT:
//   Báo giá: loại máy → chỉ hiện lỗi có giá cho loại máy đó; tạm tính = Σ giá lỗi + phí cách giao + làm gấp + dịch vụ thêm.
//   Xong khoảng: số ngày làm việc = ngày lâu nhất trong các lỗi (làm gấp → tối đa 1), tính từ ngày mang máy tới, bỏ ngày tiệm nghỉ (theo giờ mở cửa).
//   Ngày mang máy: không chọn ngày đã qua; ngày nghỉ thì báo. Cách giao "tiệm tới lấy" / "sửa tại chỗ" thì bắt buộc địa chỉ.
//   Sửa hay mua mới: tỉ lệ = tiền sửa ÷ giá máy mới; < 50 % và tuổi < tuổi thọ → nên sửa; < 50 % nhưng đã quá tuổi thọ → cân nhắc; ≥ 50 % → nên mua mới.
//   Gói IT: giá tháng = giá mỗi máy × max(số máy, tối thiểu); trả năm = × 12 × (1 − giảm %); phí cài đặt = phí mỗi máy × số máy.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var tz = body.getAttribute('data-tz') || 'America/New_York';
  var locale = body.getAttribute('data-locale') || 'en-US';
  var cur = body.getAttribute('data-currency') || 'USD';
  var hours = JSON.parse(body.getAttribute('data-hours') || '[]');
  var f0 = new Intl.NumberFormat(locale, { style: 'currency', currency: cur, maximumFractionDigits: 0 });
  var f2 = new Intl.NumberFormat(locale, { style: 'currency', currency: cur });
  var money = function (v) { return (Math.round(v) === v ? f0 : f2).format(v); };
  var today = function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day;
  };
  var D = function (iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); };
  var iso = function (d) { return d.toISOString().slice(0, 10); };
  var add = function (d, n) { var x = new Date(d.getTime()); x.setUTCDate(x.getUTCDate() + n); return x; };
  var open = function (d) { var w = d.getUTCDay(); return hours.some(function (h) { return (h.days || []).indexOf(w) >= 0; }); };
  // Cộng n ngày làm việc (ngày tiệm mở cửa) kể từ ngày d; n = 0 → chính ngày d.
  var workdays = function (d, n) { var x = d, k = 0; for (var i = 0; i < 60 && k < n; i++) { x = add(x, 1); if (open(x)) k++; } return x; };
  var dayFmt = new Intl.DateTimeFormat(locale, { weekday: 'long', month: 'long', day: 'numeric', timeZone: 'UTC' });

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var go = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { go(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } go(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Báo giá ──
  var form = $('[data-quote]');
  var lastTotal = null;
  var worthRun = function () {};
  if (form) {
    var Dt = JSON.parse(form.getAttribute('data-d')), Lb = JSON.parse(form.getAttribute('data-l'));
    var byId = function (list, id) { return (list || []).filter(function (x) { return x.id === id; })[0]; };
    var get = function (n) { var x = form.querySelector('[name="' + n + '"]:checked'); return x ? x.value : ''; };
    var dateEl = $('[data-date]', form), t0 = today();
    dateEl.min = t0;
    if (!dateEl.value) { var d0 = D(t0); for (var k = 0; k < 14; k++) { if (open(add(d0, k))) { dateEl.value = iso(add(d0, k)); break; } } }
    var last = null;
    var calc = function () {
      var dev = get('device');
      $$('[data-issue]', form).forEach(function (el) {
        var s = byId(Dt.svc, el.getAttribute('data-issue')), p = s && s.v[dev];
        el.hidden = p == null;
        var cb = el.querySelector('input'); if (p == null) cb.checked = false;
        if (p != null) $('[data-issue-price]', el).textContent = money(p);
      });
      var picked = $$('input[name="svc"]:checked', form).map(function (x) { return byId(Dt.svc, x.value); }).filter(Boolean);
      var rows = [], sum = 0, d = 0, parts = false;
      picked.forEach(function (s) { var p = s.v[dev]; rows.push([s.n, p]); sum += p; if (s.d > d) d = s.d; if (s.parts) parts = true; });
      var w = byId(Dt.where, get('where')) || Dt.where[0];
      if (w && w.p) { rows.push([w.n, w.p]); sum += w.p; }
      var rush = !!(form.rush && form.rush.checked);
      if (rush && Dt.rush) { rows.push([Lb.rushL, Dt.rush]); sum += Dt.rush; d = Math.min(d, 1); }
      $$('input[name="addon"]:checked', form).forEach(function (x) { var a = byId(Dt.addons, x.value); if (a) { rows.push([a.n, a.p]); sum += a.p; } });
      $('[data-addr]', form).hidden = !(w && (w.id === 'pickup' || w.id === 'onsite'));
      $('[data-issue-hint]', form).hidden = picked.length > 0;
      $('[data-lines]', form).innerHTML = rows.map(function (r) { return '<div><dt>' + esc(r[0]) + '</dt><dd>' + esc(money(r[1])) + '</dd></div>'; }).join('');
      $('[data-total]', form).textContent = picked.length ? money(sum) : '—';
      var msg = $('[data-when-msg]', form), when = dateEl.value && dateEl.value >= t0 ? D(dateEl.value) : D(t0);
      msg.hidden = open(when); msg.textContent = Lb.closed;
      var ready = picked.length ? (open(when) ? workdays(when, d) : workdays(when, Math.max(1, d))) : null;
      $('[data-ready]', form).textContent = ready ? (iso(ready) === t0 ? Lb.today : Lb.ready.replace('{date}', dayFmt.format(ready))) : Lb.pick;
      last = { dev: form.querySelector('input[name="device"]:checked').getAttribute('data-label'), picked: picked, rows: rows, sum: sum, ready: ready, where: w, rush: rush };
      lastTotal = picked.length ? sum : null;
      form.setAttribute('data-o-sum', picked.length ? sum : ''); form.setAttribute('data-o-ready', ready ? iso(ready) : '');
      worthRun();
    };
    form.addEventListener('change', function (e) { if (e.target === dateEl && dateEl.value && dateEl.value < t0) dateEl.value = t0; calc(); });
    form.addEventListener('input', calc);
    // Nút "Báo giá" ở thẻ dịch vụ: chọn sẵn loại máy + lỗi.
    document.addEventListener('click', function (e) {
      var a = e.target.closest('[data-pick-svc]'); if (!a) return;
      var dv = form.querySelector('input[name="device"][value="' + a.getAttribute('data-pick-dev') + '"]'); if (dv) dv.checked = true;
      calc();
      var cb = form.querySelector('input[name="svc"][value="' + a.getAttribute('data-pick-svc') + '"]'); if (cb) cb.checked = true;
      calc();
    });
    calc();

    var err = $('[data-err]', form), channel = null;
    $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
    var order = function () {
      var fd = new FormData(form), g = function (k) { return (fd.get(k) || '').toString().trim(); };
      var extras = [last.where ? last.where.n : '', last.rush ? Lb.rushL : ''].concat($$('input[name="addon"]:checked', form).map(function (x) { var a = byId(Dt.addons, x.value); return a ? a.n : ''; })).filter(Boolean).join(', ');
      return {
        product: last.dev + ' · ' + last.picked.map(function (s) { return s.n; }).join(', '), version: extras + (g('address') ? ' · ' + g('address') : ''),
        date: g('date') + (g('slot') ? ' ' + g('slot') : ''), qty: last.ready ? iso(last.ready) : '', size: g('model'),
        name: g('name'), phone: g('phone'), note: g('note'), price: money(last.sum), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: g('website'),
      };
    };
    var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
    var valid = function (o) {
      var ok = last.picked.length > 0;
      $('[data-issue-hint]', form).hidden = ok;
      ['name', 'phone', 'address'].forEach(function (k) {
        var el = form.querySelector('[name="' + k + '"]'); if (!el) return;
        var need = k !== 'address' || !$('[data-addr]', form).hidden;
        var v = (el.value || '').trim(), bad = need && (k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v);
        el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
      });
      err.hidden = ok;
      var first = form.querySelector('[aria-invalid="true"]'); if (first) first.focus();
      return ok;
    };
    var gform = form.getAttribute('data-gform'), gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null, tf = Date.now();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var o = order();
      if (o.website || Date.now() - tf < 2500) return;
      if (!channel && !valid(o)) return;
      var msg = text(o), box = $('[data-done]', form);
      var done = function () { $('.order-fields', form).hidden = true; box.hidden = false; box.focus(); $$('button[data-channel]', box).forEach(function (x) { x.setAttribute('data-msg', msg); }); };
      if (!channel) {
        if (!gform) { done(); return; }
        var data = new URLSearchParams();
        Object.keys(gmap).forEach(function (k) { data.append(gmap[k], o[k] || ''); });
        var btn = $('[data-submit]', form); btn.disabled = true;
        fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () { btn.disabled = false; done(); });
        return;
      }
      var b = channel; channel = null;
      send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.product);
    });
    var ed = $('[data-edit]', form); if (ed) ed.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
  }

  // ── Sửa hay mua mới ──
  var wf = $('[data-worth]');
  if (wf) {
    var WL = JSON.parse(wf.getAttribute('data-l')), touched = false;
    wf.cost.addEventListener('input', function () { touched = wf.cost.value !== ''; });
    worthRun = function () {
      if (!touched && lastTotal != null) wf.cost.value = lastTotal;
      var opt = wf.dev.options[wf.dev.selectedIndex], life = +opt.getAttribute('data-life') || 5;
      var age = Math.max(0, +wf.age.value || 0), np = Math.max(1, +wf.newPrice.value || 1), cost = Math.max(0, +wf.cost.value || 0);
      var r = cost / np, pct = Math.round(r * 100);
      $('[data-w-bar]', wf).style.width = Math.min(100, pct) + '%';
      $('[data-w-ratio]', wf).textContent = cost ? WL.ratio.replace('{p}', pct) : '—';
      var v = !cost ? '' : r >= 0.5 ? 'replace' : age >= life ? 'consider' : 'repair';
      var out = $('[data-w-verdict]', wf);
      out.textContent = v ? WL[v] : '—'; out.className = 'w-verdict' + (v ? ' is-' + v : '');
      $('[data-w-life]', wf).textContent = WL.years.replace('{n}', life).replace('{age}', age);
      wf.setAttribute('data-verdict', v);
    };
    wf.addEventListener('input', worthRun); wf.addEventListener('change', worthRun);
    if (form) { var sel = form.querySelector('input[name="device"]:checked'); if (sel) wf.dev.value = sel.value; form.addEventListener('change', function (e) { if (e.target.name === 'device') { wf.dev.value = e.target.value; worthRun(); } }); }
    worthRun();
  }

  // ── Gói IT ──
  var pf = $('[data-plans]');
  if (pf) {
    var PL = JSON.parse(pf.getAttribute('data-l')), onb = +pf.getAttribute('data-onb') || 0, off = +pf.getAttribute('data-off') || 0;
    var prun = function () {
      var n = Math.max(1, Math.min(500, Math.floor(+pf.n.value) || 1)), yr = !!(pf.annual && pf.annual.checked);
      $('[data-n-out]', pf).textContent = n;
      $$('[data-plan]', pf).forEach(function (el) {
        var p = +el.getAttribute('data-p'), min = +el.getAttribute('data-min') || 1, billed = Math.max(n, min);
        var mo = p * billed, total = yr ? Math.round(mo * 12 * (100 - off)) / 100 : mo;
        $('[data-plan-total]', el).textContent = money(total);
        $('[data-plan-per]', el).textContent = yr ? PL.yr : PL.mo;
        var mn = $('[data-plan-min]', el); mn.hidden = n >= min; mn.textContent = PL.min.replace('{n}', min);
        el.setAttribute('data-total', total);
      });
      var o = $('[data-onb-out]', pf); if (o) o.textContent = PL.onb.replace('{n}', n).replace('{price}', money(onb * n));
    };
    pf.addEventListener('input', prun); pf.addEventListener('change', prun);
    prun();
  }
})();
