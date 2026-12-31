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

// Mẫu Kem gelato (kiểu app): tab theo #hash (Trang chủ · Thực đơn · Bánh kem lạnh · Đơn hàng), giữ vị trí cuộn mỗi tab.
// Trang chủ: tủ kem hôm nay (vị theo thứ, theo giờ của tiệm), lọc thuần chay / không hạt / sorbetto. Thực đơn: cỡ → số vị tối đa, đựng, món phủ → giá → giỏ;
//   hộp mang về chọn tối đa n vị. Bánh: cỡ, 2 vị, chữ trên bánh, ngày lấy ≥ hôm nay + lead (không rơi vào thứ đóng cửa / ngày nghỉ), cọc → giỏ.
// Đơn hàng: giỏ (±, xóa), tự lấy / giao (phí, miễn phí từ mức), thuế, tổng; gửi Google Form hoặc tin nhắn soạn sẵn. ?today=YYYY-MM-DD để thử ngày.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { var i = Math.round(v * 100) % 100 === 0; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: i ? 0 : 2, maximumFractionDigits: i ? 0 : 2 }).format(v); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var D = JSON.parse(body.getAttribute('data-d') || '{}');
  var L = function (el) { try { return JSON.parse(el.getAttribute('data-l') || '{}'); } catch (e) { return {}; } };
  var fill = function (s, o) { return String(s || '').replace(/\{(\w+)\}/g, function (_, k) { return o[k] != null ? o[k] : ''; }); };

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

  // ── Ngày ──
  var dayN = function (s) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s || ''); return m ? Date.UTC(+m[1], +m[2] - 1, +m[3]) / 864e5 : null; };
  var isoOf = function (n) { return new Date(n * 864e5).toISOString().slice(0, 10); };
  var today = (function () {
    var q = /[?&]today=(\d{4}-\d{2}-\d{2})/.exec(location.search); if (q) return q[1];
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: D.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date()); } catch (e) { return new Date().toISOString().slice(0, 10); }
  })();
  var wdOf = function (iso) { return new Date(dayN(iso) * 864e5).getUTCDay(); };
  var fmtDay = function (s, o) { var n = dayN(s); return n == null ? '' : new Intl.DateTimeFormat(loc, Object.assign({ timeZone: 'UTC' }, o)).format(new Date(n * 864e5)); };
  var isClosed = function (iso) { return (D.closedDays || []).map(Number).indexOf(wdOf(iso)) >= 0 || (D.closed || []).indexOf(iso) >= 0; };
  var earliest = function (lead) { var f = dayN(today); for (var n = f + lead; n < f + lead + 60; n++) { var iso = isoOf(n); if (!isClosed(iso)) return iso; } return ''; };
  var flavorOf = function (id) { return D.flavors.filter(function (f) { return f.id === id; })[0]; };
  var onToday = D.flavors.filter(function (f) { return !f.out && (!f.days.length || f.days.map(Number).indexOf(wdOf(today)) >= 0); });

  // ── Stepper ──
  $$('[data-step]').forEach(function (st) {
    var el = $('input', st);
    var clamp = function (v) { return Math.max(+el.min || 0, Math.min(+el.max || 99, Math.floor(+v || 0))); };
    $$('button[data-d]', st).forEach(function (b) { b.addEventListener('click', function () { el.value = clamp((+el.value || 0) + +b.getAttribute('data-d')); el.dispatchEvent(new Event('input', { bubbles: true })); }); });
    el.addEventListener('change', function () { el.value = clamp(el.value); });
  });

  // ── Giỏ ──
  var cart = [];
  var cartN = $$('[data-cart-n]');
  var renderCart; // gán ở phần Đơn hàng
  var addLine = function (line) {
    var same = cart.filter(function (l) { return l.key === line.key; })[0];
    if (same) same.qty += line.qty; else cart.push(line);
    if (renderCart) renderCart();
  };

  // ── Tủ kem hôm nay ──
  var cs = $('[data-case]');
  if (cs) {
    var cl = L(cs), filter = 'all';
    $('[data-case-date]', cs).textContent = fmtDay(today, { weekday: 'long', month: 'short', day: 'numeric' });
    var paint = function () {
      var n = 0;
      $$('[data-flavor]', cs).forEach(function (li) {
        var f = flavorOf(li.getAttribute('data-flavor'));
        var on = f && onToday.indexOf(f) >= 0;
        var ok = filter === 'all' || (filter === 'sorbetto' ? li.getAttribute('data-kind') === 'sorbetto' : (li.getAttribute('data-tags') || '').split(' ').indexOf(filter) >= 0);
        li.hidden = !(on && ok); if (!li.hidden) n++;
      });
      $('[data-case-count]', cs).textContent = fill(cl.count, { n: onToday.length });
      $('[data-case-none]', cs).hidden = n > 0;
    };
    $$('[data-cf]', cs).forEach(function (b) { b.addEventListener('click', function () { filter = b.getAttribute('data-cf'); $$('[data-cf]', cs).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); paint(); }); });
    paint();
  }

  // Ô chọn vị (dùng cho ly và hộp): bấm để chọn, tối đa max.
  var flavorChips = function (box, max, onChange) {
    var chosen = [];
    onToday.forEach(function (f) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'fchip'; b.setAttribute('aria-pressed', 'false'); b.setAttribute('data-f', f.id); b.textContent = f.n;
      b.addEventListener('click', function () {
        var i = chosen.indexOf(f.id);
        if (i >= 0) chosen.splice(i, 1); else if (chosen.length < max()) chosen.push(f.id); else return;
        sync(); onChange && onChange();
      });
      box.appendChild(b);
    });
    var sync = function () {
      while (chosen.length > max()) chosen.pop();
      $$('[data-f]', box).forEach(function (b) { var on = chosen.indexOf(b.getAttribute('data-f')) >= 0; b.setAttribute('aria-pressed', on ? 'true' : 'false'); b.disabled = !on && chosen.length >= max(); });
    };
    sync();
    return { get: function () { return chosen.slice(); }, sync: sync, reset: function () { chosen = []; sync(); } };
  };

  // ── Tự chọn ly / ốc quế ──
  var bf = $('[data-build]');
  var build = null;
  if (bf) {
    var bl = L(bf);
    var sizeOf = function () { var v = (bf.querySelector('[name="size"]:checked') || {}).value; return D.sizes.filter(function (s) { return s.id === v; })[0] || D.sizes[0]; };
    var vesselOf = function () { var v = (bf.querySelector('[name="vessel"]:checked') || {}).value; return D.vessels.filter(function (s) { return s.id === v; })[0] || { id: '', n: '', p: 0 }; };
    var tops = function () { return $$('[name="top"]:checked', bf).map(function (x) { return D.toppings.filter(function (t) { return t.id === x.value; })[0]; }).filter(Boolean); };
    var qtyEl = bf.querySelector('[data-qty="cup"]');
    var calc = function () {
      var s = sizeOf(), v = vesselOf(), tp = tops();
      var each = r2(s.p + v.p + tp.reduce(function (a, t) { return a + t.p; }, 0));
      var picked = chips.get();
      $('[data-b-price]', bf).textContent = money(each);
      $('[data-b-left]', bf).textContent = '(' + (picked.length < s.s ? fill(bl.left, { n: s.s - picked.length }) : bl.full) + ')';
      build = { size: s, vessel: v, tops: tp, each: each, flavors: picked, qty: Math.max(1, +qtyEl.value || 1) };
      return build;
    };
    var chips = flavorChips($('[data-b-flavors]', bf), function () { return sizeOf().s; }, calc);
    bf.addEventListener('change', function () { chips.sync(); calc(); });
    bf.addEventListener('input', calc);
    calc();
    bf.addEventListener('submit', function (e) {
      e.preventDefault();
      var b = calc();
      var err = $('[data-b-err]', bf); err.hidden = b.flavors.length > 0; if (!b.flavors.length) return;
      var name = b.size.n + (b.vessel.n ? ' · ' + b.vessel.n : '');
      var detail = b.flavors.map(function (id) { return flavorOf(id).n; }).join(', ') + (b.tops.length ? ' + ' + b.tops.map(function (t) { return t.n; }).join(', ') : '');
      addLine({ key: 'cup|' + b.size.id + '|' + b.vessel.id + '|' + b.flavors.join(',') + '|' + b.tops.map(function (t) { return t.id; }).join(','), name: name, detail: detail, price: b.each, qty: b.qty });
      $('[data-b-msg]', bf).textContent = bl.added; chips.reset(); calc();
    });
  }

  // ── Hộp mang về ──
  $$('[data-tub]').forEach(function (card) {
    var tub = D.tubs.filter(function (p) { return p.id === card.getAttribute('data-tub'); })[0]; if (!tub) return;
    var box = $('[data-tub-flavors]', card);
    var ch = flavorChips(box, function () { return tub.s; });
    $('[data-tub-add]', card).addEventListener('click', function () {
      var fl = ch.get(), out = $('[data-tub-msg]', card);
      if (!fl.length) { out.textContent = (bf && L(bf).pick) || ''; return; }
      addLine({ key: 'tub|' + tub.id + '|' + fl.join(','), name: tub.n, detail: fl.map(function (id) { return flavorOf(id).n; }).join(', '), price: tub.p, qty: 1 });
      out.textContent = (bf && L(bf).added) || '✓'; ch.reset();
    });
  });

  // ── Bánh kem lạnh ──
  var cf = $('[data-cake]');
  var cakeEst = null;
  if (cf) {
    var kl = L(cf);
    ['[data-ck-f1]', '[data-ck-f2]'].forEach(function (sel, i) {
      var s = $(sel, cf);
      D.flavors.filter(function (f) { return !f.out; }).forEach(function (f, j) { var o = document.createElement('option'); o.value = f.id; o.textContent = f.n; if (j === i) o.selected = true; s.appendChild(o); });
    });
    var dEl = $('[data-ck-date]', cf), first = earliest(D.lead);
    dEl.min = first; dEl.value = first;
    var msgBox = $('[data-ck-msg]', cf);
    var ccalc = function () {
      var id = (cf.querySelector('[name="cake"]:checked') || {}).value;
      var c = D.cakes.filter(function (x) { return x.id === id; })[0] || D.cakes[0];
      var total = r2(c.p + (msgBox.checked ? D.msg : 0)), dep = r2(total * D.dep / 100);
      $('[data-ck-text-row]', cf).hidden = !msgBox.checked;
      $('[data-ck-total]', cf).textContent = money(total);
      $('[data-ck-dep-l]', cf).textContent = fill(kl.deposit, { pct: D.dep });
      $('[data-ck-dep]', cf).textContent = money(dep);
      var err = $('[data-ck-err]', cf), d = dEl.value, bad = '';
      if (!d || dayN(d) < dayN(first)) bad = fill(kl.early, { date: fmtDay(first, { weekday: 'short', month: 'short', day: 'numeric' }) });
      else if (isClosed(d)) bad = kl.closed;
      err.textContent = bad; err.hidden = !bad;
      cakeEst = { cake: c, total: total, deposit: dep, date: d, ok: !bad };
      return cakeEst;
    };
    cf.addEventListener('change', ccalc); cf.addEventListener('input', ccalc); ccalc();
    cf.addEventListener('submit', function (e) {
      e.preventDefault();
      var k = ccalc(); if (!k.ok) return;
      var f1 = flavorOf($('[data-ck-f1]', cf).value), f2 = flavorOf($('[data-ck-f2]', cf).value);
      var txt = ($('[data-ck-text]', cf).value || '').trim();
      addLine({ key: 'cake|' + k.cake.id + '|' + f1.id + '|' + f2.id + '|' + k.date + '|' + txt, name: k.cake.n, detail: f1.n + ' + ' + f2.n + (msgBox.checked && txt ? ' · “' + txt + '”' : '') + ' · ' + fmtDay(k.date, { month: 'short', day: 'numeric' }), price: k.total, qty: 1, cake: k.date, deposit: k.deposit });
      $('[data-ck-msgout]', cf).textContent = kl.added;
    });
  }
  window.kpGelato = { today: today, onToday: onToday.map(function (f) { return f.id; }), earliest: earliest, cart: cart };

  // ── Đơn hàng ──
  var form = $('[data-req]');
  if (!form) return;
  var ol = L(form);
  var list = $('[data-cart]', form);
  var oDate = $('[data-o-date]', form);
  oDate.min = today; oDate.value = (function () { var f = dayN(today); for (var n = f; n < f + 30; n++) if (!isClosed(isoOf(n))) return isoOf(n); return today; })();
  var mode = function () { return (form.querySelector('[name="mode"]:checked') || form.querySelector('[name="mode"]') || {}).value || 'pickup'; };
  var totals = null;
  renderCart = function () {
    list.innerHTML = '';
    cart.forEach(function (l, i) {
      var li = document.createElement('li');
      li.innerHTML = '<div><b></b><small></small></div><div class="step step--sm"><button type="button" data-d="-1" aria-label="−">−</button><span></span><button type="button" data-d="1" aria-label="+">+</button></div><em></em><button type="button" class="x" aria-label=""></button>';
      li.querySelector('b').textContent = l.name; li.querySelector('small').textContent = l.detail;
      li.querySelector('.step span').textContent = l.qty; li.querySelector('em').textContent = money(l.price * l.qty);
      var x = li.querySelector('.x'); x.textContent = '×'; x.setAttribute('aria-label', ol.remove + ' ' + l.name);
      x.addEventListener('click', function () { cart.splice(i, 1); renderCart(); });
      $$('.step button', li).forEach(function (b) { b.addEventListener('click', function () { l.qty = Math.max(1, Math.min(20, l.qty + +b.getAttribute('data-d'))); renderCart(); }); });
      list.appendChild(li);
    });
    $('[data-cart-empty]', form).hidden = cart.length > 0;
    var sub = r2(cart.reduce(function (s, l) { return s + l.price * l.qty; }, 0));
    var items = cart.reduce(function (s, l) { return s + l.qty; }, 0);
    var m = mode();
    var fee = m === 'delivery' && sub > 0 && !(D.free && sub >= D.free) ? r2(D.del) : 0;
    var tax = r2((sub + fee) * (D.tax || 0) / 100);
    totals = { items: items, sub: sub, fee: fee, tax: tax, total: r2(sub + fee + tax) };
    $('[data-o-sub]', form).textContent = money(sub);
    $('[data-o-fee-row]', form).hidden = m !== 'delivery';
    $('[data-o-fee]', form).textContent = fee ? money(fee) : money(0);
    var tx = $('[data-o-tax]', form); if (tx) tx.textContent = money(tax);
    $('[data-o-total]', form).textContent = money(totals.total);
    $('[data-addr-row]', form).hidden = m !== 'delivery';
    cartN.forEach(function (n) { n.textContent = items; n.hidden = !items; });
    window.kpGelato.totals = totals;
  };
  form.addEventListener('change', function (e) { if (e.target.name === 'mode') renderCart(); });
  renderCart();

  var err = $('[data-err]', form), channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var m = mode();
    var cakeDates = cart.filter(function (l) { return l.cake; }).map(function (l) { return l.cake; });
    return {
      name: get('name'), phone: get('phone'), email: get('email'),
      product: cart.map(function (l) { return l.qty + '× ' + l.name + ' (' + l.detail + ') ' + money(l.price * l.qty); }).join('; '),
      version: m === 'delivery' ? ol.delivery + ': ' + get('address') : ol.pickup, date: get('date') + (cakeDates.length ? ' · ' + ol.cake + ' ' + cakeDates.join(', ') : ''),
      qty: totals ? totals.items : 0, price: totals ? money(totals.total) : '', note: get('note'), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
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
    var none = !cart.length; $('[data-o-err]', form).hidden = !none; if (none) ok = false;
    if (!ok) { var bad = form.querySelector('[aria-invalid="true"]'); (bad || list).scrollIntoView({ block: 'center' }); if (bad) bad.focus(); }
    return ok;
  };
  var gform = form.getAttribute('data-gform');
  var gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null;
  var tStart = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = order();
    if (o.website || Date.now() - tStart < 2500) return;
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
