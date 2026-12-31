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

// Mẫu Giặt thảm, ghế sofa (kiểu app): tab theo #hash (Trang chủ · Báo giá · Vết bẩn · Đặt lịch), giữ vị trí cuộn mỗi tab;
// báo giá: lọc theo nhóm, số lượng từng món (+/−), thảm rời theo dài × rộng (ft hoặc m) → diện tích × giá mỗi đơn vị,
// cách giặt nhân hệ số + thời gian khô, giảm % khi đủ số phòng thảm (data-bundle), nâng lên mức tối thiểu (data-min);
// đặt lịch: kiểm tra ZIP / khu vực, ngày tối thiểu (qua giờ chốt thì ngày mai, bỏ ngày nghỉ), khung giờ → "khô khoảng X–Y";
// gửi Google Form hoặc tin nhắn soạn sẵn kèm báo giá; thanh toán hóa đơn: link Stripe nhận số hóa đơn qua client_reference_id.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { var i = Math.round(v * 100) % 100 === 0; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: i ? 0 : 2, maximumFractionDigits: i ? 0 : 2 }).format(v); };
  var num = function (v) { return new Intl.NumberFormat(loc, { maximumFractionDigits: 1 }).format(v); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var hm = function (min) { var d = new Date(2000, 0, 1, 0, min); return new Intl.DateTimeFormat(loc, { hour: 'numeric', minute: '2-digit' }).format(d); };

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

  // ── Báo giá ──
  var est = $('[data-est]');
  var EL = est ? JSON.parse(est.getAttribute('data-l') || '{}') : {};
  var minimum = +body.getAttribute('data-min') || 0;
  var bundle = JSON.parse(body.getAttribute('data-bundle') || '{}');
  var quote = { list: '', method: '', total: 0, dry: null };
  var setGroup = function (id) {
    $$('button[data-group]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-group') === id)); });
    $$('.job').forEach(function (li) { li.hidden = !(id === 'all' || li.getAttribute('data-group') === id); });
  };
  var lines = function () {
    var out = [];
    $$('[data-qty]').forEach(function (i) {
      var q = Math.min(+i.max, Math.max(0, parseInt(i.value, 10) || 0));
      if (q > 0) out.push({ price: +i.getAttribute('data-price'), qty: q, bundle: i.hasAttribute('data-bundle'), label: i.getAttribute('data-name') + ' × ' + q });
    });
    $$('[data-dims]').forEach(function (d) {
      var a = r2((parseFloat($('[data-len]', d).value) || 0) * (parseFloat($('[data-wid]', d).value) || 0));
      $('[data-area]', d).textContent = num(a) + ' ' + d.getAttribute('data-unit');
      d.closest('.job').classList.toggle('is-on', a > 0);
      if (a > 0) out.push({ price: +d.getAttribute('data-price'), qty: a, bundle: false, label: d.getAttribute('data-name') + ' ' + num(a) + ' ' + d.getAttribute('data-unit') });
    });
    return out;
  };
  var calc = function () {
    if (!est) return;
    var ls = lines();
    var u = $('[name="method"]:checked', est), mult = u ? +u.getAttribute('data-mult') || 1 : 1;
    var dry = u ? u.getAttribute('data-dry').split(',').map(Number) : null;
    var sub = r2(ls.reduce(function (s, l) { return s + l.price * l.qty; }, 0));
    var rooms = ls.reduce(function (s, l) { return s + (l.bundle ? l.qty : 0); }, 0);
    var roomSum = ls.reduce(function (s, l) { return s + (l.bundle ? l.price * l.qty : 0); }, 0);
    var adj = r2(sub * (mult - 1));
    var off = bundle.rooms > 0 && rooms >= bundle.rooms ? r2(roomSum * mult * bundle.off / 100) : 0;
    var pre = r2(sub + adj - off);
    var minApplied = pre > 0 && minimum > pre;
    var total = pre > 0 ? Math.max(pre, minimum) : 0;
    $('[data-e-sub]', est).textContent = sub ? money(sub) : '—';
    $('[data-e-adj-row]', est).hidden = !adj;
    $('[data-e-adj]', est).textContent = (adj > 0 ? '+' : '−') + money(Math.abs(adj));
    $('[data-e-adj-l]', est).textContent = (u ? u.value : '') + ' ×' + mult;
    var offRow = $('[data-e-off-row]', est);
    if (offRow) { offRow.hidden = !off; $('[data-e-off]', est).textContent = '−' + money(off); }
    var minRow = $('[data-e-min-row]', est);
    if (minRow) minRow.hidden = !minApplied;
    $('[data-e-total]', est).textContent = total ? money(total) : '—';
    var nudge = $('[data-e-nudge]', est);
    if (nudge) {
      var need = bundle.rooms - rooms;
      nudge.hidden = !(rooms > 0 && need > 0);
      nudge.textContent = nudge.getAttribute('data-text').replace('{n}', need).replace('{pct}', bundle.off);
    }
    var dl = $('[data-e-dry] span', est);
    if (dl && dry) dl.textContent = EL.hours.replace('{a}', dry[0]).replace('{b}', dry[1]);
    var list = ls.map(function (l) { return l.label; }).join(', ');
    var box = $('[data-e-list]', est); box.textContent = list; box.hidden = !list;
    quote = { list: list, method: u ? u.value : '', total: total, dry: dry };
    var ch = $('[data-chosen]');
    if (ch) { ch.textContent = [list || EL.noItems, quote.method, total ? money(total) : ''].filter(Boolean).join(' · '); ch.hidden = false; }
    dryBy();
  };
  $$('[data-step]').forEach(function (s) {
    var input = $('input', s);
    $$('button', s).forEach(function (b) {
      b.addEventListener('click', function () { var v = (parseInt(input.value, 10) || 0) + +b.getAttribute('data-d'); input.value = Math.min(+input.max, Math.max(+input.min, v)); s.closest('.job').classList.toggle('is-on', +input.value > 0); calc(); });
    });
    input.addEventListener('input', function () { s.closest('.job').classList.toggle('is-on', +input.value > 0); calc(); });
  });
  $$('[data-dims] input').forEach(function (i) { i.addEventListener('input', calc); });
  if (est) est.addEventListener('change', calc);
  $$('button[data-group]').forEach(function (b) { b.addEventListener('click', function () { setGroup(b.getAttribute('data-group')); }); });
  $$('[data-go-group]').forEach(function (a) { a.addEventListener('click', function () { setGroup(a.getAttribute('data-go-group')); scrolls.price = 0; }); });

  // ── Thanh toán hóa đơn ──
  var pay = $('[data-pay]'), inv = $('[data-invoice]');
  if (pay && inv && /^https:\/\/buy\.stripe\.com\//.test(pay.href)) {
    var base0 = pay.href;
    inv.addEventListener('input', function () {
      var u = new URL(base0), v = inv.value.trim().replace(/[^A-Za-z0-9_-]/g, '-').slice(0, 200);
      if (v) u.searchParams.set('client_reference_id', v);
      pay.href = u.toString();
    });
  }

  // ── Đặt lịch ──
  var form = $('[data-req]');
  var QL = form ? JSON.parse(form.getAttribute('data-l') || '{}') : {};
  function dryBy() {
    var box = form && $('[data-dry-by]', form), sel = form && $('[data-window]', form);
    if (!box || !sel || !quote.dry) return;
    var o = sel.options[sel.selectedIndex], m = /^(\d{1,2}):(\d{2})$/.exec(o ? o.getAttribute('data-start') || '' : '');
    if (!m) { box.hidden = true; return; }
    var s = +m[1] * 60 + +m[2], a = s + Math.round(quote.dry[0] * 60), b = s + Math.round(quote.dry[1] * 60);
    var txt = QL.dryBy.replace('{start}', hm(s)).replace('{from}', hm(a)).replace('{to}', hm(b));
    if (b > 24 * 60) txt += ' ' + QL.nextDay;
    $('span', box).textContent = txt; box.hidden = false;
  }
  calc();
  if (!form) return;
  var sel0 = $('[data-window]', form);
  if (sel0) sel0.addEventListener('change', dryBy);
  var areas = JSON.parse(form.getAttribute('data-areas') || '[]').map(function (a) { return a.toLowerCase().replace(/\s+/g, ' ').trim(); });
  var zipEl = $('[data-zip]', form), areaMsg = $('[data-area-msg]', form);
  var inArea = function (v) {
    v = (v || '').toLowerCase().replace(/\s+/g, ' ').trim(); if (!v || !areas.length) return null;
    var vz = v.replace(/\s/g, '');
    return areas.some(function (a) {
      if (/^\d/.test(a)) return vz.indexOf(a.replace(/\s/g, '')) === 0; // ZIP Mỹ: so đầu chuỗi
      return v.indexOf(a) >= 0 || a.indexOf(v) >= 0 && v.length >= 3;  // tên khu vực (Dubai Marina, Al Barsha…)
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
    var now = new Date(), cut = form.getAttribute('data-cutoff'), late = false;
    if (/^\d{1,2}:\d{2}$/.test(cut)) { var c2 = cut.split(':'); late = now.getHours() * 60 + now.getMinutes() >= +c2[0] * 60 + +c2[1]; }
    var first = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (late ? 1 : 0));
    for (var k = 0; k < 7 && closed.indexOf(first.getDay()) >= 0; k++) first.setDate(first.getDate() + 1);
    dateEl.min = iso(first); dateEl.value = iso(first);
    var checkDate = function () {
      var p = (dateEl.value || '').split('-'); if (p.length < 3) { dateMsg.hidden = true; return; }
      var d = new Date(+p[0], +p[1] - 1, +p[2]);
      var msg = closed.indexOf(d.getDay()) >= 0 ? QL.closed : (dateEl.value < iso(first) ? QL.late : '');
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
      name: get('name'), phone: get('phone'), email: get('email'), product: quote.list || EL.noItems || '', version: quote.method,
      date: [get('date'), get('window')].filter(Boolean).join(' · '), address: get('address'), qty: get('zip'), note: get('note'),
      price: quote.total ? money(quote.total) : '', page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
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
