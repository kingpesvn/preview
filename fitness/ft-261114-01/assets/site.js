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

// Mẫu Đồ cắm trại: thanh trên đổi nền khi cuộn; **lên danh sách đồ** theo kiểu chuyến (đi xe / đi bộ dài ngày), số đêm, số người,
// nhiệt độ thấp nhất (°F hoặc °C theo khu vực) → chọn món trong dữ liệu: lều nhỏ nhất đủ chỗ (không đủ thì nhiều lều),
// túi ngủ có nhiệt độ ≤ thấp nhất − 5 °F (chọn túi nhẹ nhất đạt), tấm lót đủ R (≥ 10 °C: 2, ≥ 0 °C: 3, ≥ −9 °C: 4, lạnh hơn: 5),
// bếp mỗi 4 người, bình gas = ceil(người × đêm ÷ 6), bộ nồi mỗi 4 người, đèn mỗi người, lọc nước (đi bộ) hoặc can nước (đi xe),
// ba lô đủ lít (40 + 10 × đêm, tối đa 4 đêm) cho đi bộ, ghế + thùng đá cho đi xe; "Thêm cả danh sách" bỏ vào giỏ (thuê nếu món thuê được).
// Lọc thẻ theo loại / thuê được / đi bộ. **Giỏ**: mỗi món Mua hoặc Thuê, số đêm thuê, ngày nhận (bỏ ngày nghỉ), cách nhận (đồ thuê chỉ nhận
// ở cách có `rentals`), tổng cân nặng + mỗi người + xếp loại, tiền mua, tiền thuê, cọc, phí giao (miễn khi đủ mức), hạn trả.
// Form gửi Google Form hoặc tin nhắn soạn sẵn. Thử: ?today=YYYY-MM-DD.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = body.getAttribute('data-lang') || 'en';
  var cur = body.getAttribute('data-currency');
  var loc = body.getAttribute('data-locale') || lang;
  var money = function (v) { v = Math.round((v || 0) * 100) / 100; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, maximumFractionDigits: v % 1 ? 2 : 0, minimumFractionDigits: v % 1 ? 2 : 0 }).format(v); };
  var SYS = body.getAttribute('data-sys') || 'imperial';
  var U = JSON.parse(body.getAttribute('data-units') || '{}');
  var num = function (v, d) { return new Intl.NumberFormat(loc, { maximumFractionDigits: d || 0 }).format(v); };
  var wText = function (g) {
    if (SYS === 'imperial') { var oz = Math.round(g / 28.3495), lb = Math.floor(oz / 16); return lb ? num(lb) + ' ' + U.lb + (oz % 16 ? ' ' + num(oz % 16) + ' ' + U.oz : '') : num(oz) + ' ' + U.oz; }
    return g >= 1000 ? num(g / 1000, 1) + ' ' + U.kg : num(Math.round(g / 10) * 10) + ' ' + U.g;
  };
  var O = JSON.parse(body.getAttribute('data-order') || '{}');
  var G = [];
  try { G = JSON.parse(($('#gear-data') || {}).textContent || '[]'); } catch (e) { G = []; }
  var byId = {}; G.forEach(function (p) { byId[p.id] = p; });
  var tz = body.getAttribute('data-tz') || 'America/Boise';
  var qs = new URLSearchParams(location.search);
  var parts = {};
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { parts[x.type] = x.value; }); } catch (e) { var d0 = new Date(); parts = { year: d0.getFullYear(), month: ('0' + (d0.getMonth() + 1)).slice(-2), day: ('0' + d0.getDate()).slice(-2) }; }
  var today = /^\d{4}-\d{2}-\d{2}$/.test(qs.get('today') || '') ? qs.get('today') : parts.year + '-' + parts.month + '-' + parts.day;
  var dow = function (iso) { return new Date(iso + 'T00:00:00Z').getUTCDay(); };
  var addDays = function (iso, n) { var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  var fDate = function (iso) { return new Intl.DateTimeFormat(loc, { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(iso + 'T00:00:00Z')); };

  var head = $('[data-header]');
  var onScroll = function () { if (head) head.classList.toggle('is-solid', window.scrollY > 40); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    } else show(text);
  }

  // ── Lọc thẻ ──
  var chips = $('[data-chips]'), cards = $$('[data-cards] > li');
  if (chips) chips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-f]'); if (!b) return;
    var f = b.getAttribute('data-f'), n = 0;
    $$('[data-f]', chips).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    cards.forEach(function (li) {
      var ok = !f || (f === 'rent' && li.getAttribute('data-rent') === '1') || (f.indexOf('trip:') === 0 && (' ' + li.getAttribute('data-trips') + ' ').indexOf(' ' + f.slice(5) + ' ') >= 0) || (f.indexOf('cat:') === 0 && li.getAttribute('data-cat') === f.slice(4));
      li.hidden = !ok; if (ok) n++;
    });
    var em = $('[data-cards-empty]'); if (em) em.hidden = n > 0;
  });

  // ── Giỏ ──
  var oc = $('[data-order-calc]'), out = $('[data-o-out]');
  var last = null, run = function () {};
  var nightsEl = oc && $('[data-o-nights]', oc);
  var dockN = $('[data-cart-n]');
  // Thêm món vào giỏ: mode 'r' (thuê, nếu được) hoặc 'b0' (mua); qty cộng thêm.
  var addToCart = function (id, qty, mode) {
    if (!oc) return;
    var inp = oc.querySelector('[name="q-' + id + '"]'), sel = oc.querySelector('[name="m-' + id + '"]');
    if (!inp) return;
    inp.value = Math.min(+inp.max || 20, (+inp.value || 0) + qty);
    if (sel && mode && $('option[value="' + mode + '"]', sel)) sel.value = mode;
  };
  if (oc && out) {
    var L = JSON.parse(out.getAttribute('data-l'));
    var dateEl = $('[data-o-date]', oc), howEl = $('[data-o-how]', oc);
    var how = function () { return (O.delivery || []).filter(function (x) { return howEl && x.id === howEl.value; })[0] || { p: 0, n: '', lead: 0, free: 0, r: 1 }; };
    var closed = function (iso) { return (O.closed || []).indexOf(dow(iso)) >= 0; };
    var earliest = function () {
      var d = addDays(today, how().lead || 0);
      for (var i = 0; i < 7 && closed(d); i++) d = addDays(d, 1);
      return d;
    };
    var setMin = function () { var min = earliest(); dateEl.min = min; if (!dateEl.value || dateEl.value < min) dateEl.value = min; };
    $$('.qty', oc).forEach(function (q) {
      var inp = $('input', q);
      $$('button', q).forEach(function (b) { b.addEventListener('click', function () { inp.value = Math.max(0, Math.min(+inp.max || 20, (+inp.value || 0) + +b.getAttribute('data-d'))); run(); }); });
    });
    run = function () {
      var rows = [], grams = 0, buy = 0, rent = 0, dep = 0, nights = Math.max(1, Math.min(14, Math.round(+(nightsEl && nightsEl.value) || 1)));
      G.forEach(function (p) {
        var li = oc.querySelector('[data-row="' + p.id + '"]'), inp = oc.querySelector('[name="q-' + p.id + '"]'), sel = oc.querySelector('[name="m-' + p.id + '"]');
        if (!inp) return;
        var q = Math.max(0, Math.min(+inp.max || 20, Math.round(+inp.value || 0)));
        li.hidden = !q && !li.classList.contains('kept');
        if (!q) return;
        li.classList.add('kept');
        var m = sel ? sel.value : 'b0', isRent = m === 'r' && p.rent;
        var v = isRent ? null : (p.v[+m.slice(1)] || p.v[0]);
        var line = isRent ? p.rent[0] * nights * q : v[1] * q;
        if (isRent) { rent += line; dep += p.rent[1] * q; } else buy += line;
        grams += p.g * q;
        var w = $('[data-row-w]', li); if (w) w.textContent = p.g ? wText(p.g * q) : '';
        rows.push({ p: p, q: q, rent: isRent, v: v, line: line });
      });
      var any = rows.length;
      $('[data-cart-empty]', oc).hidden = any > 0;
      var anyRent = rows.some(function (r) { return r.rent; });
      $('[data-nights-f]', oc).hidden = !anyRent;
      var d = how();
      var ship = any && buy ? (d.free && buy >= d.free ? 0 : d.p) : 0;
      var total = Math.round((buy + rent + ship) * 100) / 100;
      var ret = anyRent && dateEl.value ? addDays(dateEl.value, nights) : '';
      var people = Math.max(1, +(($('[data-plan] [name="people"]') || {}).value) || 1);
      var per = grams / people;
      // Xếp loại theo cân nặng mỗi người: < 4,5 kg (10 lb) siêu nhẹ, < 9 kg (20 lb) nhẹ, còn lại thường.
      var cls = per < 4536 ? L.ul : per < 9072 ? L.light : L.std;
      last = { rows: rows, n: any, weight: grams ? wText(grams) : '', sub: buy + rent, ship: ship, total: total, date: dateEl.value, how: d.n, nights: nights, ret: ret, dep: dep };
      $('[data-o-total]', out).textContent = any ? money(total) : '—';
      $('[data-o-weight]', out).textContent = grams ? wText(grams) + (people > 1 ? ' · ' + L.per.replace('{w}', wText(per)) : '') + ' · ' + cls : '—';
      $('[data-o-buy-row]', out).hidden = !buy; $('[data-o-buy]', out).textContent = money(buy);
      $('[data-o-rent-row]', out).hidden = !rent; $('[data-o-rent]', out).textContent = money(rent);
      $('[data-o-dep-row]', out).hidden = !dep; $('[data-o-dep]', out).textContent = money(dep);
      $('[data-o-ship-row]', out).hidden = !buy || !d.p; $('[data-o-ship]', out).textContent = ship ? money(ship) : L.free;
      $('[data-o-ret-row]', out).hidden = !ret; $('[data-o-ret]', out).textContent = ret ? fDate(ret) : '';
      var warn = [];
      if (!any) warn.push(L.empty);
      if (anyRent && !d.r) warn.push(L.rentShip);
      if (dateEl.value && closed(dateEl.value)) warn.push(L.closed);
      if (ret && closed(ret)) warn.push(L.ret);
      var w = $('[data-o-warn]', out); w.textContent = warn.join(' '); w.hidden = !warn.length;
      if (dockN) { var n = rows.reduce(function (s, r) { return s + r.q; }, 0); dockN.textContent = n; dockN.hidden = !n; }
    };
    if (howEl) howEl.addEventListener('change', function () { setMin(); run(); });
    oc.addEventListener('input', run); oc.addEventListener('change', run);
    setMin(); run();
    $$('[data-add-g]').forEach(function (b) { b.addEventListener('click', function () { addToCart(b.getAttribute('data-add-g'), 1, 'b0'); run(); location.hash = 'cart'; }); });
    $$('[data-kit]').forEach(function (b) {
      b.addEventListener('click', function () {
        var people = Math.max(1, +(($('[data-plan] [name="people"]') || {}).value) || 2);
        b.getAttribute('data-kit').split(',').forEach(function (id) { var p = byId[id]; if (!p) return; addToCart(id, p.r === 'tent' ? 1 : p.r === 'stove' ? 1 : people, 'r'); });
        run(); location.hash = 'cart';
      });
    });
  }

  // ── Lên danh sách đồ ──
  var pl = $('[data-plan]');
  var plan = [];
  if (pl) {
    var PL = JSON.parse(pl.getAttribute('data-l'));
    var listEl = $('[data-plan-list]', pl), warnEl = $('[data-plan-warn]', pl), sumEl = $('[data-plan-sum]', pl);
    var fit = function (p, trip) { return p.t.indexOf(trip) >= 0; };
    var role = function (r, trip) { return G.filter(function (p) { return p.r === r && fit(p, trip); }); };
    var lightest = function (a) { return a.slice().sort(function (x, y) { return (x.g || 1e9) - (y.g || 1e9) || x.v[0][1] - y.v[0][1]; })[0]; };
    var why = function (k, v) { return (PL.why[k] || '').replace('{v}', v); };
    var tText = function (f) { return SYS === 'imperial' ? Math.round(f) + U.f : Math.round((f - 32) * 5 / 9) + U.c; };
    var make = function () {
      var f = new FormData($('form', pl));
      var trip = f.get('trip') === 'back' ? 'back' : 'car';
      var nights = Math.max(1, Math.min(14, Math.round(+f.get('nights') || 1)));
      var people = Math.max(1, Math.min(8, Math.round(+f.get('people') || 1)));
      var low = +f.get('low'); if (isNaN(low)) low = SYS === 'imperial' ? 40 : 4;
      var lowF = SYS === 'imperial' ? low : low * 9 / 5 + 32;
      var out = [], warn = [];
      var add = function (p, q, note) { if (p && q > 0) out.push({ p: p, q: q, note: note || '' }); };
      // Lều: nhỏ nhất đủ chỗ; không lều nào đủ thì dùng lều lớn nhất × số cái.
      var tents = role('tent', trip).filter(function (p) { return p.cap; }).sort(function (a, b) { return a.cap - b.cap || a.g - b.g; });
      if (tents.length) {
        var t1 = tents.filter(function (p) { return p.cap >= people; })[0];
        if (t1) add(t1, 1, why('tent', t1.cap));
        else { var big = tents[tents.length - 1], k = Math.ceil(people / big.cap); add(big, k, why('tent', big.cap)); warn.push(PL.many.replace('{n}', k)); }
      }
      // Túi ngủ: nhiệt độ túi ≤ thấp nhất − 5 °F, chọn túi nhẹ nhất đạt.
      var bags = role('bag', trip).filter(function (p) { return p.f != null; });
      var okBags = bags.filter(function (p) { return p.f <= lowF - 5; });
      if (okBags.length) { var b1 = lightest(okBags); add(b1, people, why('bag', tText(b1.f))); }
      else if (bags.length) { var b2 = bags.slice().sort(function (a, b) { return a.f - b.f; })[0]; add(b2, people, why('bag', tText(b2.f))); warn.push(PL.warm); }
      // Tấm lót: R cần theo nhiệt độ (°F): ≥ 50 → 2, ≥ 32 → 3, ≥ 15 → 4, lạnh hơn → 5.
      var need = lowF >= 50 ? 2 : lowF >= 32 ? 3 : lowF >= 15 ? 4 : 5;
      var pads = role('pad', trip).filter(function (p) { return p.rv != null; });
      var okPads = pads.filter(function (p) { return p.rv >= need; });
      var pad = okPads.length ? lightest(okPads) : pads.slice().sort(function (a, b) { return b.rv - a.rv; })[0];
      if (pad) add(pad, people, why('pad', need));
      var per4 = Math.ceil(people / 4);
      add(lightest(role('stove', trip)), per4);
      add(lightest(role('fuel', trip)), Math.ceil(people * nights / 6));
      add(lightest(role('cook', trip)), per4);
      add(lightest(role('lamp', trip)), Math.ceil(people / 2));
      if (trip === 'back') {
        add(lightest(role('filter', trip)), Math.ceil(people / 2));
        var liters = 40 + 10 * Math.min(nights, 4);
        var packs = role('pack', trip).filter(function (p) { return p.l; }).sort(function (a, b) { return a.l - b.l; });
        var pk = packs.filter(function (p) { return p.l >= liters; })[0] || packs[packs.length - 1];
        if (pk) add(pk, people, why('pack', pk.l));
      } else {
        add(lightest(role('jug', trip)), 1);
        add(lightest(role('chair', trip)), people);
        add(lightest(role('cooler', trip)), Math.ceil(people / 4));
      }
      plan = out;
      listEl.innerHTML = '';
      var grams = 0, rentable = 0;
      out.forEach(function (x) {
        var li = document.createElement('li');
        var a = document.createElement('a'); a.href = '#g-' + x.p.id; a.textContent = x.q + ' × ' + x.p.n;
        li.appendChild(a);
        if (x.note) { var s = document.createElement('small'); s.textContent = x.note; li.appendChild(s); }
        listEl.appendChild(li);
        grams += x.p.g * x.q; if (x.p.rent) rentable++;
      });
      warnEl.textContent = warn.join(' '); warnEl.hidden = !warn.length;
      sumEl.textContent = grams ? wText(grams) + (people > 1 ? ' · ' + PL.per.replace('{w}', wText(grams / people)) : '') : '';
      if (nightsEl) nightsEl.value = nights;
    };
    pl.addEventListener('input', make); pl.addEventListener('change', make);
    make();
    var addAll = $('[data-plan-add]', pl);
    if (addAll) addAll.addEventListener('click', function () {
      plan.forEach(function (x) { addToCart(x.p.id, x.q, x.p.rent ? 'r' : 'b0'); });
      run(); location.hash = 'cart';
    });
  }

  // ── Album ──
  var homes = $('[data-homes]');
  if (homes) {
    var hm = $('[data-homes-more]'), extra = $$('.is-more', homes);
    extra.forEach(function (li) { li.hidden = true; });
    if (hm) { hm.hidden = false; hm.addEventListener('click', function () { extra.forEach(function (li) { li.hidden = false; }); hm.hidden = true; }); }
  }

  // ── Form đặt ──
  var form = $('[data-book]');
  if (!form) return;
  var cartBox = $('[data-b-cart]', form), cartText = $('[data-b-cart-text]', form), noCart = $('[data-b-nocart]', form);
  var cartStr = function () {
    if (!last || !last.n) return '';
    var OL = out ? JSON.parse(out.getAttribute('data-l')) : { rentN: '{n}' };
    return last.rows.map(function (r) { return r.q + ' × ' + r.p.n + (r.rent ? ' (' + OL.rentN.replace('{n}', last.nights) + ')' : r.v && r.v[0] ? ' (' + r.v[0] + ')' : ''); }).join('; ');
  };
  var fill = function () {
    var c = cartStr();
    cartText.textContent = c ? c + ' · ' + money(last.total) + (last.dep ? ' + ' + money(last.dep) : '') + (last.date ? ' · ' + fDate(last.date) : '') + (last.ret ? ' → ' + fDate(last.ret) : '') + (last.how ? ' · ' + last.how : '') : '';
    cartBox.hidden = !c; noCart.hidden = !!c;
  };
  var use = $('[data-use-order]');
  if (use) use.addEventListener('click', fill);
  fill();

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    fill();
    var has = last && last.n;
    return {
      name: get('name'), phone: get('phone'), product: cartStr() || '—', qty: has ? last.weight : '', date: has && last.date ? last.date : '',
      version: has ? last.how + (last.ret ? ' · ↩ ' + last.ret : '') : '', address: get('address'), price: has ? money(last.total) + (last.dep ? ' + ' + money(last.dep) : '') : '', note: get('note'),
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
    err.hidden = ok;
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
      var btn = $('[data-order-submit]', form);
      btn.disabled = true;
      fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () {
        btn.disabled = false;
        var f3 = box.querySelector('button[data-channel]');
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
