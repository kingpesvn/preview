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

// Mẫu Bánh kem làm tại nhà, nhận đặt theo đơn: ngày nhận sớm nhất (hôm nay ở múi giờ tiệm + số ngày đặt trước, bỏ ngày nghỉ / ngày đã kín), lọc mẫu bánh
// (loại + không trứng / không hạt / ít ngọt), chọn cỡ, giỏ hàng lưu trong localStorage. Tự thiết kế bánh (cùng công thức sizeFor / earliestDate trong render.mjs):
// số khách → cỡ nhỏ nhất đủ phần (tự chọn), giá = cỡ + cốt + nhân + lớp phủ + trang trí; ngày sớm nhất = đặt trước + max(lead lớp phủ, lead trang trí);
// chữ trên bánh đếm ký tự, hiện lên hình bánh. Giỏ: nhận / giao (miễn phí từ mức), tiền cọc %, ngày nhận không sớm hơn món cần lâu nhất, báo ngày nghỉ / kín đơn,
// gửi Google Form hoặc tin nhắn soạn sẵn. Thử bằng ?today=YYYY-MM-DD. Không có JavaScript thì trang vẫn đủ nội dung.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/Los_Angeles';
  var form = $('[data-order-form]');
  var cur = form ? form.getAttribute('data-currency') : 'VND';
  var lang = (form && form.getAttribute('data-lang')) || 'en';
  var fmt = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (n) { return fmt.format(Math.round(n * 100) / 100); };
  var dataEl = $('#kp-items');
  var ITEMS = dataEl ? JSON.parse(dataEl.textContent) : [];
  var find = function (id) { return ITEMS.filter(function (x) { return x.id === id; })[0]; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  var qToday = new URLSearchParams(location.search).get('today');
  var todayIso = function () {
    if (/^\d{4}-\d{2}-\d{2}$/.test(qToday || '')) return qToday;
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day;
  };
  var days = function (a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000); };
  var addDays = function (iso, n) { var d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  var wday = function (iso) { return new Date(iso + 'T12:00:00Z').getUTCDay(); };
  var earliest = function (from, lead, closed, booked) {
    var d = addDays(from, Math.max(0, lead || 0));
    for (var i = 0; i < 60 && (closed.indexOf(wday(d)) >= 0 || booked.indexOf(d) >= 0); i++) d = addDays(d, 1);
    return d;
  };
  var fmtDate = function (iso) { return new Intl.DateTimeFormat(lang, { weekday: 'short', day: 'numeric', month: 'short', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z')); };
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

  // ── Ngày nhận sớm nhất ──
  var now = todayIso();
  var nextEl = $('[data-next]');
  var CLOSED = nextEl ? JSON.parse(nextEl.getAttribute('data-closed') || '[]') : [];
  var BOOKED = nextEl ? JSON.parse(nextEl.getAttribute('data-booked') || '[]') : [];
  var BASE_LEAD = nextEl ? +nextEl.getAttribute('data-lead') || 0 : 0;
  if (nextEl) $('[data-next-date]', nextEl).textContent = fmtDate(earliest(now, BASE_LEAD, CLOSED, BOOKED));

  // ── Giỏ hàng (lưu trong trình duyệt) ──
  var KEY = body.getAttribute('data-store') || 'kp-tet';
  var cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || '[]').filter(function (x) { return x.c || find(x.id); }); } catch (e) { cart = []; }
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* trình duyệt chặn lưu */ } };
  var lineOf = function (x) { if (x.c) return { name: x.name, sub: x.sub || '', p: x.p, lead: x.lead || 0 }; var it = find(x.id), v = it.v[x.v]; return { name: it.name, sub: v.label, p: v.p, lead: it.lead || 0 }; };
  var addItem = function (id, v) {
    var row = cart.filter(function (x) { return !x.c && x.id === id && x.v === v; })[0];
    if (row) row.q++; else cart.push({ id: id, v: v, q: 1 });
    save(); renderCart();
  };
  var addCustom = function (name, p, q, sub, lead) { cart.push({ c: 1, name: name, sub: sub || '', p: p, q: q || 1, lead: lead || 0 }); save(); renderCart(); };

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

  // ── Tự thiết kế bánh ──
  var bld = $('[data-builder]'), cakeData = $('#kp-cake');
  if (bld && cakeData) {
    var CD = JSON.parse(cakeData.textContent);
    var byId = function (list, id) { return (list || []).filter(function (x) { return x.id === id; })[0] || (list || [])[0] || { p: 0, lead: 0, n: '' }; };
    var val = function (n) { var el = bld.querySelector('[name="' + n + '"]:checked') || bld.querySelector('select[name="' + n + '"]'); return el ? el.value : ''; };
    var guestsEl = $('[data-guests]', bld), reco = $('[data-reco]', bld), msgEl = $('[data-msg]', bld);
    var bySize = CD.sizes.slice().sort(function (a, b) { return a.serves - b.serves; });
    var cur = {};
    var calc = function () {
      var size = byId(CD.sizes, val('size')), fl = byId(CD.flavors, val('flavor')), fi = byId(CD.fillings, val('filling')), fn = byId(CD.finishes, val('finish')), dc = byId(CD.decor, val('decor'));
      var extra = fl.p + (CD.fillings.length ? fi.p : 0) + fn.p + (CD.decor.length ? dc.p : 0);
      var lead = CD.lead + Math.max(fn.lead || 0, CD.decor.length ? dc.lead || 0 : 0);
      var date = earliest(now, lead, CD.closed, CD.booked);
      $('[data-l-size]', bld).textContent = size.n;
      $('[data-p-size]', bld).textContent = money(size.p);
      $('[data-p-extra]', bld).textContent = money(extra);
      $('[data-p-total]', bld).textContent = money(size.p + extra);
      var dEl = $('[data-cake-date]', bld); dEl.textContent = dEl.getAttribute('data-tpl').replace('{date}', fmtDate(date)).replace('{n}', lead);
      var pic = $('[data-cake-pic]', bld); pic.setAttribute('data-tiers', size.tiers || 1); pic.setAttribute('data-finish', fn.id || '');
      $('[data-cake-msg]', bld).textContent = msgEl.value;
      $('[data-msg-count]', bld).textContent = msgEl.value.length + '/' + msgEl.maxLength;
      cur = { size: size, parts: [fl.n, CD.fillings.length ? fi.n : '', fn.n, CD.decor.length ? dc.n : ''].filter(Boolean), total: size.p + extra, lead: lead, msg: msgEl.value.trim() };
    };
    var recommend = function () {
      var g = Math.max(1, Math.round(+guestsEl.value || 1));
      var fit = bySize.filter(function (x) { return x.serves >= g; })[0];
      var pick = fit || bySize[bySize.length - 1];
      var r = bld.querySelector('[name="size"][value="' + pick.id + '"]'); if (r) r.checked = true;
      reco.textContent = (fit ? reco.getAttribute('data-tpl') : reco.getAttribute('data-big')).replace('{size}', pick.n).replace('{n}', pick.serves).replace('{g}', g);
      calc();
    };
    guestsEl.addEventListener('input', recommend);
    bld.addEventListener('change', function (e) { if (e.target !== guestsEl) calc(); });
    msgEl.addEventListener('input', calc);
    recommend();
    var cb = $('[data-cake-add]', bld);
    cb.addEventListener('click', function () {
      calc();
      addCustom(cur.size.n + ' · ' + cur.parts.join(', '), cur.total, 1, cur.msg ? '“' + cur.msg + '”' : '', cur.lead);
      flash(cb);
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
    var depEl = $('[data-sum-dep]'); if (depEl) depEl.textContent = money(Math.round(s.total * (+depEl.getAttribute('data-pct') || 0)) / 100);
    if (typeof checkDate === 'function') checkDate();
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
  var dateEl = $('[data-date]', form), lateWarn = $('[data-late-warn]', form), minNote = $('[data-min-note]', form);
  var FCL = JSON.parse(form.getAttribute('data-closed') || '[]'), FBK = JSON.parse(form.getAttribute('data-booked') || '[]'), FLEAD = +form.getAttribute('data-lead') || 0;
  dateEl.max = addDays(now, 180);
  var checkDate = function () {
    var lead = FLEAD + cart.reduce(function (m, x) { return Math.max(m, lineOf(x).lead - FLEAD); }, 0);
    var min = earliest(now, lead, FCL, FBK);
    dateEl.min = min;
    if (!dateEl.value || dateEl.value < min) dateEl.value = min;
    minNote.textContent = minNote.getAttribute('data-tpl').replace('{date}', fmtDate(min)).replace('{n}', lead);
    var bad = FCL.indexOf(wday(dateEl.value)) >= 0 ? 'data-closed-msg' : FBK.indexOf(dateEl.value) >= 0 ? 'data-booked-msg' : '';
    lateWarn.hidden = !bad; if (bad) $('span', lateWarn).textContent = lateWarn.getAttribute(bad);
  };
  dateEl.addEventListener('change', checkDate); checkDate();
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
    ['name', 'phone', 'date'].forEach(function (k) {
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
