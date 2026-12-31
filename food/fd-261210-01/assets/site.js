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

// Mẫu Bánh kẹo, mứt Tết: đếm ngày tới Tết + hạn đặt (theo ngày hôm nay ở múi giờ của tiệm), lọc món (loại + ít ngọt / chay / không đậu phộng),
// chọn trọng lượng, giỏ hàng lưu trong localStorage (món lẻ, khay tự xếp, quà doanh nghiệp). Khay mứt: hình khay SVG, bấm món để xếp vào ngăn trống,
// bấm ngăn để bỏ, gợi ý khay cân đối, giá = khay + mỗi ngăn. Quà doanh nghiệp: giảm theo bậc + phí in logo. Giỏ: cách giao (miễn phí từ mức), lời chúc,
// ngày nhận (cảnh báo sau hạn giao trước Tết), gửi Google Form hoặc tin nhắn soạn sẵn. Không có JavaScript thì trang vẫn đủ nội dung.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'Asia/Ho_Chi_Minh';
  var form = $('[data-order-form]');
  var cur = form ? form.getAttribute('data-currency') : 'VND';
  var fmt = new Intl.NumberFormat((form && form.getAttribute('data-lang')) || 'vi', { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (n) { return fmt.format(Math.round(n * 100) / 100); };
  var dataEl = $('#kp-items');
  var ITEMS = dataEl ? JSON.parse(dataEl.textContent) : [];
  var find = function (id) { return ITEMS.filter(function (x) { return x.id === id; })[0]; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var todayIso = function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day;
  };
  var days = function (a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000); };
  var addDays = function (iso, n) { var d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  var flash = function (btn) {
    var lab = btn.querySelector('span') || btn, orig = lab.textContent;
    lab.textContent = btn.getAttribute('data-added') || (btn.querySelector('[data-added]') || btn).getAttribute('data-added') || orig;
    btn.classList.add('is-added');
    setTimeout(function () { lab.textContent = orig; btn.classList.remove('is-added'); }, 1600);
  };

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

  // ── Đếm ngày tới Tết + hạn đặt ──
  var now = todayIso();
  var tetEl = $('[data-tet]');
  if (tetEl) {
    var list = JSON.parse(tetEl.getAttribute('data-tet'));
    var next = list.filter(function (x) { return x.d >= now; })[0] || list[list.length - 1];
    if (next) $('[data-tet-days]', tetEl).textContent = Math.max(0, days(now, next.d));
  }
  var dlEl = $('[data-deadline]');
  if (dlEl) {
    var left = days(now, dlEl.getAttribute('data-deadline'));
    $('[data-deadline-out]', dlEl).textContent = left >= 0 ? dlEl.getAttribute('data-tpl').replace('{n}', left) : dlEl.getAttribute('data-late');
    dlEl.classList.toggle('is-late', left < 0);
    dlEl.classList.toggle('is-soon', left >= 0 && left <= 7);
  }

  // ── Giỏ hàng (lưu trong trình duyệt) ──
  var KEY = body.getAttribute('data-store') || 'kp-tet';
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]').filter(function (x) { return x.c || find(x.id); }); } catch (e) { cart = []; }
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* trình duyệt chặn lưu */ } };
  var lineOf = function (x) { if (x.c) return { name: x.name, sub: '', p: x.p }; var it = find(x.id), v = it.v[x.v]; return { name: it.name, sub: v.label, p: v.p }; };
  var addItem = function (id, v) {
    var row = cart.filter(function (x) { return !x.c && x.id === id && x.v === v; })[0];
    if (row) row.q++; else cart.push({ id: id, v: v, q: 1 });
    save(); renderCart();
  };
  var addCustom = function (name, p, q) { cart.push({ c: 1, name: name, p: p, q: q || 1 }); save(); renderCart(); };

  // ── Lọc + thêm món ──
  var grid = $('[data-grid]');
  if (grid) {
    var cards = $$('.pcard', grid), chips = $('[data-chips]'), emptyEl = $('[data-empty]');
    var apply = function () {
      var d = new FormData(chips), cat = d.get('cat') || '', tags = d.getAll('tag'), n = 0;
      cards.forEach(function (c) {
        var have = ' ' + c.getAttribute('data-tags') + ' ';
        var ok = (!cat || c.getAttribute('data-cat') === cat) && tags.every(function (g) { return have.indexOf(' ' + g + ' ') >= 0; });
        c.hidden = !ok; if (ok) n++;
      });
      emptyEl.hidden = n > 0;
    };
    chips.addEventListener('change', apply);
    var pre = new URLSearchParams(location.search).get('type');
    if (pre) $$('input[name="cat"]', chips).forEach(function (i) { i.checked = i.value === pre; });
    apply();
    $$('.buy-row', grid).forEach(function (row) {
      var id = row.getAttribute('data-item'), it = find(id), sel = $('[data-var]', row), out = $('[data-price-out]', row);
      if (sel) sel.addEventListener('change', function () { out.textContent = money(it.v[+sel.value].p); });
      var btn = $('[data-add]', row);
      btn.addEventListener('click', function () { addItem(id, sel ? +sel.value : 0); flash(btn); });
    });
  }

  // ── Khay mứt tự xếp ──
  var trayEl = $('[data-tray]'), trayData = $('#kp-tray');
  if (trayEl && trayData) {
    var TD = JSON.parse(trayData.textContent);
    var COLORS = { candied: '#E8A317', dried: '#D9603B', nuts: '#9C6B3F', candy: '#C94F6D' };
    var svgBox = $('[data-tray-svg]', trayEl), slots = [], tray = TD.trays[0];
    var get = function (id) { return TD.items.filter(function (x) { return x.id === id; })[0]; };
    var total = function () { return tray.ring + (tray.center ? 1 : 0); };
    var short = function (s) { s = String(s); return s.length > 13 ? s.slice(0, 12) + '…' : s; };
    var arc = function (cx, cy, r, a) { return [cx + r * Math.cos(a), cy + r * Math.sin(a)]; };
    var draw = function () {
      var R = 140, r = tray.center ? 56 : 34, n = tray.ring, out = '';
      for (var i = 0; i < n; i++) {
        var a0 = -Math.PI / 2 + (i * 2 * Math.PI) / n + 0.03, a1 = -Math.PI / 2 + ((i + 1) * 2 * Math.PI) / n - 0.03;
        var p1 = arc(150, 150, R, a0), p2 = arc(150, 150, R, a1), p3 = arc(150, 150, r, a1), p4 = arc(150, 150, r, a0);
        var it = slots[i] && get(slots[i]), mid = (a0 + a1) / 2, tp = arc(150, 150, (R + r) / 2, mid);
        out += '<g class="slot' + (it ? ' is-full' : '') + '" data-slot="' + i + '" role="button" tabindex="0" aria-label="' + esc(it ? it.name : '') + '">'
          + '<path d="M' + p1 + ' A' + R + ',' + R + ' 0 0 1 ' + p2 + ' L' + p3 + ' A' + r + ',' + r + ' 0 0 0 ' + p4 + ' Z" fill="' + (it ? COLORS[it.cat] || '#B3261E' : '#FFFDF8') + '"/>'
          + '<text x="' + tp[0].toFixed(1) + '" y="' + tp[1].toFixed(1) + '" text-anchor="middle" dominant-baseline="middle">' + esc(it ? short(it.name) : '+') + '</text></g>';
      }
      if (tray.center) {
        var c = slots[n] && get(slots[n]);
        out += '<g class="slot slot--c' + (c ? ' is-full' : '') + '" data-slot="' + n + '" role="button" tabindex="0" aria-label="' + esc(c ? c.name : '') + '"><circle cx="150" cy="150" r="50" fill="' + (c ? COLORS[c.cat] || '#B3261E' : '#FFFDF8') + '"/><text x="150" y="150" text-anchor="middle" dominant-baseline="middle">' + esc(c ? short(c.name) : '+') + '</text></g>';
      }
      svgBox.innerHTML = '<svg viewBox="0 0 300 300" class="tray-plate"><circle cx="150" cy="150" r="147" class="rim"/>' + out + '</svg>';
      var filled = slots.filter(Boolean), sum = filled.reduce(function (s, id) { return s + get(id).p; }, 0);
      var cnt = $('[data-tray-count]', trayEl);
      cnt.textContent = cnt.getAttribute('data-tpl').replace('{n}', filled.length).replace('{m}', total());
      $('[data-tray-base]', trayEl).textContent = money(tray.p);
      $('[data-tray-fill]', trayEl).textContent = money(sum);
      $('[data-tray-total]', trayEl).textContent = money(tray.p + sum);
      $('[data-tray-err]', trayEl).hidden = true;
    };
    var setTray = function (id) {
      tray = TD.trays.filter(function (x) { return x.id === id; })[0] || TD.trays[0];
      slots = slots.slice(0, total());
      while (slots.length < total()) slots.push(null);
      draw();
    };
    $$('[name="tray"]', trayEl).forEach(function (r) { r.addEventListener('change', function () { setTray(r.value); }); });
    $('[data-tray-pal]', trayEl).addEventListener('click', function (e) {
      var b = e.target.closest('[data-fill]'); if (!b) return;
      var i = slots.indexOf(null); if (i < 0) return;
      slots[i] = b.getAttribute('data-fill'); draw();
    });
    var clearSlot = function (e) { var g = e.target.closest('[data-slot]'); if (!g) return; slots[+g.getAttribute('data-slot')] = null; draw(); };
    svgBox.addEventListener('click', clearSlot);
    svgBox.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); clearSlot(e); } });
    $('[data-tray-clear]', trayEl).addEventListener('click', function () { slots = slots.map(function () { return null; }); draw(); });
    $('[data-tray-auto]', trayEl).addEventListener('click', function () {
      // Xen kẽ loại: mứt → hạt → trái cây sấy → kẹo, mỗi món một lần; ngăn giữa ưu tiên hạt.
      var order = ['candied', 'nuts', 'dried', 'candy'], used = {}, k = 0;
      slots = slots.map(function (_, i) {
        var want = tray.center && i === tray.ring ? 'nuts' : order[k++ % order.length];
        var pickIt = TD.items.filter(function (x) { return x.cat === want && !used[x.id]; })[0] || TD.items.filter(function (x) { return !used[x.id]; })[0];
        if (!pickIt) return null;
        used[pickIt.id] = 1; return pickIt.id;
      });
      draw();
    });
    var addBtn = $('[data-tray-add]', trayEl);
    addBtn.addEventListener('click', function () {
      if (slots.indexOf(null) >= 0) { $('[data-tray-err]', trayEl).hidden = false; return; }
      var sum = slots.reduce(function (s, id) { return s + get(id).p; }, 0);
      addCustom(tray.label + ': ' + slots.map(function (id) { return get(id).name; }).join(', '), tray.p + sum, 1);
      flash(addBtn);
    });
    setTray(tray.id);
  }

  // ── Quà doanh nghiệp ──
  var bulkEl = $('[data-bulk]');
  if (bulkEl) {
    var tiers = JSON.parse(bulkEl.getAttribute('data-tiers')), logoFee = +bulkEl.getAttribute('data-logo') || 0;
    var calcBulk = function () {
      var o = bulkEl.box.options[bulkEl.box.selectedIndex], price = +o.getAttribute('data-price');
      var q = Math.min(2000, Math.max(1, Math.round(+bulkEl.qty.value || 1)));
      var off = 0; tiers.forEach(function (x) { if (q >= x.min) off = x.off; });
      var logo = bulkEl.logo && bulkEl.logo.checked ? logoFee : 0;
      var unit = Math.round(price * (100 - off)) / 100 + logo;
      $('[data-bulk-unit]', bulkEl).textContent = money(unit) + (off ? ' (−' + off + '%)' : '');
      $('[data-bulk-save]', bulkEl).textContent = money((price * off / 100) * q);
      $('[data-bulk-total]', bulkEl).textContent = money(unit * q);
      return { name: o.getAttribute('data-name'), q: q, off: off, unit: unit, logo: logo };
    };
    bulkEl.addEventListener('input', calcBulk);
    bulkEl.addEventListener('change', calcBulk);
    calcBulk();
    var bb = $('[data-bulk-add]', bulkEl);
    bb.addEventListener('click', function () {
      var r = calcBulk();
      addCustom(r.name + (r.off ? ' (−' + r.off + '%)' : '') + (r.logo ? ' + logo' : ''), r.unit, r.q);
      flash(bb);
    });
  }

  // ── Giỏ hàng ──
  var listEl = $('[data-q-items]'), qEmpty = $('[data-q-empty]'), hint = $('[data-free-hint]');
  var shipSel = function () { return document.querySelector('[name="ship"]:checked'); };
  var totals = function () {
    var sub = cart.reduce(function (s, x) { return s + lineOf(x).p * x.q; }, 0);
    var sh = shipSel(), fee = sh ? +sh.getAttribute('data-fee') || 0 : 0, free = sh && sh.getAttribute('data-free') !== '' ? +sh.getAttribute('data-free') : null;
    var ship = cart.length && !(free != null && sub >= free) ? fee : 0;
    return { sub: sub, ship: ship, total: sub + ship, need: free != null && fee && sub < free ? free - sub : 0 };
  };
  var renderCart = function () {
    if (!listEl) return;
    listEl.innerHTML = cart.map(function (x, i) {
      var l = lineOf(x);
      return '<li><div><b>' + esc(l.name) + '</b>' + (l.sub ? '<small>' + esc(l.sub) + '</small>' : '') + '<small>' + money(l.p) + '</small></div>'
        + '<label class="q-qty"><input type="number" inputmode="numeric" min="1" max="2000" value="' + x.q + '" data-q-i="' + i + '" aria-label="×"></label>'
        + '<b class="q-line">' + money(l.p * x.q) + '</b><button type="button" class="q-x" data-q-del="' + i + '" aria-label="×">✕</button></li>';
    }).join('');
    qEmpty.hidden = cart.length > 0;
    var s = totals();
    $('[data-sum-sub]').textContent = money(s.sub);
    $('[data-sum-ship]').textContent = money(s.ship);
    $('[data-sum-total]').textContent = money(s.total);
    if (hint) { hint.hidden = !(cart.length && s.need); hint.textContent = hint.getAttribute('data-tpl').replace('{price}', money(s.need)); }
    var n = cart.reduce(function (a, x) { return a + x.q; }, 0);
    $$('[data-count]').forEach(function (c) { c.hidden = !n; c.textContent = n; });
  };
  if (listEl) {
    listEl.addEventListener('change', function (e) {
      var i = e.target.getAttribute('data-q-i'); if (i == null) return;
      cart[+i].q = Math.min(2000, Math.max(1, Math.round(+e.target.value || 1))); save(); renderCart();
    });
    listEl.addEventListener('click', function (e) {
      var b = e.target.closest('[data-q-del]'); if (!b) return;
      cart.splice(+b.getAttribute('data-q-del'), 1); save(); renderCart();
    });
    $$('[name="ship"]').forEach(function (r) { r.addEventListener('change', renderCart); });
    renderCart();
  }

  // ── Album ──
  var albumEl = $('[data-album]');
  if (albumEl) {
    var more = $('[data-album-more]');
    var extra = $$('.is-more', albumEl);
    extra.forEach(function (li) { li.hidden = true; });
    if (more) { more.hidden = false; more.addEventListener('click', function () { extra.forEach(function (li) { li.hidden = false; }); more.hidden = true; }); }
    var lb = $('[data-lightbox]');
    if (lb && lb.showModal) {
      var links = $$('a[data-zoom]', albumEl), img = $('[data-lb-img]', lb), at = 0;
      var open = function (i) { at = (i + links.length) % links.length; img.src = links[at].getAttribute('href'); };
      albumEl.addEventListener('click', function (e) { var a = e.target.closest('a[data-zoom]'); if (!a) return; e.preventDefault(); open(+a.getAttribute('data-zoom')); lb.showModal(); });
      $$('[data-lb-step]', lb).forEach(function (b) { b.addEventListener('click', function () { open(at + +b.getAttribute('data-lb-step')); }); });
      $('[data-lb-close]', lb).addEventListener('click', function () { lb.close(); });
      lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
      lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') open(at + 1); if (e.key === 'ArrowLeft') open(at - 1); });
    }
  }

  // ── Đặt hàng ──
  if (!form) return;
  var dateEl = $('[data-date]', form), lateWarn = $('[data-late-warn]', form), deadline = form.getAttribute('data-deadline');
  dateEl.min = addDays(now, +form.getAttribute('data-lead') || 1);
  dateEl.max = addDays(now, 120);
  if (!dateEl.value) dateEl.value = dateEl.min;
  var checkLate = function () { if (dateEl.value < dateEl.min) dateEl.value = dateEl.min; lateWarn.hidden = !(deadline && dateEl.value > deadline && now <= deadline); };
  dateEl.addEventListener('change', checkLate); checkLate();
  var ownText = $('[data-own-text]', form);
  $$('[name="wish"]', form).forEach(function (r) { r.addEventListener('change', function () { ownText.hidden = !r.hasAttribute('data-own') || !r.checked; if (!ownText.hidden) ownText.focus(); }); });
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var sh = shipSel(), s = totals();
    return {
      name: get('name'), phone: get('phone'), address: get('address'),
      product: cart.map(function (x) { var l = lineOf(x); return l.name + (l.sub ? ' (' + l.sub + ')' : '') + ' ×' + x.q; }).join('; '),
      qty: String(cart.reduce(function (a, x) { return a + x.q; }, 0)), version: sh ? sh.parentNode.querySelector('b').textContent : '',
      size: get('wish') || get('wishText'), date: get('date'), note: get('note'), price: money(s.total),
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'phone', 'address', 'date'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]');
      var v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 8 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) ok = false;
    });
    err.textContent = err.getAttribute('data-req-msg');
    if (ok && !cart.length) { err.textContent = err.getAttribute('data-empty-msg'); err.hidden = false; return false; }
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
      box.hidden = false;
      box.focus();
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
        var f = box.querySelector('button[data-channel]');
        if (f) send(f.getAttribute('data-channel'), f.getAttribute('data-href'), msg, $('.form-msg', form), o.product);
      });
      return;
    }
    var b = channel;
    channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.product);
  });
  var edit = $('[data-edit]', form);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
