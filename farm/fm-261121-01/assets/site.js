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

// Mẫu Đặc sản vùng miền: thanh trên đổi nền khi cuộn; ô vùng bấm là lọc kệ; lọc kệ theo vùng / vị / không chứa (hạt, sữa, gluten) / mẻ mới (tháng này);
// giỏ hàng (cùng công thức basketTotal trong render.mjs): tạm tính, giảm theo số món (bậc cao nhất đạt được), hộp quà, phí ship = giá cơ bản +
// mỗi lb (Mỹ) hoặc kg (nơi khác) thêm sau đơn vị đầu, miễn khi sau giảm đủ mức; ngày gửi = hôm nay (+1 nếu qua giờ chốt) bỏ qua ngày nghỉ,
// ngày tới = ngày gửi + days; cảnh báo món dễ chảy gửi thường trong tháng nóng; gợi ý thêm món để lên bậc giảm / để miễn ship.
// "Thêm vào giỏ" ở thẻ cộng 1; "Đặt với giỏ này" đưa giỏ vào form; form gửi Google Form hoặc tin nhắn soạn sẵn. Thử: ?today=YYYY-MM-DD&now=HH:MM.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = body.getAttribute('data-lang') || 'en';
  var cur = body.getAttribute('data-currency');
  var loc = body.getAttribute('data-locale') || lang;
  var money = function (v) { v = Math.round((v || 0) * 100) / 100; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, maximumFractionDigits: v % 1 ? 2 : 0, minimumFractionDigits: v % 1 ? 2 : 0 }).format(v); };
  var num = function (v) { return new Intl.NumberFormat(loc, { maximumFractionDigits: 1 }).format(v); };
  var UNIT = body.getAttribute('data-unit') || 'oz';
  var U = JSON.parse(body.getAttribute('data-units') || '{}');
  var O = JSON.parse(body.getAttribute('data-order') || '{}');
  var F = [];
  try { F = JSON.parse(($('#pt-data') || {}).textContent || '[]'); } catch (e) { F = []; }
  var byId = {}; F.forEach(function (p) { byId[p.id] = p; });
  var tz = body.getAttribute('data-tz') || 'America/New_York';
  var qs = new URLSearchParams(location.search);
  var parts = {};
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { parts[x.type] = x.value; }); } catch (e) { var d0 = new Date(); parts = { year: d0.getFullYear(), month: ('0' + (d0.getMonth() + 1)).slice(-2), day: ('0' + d0.getDate()).slice(-2) }; }
  var today = /^\d{4}-\d{2}-\d{2}$/.test(qs.get('today') || '') ? qs.get('today') : parts.year + '-' + parts.month + '-' + parts.day;
  var month = +today.slice(5, 7);
  var nowMin = /^\d{1,2}:\d{2}$/.test(qs.get('now') || '') ? +qs.get('now').split(':')[0] * 60 + +qs.get('now').split(':')[1] : (+parts.hour || 0) * 60 + (+parts.minute || 0);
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

  // ── Mẻ mới: tháng này nằm trong months của món ──
  F.forEach(function (p) { if (p.m.indexOf(month) >= 0) { var b = $('[data-pt="' + p.id + '"] [data-fresh]'); if (b) b.hidden = false; } });

  // ── Lọc kệ: vùng (một), vị (một), không chứa (nhiều), mẻ mới ──
  var filt = $('[data-filters]'), cards = $$('[data-cards] > li'), count = $('[data-count]');
  var st = { r: '', t: '', a: [], n: false };
  var apply = function () {
    var n = 0;
    cards.forEach(function (li) {
      var p = byId[li.getAttribute('data-pt')]; if (!p) return;
      var ok = (!st.r || p.r === st.r) && (!st.t || p.t.indexOf(st.t) >= 0) && (!st.n || p.m.indexOf(month) >= 0) &&
        st.a.every(function (x) { return p.a.indexOf(x) < 0 && !(x === 'nuts' && p.a.indexOf('peanuts') >= 0); });
      li.hidden = !ok; if (ok) n++;
    });
    var em = $('[data-cards-empty]'); if (em) em.hidden = n > 0;
    if (count) count.textContent = count.getAttribute('data-tpl').replace('{n}', n).replace('{total}', cards.length);
    if (filt) {
      $$('[data-group="r"] [data-v]', filt).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === st.r)); });
      $$('[data-group="t"] [data-v]', filt).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-v') === st.t)); });
      $$('[data-group="a"] [data-v]', filt).forEach(function (b) { b.setAttribute('aria-pressed', String(st.a.indexOf(b.getAttribute('data-v')) >= 0)); });
      var nb = $('[data-new]', filt); if (nb) nb.setAttribute('aria-pressed', String(st.n));
    }
  };
  if (filt) filt.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    var g = b.parentNode.getAttribute('data-group'), v = b.getAttribute('data-v');
    if (b.hasAttribute('data-new')) st.n = !st.n;
    else if (g === 'r') st.r = v;
    else if (g === 't') st.t = st.t === v ? '' : v;
    else if (g === 'a') { var i = st.a.indexOf(v); if (i >= 0) st.a.splice(i, 1); else st.a.push(v); }
    apply();
  });
  $$('[data-go-region]').forEach(function (a) { a.addEventListener('click', function () { st = { r: a.getAttribute('data-go-region'), t: '', a: [], n: false }; apply(); }); });
  var reset = $('[data-reset]'); if (reset) reset.addEventListener('click', function () { st = { r: '', t: '', a: [], n: false }; apply(); });
  apply();

  // ── Giỏ hàng ──
  var oc = $('[data-calc]'), out = $('[data-out]');
  var last = null;
  var giftEl = oc ? $('[data-gift]', oc) : null;
  if (oc && out) {
    var L = JSON.parse(out.getAttribute('data-l'));
    var cut = O.cutoff ? +O.cutoff.split(':')[0] * 60 + +O.cutoff.split(':')[1] : 0;
    var closed = function (iso) { return (O.closed || []).indexOf(dow(iso)) >= 0; };
    var how = function () { var r = $('[name="how"]:checked', oc); return (O.delivery || []).filter(function (x) { return r && x.id === r.value; })[0] || (O.delivery || [])[0] || { p: 0, per: 0, n: '', days: [], free: 0, cold: false }; };
    // Ngày gửi: hôm nay, +1 nếu đã qua giờ chốt, rồi bỏ qua ngày nghỉ.
    var shipDay = function () { var d = addDays(today, cut && nowMin >= cut ? 1 : 0); for (var i = 0; i < 7 && closed(d); i++) d = addDays(d, 1); return d; };
    var clamp = function (inp) { return Math.max(0, Math.min(+inp.max || 24, Math.round(+inp.value || 0))); };
    $$('.qty', oc).forEach(function (q) {
      var inp = $('input', q);
      $$('button', q).forEach(function (b) { b.addEventListener('click', function () { inp.value = Math.max(0, Math.min(+inp.max || 24, clamp(inp) + +b.getAttribute('data-d'))); run(); }); });
    });
    var run = function () {
      var rows = [];
      F.forEach(function (p) {
        var inp = oc.querySelector('[name="q-' + p.id + '"]'); if (!inp) return;
        var q = clamp(inp); if (!q) return;
        var vs = oc.querySelector('[name="v-' + p.id + '"]'), v = p.v[vs ? +vs.value : 0] || p.v[0];
        rows.push({ p: p, v: v, qty: q, price: v[1], grams: v[2], heat: p.h });
      });
      var d = how(), sd = shipDay();
      var hot = (O.hot || []).indexOf(+sd.slice(5, 7)) >= 0;
      var items = rows.reduce(function (s, r) { return s + r.qty; }, 0);
      var sub = Math.round(rows.reduce(function (s, r) { return s + r.price * r.qty; }, 0) * 100) / 100;
      var tier = (O.tiers || []).filter(function (x) { return items >= x.min; }).sort(function (a, b) { return b.min - a.min; })[0];
      var off = tier ? Math.round(sub * tier.off) / 100 : 0;
      var grams = rows.reduce(function (s, r) { return s + r.grams * r.qty; }, 0);
      var w = UNIT === 'oz' ? grams / 1000 * 2.20462 : grams / 1000;
      var after = sub - off;
      var ship = !items ? 0 : d.free && after >= d.free ? 0 : Math.round((d.p + d.per * Math.max(0, Math.ceil(w) - 1)) * 100) / 100;
      var gift = items && giftEl && giftEl.checked ? O.gift : 0;
      var total = Math.round((after + gift + ship) * 100) / 100;
      var next = (O.tiers || []).filter(function (x) { return items < x.min; }).sort(function (a, b) { return a.min - b.min; })[0];
      var toFree = items && d.free && after < d.free ? Math.round((d.free - after) * 100) / 100 : 0;
      var melt = hot && !d.cold && rows.some(function (r) { return r.heat; });
      var wTxt = items ? num(Math.round(w * 10) / 10) + ' ' + (UNIT === 'oz' ? U.lb : U.kg) : '';
      last = { rows: rows, items: items, sub: sub, off: off, gift: gift, ship: ship, total: total, how: d.n, date: sd, w: wTxt };
      $('[data-o-total]', out).textContent = items ? money(total) : '—';
      $('[data-o-items]', out).textContent = items ? (items === 1 ? L.one : L.items.replace('{n}', items)) : '—';
      $('[data-o-sub]', out).textContent = items ? money(sub) : '—';
      $('[data-o-off-row]', out).hidden = !off;
      if (off) { $('[data-o-off-l]', out).textContent = $('[data-o-off-l]', out).getAttribute('data-base') + ' (−' + tier.off + '%)'; $('[data-o-off]', out).textContent = '−' + money(off); }
      $('[data-o-gift-row]', out).hidden = !gift; $('[data-o-gift]', out).textContent = gift ? money(gift) : '';
      $('[data-o-ship]', out).textContent = !items ? '—' : ship ? money(ship) : L.free;
      $('[data-o-w]', out).textContent = wTxt ? '· ' + wTxt : '';
      var nudge = [];
      if (items && next) nudge.push(L.toTier.replace('{n}', next.min - items).replace('{off}', next.off));
      if (toFree) nudge.push(L.toFree.replace('{price}', money(toFree)));
      var ne = $('[data-o-nudge]', out); ne.textContent = nudge.join(' '); ne.hidden = !nudge.length;
      var we = $('[data-o-when]', out);
      if (items && d.days && d.days.length) {
        we.textContent = d.days[0] === 0 && !d.p ? L.pickup.replace('{date}', fDate(sd)) : L.ships.replace('{date}', fDate(sd)) + ' ' + (d.days[1] && d.days[1] !== d.days[0] ? L.arrives.replace('{a}', fDate(addDays(sd, d.days[0]))).replace('{b}', fDate(addDays(sd, d.days[1]))) : L.arrivesOn.replace('{date}', fDate(addDays(sd, d.days[0]))));
        we.hidden = false;
      } else we.hidden = true;
      var warn = [];
      if (!items) warn.push(L.empty);
      else if (O.min && sub < O.min) warn.push(L.min);
      if (melt) warn.push(L.melt);
      var wr = $('[data-o-warn]', out); wr.textContent = warn.join(' '); wr.hidden = !warn.length;
      $$('.ol-row', oc).forEach(function (li) { li.classList.toggle('has', rows.some(function (r) { return r.p.id === li.getAttribute('data-row'); })); });
      $$('[data-tier]', oc).forEach(function (s) { s.classList.toggle('on', items >= +s.getAttribute('data-tier')); });
      $$('[data-cart-n]').forEach(function (b) { b.textContent = items; b.hidden = !items; });
      var dn = $('[data-dock-n]'); if (dn) dn.textContent = items ? '· ' + items : '';
    };
    oc.addEventListener('input', run); oc.addEventListener('change', run);
    run();
    $$('[data-add]').forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = oc.querySelector('[name="q-' + b.getAttribute('data-add') + '"]'); if (!inp) return;
        inp.value = Math.min(+inp.max || 24, clamp(inp) + 1); run();
        location.hash = 'basket';
      });
    });
  }

  // ── Album ──
  var homes = $('[data-homes]');
  if (homes) {
    var hm = $('[data-homes-more]'), extra = $$('.is-more', homes);
    extra.forEach(function (li) { li.hidden = true; });
    if (hm) { hm.hidden = false; hm.addEventListener('click', function () { extra.forEach(function (li) { li.hidden = false; }); hm.hidden = true; }); }
  }

  // ── Form đặt hàng ──
  var form = $('[data-book]');
  if (!form) return;
  var cartBox = $('[data-b-cart]', form), cartText = $('[data-b-cart-text]', form), noCart = $('[data-b-nocart]', form), giftMsg = $('[data-gift-msg]', form);
  var cart = function () {
    if (!last || !last.items) return '';
    return last.rows.map(function (r) { return r.qty + ' × ' + r.p.n + (r.v[0] ? ' (' + r.v[0] + ')' : ''); }).join('; ');
  };
  var fill = function () {
    var c = cart();
    cartText.textContent = c ? c + ' · ' + money(last.total) + (last.how ? ' · ' + last.how : '') + (last.gift ? ' · 🎁' : '') : '';
    cartBox.hidden = !c; noCart.hidden = !!c;
    if (giftMsg) giftMsg.hidden = !(last && last.gift);
  };
  var use = $('[data-use]');
  if (use) use.addEventListener('click', fill);
  if (giftEl) giftEl.addEventListener('change', fill);
  fill();

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    fill();
    var has = last && last.items;
    var gm = has && last.gift ? get('giftmsg') : '';
    return {
      name: get('name'), phone: get('phone'), product: cart() || '—', qty: has ? last.items + (last.w ? ' · ' + last.w : '') : '', date: has && last.date ? last.date : '',
      version: has ? last.how + (last.gift ? ' + gift box' : '') : '', address: get('address'), price: has ? money(last.total) : '', note: [gm ? '“' + gm + '”' : '', get('note')].filter(Boolean).join(' · '),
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
