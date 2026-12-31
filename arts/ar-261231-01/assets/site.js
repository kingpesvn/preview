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

// Mẫu Khu vui chơi bạt nhún + mini golf (kiểu app): tab theo #hash (Trang chủ · Vé · Tiệc · Thông tin), giữ vị trí cuộn mỗi tab.
// Vé: ngày → giờ vào còn chỗ (sức chứa − đã đặt; giờ ra không quá giờ đóng; vé bé nhỏ chỉ ngày thường trước giờ `until`),
//   tất chống trượt tự bằng số người nhảy (bớt được), combo nhảy + golf, phụ thu cuối tuần, thuế → tổng; cần chọn giờ + đồng ý waiver.
// Trang chủ: "Hôm nay còn chỗ" — 3 giờ vào sắp tới. Tiệc: gói, số bé (bé thêm, quá tối đa), món thêm (gợi ý pizza theo số bé),
//   ngày → giờ tiệc còn trống (báo trước n ngày) → tổng + cọc. Thẻ thành viên: số lần đi mỗi tháng → có lợi không.
// Gửi Google Form hoặc tin nhắn soạn sẵn. ?today=YYYY-MM-DD&now=HH:MM để thử ngày giờ.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { var i = Math.round(v * 100) % 100 === 0; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: i ? 0 : 2, maximumFractionDigits: i ? 0 : 2 }).format(v); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var D = JSON.parse(body.getAttribute('data-d') || '{}');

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

  // ── Ngày giờ ──
  var pad = function (x) { return (x < 10 ? '0' : '') + x; };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var parse = function (s) { var p = (s || '').split('-'); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; };
  var toMin = function (s) { var m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : null; };
  var hhmm = function (n) { return pad(Math.floor(n / 60)) + ':' + pad(n % 60); };
  var tq = /[?&]today=(\d{4}-\d{2}-\d{2})/.exec(location.search), nq = /[?&]now=(\d{2}:\d{2})/.exec(location.search);
  var today = tq ? parse(tq[1]) : new Date();
  today = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  var nowMin = nq ? toMin(nq[1]) : (function () { var d = new Date(); return d.getHours() * 60 + d.getMinutes(); })();
  var fmtDate = function (s) { var d = parse(s); return d ? new Intl.DateTimeFormat(loc, { weekday: 'short', month: 'short', day: 'numeric' }).format(d) : ''; };
  var fmtTime = function (s) { var m = toMin(s); if (m == null) return s; var d = new Date(2000, 0, 1, Math.floor(m / 60), m % 60); return new Intl.DateTimeFormat(loc, { hour: 'numeric', minute: '2-digit' }).format(d); };
  var hoursOn = function (day) {
    for (var i = 0; i < (D.hours || []).length; i++) {
      var h = D.hours[i];
      if ((h.days || []).map(Number).indexOf(day) >= 0) { var o = toMin(h.open), c = toMin(h.close); return o != null && c != null && c > o ? { open: o, close: c } : null; }
    }
    return null;
  };
  /** Giờ vào trong ngày: [{ time, left }]. */
  var slotsFor = function (date, minutes, until) {
    var d = parse(date); if (!d) return [];
    var h = hoursOn(d.getDay()); if (!h) return [];
    var u = toMin(until), out = [], bk = (D.booked || {})[date] || {};
    for (var t = h.open; t + minutes <= h.close; t += D.step || 30) {
      if (u != null && t >= u) break;
      var k = hhmm(t); out.push({ time: k, left: Math.max(0, (D.cap || 50) - (+bk[k] || 0)) });
    }
    return out;
  };

  // ── Ô số lượng (+/−) ──
  var qty = function (id, root) { var el = $('[data-qty="' + id + '"]', root); return el ? Math.max(0, Math.floor(+el.value || 0)) : 0; };
  var setQty = function (id, n, root) { var el = $('[data-qty="' + id + '"]', root); if (el) el.value = Math.max(+el.min || 0, Math.min(el.max === '' ? 99 : +el.max, Math.floor(n) || 0)); };
  $$('[data-step]').forEach(function (st) {
    var el = $('[data-qty]', st);
    $$('button[data-d]', st).forEach(function (b) { b.addEventListener('click', function () { setQty(el.getAttribute('data-qty'), (+el.value || 0) + +b.getAttribute('data-d'), st); el.dispatchEvent(new Event('input', { bubbles: true })); }); });
    el.addEventListener('change', function () { setQty(el.getAttribute('data-qty'), el.value, st); el.dispatchEvent(new Event('input', { bubbles: true })); });
  });

  // ── Hôm nay còn chỗ (trang chủ) ──
  var todayBox = $('[data-today]');
  var tf = $('form[data-req="tickets"]');
  var TL = tf ? JSON.parse(tf.getAttribute('data-l') || '{}') : {};
  if (todayBox && D.passes && D.passes.length) {
    var first = D.passes[0];
    var next = slotsFor(iso(today), first.m, null).filter(function (s) { return toMin(s.time) >= nowMin - 10 && s.left > 0; }).slice(0, 3);
    var ul = $('[data-today-l]', todayBox);
    next.forEach(function (s) { var b = document.createElement('span'); b.className = 'today-s'; b.textContent = fmtTime(s.time) + ' · ' + TL.left.replace('{n}', s.left); ul.appendChild(b); });
    $('[data-today-note]', todayBox).textContent = next.length ? TL.todayNote : TL.todayNone;
    todayBox.hidden = false;
  }

  // ── Vé ──
  var tq2 = { list: '', total: 0, slot: '', people: 0 };
  function tickets() {
    if (!tf) return;
    var Q = TL;
    var dateEl = $('[data-date]', tf), date = dateEl.value;
    var d = parse(date);
    var lines = D.passes.map(function (p) { return { x: p, q: qty(p.id, tf) }; }).filter(function (l) { return l.q > 0; });
    var glines = D.golf.map(function (g) { return { x: g, q: qty(g.id, tf) }; }).filter(function (l) { return l.q > 0; });
    var jumpers = lines.reduce(function (s, l) { return s + l.q; }, 0), golfers = glines.reduce(function (s, l) { return s + l.q; }, 0);
    // tất: tự theo số người nhảy cho tới khi khách tự sửa
    var sockEl = $('[data-qty="socks"]', tf);
    if (sockEl) { sockEl.max = jumpers; if (!sockEl.hasAttribute('data-touched') || +sockEl.value > jumpers) sockEl.value = jumpers; }
    // giờ vào
    var msgs = [], slotBox = $('[data-slots]', tf), prev = (tf.querySelector('input[name="slot"]:checked') || {}).value;
    var mins = lines.reduce(function (m, l) { return Math.max(m, l.x.m); }, 0) || (D.passes[0] ? D.passes[0].m : 60);
    var until = null, kidOnly = false;
    lines.forEach(function (l) { if (l.x.u) { until = until && toMin(until) < toMin(l.x.u) ? until : l.x.u; } });
    if (d) lines.forEach(function (l) { if (l.x.d && l.x.d.length && l.x.d.indexOf(d.getDay()) < 0) kidOnly = true; });
    if (slotBox) {
      slotBox.innerHTML = '';
      var slots = d ? slotsFor(date, mins, until) : [];
      if (d && iso(d) === iso(today)) slots = slots.filter(function (s) { return toMin(s.time) >= nowMin; });
      if (!d) { var p0 = document.createElement('p'); p0.className = 'hint'; p0.textContent = Q.pickDay; slotBox.appendChild(p0); }
      else if (!hoursOn(d.getDay())) msgs.push(Q.closed);
      else if (!slots.length) msgs.push(Q.noSlots);
      slots.forEach(function (s) {
        var lab = document.createElement('label'), inp = document.createElement('input'), sp = document.createElement('span'), b = document.createElement('b'), sm = document.createElement('small');
        lab.className = 'slot' + (s.left < Math.max(1, jumpers) ? ' is-full' : '');
        inp.type = 'radio'; inp.name = 'slot'; inp.value = s.time; inp.disabled = s.left < Math.max(1, jumpers);
        if (prev === s.time && !inp.disabled) inp.checked = true;
        b.textContent = fmtTime(s.time); sm.textContent = s.left ? Q.left.replace('{n}', s.left) : Q.full;
        sp.appendChild(b); sp.appendChild(sm); lab.appendChild(inp); lab.appendChild(sp); slotBox.appendChild(lab);
        inp.addEventListener('change', tickets);
      });
      if (d && slots.length && jumpers && !slots.some(function (s) { return s.left >= jumpers; })) msgs.push(Q.tooMany.replace('{n}', jumpers));
    }
    if (kidOnly) msgs.push(Q.kidOnly);
    var dm = $('[data-date-msg]', tf); dm.textContent = msgs.join(' '); dm.hidden = !msgs.length;
    // tổng
    var pass = r2(lines.reduce(function (s, l) { return s + l.x.p * l.q; }, 0));
    var golf = r2(glines.reduce(function (s, l) { return s + l.x.p * l.q; }, 0));
    var isPeak = !!d && (D.peak.days || []).indexOf(d.getDay()) >= 0;
    var peak = isPeak ? r2(pass * D.peak.pct / 100) : 0;
    var socksN = sockEl ? Math.max(0, +sockEl.value || 0) : 0, socks = r2(socksN * (D.socks || 0));
    var comboOff = r2(Math.min(jumpers, golfers) * (D.combo || 0));
    var sub = r2(pass + peak + golf + socks - comboOff), tax = r2(sub * (D.tax || 0) / 100), total = r2(sub + tax);
    var any = pass + golf > 0;
    var set = function (k, v) { var el = $('[data-s-' + k + ']', tf); if (el) el.textContent = v; };
    var row = function (k, on) { var el = $('[data-s-' + k + '-row]', tf); if (el) el.hidden = !on; };
    set('pass', any ? money(pass) : '—');
    row('peak', peak > 0); set('peak', '+' + money(peak));
    row('golf', golf > 0); set('golf', money(golf));
    row('socks', socks > 0); set('socks-l', Q.socksLine.replace('{n}', socksN)); set('socks', money(socks));
    row('combo', comboOff > 0); set('combo-l', Q.comboLine.replace('{n}', Math.min(jumpers, golfers))); set('combo', '−' + money(comboOff));
    set('tax', any ? money(tax) : '—'); set('total', any ? money(total) : '—');
    var slot = (tf.querySelector('input[name="slot"]:checked') || {}).value || '';
    tq2 = {
      list: lines.concat(glines).map(function (l) { return l.q + ' × ' + l.x.n; }).concat(socksN ? [Q.socksLine.replace('{n}', socksN)] : []).join(', '),
      total: total, slot: slot, people: Math.max(jumpers, golfers), jumpers: jumpers, any: any, blocked: kidOnly,
    };
    body.setAttribute('data-total', total);
  }
  if (tf) {
    $$('input', tf).forEach(function (el) { el.addEventListener('input', tickets); el.addEventListener('change', tickets); });
    var se = $('[data-qty="socks"]', tf); if (se) { var touch = function () { se.setAttribute('data-touched', ''); }; se.addEventListener('input', touch, true); $$('button', se.closest('[data-step]')).forEach(function (b) { b.addEventListener('click', touch, true); }); }
    var de = $('[data-date]', tf); de.min = iso(today);
    tickets();
  }

  // ── Tiệc ──
  var pf = $('form[data-req="party"]');
  var PL = pf ? JSON.parse(pf.getAttribute('data-l') || '{}') : {};
  var pq = { list: '', total: 0, deposit: 0, kids: 0, time: '' };
  var find = function (list, id) { for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i]; return (list || [])[0] || null; };
  function party() {
    if (!pf) return;
    var pk = find(D.parties, (pf.querySelector('input[name="pkg"]:checked') || {}).value);
    var kids = qty('kids', pf);
    var over = pk && pk.max && kids > pk.max;
    var ov = $('[data-over]', pf); ov.hidden = !over; if (over) ov.textContent = PL.over.replace('{n}', pk.max).replace('{name}', pk.n);
    var adds = [];
    D.addons.forEach(function (a) {
      var q = a.per === 'kid' ? ($('[data-addon-kid="' + a.id + '"]', pf) || {}).checked ? kids : 0 : qty('a-' + a.id, pf);
      if (q > 0) adds.push({ a: a, q: q });
      var sg = $('[data-suggest="' + a.id + '"]', pf);
      if (sg) sg.textContent = a.pk && kids ? PL.suggest.replace('{n}', Math.ceil(kids / a.pk)) : '';
    });
    var base = pk ? pk.p : 0, extraKids = pk ? Math.max(0, kids - pk.k) : 0, extra = r2(extraKids * (pk ? pk.x : 0));
    var add = r2(adds.reduce(function (s, x) { return s + x.a.p * x.q; }, 0));
    var sub = r2(base + extra + add), tax = r2(sub * (D.tax || 0) / 100), total = r2(sub + tax), dep = Math.min(D.dep || 0, total);
    var set = function (k, v) { var el = $('[data-p-' + k + ']', pf); if (el) el.textContent = v; };
    var row = function (k, on) { var el = $('[data-p-' + k + '-row]', pf); if (el) el.hidden = !on; };
    set('base', pk ? money(base) : '—');
    row('extra', extra > 0); set('extra-l', PL.extraLine.replace('{n}', extraKids)); set('extra', money(extra));
    row('add', add > 0); set('add', money(add));
    set('tax', money(tax)); set('total', money(total)); set('dep', money(dep));
    // ngày + giờ tiệc
    var de = $('[data-pdate]', pf), sel = $('[data-ptime]', pf), date = de.value, d = parse(date), prev = sel.value, msgs = [];
    var lead = new Date(today); lead.setDate(lead.getDate() + (D.plead || 0));
    sel.innerHTML = '';
    var opt0 = document.createElement('option'); opt0.value = ''; opt0.textContent = d ? PL.needTime : PL.pickDay; sel.appendChild(opt0);
    if (d) {
      var times = [];
      (D.ptimes || []).forEach(function (x) { if (x.d.indexOf(d.getDay()) >= 0) times = times.concat(x.t); });
      var taken = (D.pbooked || {})[date] || [];
      if (d < lead) msgs.push(PL.lead.replace('{date}', fmtDate(iso(lead))));
      else if (!times.length) msgs.push(PL.noTimes);
      else {
        times.forEach(function (t) {
          var o = document.createElement('option'); o.value = t; var busy = taken.indexOf(t) >= 0;
          o.textContent = fmtTime(t) + (busy ? ' · ' + PL.taken : ''); o.disabled = busy; if (prev === t && !busy) o.selected = true; sel.appendChild(o);
        });
        if (times.every(function (t) { return taken.indexOf(t) >= 0; })) msgs.push(PL.closed);
      }
    }
    var dm = $('[data-pdate-msg]', pf); dm.textContent = msgs.join(' '); dm.hidden = !msgs.length;
    pq = {
      list: (pk ? pk.n : '') + (adds.length ? ' + ' + adds.map(function (x) { return x.q + ' × ' + x.a.n; }).join(', ') : ''),
      total: total, deposit: dep, kids: kids, time: sel.value, over: over, ok: !!d && d >= lead,
    };
  }
  if (pf) {
    $$('input, select', pf).forEach(function (el) { el.addEventListener('input', party); el.addEventListener('change', party); });
    $('[data-pdate]', pf).min = iso(today);
    party();
  }

  // ── Thẻ thành viên ──
  var mb = $('[data-member]');
  if (mb && D.member && D.single) {
    var rng = $('[data-visits]', mb), out = $('[data-member-out]', mb), ML = JSON.parse(out.getAttribute('data-l'));
    var calc = function () {
      var v = +rng.value || 0, pay = r2(v * D.single), save = r2(pay - D.member), even = Math.ceil(D.member / D.single);
      rng.setAttribute('aria-valuetext', ML.visits.replace('{n}', v));
      out.textContent = ML.visits.replace('{n}', v) + ': ' + (save > 0 ? ML.save.replace('{pay}', money(pay)).replace('{save}', money(save)) : ML.nosave.replace('{pay}', money(pay))) + ' ' + ML.even.replace('{n}', even);
      out.className = 'member-out' + (save > 0 ? ' is-good' : '');
    };
    rng.addEventListener('input', calc); calc();
  }

  // ── Gửi (2 form) ──
  $$('form[data-req]').forEach(function (form) {
    var kind = form.getAttribute('data-req');
    var err = $('[data-err]', form), channel = null;
    $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
    var order = function () {
      var d = new FormData(form);
      var get = function (k) { return (d.get(k) || '').toString().trim(); };
      if (kind === 'tickets') {
        tickets();
        return { name: get('name'), phone: get('phone'), email: get('email'), product: tq2.list || TL.empty, version: tq2.slot, date: get('date'), qty: tq2.people ? tq2.people + ' ' + TL.ticket : '', note: get('note'),
          price: tq2.total ? money(tq2.total) : '', page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website') };
      }
      party();
      return { name: get('name'), phone: get('phone'), email: get('email'), product: pq.list, version: pq.time, date: get('date'), qty: String(pq.kids || '') + ' ' + PL.kids, note: get('note'),
        price: money(pq.total) + (pq.deposit ? ' · ' + money(pq.deposit) : ''), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website') };
    };
    var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
    var valid = function () {
      var ok = true, extra = '';
      ['name', 'phone'].forEach(function (k) {
        var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
        var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
        el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
      });
      if (kind === 'tickets') {
        if (!tq2.any || tq2.blocked) { ok = false; extra = TL.empty; }
        else if (tq2.jumpers && !tq2.slot) { ok = false; extra = TL.needSlot; }
        else { var w = $('[data-waiver]', form); if (w && tq2.jumpers && !w.checked) { ok = false; extra = TL.needWaiver; w.setAttribute('aria-invalid', 'true'); } }
      } else if (!pq.time || pq.over || !pq.ok) { ok = false; extra = PL.needTime; }
      err.textContent = extra || err.getAttribute('data-base') || err.textContent;
      if (!err.hasAttribute('data-base')) err.setAttribute('data-base', err.textContent);
      err.hidden = ok;
      if (!ok) { var bad = form.querySelector('[aria-invalid="true"]'); if (bad) bad.focus(); }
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
  });
})();
