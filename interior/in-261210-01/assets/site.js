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

// Mẫu Thiết bị năng lượng mặt trời:
//   Cửa hàng: danh mục (một lựa chọn, đọc ?cat= trên địa chỉ), tìm không dấu, chỉ hàng có sẵn, sắp giá, "Xem thêm" (chưa lọc chỉ hiện data-show món).
//   Giá theo số lượng: đơn giá = giá × (100 − off)/100 của bậc lớn nhất có min ≤ số lượng (làm tròn 2 số lẻ).
//   Tính hệ thống: điện năm = kWh tháng × 12 (hoặc tiền điện ÷ giá điện × 12); kWp cần = điện năm × % bù ÷ sản lượng vùng; số tấm = làm tròn lên;
//     biến tần chuỗi / hybrid = ⌈W tấm ÷ W tối đa mỗi máy⌉, vi biến tần = 1 cái / tấm; ray = ⌈tấm ÷ số tấm mỗi bộ⌉; dây = 2 cuộn mỗi 16 tấm; giắc = ⌈tấm ÷ 10⌉.
//     Tiết kiệm năm = sản lượng × giá điện; hoàn vốn thiết bị = tiền thiết bị ÷ tiết kiệm năm.
//   Pin dự phòng: Wh/ngày = Σ W × giờ; cần = Wh × số ngày ÷ phần dùng được; đỉnh = Σ W; gợi ý trạm / bộ nhỏ nhất đủ cả hai, không có thì N × pin tường + hybrid;
//     tấm sạc lại trong một ngày = ⌈Wh/ngày ÷ (sản lượng vùng ÷ 365) ÷ W tấm⌉.
//   Giỏ hàng lưu theo khu vực (localStorage, có try/catch): giao thường (miễn phí từ mức) / xe tải khi có hàng cồng kềnh / nhận tại kho (0).
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var plain = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var STORE = body.getAttribute('data-store') || 'kp-solar';
  var load = function (k, d) { try { var v = JSON.parse(localStorage.getItem(STORE + k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  var save = function (k, v) { try { localStorage.setItem(STORE + k, JSON.stringify(v)); } catch (e) { /* trình duyệt chặn lưu: giỏ chỉ sống trong trang */ } };
  var locale = body.getAttribute('data-locale') || 'en-US';
  var cur = body.getAttribute('data-currency') || 'USD';
  var round2 = function (v) { return Math.round(v * 100) / 100; };
  var f2 = new Intl.NumberFormat(locale, { style: 'currency', currency: cur });
  var f0 = new Intl.NumberFormat(locale, { style: 'currency', currency: cur, maximumFractionDigits: 0 });
  var money = function (v) { return (Math.round(v) === v ? f0 : f2).format(v); };
  var num = function (v, d) { return new Intl.NumberFormat(locale, { maximumFractionDigits: d || 0, minimumFractionDigits: d || 0 }).format(v); };
  window.kpSolar = { unit: unit };
  function unit(base, tiers, qty) {
    var off = 0;
    (tiers || []).forEach(function (t) { if (qty >= +t.min && +t.off > off) off = +t.off; });
    return off ? round2(base * (100 - off) / 100) : base;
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

  // ── Cửa hàng ──
  var grid = $('[data-grid]');
  if (grid) {
    var cards = $$('.card', grid), show = +grid.getAttribute('data-show') || 12;
    var st = { cat: new URLSearchParams(location.search).get('cat') || '', q: '', stock: false, sort: '', all: false };
    var catBtns = $$('[data-cats] button');
    if (!catBtns.some(function (b) { return b.getAttribute('data-cat') === st.cat; })) st.cat = '';
    var more = $('[data-more]'), empty = $('[data-empty]');
    var apply = function () {
      catBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-cat') === st.cat ? 'true' : 'false'); });
      var list = cards.slice();
      if (st.sort) list.sort(function (a, b) { var d = a.getAttribute('data-price') - b.getAttribute('data-price'); return st.sort === 'asc' ? d : -d; });
      var filtered = !!(st.cat || st.q || st.stock), n = 0;
      list.forEach(function (c) {
        var ok = (!st.cat || c.getAttribute('data-cat') === st.cat) && (!st.stock || c.getAttribute('data-stock') === 'in') && (!st.q || c.getAttribute('data-name').indexOf(st.q) >= 0);
        if (ok) n++;
        c.hidden = !ok || (!filtered && !st.all && n > show);
        grid.appendChild(c);
      });
      empty.hidden = n > 0;
      if (more) more.parentNode.hidden = filtered || st.all || n <= show;
    };
    $('[data-cats]').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      st.cat = b.getAttribute('data-cat');
      var u = new URL(location.href); if (st.cat) u.searchParams.set('cat', st.cat); else u.searchParams.delete('cat');
      history.replaceState(null, '', u);
      apply();
    });
    $('[data-search]').addEventListener('input', function (e) { st.q = plain(e.target.value.trim()); apply(); });
    $('[data-instock]').addEventListener('change', function (e) { st.stock = e.target.checked; apply(); });
    $('[data-sort]').addEventListener('change', function (e) { st.sort = e.target.value; apply(); });
    if (more) more.addEventListener('click', function () { st.all = true; apply(); });
    apply();
  }

  // ── Giỏ hàng ──
  var dlg = $('[data-cart]');
  var items = load('-cart', []);
  if (!Array.isArray(items)) items = [];
  var list = $('[data-cart-list]', dlg), cartBody = $('[data-cart-body]', dlg), emptyMsg = $('[data-cart-empty]', dlg);
  var form = $('[data-checkout]', dlg), CL = JSON.parse(form.getAttribute('data-l'));
  var fee = +dlg.getAttribute('data-fee') || 0, free = dlg.getAttribute('data-free') === '' ? null : +dlg.getAttribute('data-free'), freight = +dlg.getAttribute('data-freight') || 0;
  var how = function () { var x = form.querySelector('input[name="how"]:checked'); return x ? x.value : 'ship'; };
  var totals = function () {
    var sub = 0, full = 0, qty = 0, big = false;
    items.forEach(function (x) { var u = unit(x.base, x.tiers, x.qty); sub += u * x.qty; full += x.base * x.qty; qty += x.qty; if (x.freight) big = true; });
    sub = round2(sub);
    var pickup = how() === 'pickup';
    var ship = !items.length || pickup ? 0 : big ? freight : free != null && sub >= free ? 0 : fee;
    return { sub: sub, off: round2(full - sub), ship: ship, total: round2(sub + ship), qty: qty, big: big, pickup: pickup };
  };
  var paint = function () {
    var tt = totals();
    $$('[data-cart-count]').forEach(function (b) { b.textContent = tt.qty; b.hidden = !tt.qty; });
    emptyMsg.hidden = items.length > 0; cartBody.hidden = !items.length;
    list.innerHTML = items.map(function (x, i) {
      var u = unit(x.base, x.tiers, x.qty);
      return '<li>' + (x.img ? '<img src="' + esc(x.img) + '" alt="" width="64" height="48">' : '<span class="ci-art" aria-hidden="true"></span>')
        + '<div class="ci"><a href="' + esc(x.href || '#') + '"><b>' + esc(x.name) + '</b></a>' + (x.v ? '<small>' + esc(x.v) + '</small>' : '')
        + '<span>' + esc(money(u)) + (u < x.base ? ' <s>' + esc(money(x.base)) + '</s>' : '') + '</span></div>'
        + '<div class="cq"><button type="button" data-i="' + i + '" data-d="-1" aria-label="−">−</button><input type="number" min="1" max="999" value="' + x.qty + '" data-i="' + i + '" inputmode="numeric" aria-label="#"><button type="button" data-i="' + i + '" data-d="1" aria-label="+">+</button></div>'
        + '<button type="button" class="cx" data-rm="' + i + '" aria-label="' + esc(CL.remove) + '">✕</button></li>';
    }).join('');
    $('[data-s-sub]', dlg).textContent = money(tt.sub);
    $('[data-s-off-row]', dlg).hidden = !tt.off;
    $('[data-s-off]', dlg).textContent = '−' + money(tt.off);
    var shipEl = $('[data-s-ship]', dlg);
    $('[data-s-ship-l]', dlg).textContent = tt.pickup ? CL.pickupL : tt.big ? CL.freightL : shipEl.closest('div').querySelector('dt').getAttribute('data-def') || $('[data-s-ship-l]', dlg).getAttribute('data-def');
    shipEl.textContent = tt.ship ? money(tt.ship) : shipEl.getAttribute('data-free-label');
    $('[data-s-total]', dlg).textContent = money(tt.total);
    var fb = $('[data-freebar]', dlg);
    fb.hidden = !(free != null && fee && !tt.big && !tt.pickup);
    if (!fb.hidden) {
      var left = free - tt.sub;
      $('[data-freebar-text]', fb).textContent = left > 0 ? dlg.getAttribute('data-free-tpl').replace('{n}', money(round2(left))) : dlg.getAttribute('data-free-ok');
      $('[data-freebar-fill]', fb).style.width = Math.min(100, Math.round(tt.sub / free * 100)) + '%';
    }
    var addr = $('[data-addr]', form); if (addr) addr.hidden = tt.pickup;
    return tt;
  };
  var shipL = $('[data-s-ship-l]', dlg); shipL.setAttribute('data-def', shipL.textContent);
  var store = function () { save('-cart', items); paint(); };
  var addItem = function (it) {
    var ex = items.filter(function (x) { return x.key === it.key; })[0];
    if (ex) ex.qty = Math.min(999, ex.qty + it.qty); else items.push(it);
    store();
  };
  window.kpSolar.add = addItem;
  list.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-rm')) items.splice(+b.getAttribute('data-rm'), 1);
    else if (b.hasAttribute('data-d')) { var x = items[+b.getAttribute('data-i')]; x.qty = Math.max(1, Math.min(999, x.qty + +b.getAttribute('data-d'))); }
    store();
  });
  list.addEventListener('change', function (e) {
    var inp = e.target.closest('input[data-i]'); if (!inp) return;
    items[+inp.getAttribute('data-i')].qty = Math.max(1, Math.min(999, Math.floor(+inp.value) || 1)); store();
  });
  form.addEventListener('change', function (e) { if (e.target.name === 'how') paint(); });
  var openCart = function () { paint(); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); };
  document.addEventListener('click', function (e) { if (e.target.closest('[data-cart-open]')) { e.preventDefault(); openCart(); } });
  $('[data-cart-close]', dlg).addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  window.addEventListener('storage', function (e) { if (e.key === STORE + '-cart') { items = load('-cart', []); paint(); } });
  window.kpSolar.totals = paint;
  paint();

  // ── Trang sản phẩm ──
  var pdp = $('[data-product]');
  if (pdp) {
    var tiers = JSON.parse(pdp.getAttribute('data-tiers') || '[]');
    var q = $('[data-qty] input', pdp);
    var picked = function () { return pdp.querySelector('input[name="var"]:checked'); };
    var getBase = function () { var s = picked(); return s ? +s.getAttribute('data-price') : +pdp.getAttribute('data-price'); };
    var sync = function () {
      var n = Math.max(1, Math.min(999, Math.floor(+q.value) || 1)), b = getBase(), u = unit(b, tiers, n);
      $('[data-pdp-unit]', pdp).textContent = money(u);
      $('[data-line-total]', pdp).textContent = money(round2(u * n));
      var sv = $('[data-line-save]', pdp); sv.textContent = u < b ? '(−' + money(round2((b - u) * n)) + ')' : '';
      $$('[data-tier-price]', pdp).forEach(function (el) {
        var min = +el.getAttribute('data-tier-price'), t = tiers.filter(function (x) { return +x.min === min; })[0];
        el.textContent = money(t ? round2(b * (100 - t.off) / 100) : b);
      });
      var on = 0; tiers.forEach(function (t) { if (n >= +t.min) on = +t.min; });
      $$('tr[data-tier]', pdp).forEach(function (r) { r.classList.toggle('is-on', +r.getAttribute('data-tier') === on); });
    };
    pdp.addEventListener('change', sync); q.addEventListener('input', sync);
    $$('[data-qty] button', pdp).forEach(function (b) { b.addEventListener('click', function () { q.value = Math.max(1, Math.min(999, (+q.value || 1) + +b.getAttribute('data-d'))); sync(); }); });
    $('[data-add]', pdp).addEventListener('click', function () {
      var s = picked(), n = Math.max(1, Math.min(999, Math.floor(+q.value) || 1));
      addItem({ key: pdp.getAttribute('data-id') + '|' + (s ? s.value : ''), id: pdp.getAttribute('data-id'), name: pdp.getAttribute('data-name'), v: s ? s.value : '', base: getBase(), tiers: tiers, qty: n, img: pdp.getAttribute('data-img'), href: pdp.getAttribute('data-href'), freight: pdp.getAttribute('data-freight') === '1' });
      $('[data-added]', pdp).hidden = false;
    });
    sync();
  }

  // ── Tính hệ thống ──
  var sz = $('[data-sizer]');
  if (sz) {
    var D = JSON.parse(sz.getAttribute('data-d')), SL = JSON.parse(sz.getAttribute('data-l'));
    var parts = [];
    var line = function (p, qty, variant) {
      if (!p || qty <= 0) return null;
      var b = variant ? p.vp : p.p;
      return { p: p, qty: qty, v: variant ? p.v : '', base: b, u: unit(b, p.tiers, qty) };
    };
    var calc = function () {
      var f = sz.elements;
      var rate = Math.max(0.01, +f.rate.value || 0.17);
      var by = (sz.querySelector('input[name="by"]:checked') || {}).value || 'kwh';
      $$('[data-by]', sz).forEach(function (el) { el.hidden = el.getAttribute('data-by') !== by; });
      var monthly = by === 'bill' ? (+f.bill.value || 0) / rate : +f.use.value || 0;
      var annual = Math.max(0, monthly * 12), yld = +f.zone.value || 1400, target = +f.target.value || 100;
      $('[data-target-out]', sz).textContent = target + ' %';
      var panel = D.panels[+f.panel.value] || D.panels[0];
      var n = Math.max(1, Math.ceil(annual * target / 100 / yld * 1000 / panel.w));
      var kw = n * panel.w / 1000, prod = kw * yld;
      var kind = (sz.querySelector('input[name="inv"]:checked') || {}).value;
      var inv = D.inv[kind];
      var invQty = !inv ? 0 : kind === 'micro' ? n : Math.ceil(n * panel.w / (inv.dc || 7600));
      var bat = f.bat ? +f.bat.value : 0;
      parts = [line(panel, n), line(inv, invQty), line(D.rails, D.rails ? Math.ceil(n / (D.rails.per || 4)) : 0), line(D.wire, D.wire ? 2 * Math.ceil(n / 16) : 0, true), line(D.mc4, D.mc4 ? Math.ceil(n / 10) : 0), line(D.battery, bat)].filter(Boolean);
      var cost = round2(parts.reduce(function (s, x) { return s + x.u * x.qty; }, 0));
      var save1 = prod * rate;
      $('[data-o-kw]', sz).textContent = SL.kw.replace('{n}', num(kw, 2));
      $('[data-o-panels]', sz).textContent = SL.panelsN.replace('{n}', n);
      $('[data-o-area]', sz).textContent = D.metric ? num(n * panel.a * 0.0929, 0) + ' m²' : num(n * panel.a, 0) + ' sq ft';
      $('[data-o-prod]', sz).textContent = num(prod, 0) + ' kWh';
      $('[data-o-save]', sz).textContent = money(Math.round(save1));
      $('[data-o-pay]', sz).textContent = save1 > 0 ? SL.years.replace('{n}', num(cost / save1, 1)) : SL.never;
      $('[data-o-covers]', sz).textContent = annual > 0 ? SL.covers.replace('{p}', Math.round(prod / annual * 100)) : '';
      $('[data-o-parts]', sz).innerHTML = parts.map(function (x) {
        return '<li><span>' + x.qty + ' × <a href="' + esc(x.p.href) + '">' + esc(x.p.n) + '</a>' + (x.v ? ' <small>' + esc(x.v) + '</small>' : '') + '</span><b>' + esc(money(round2(x.u * x.qty))) + '</b></li>';
      }).join('');
      $('[data-o-cost]', sz).textContent = money(cost);
      sz.setAttribute('data-n', n); sz.setAttribute('data-cost', cost);
      $('[data-sizer-added]', sz).hidden = true;
    };
    sz.addEventListener('input', calc); sz.addEventListener('change', calc);
    $('[data-sizer-add]', sz).addEventListener('click', function () {
      parts.forEach(function (x) { addItem({ key: x.p.id + '|' + x.v, id: x.p.id, name: x.p.n, v: x.v, base: x.base, tiers: x.p.tiers, qty: x.qty, img: x.p.img || '', href: x.p.href, freight: !!x.p.fr }); });
      $('[data-sizer-added]', sz).hidden = false;
    });
    calc();
  }

  // ── Pin dự phòng ──
  var bk = $('[data-backup]');
  if (bk) {
    var BD = JSON.parse(bk.getAttribute('data-d')), BL = JSON.parse(bk.getAttribute('data-l'));
    var chosen = null;
    var bcalc = function () {
      var wh = 0, peak = 0;
      $$('input[name="on"]', bk).forEach(function (c) {
        var id = c.value, w = Math.max(0, +bk.querySelector('[name="w-' + id + '"]').value || 0), h = Math.max(0, Math.min(24, +bk.querySelector('[name="h-' + id + '"]').value || 0));
        c.closest('tr').classList.toggle('is-off', !c.checked);
        if (!c.checked) return;
        wh += w * h; peak += w;
      });
      var days = +((bk.querySelector('input[name="days"]:checked') || {}).value || 1);
      var need = Math.ceil(wh * days / BD.usable);
      $('[data-b-day]', bk).textContent = BL.wh.replace('{n}', num(wh, 0));
      $('[data-b-peak]', bk).textContent = num(peak, 0) + ' W';
      $('[data-b-need]', bk).textContent = BL.wh.replace('{n}', num(need, 0));
      var p = BD.packs.filter(function (x) { return x.cap >= need && x.out >= peak; })[0];
      var box = $('[data-b-pick]', bk);
      chosen = null;
      if (!wh) box.innerHTML = '';
      else if (p) {
        chosen = { key: p.id + '|' + p.v, id: p.id, name: p.n, v: p.v, base: p.p, tiers: p.tiers, qty: 1, img: p.img || '', href: p.href, freight: !!p.fr };
        box.innerHTML = '<p class="kicker">' + esc(BL.pick) + '</p><p class="pick-name"><a href="' + esc(p.href) + '">' + esc(p.n) + '</a></p><p class="pick-meta">' + esc(num(p.cap, 0)) + ' Wh · ' + esc(num(p.out, 0)) + ' W · <b>' + esc(money(p.p)) + '</b></p>'
          + '<p class="pick-act"><button type="button" class="btn btn--accent" data-b-add>' + esc(BL.add) + '</button> <a class="btn btn--line" href="' + esc(p.href) + '">' + esc(BL.view) + '</a></p>';
      } else if (BD.wall) {
        var nW = Math.max(1, Math.ceil(need / BD.wall.cap));
        box.innerHTML = '<p class="kicker">' + esc(BL.pick) + '</p><p class="pick-name">' + esc(BL.none.replace('{n}', nW).replace('{battery}', BD.wall.n).replace('{inverter}', BD.hyb ? BD.hyb.n : '')) + '</p>'
          + '<p class="pick-act"><a class="btn btn--line" href="' + esc(BD.wall.href) + '">' + esc(BL.view) + '</a></p>';
      }
      var pn = $('[data-b-panels]', bk);
      pn.textContent = wh && BD.panel ? BL.panels.replace('{n}', Math.max(1, Math.ceil(wh / BD.sun / BD.panel.w))).replace('{panel}', BD.panel.n) : '';
      $('[data-b-added]', bk).hidden = true;
      bk.setAttribute('data-need', need); bk.setAttribute('data-peak', peak); bk.setAttribute('data-pick', p ? p.id : '');
    };
    bk.addEventListener('input', bcalc); bk.addEventListener('change', bcalc);
    bk.addEventListener('click', function (e) { if (e.target.closest('[data-b-add]') && chosen) { addItem(chosen); $('[data-b-added]', bk).hidden = false; } });
    bcalc();
  }

  // ── Đặt hàng ──
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var tt = totals();
    return {
      name: get('name'), phone: get('phone'), address: tt.pickup ? CL.pickupL : get('address'), note: get('note'),
      product: items.map(function (x) { return x.qty + ' × ' + x.name + (x.v ? ' (' + x.v + ')' : '') + ' @ ' + money(unit(x.base, x.tiers, x.qty)); }).join('; '),
      qty: String(tt.qty), price: money(tt.total) + ' (' + money(tt.sub) + (tt.ship ? ' + ' + money(tt.ship) : '') + ')',
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function (o) {
    var ok = true, tt = totals();
    ['name', 'phone', 'address'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]');
      var bad = k === 'phone' ? o.phone.replace(/\D/g, '').length < 7 : k === 'address' ? !tt.pickup && !o.address : !o.name;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    err.hidden = ok;
    if (!ok) form.querySelector('[aria-invalid="true"]').focus();
    return ok;
  };
  var gform = form.getAttribute('data-gform');
  var gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null;
  var t0f = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = order();
    if (o.website || Date.now() - t0f < 2500) return;
    if (!channel && !valid(o)) return;
    var msg = text(o), box = $('[data-done]', form);
    var done = function () { $('.order-fields', form).hidden = true; box.hidden = false; box.focus(); $$('button[data-channel]', box).forEach(function (x) { x.setAttribute('data-msg', msg); }); };
    if (!channel) {
      if (!gform) { done(); return; }
      var data = new URLSearchParams();
      Object.keys(gmap).forEach(function (k) { data.append(gmap[k], o[k] || ''); });
      var btn = $('[data-submit]', form); btn.disabled = true;
      fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(function () { done(); items = []; store(); }, function () {
        btn.disabled = false;
        var f = box.querySelector('button[data-channel]');
        if (f) send(f.getAttribute('data-channel'), f.getAttribute('data-href'), msg, $('.form-msg', form), o.product);
      });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.product);
  });
  $('[data-edit]', form).addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
