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

// Mẫu BBQ hun khói (kiểu A cổ điển): lọc thực đơn theo nhóm; báo "đang mở cửa tới … / mở lúc …" theo giờ và múi giờ quán;
// tính đồ ăn cho tiệc (cùng công thức cateringQuote trong render.mjs: thịt mỗi khách × số khách chia đều số loại, làm tròn lên 0,5 lb / kg;
// món phụ = khách × số món × giá; bánh mì, bộ đĩa theo khách; phí giao), ngày đặt sớm nhất = hôm nay + số ngày chuẩn bị (bỏ ngày nghỉ, ?today= để thử);
// đặt trước nguyên khối: nút +/−, tạm tính, ngày lấy ≥ món chuẩn bị lâu nhất; form gửi Google Form hoặc tin nhắn soạn sẵn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(v); };

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  var nf = function (v) { return new Intl.NumberFormat(loc, { maximumFractionDigits: 1 }).format(v); };
  var money2 = function (v) { return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, maximumFractionDigits: Number.isInteger(v) ? 0 : 2 }).format(v); };
  var pad = function (x) { return (x < 10 ? '0' : '') + x; };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var tz = body.getAttribute('data-tz');
  // Hôm nay theo múi giờ quán (thử: ?today=YYYY-MM-DD).
  var today = (function () {
    var q = /[?&]today=(\d{4}-\d{2}-\d{2})/.exec(location.search);
    if (q) { var p = q[1].split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
    try { var s = new Intl.DateTimeFormat('en-CA', { timeZone: tz || undefined, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()); var g = function (t) { return +s.filter(function (x) { return x.type === t; })[0].value; }; return new Date(g('year'), g('month') - 1, g('day')); } catch (e) { var n = new Date(); return new Date(n.getFullYear(), n.getMonth(), n.getDate()); }
  })();
  var po = $('[data-req]');
  var closed = po ? JSON.parse(po.getAttribute('data-closed') || '[]') : [];
  /** Ngày sớm nhất: hôm nay + số ngày chuẩn bị, bỏ ngày nghỉ. */
  var earliest = function (lead) { var d = new Date(today); d.setDate(d.getDate() + lead); for (var k = 0; k < 7 && closed.indexOf(d.getDay()) >= 0; k++) d.setDate(d.getDate() + 1); return d; };

  // ── Lọc thực đơn ──
  $$('[data-cat]').forEach(function (b) { b.addEventListener('click', function () {
    var id = b.getAttribute('data-cat');
    $$('[data-cat]').forEach(function (x) { var on = x === b; x.classList.toggle('is-on', on); x.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    $$('[data-group]').forEach(function (g) { g.hidden = !!id && g.getAttribute('data-group') !== id; });
  }); });

  // ── Đang mở cửa? (giờ theo múi giờ quán) ──
  var hrs = $('[data-hours]'), openEl = $('[data-open]');
  if (hrs && openEl) {
    var H = JSON.parse(hrs.getAttribute('data-hours') || '[]'), HL = JSON.parse(hrs.getAttribute('data-l') || '{}');
    var now = new Date(), wd, hm;
    try { var parts = new Intl.DateTimeFormat('en-US', { timeZone: tz || undefined, weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(now);
      var gp = function (t) { return parts.filter(function (x) { return x.type === t; })[0].value; };
      wd = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(gp('weekday')); hm = gp('hour') + ':' + gp('minute');
    } catch (e) { wd = now.getDay(); hm = pad(now.getHours()) + ':' + pad(now.getMinutes()); }
    var todayH = H.filter(function (h) { return h.days.indexOf(wd) >= 0; })[0];
    if (todayH && hm >= todayH.open && hm < todayH.close) { openEl.textContent = HL.open.replace('{close}', todayH.close); openEl.className = 'open is-open'; }
    else {
      var nx = null;
      for (var i = 0; i < 8 && !nx; i++) { var d = (wd + i) % 7; var h = H.filter(function (x) { return x.days.indexOf(d) >= 0; })[0]; if (h && (i > 0 || hm < h.open)) nx = h; }
      openEl.textContent = nx ? HL.opens.replace('{open}', nx.open) : HL.closed; openEl.className = 'open';
    }
    openEl.hidden = false;
  }

  // ── Tính đồ ăn cho tiệc (cùng công thức cateringQuote trong render.mjs) ──
  var cEl = $('[data-cater]');
  var cater = { text: '', guests: 0 };
  if (cEl) {
    var C = JSON.parse(cEl.getAttribute('data-q') || '{}'), CL = JSON.parse(cEl.getAttribute('data-l') || '{}');
    var ccalc = function () {
      var f = $('[data-cater-form]', cEl);
      var n = Math.max(0, Math.round(+$('[data-guests]', f).value || 0));
      var ap = $('[name="appetite"]:checked', f), per = (C.appetites.filter(function (a) { return ap && a.id === ap.value; })[0] || C.appetites[0]).per;
      var ids = $$('[data-meat]:checked', f).map(function (x) { return x.value; });
      var meats = C.meats.filter(function (m) { return ids.indexOf(m.id) >= 0; });
      var sEl = $('[data-sides]', f), sides = sEl ? +sEl.value : 0;
      var rolls = $('[data-rolls]', f), kit = $('[data-kit]', f), del = $('[data-delivery]', f);
      var each = meats.length ? n * per / meats.length : 0;
      var lines = meats.map(function (m) { var q = Math.ceil(each / C.step - 1e-9) * C.step; return { name: m.name, qty: q, total: Math.round(q * m.price * 100) / 100 }; });
      var meat = 0; lines.forEach(function (x) { meat += x.total; });
      var sideT = Math.round(n * sides * C.side * 100) / 100;
      var extras = Math.round((n * ((rolls && rolls.checked ? C.rolls : 0) + (kit && kit.checked ? C.kit : 0)) + (del && del.checked ? C.delivery : 0)) * 100) / 100;
      var total = Math.round((meat + sideT + extras) * 100) / 100;
      var ul = $('[data-c-lines]', cEl); ul.innerHTML = '';
      var add = function (a, b) { var li = document.createElement('li'), s = document.createElement('span'), v = document.createElement('b'); s.textContent = a; v.textContent = b; li.appendChild(s); li.appendChild(v); ul.appendChild(li); };
      lines.forEach(function (x) { add(x.name + ' · ' + nf(x.qty) + ' ' + CL.unit, money2(x.total)); });
      if (sides) add(CL.sides.replace('{n}', sides), money2(sideT));
      if (extras) add(CL.extras, money2(extras));
      $('[data-c-total]', cEl).textContent = meats.length ? money2(total) : '—';
      $('[data-c-per]', cEl).textContent = n && meats.length ? CL.perHead.replace('{price}', money2(Math.round(total / n * 100) / 100)) : '';
      var w = $('[data-c-warn]', cEl);
      var msg = !meats.length ? CL.pickMeat : (C.min && n < C.min ? CL.min : '');
      w.textContent = msg; w.hidden = !msg;
      $('[data-c-date]', cEl).textContent = CL.earliest.replace('{date}', earliest(C.lead).toLocaleDateString(loc, { weekday: 'short', month: 'short', day: 'numeric' }));
      cater.guests = n;
      cater.draft = meats.length ? (money2(total) + ' · ' + n + ' ' + CL.guests + ': ' + lines.map(function (x) { return x.name + ' ' + nf(x.qty) + ' ' + CL.unit; }).join(', ') + (sides ? ', ' + CL.sides.replace('{n}', sides) : '')) : '';
    };
    cEl.addEventListener('input', ccalc); cEl.addEventListener('change', ccalc); ccalc();
    var cs = $('[data-cater-send]');
    if (cs) cs.addEventListener('click', function () {
      ccalc(); cater.text = cater.draft;
      var ch = $('[data-chosen]'); if (ch && cater.text) { ch.textContent = (po ? JSON.parse(po.getAttribute('data-l')).cater : '') + ' ' + cater.text; ch.hidden = false; }
      if (po) { var how = $('[data-how]', po); if (how && $('[data-delivery]', cEl) && $('[data-delivery]', cEl).checked && how.options.length > 1) how.selectedIndex = 1; setMinDate(); }
    });
  }

  // ── Đặt trước nguyên khối ──
  if (!po) return;
  var PL = JSON.parse(po.getAttribute('data-l') || '{}');
  var items = $$('[data-po]', po);
  var poTotal = function () { var s = 0; items.forEach(function (it) { s += (+$('[data-qty]', it).value || 0) * +it.getAttribute('data-price'); }); return Math.round(s * 100) / 100; };
  var poText = function () { return items.filter(function (it) { return +$('[data-qty]', it).value > 0; }).map(function (it) { return $('[data-qty]', it).value + ' × ' + it.getAttribute('data-name'); }).join(', '); };
  var maxLead = function () { var m = 0; items.forEach(function (it) { if (+$('[data-qty]', it).value > 0) m = Math.max(m, +it.getAttribute('data-lead')); }); if (cater.text) m = Math.max(m, cEl ? JSON.parse(cEl.getAttribute('data-q')).lead : 0); return m; };
  var dateEl = $('[data-date]', po), dateMsg = $('[data-date-msg]', po);
  var setMinDate = function () {
    var first = earliest(Math.max(1, maxLead()));
    dateEl.min = iso(first);
    if (!dateEl.value || dateEl.value < dateEl.min) dateEl.value = iso(first);
    checkDate();
  };
  var checkDate = function () {
    var p = (dateEl.value || '').split('-'); if (p.length < 3) { dateMsg.hidden = true; return; }
    var d = new Date(+p[0], +p[1] - 1, +p[2]);
    var msg = closed.indexOf(d.getDay()) >= 0 ? PL.closed : (dateEl.value < dateEl.min ? PL.lead.replace('{date}', new Date(dateEl.min + 'T00:00').toLocaleDateString(loc, { month: 'short', day: 'numeric' })) : '');
    dateMsg.textContent = msg; dateMsg.hidden = !msg;
  };
  var upd = function () {
    items.forEach(function (it) { it.classList.toggle('is-on', +$('[data-qty]', it).value > 0); });
    $('[data-po-total]', po).textContent = money2(poTotal());
    setMinDate();
  };
  items.forEach(function (it) {
    var q = $('[data-qty]', it);
    $('[data-plus]', it).addEventListener('click', function () { q.value = Math.min(50, (+q.value || 0) + 1); upd(); });
    $('[data-minus]', it).addEventListener('click', function () { q.value = Math.max(0, (+q.value || 0) - 1); upd(); });
    q.addEventListener('input', upd);
  });
  dateEl.addEventListener('change', checkDate);
  upd();
  var form = po;
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: [poText(), cater.text].filter(Boolean).join(' · '), version: get('how'),
      date: get('date'), address: get('address'), qty: cater.guests ? String(cater.guests) : '', note: get('note'), price: money(poTotal()),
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
