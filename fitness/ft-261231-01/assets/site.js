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

// Mẫu Tiệm đồ câu cá: thanh trên đổi nền khi cuộn; bản tin câu cá chỉ hiện khi ngày trên bảng đúng hôm nay (theo múi giờ của tiệm);
// lọc thẻ theo nhóm / loài cá; giỏ hàng (biến thể × số lượng + dịch vụ cuộn dây, phí giao miễn khi đủ mức, thuế, mồi sống chỉ nhận tại tiệm);
// tính cuộn dây (sức chứa × (đường kính cũ ÷ mới)²); thuê thuyền (rẻ nhất giữa giờ / nửa ngày / cả ngày, cọc);
// form gửi Google Form hoặc tin nhắn soạn sẵn. Thử: ?today=YYYY-MM-DD.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = body.getAttribute('data-lang') || 'en';
  var cur = body.getAttribute('data-currency');
  var loc = body.getAttribute('data-locale') || lang;
  var money = function (v) { v = Math.round((v || 0) * 100) / 100; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, maximumFractionDigits: v % 1 ? 2 : 0, minimumFractionDigits: v % 1 ? 2 : 0 }).format(v); };
  var num = function (v) { return new Intl.NumberFormat(loc, { maximumFractionDigits: 0 }).format(v); };
  var O = JSON.parse(body.getAttribute('data-order') || '{}');
  var F = [];
  try { F = JSON.parse(($('#fl-data') || {}).textContent || '[]'); } catch (e) { F = []; }
  var byId = {}; F.forEach(function (p) { byId[p.id] = p; });
  var tz = body.getAttribute('data-tz') || 'America/New_York';
  var qs = new URLSearchParams(location.search);
  var parts = {};
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { parts[x.type] = x.value; }); } catch (e) { var d0 = new Date(); parts = { year: d0.getFullYear(), month: ('0' + (d0.getMonth() + 1)).slice(-2), day: ('0' + d0.getDate()).slice(-2) }; }
  var today = /^\d{4}-\d{2}-\d{2}$/.test(qs.get('today') || '') ? qs.get('today') : parts.year + '-' + parts.month + '-' + parts.day;
  var dow = function (iso) { return new Date(iso + 'T00:00:00Z').getUTCDay(); };
  var addDays = function (iso, n) { var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  var fDate = function (iso) { return new Intl.DateTimeFormat(lang, { timeZone: 'UTC', day: 'numeric', month: 'short' }).format(new Date(iso + 'T00:00:00Z')); };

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

  // ── Bản tin câu cá: ngày cũ thì ẩn ──
  var board = $('[data-board]');
  if (board) {
    if (board.getAttribute('data-board') === 'auto') $('[data-board-date]', board).textContent = new Intl.DateTimeFormat(loc, { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric' }).format(new Date(today + 'T00:00:00Z'));
    else if (board.getAttribute('data-board') !== today) board.hidden = true;
  }

  // ── Lọc thẻ theo nhóm / loài cá ──
  var chips = $('[data-chips]'), cards = $$('[data-cards] > li');
  if (chips) chips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-f]'); if (!b) return;
    var f = b.getAttribute('data-f'), n = 0;
    $$('[data-f]', chips).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    cards.forEach(function (li) {
      var ok = !f || (f.indexOf('cat:') === 0 && li.getAttribute('data-cat') === f.slice(4)) || (f.indexOf('sp:') === 0 && (' ' + li.getAttribute('data-sp') + ' ').indexOf(' ' + f.slice(3) + ' ') >= 0);
      li.hidden = !ok; if (ok) n++;
    });
    var em = $('[data-cards-empty]'); if (em) em.hidden = n > 0;
  });

  // ── Giỏ hàng ──
  var oc = $('[data-order-calc]'), out = $('[data-o-out]');
  var last = null;
  var run = function () {};
  if (oc && out) {
    var L = JSON.parse(out.getAttribute('data-l')), fee = +out.getAttribute('data-fee') || 0;
    var howEl = $('[data-o-how]', oc);
    var how = function () { return (O.delivery || []).filter(function (x) { return howEl && x.id === howEl.value; })[0] || { p: 0, n: '', free: 0, live: true }; };
    var clamp = function (inp) { return Math.max(0, Math.min(+inp.max || 99, Math.round(+inp.value || 0))); };
    $$('.qty', oc).forEach(function (q) {
      var inp = $('input', q);
      $$('button', q).forEach(function (b) { b.addEventListener('click', function () { inp.value = Math.max(0, Math.min(+inp.max || 99, clamp(inp) + +b.getAttribute('data-d'))); run(); }); });
    });
    run = function () {
      var rows = [], items = 0, sub = 0, live = false;
      F.forEach(function (p) {
        var inp = oc.querySelector('[name="q-' + p.id + '"]'); if (!inp) return;
        var q = clamp(inp); if (!q) return;
        var vs = oc.querySelector('[name="v-' + p.id + '"]'), v = p.v[vs ? +vs.value : 0] || p.v[0];
        rows.push({ n: p.n, q: q, v: v[0], line: q * v[1] }); sub += q * v[1]; items += q;
        if (p.l) live = true;
      });
      var sq = oc.querySelector('[name="q-spooling"]'), sn = sq ? clamp(sq) : 0;
      if (sn) { rows.push({ n: L.spooling, q: sn, v: '', line: sn * fee }); sub += sn * fee; items += sn; }
      sub = Math.round(sub * 100) / 100;
      var d = how();
      // Phí giao: miễn khi tạm tính ≥ mức miễn phí; thuế = taxPct % tạm tính (0 nếu giá đã gồm thuế).
      var ship = items ? (d.free && sub >= d.free ? 0 : d.p) : 0;
      var tax = Math.round(sub * (O.tax || 0)) / 100;
      var total = Math.round((sub + ship + tax) * 100) / 100;
      last = { rows: rows, n: rows.length, items: items, sub: sub, ship: ship, tax: tax, total: total, how: d.n };
      $('[data-o-total]', out).textContent = items ? money(total) : '—';
      $('[data-o-items]', out).textContent = items ? num(items) : '—';
      $('[data-o-sub]', out).textContent = items ? money(sub) : '—';
      var tx = $('[data-o-tax]', out); if (tx) tx.textContent = items ? money(tax) : '—';
      $('[data-o-ship-row]', out).hidden = !items || !d.p; $('[data-o-ship]', out).textContent = ship ? money(ship) : L.free;
      var warn = [];
      if (!items) warn.push(L.empty);
      if (live && d.live === false) warn.push(L.live);
      var w = $('[data-o-warn]', out); w.textContent = warn.join(' '); w.hidden = !warn.length;
      $$('.ol-row', oc).forEach(function (li) { var i = li.querySelector('input'); li.classList.toggle('has', !!(i && clamp(i))); });
    };
    oc.addEventListener('input', run); oc.addEventListener('change', run);
    run();
    $$('[data-add-fl]').forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = oc.querySelector('[name="q-' + b.getAttribute('data-add-fl') + '"]'); if (!inp) return;
        inp.value = Math.min(+inp.max || 99, clamp(inp) + 1); run();
        location.hash = 'order';
      });
    });
  }

  // ── Tính cuộn dây: sức chứa × (đường kính cũ ÷ đường kính mới)², làm tròn xuống ──
  var sp = $('[data-spool]'), spool = null;
  if (sp) {
    var SL = JSON.parse(sp.getAttribute('data-l')), unit = sp.getAttribute('data-unit');
    var sRun = function () {
      var f = $('form', sp), cap = Math.max(0, +f.cap.value || 0), a = +f.capLine.value, b = +f.newLine.value;
      var fit = cap && a && b ? Math.floor(cap * (a / b) * (a / b) + 1e-9) : 0;
      spool = { cap: cap, fit: fit };
      $('[data-s-total]', sp).textContent = fit ? SL.fits.replace('{n}', num(fit)).replace('{u}', unit) : '—';
      var diff = fit - cap;
      $('[data-s-diff]', sp).textContent = !fit ? '' : diff > 0 ? SL.more.replace('{n}', num(diff)).replace('{u}', unit) : diff < 0 ? SL.less.replace('{n}', num(-diff)).replace('{u}', unit) : SL.same;
    };
    sp.addEventListener('input', sRun); sp.addEventListener('change', sRun); sRun();
    var sa = $('[data-s-add]', sp);
    if (sa) sa.addEventListener('click', function () {
      var inp = oc && oc.querySelector('[name="q-spooling"]'); if (!inp) return;
      inp.value = Math.min(20, (+inp.value || 0) + 1);
      // Thêm luôn cuộn dây đã chọn (món product, biến thể data-v) nếu giỏ chưa có.
      var ln = $('form', sp).newLine, v = ln.options[ln.selectedIndex].getAttribute('data-v'), pid = sp.getAttribute('data-product');
      var li = pid && oc.querySelector('[name="q-' + pid + '"]'), vs = pid && oc.querySelector('[name="v-' + pid + '"]');
      if (li && !(+li.value)) { li.value = 1; if (vs && v !== '' && vs.options[+v]) vs.value = v; }
      run(); location.hash = 'order';
    });
  }

  // ── Thuê thuyền: rẻ nhất giữa theo giờ / nửa ngày / cả ngày ──
  var rt = $('[data-rent]'), lastR = null, useR = false;
  if (rt) {
    var RL = JSON.parse(rt.getAttribute('data-l')), RO = JSON.parse(rt.getAttribute('data-opts'));
    var hh = +rt.getAttribute('data-hh') || 4, fh = +rt.getAttribute('data-fh') || 8;
    var rf = $('[data-r-form]', rt), rd = $('[data-r-date]', rt);
    rd.min = today; if (!rd.value) rd.value = addDays(today, 1);
    var quote = function (o, h, n) {
      var opts = [['hourly', h * o.hourly]];
      if (o.half && h <= hh) opts.push(['half', o.half]);
      if (o.full && h <= fh) opts.push(['full', o.full]);
      opts = opts.filter(function (x) { return x[1] > 0; }).sort(function (a, b) { return a[1] - b[1]; });
      var best = opts[0] || ['hourly', 0];
      return { rate: best[0], each: best[1], total: Math.round(best[1] * n * 100) / 100, dep: Math.round((o.deposit || 0) * n * 100) / 100 };
    };
    var rRun = function () {
      var id = (rf.querySelector('[name="boat"]:checked') || {}).value, o = RO.filter(function (x) { return x.id === id; })[0] || RO[0];
      var h = +rf.hours.value || 1, n = Math.max(1, Math.min(6, Math.round(+rf.rn.value || 1)));
      var q = quote(o, h, n);
      $('[data-r-rate]', rt).textContent = RL.best.replace('{rate}', RL[q.rate]).replace('{price}', money(q.each));
      $('[data-r-total]', rt).textContent = money(q.total);
      $('[data-r-dep]', rt).textContent = q.dep ? money(q.dep) : '—';
      lastR = { text: n + ' × ' + o.n + ' · ' + h + ' h · ' + (rd.value ? fDate(rd.value) : ''), total: q.total, dep: q.dep, date: rd.value };
    };
    rf.addEventListener('input', rRun); rf.addEventListener('change', rRun); rRun();
  }
  window.kpTackle = { today: today, cart: function () { return last; }, spool: function () { return spool; }, rent: function () { return lastR; } };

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
  var cartBox = $('[data-b-cart]', form), cartText = $('[data-b-cart-text]', form), noCart = $('[data-b-nocart]', form);
  var useO = false;
  var goods = function () { return useO && last && last.n ? last.rows.map(function (r) { return r.q + ' × ' + r.n + (r.v ? ' (' + r.v + ')' : ''); }).join('; ') : ''; };
  var rText = function () { return useR && lastR ? lastR.text : ''; };
  var cart = function () { return [goods(), rText()].filter(Boolean).join('; '); };
  var grand = function () { return Math.round(((useO && last && last.n ? last.total : 0) + (useR && lastR ? lastR.total : 0)) * 100) / 100; };
  var fill = function () {
    var m = goods(), q = rText();
    cartText.textContent = [m ? m + ' · ' + money(last.total) + (last.how ? ' · ' + last.how : '') : '', q ? q + ' · ' + money(lastR.total) + (lastR.dep ? ' (+' + money(lastR.dep) + ')' : '') : ''].filter(Boolean).join(' | ');
    cartBox.hidden = !(m || q); noCart.hidden = !!(m || q);
  };
  var use = $('[data-use-order]');
  if (use) use.addEventListener('click', function () { useO = true; fill(); });
  var ru = $('[data-r-use]');
  if (ru) ru.addEventListener('click', function () { useR = true; fill(); });
  fill();

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    fill();
    var has = useO && last && last.n, g = grand();
    return {
      name: get('name'), phone: get('phone'), product: cart() || '—', qty: has ? String(last.items) : '', date: useR && lastR ? lastR.date : '',
      version: has ? last.how : '', address: get('address'), price: g ? money(g) : '', note: get('note'),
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
