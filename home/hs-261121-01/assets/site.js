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

// Mẫu Sơn nhà (kiểu H kể chuyện theo bước): thanh chương tô chương đang đọc + vạch tiến độ cuộn;
// ước tính (cùng công thức roomArea / paintEstimate trong render.mjs): trong nhà = tổng các phòng (chu vi × cao − cửa − cửa sổ, + trần),
// sơn cần mua = diện tích × số lớp ÷ độ phủ × 1,1 làm tròn lên (gallon hoặc lít), công = (tường + trần × hệ số trần) × hệ số lớp × tình trạng
// × (1 + viền %) × (1 + chì %) × giá công thấp / cao, cộng tiền sơn; ngoài trời: chu vi ≈ 4 × √(diện tích sàn), cao theo số tầng, trừ 15% cửa,
// × hệ số loại tường; nhà xây trước năm mốc chì của khu vực → cộng % và hiện cảnh báo. Thêm / bớt phòng, chọn loại phòng điền sẵn kích thước.
// Chọn màu: bấm ô màu đổi màu tường của căn phòng mẫu, "Dùng màu này" điền vào form. Tháng sơn ngoài trời: tô tháng này, báo được / không.
// Form hẹn khảo sát: ZIP trong vùng phục vụ, ngày từ ngày mai (bỏ ngày nghỉ), việc ngoài trời vào tháng không sơn được → nhắc; gửi Google Form hoặc tin nhắn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(v); };
  var num = function (v) { return new Intl.NumberFormat(loc).format(v); };
  var round = function (v) { return v >= 10000 ? Math.round(v / 100) * 100 : Math.round(v / 10) * 10; };
  var qs = new URLSearchParams(location.search);
  var now = /^\d{4}-\d{2}-\d{2}$/.test(qs.get('today') || '') ? new Date(qs.get('today') + 'T12:00:00') : new Date();
  var month = now.getMonth() + 1;

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Thanh chương ──
  var rail = $('[data-rail]'), fill = $('[data-rail-fill]'), chs = $$('[data-ch]');
  var onScroll = function () {
    var y = window.scrollY + window.innerHeight * 0.35, cur = '';
    chs.forEach(function (c) { if (c.offsetTop <= y) cur = c.id; });
    if (rail) {
      rail.classList.toggle('is-on', chs.length && window.scrollY + window.innerHeight * 0.6 > chs[0].offsetTop && window.scrollY < (chs[chs.length - 1].offsetTop + chs[chs.length - 1].offsetHeight - window.innerHeight * 0.3));
      $$('[data-rail-to]', rail).forEach(function (a) { var on = a.getAttribute('data-rail-to') === cur; a.classList.toggle('is-cur', on); if (on) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
      if (fill && chs.length) {
        var a0 = chs[0].offsetTop, a1 = chs[chs.length - 1].offsetTop + chs[chs.length - 1].offsetHeight - window.innerHeight;
        fill.style.transform = 'scaleX(' + Math.max(0, Math.min(1, (window.scrollY - a0) / Math.max(1, a1 - a0))) + ')';
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll); onScroll();

  // ── Ước tính ──
  var est = $('[data-est]');
  var quote = { text: '' };
  if (est) {
    var C = JSON.parse(est.getAttribute('data-cfg') || '{}'), EL = JSON.parse(est.getAttribute('data-l') || '{}');
    var f = $('[data-est-form]', est), list = $('[data-rooms]', est), tpl = $('[data-room-tpl]', est);
    var byId = {}; (C.rooms || []).forEach(function (r) { byId[r.id] = r; });
    var renum = function () { $$('[data-room]', list).forEach(function (li, i) { $('[data-room-n]', li).textContent = i + 1; $('[data-del]', li).hidden = $$('[data-room]', list).length < 2; }); };
    var calc = function () {
      var mode = ($('[name="mode"]:checked', f) || {}).value || 'in';
      $$('[data-pane]', f).forEach(function (p) { p.hidden = p.getAttribute('data-pane') !== mode; });
      var paintId = ($('[name="paint"]:checked', f) || {}).value;
      var paint = (C.paints || []).filter(function (p) { return p.id === paintId; })[0] || C.paints[0];
      var yearEl = $('[name="year"]', f), year = yearEl ? +yearEl.value : 0;
      var lead = C.lead && year >= 1700 && year < C.lead.year ? C.lead.add : 0;
      var walls = 0, ceiling = 0, coats = { paint: 2, labor: 1 }, cond = 1, trim = 0, cover = C.cover, lo = C.low, hi = C.high, perDay = C.perDay, ceilMult = C.ceil;
      if (mode === 'in') {
        var h = Math.max(0, +$('[name="h"]', f).value || 0);
        $$('[data-room]', list).forEach(function (li) {
          var g = function (k) { return Math.max(0, +(li.querySelector('[name="' + k + '"]') || {}).value || 0); };
          var l = g('l'), w = g('w');
          walls += Math.max(0, 2 * (l + w) * h - g('doors') * C.door - g('windows') * C.win);
          if (li.querySelector('[name="ceiling"]').checked) ceiling += l * w;
        });
        var ce = $('[name="coats"]', f); if (ce) coats = C.coats[+ce.value] || coats;
        var co = $('[name="cond"]', f); if (co) cond = (C.conds[+co.value] || {}).mult || 1;
        var tr = $('[name="trim"]', f); trim = tr && tr.checked ? C.trim : 0;
      } else {
        var fp = Math.max(0, +$('[name="fp"]', f).value || 0);
        var st = C.stories[+$('[name="stories"]', f).value] || C.stories[0];
        var sd = C.sidings[+$('[name="siding"]', f).value] || C.sidings[0];
        walls = 4 * Math.sqrt(fp) * st.h * 0.85; cond = sd.mult; cover = C.extCover; lo = C.extLow; hi = C.extHigh; perDay = C.extPerDay; ceilMult = 1;
      }
      walls = Math.round(walls); ceiling = Math.round(ceiling);
      var area = walls + ceiling;
      var qty = area ? Math.ceil(area * coats.paint / cover * 1.1) : 0;
      var pc = qty * paint.price;
      var work = (walls + ceiling * ceilMult) * coats.labor * cond * (1 + trim / 100) * (1 + lead / 100);
      var L = round(work * lo + pc), H = round(work * hi + pc);
      var days = area ? Math.max(1, Math.ceil(area * coats.labor * cond / perDay)) : 0;
      $('[data-e-price]', est).textContent = area ? money(L) + ' – ' + money(H) : '—';
      $('[data-e-area]', est).textContent = area ? num(area) + ' ' + EL.unit : '—';
      $('[data-e-qty]', est).textContent = qty ? num(qty) + ' ' + EL.vol + ' · ' + paint.n : '—';
      $('[data-e-paint]', est).textContent = qty ? money(Math.round(pc)) : '—';
      $('[data-e-days]', est).textContent = days ? (days === 1 ? EL.day : EL.days.replace('{n}', days)) : '—';
      $('[data-e-lead]', est).hidden = !lead;
      quote.text = area ? money(L) + ' – ' + money(H) + ' (' + num(area) + ' ' + EL.unit + ', ' + paint.n + (lead ? ', ' + EL.leadOn : '') + ')' : '';
      quote.out = mode === 'out';
    };
    f.addEventListener('input', calc); f.addEventListener('change', function (e) {
      // Đổi loại phòng → điền kích thước mặc định của loại đó.
      if (e.target.matches('[data-type]')) { var r = byId[e.target.value], li = e.target.closest('[data-room]'); if (r && li) { li.querySelector('[name="l"]').value = r.l; li.querySelector('[name="w"]').value = r.w; } }
      calc();
    });
    var add = $('[data-add-room]', est);
    if (add && tpl) add.addEventListener('click', function () {
      if ($$('[data-room]', list).length >= 12) return;
      var li = tpl.content.firstElementChild.cloneNode(true); list.appendChild(li); renum(); calc();
      li.querySelector('select').focus();
    });
    list.addEventListener('click', function (e) { var b = e.target.closest('[data-del]'); if (!b) return; b.closest('[data-room]').remove(); renum(); calc(); });
    renum(); calc();
  }
  var toBook = $('[data-to-book]');
  if (toBook) toBook.addEventListener('click', function () { var ch = $('[data-chosen]'); if (ch && quote.text) { ch.textContent = quote.text; ch.hidden = false; } });

  // ── Chọn màu ──
  var colors = $('[data-colors]'), chosen = null;
  if (colors) {
    var scene = $('[data-scene]', colors);
    colors.addEventListener('click', function (e) {
      var b = e.target.closest('[data-hex]'); if (!b) return;
      $$('[data-hex]', colors).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      scene.style.setProperty('--wall', b.getAttribute('data-hex'));
      $('[data-sel-dot]', colors).style.background = b.getAttribute('data-hex');
      $('[data-sel-name]', colors).textContent = b.getAttribute('data-name');
      $('[data-sel-hex]', colors).textContent = b.getAttribute('data-hex');
      chosen = b.getAttribute('data-name') + ' ' + b.getAttribute('data-hex');
    });
    var useC = $('[data-use-color]', colors);
    if (useC) useC.addEventListener('click', function () { var c = $('[data-color]'); if (c) c.value = chosen || ($('[data-sel-name]', colors).textContent + ' ' + $('[data-sel-hex]', colors).textContent); });
  }

  // ── Tháng sơn ngoài trời ──
  var win = $('[data-win]');
  if (win) {
    var W = JSON.parse(win.getAttribute('data-win') || '[]');
    var li = $('[data-m="' + month + '"]', win); if (li) li.classList.add('now');
    var wn = $('[data-win-now]', win); if (wn) { wn.textContent = wn.getAttribute(W.indexOf(month) >= 0 ? 'data-ok' : 'data-bad'); wn.classList.toggle('is-bad', W.indexOf(month) < 0); wn.hidden = false; }
  }

  // ── Form hẹn khảo sát ──
  var form = $('[data-req]');
  if (!form) return;
  var QL = JSON.parse(form.getAttribute('data-l') || '{}');
  var areas = JSON.parse(form.getAttribute('data-areas') || '[]').map(function (a) { return a.toLowerCase().replace(/\s+/g, ' ').trim(); });
  var WIN = JSON.parse(form.getAttribute('data-win') || '[]');
  var zipEl = $('[data-zip]', form), areaMsg = $('[data-area-msg]', form);
  var inArea = function (v) {
    v = (v || '').toLowerCase().replace(/\s+/g, ' ').trim(); if (!v || !areas.length) return null;
    var vz = v.replace(/\s/g, '');
    return areas.some(function (a) { return /^\d/.test(a) ? vz.indexOf(a.replace(/\s/g, '')) === 0 : v.indexOf(a) >= 0; });
  };
  if (zipEl) zipEl.addEventListener('input', function () {
    var ia = inArea(zipEl.value);
    areaMsg.hidden = ia === null; areaMsg.textContent = ia ? QL.inArea : QL.out; areaMsg.classList.toggle('is-bad', ia === false);
  });
  var dateEl = $('[data-date]', form), dateMsg = $('[data-date-msg]', form), jobEl = $('[data-job]', form);
  var closed = JSON.parse(form.getAttribute('data-closed') || '[]');
  var pad = function (x) { return (x < 10 ? '0' : '') + x; };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var checkDate = function () {
    var p = (dateEl.value || '').split('-'); if (p.length < 3) { dateMsg.hidden = true; return; }
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    var out = jobEl && jobEl.selectedOptions[0] && jobEl.selectedOptions[0].getAttribute('data-out') === '1';
    var msg = [closed.indexOf(d.getDay()) >= 0 ? QL.closed : '', out && WIN.length && WIN.indexOf(d.getMonth() + 1) < 0 ? QL.cold : ''].filter(Boolean).join(' ');
    dateMsg.textContent = msg; dateMsg.hidden = !msg;
  };
  if (dateEl) {
    var first = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
    for (var k = 0; k < 7 && closed.indexOf(first.getDay()) >= 0; k++) first.setDate(first.getDate() + 1);
    dateEl.min = iso(first); dateEl.value = iso(first);
    dateEl.addEventListener('change', checkDate); if (jobEl) jobEl.addEventListener('change', checkDate); checkDate();
  }
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: get('job'), version: get('color'),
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
