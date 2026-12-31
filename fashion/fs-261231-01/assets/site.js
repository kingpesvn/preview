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

// Mẫu Tiệm trang sức: chip lọc loại + kim loại (mỗi nhóm một lựa chọn), tìm không dấu, sắp xếp (giá, nhẹ nhất), ô bộ sưu tập nhảy tới lọc.
// Tìm cỡ nhẫn (chu vi mm → cỡ Mỹ / cỡ Ấn; cùng công thức ringSize trong render.mjs) và cỡ vòng (bề ngang bàn tay → cỡ nhỏ nhất vừa).
// Trang sản phẩm: đổi cỡ / chiều dài thì đổi giá và bảng tách giá (giá kim loại, tiền công, thuế), khắc chữ (bắt buộc nhập chữ khi chọn),
// hộp quà, số lượng, thêm vào giỏ. Giỏ lưu theo khu vực (localStorage, có try/catch); giao có bảo hiểm (miễn phí từ mức) hoặc nhận tại tiệm.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var plain = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var STORE = body.getAttribute('data-store') || 'kp-jewel';
  var load = function (k, d) { try { var v = JSON.parse(localStorage.getItem(STORE + k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  var save = function (k, v) { try { localStorage.setItem(STORE + k, JSON.stringify(v)); } catch (e) { /* không lưu được: giỏ chỉ sống trong trang */ } };
  var cur = body.getAttribute('data-currency');
  var fmt = new Intl.NumberFormat(body.getAttribute('data-locale') || 'en-US', { style: 'currency', currency: cur, maximumFractionDigits: /^(INR|JPY|KRW|VND|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (v) { return fmt.format(v); };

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
    var cards = $$('.card', grid);
    var st = { type: '', metal: '', q: '', sort: '' };
    var count = $('[data-count]'), empty = $('[data-empty]');
    var apply = function () {
      var shown = 0, list = cards.slice();
      if (st.sort === 'asc' || st.sort === 'desc') list.sort(function (a, b) { var d = a.getAttribute('data-price') - b.getAttribute('data-price'); return st.sort === 'asc' ? d : -d; });
      if (st.sort === 'light') list.sort(function (a, b) { return a.getAttribute('data-grams') - b.getAttribute('data-grams'); });
      list.forEach(function (c) {
        var ok = (!st.type || c.getAttribute('data-type') === st.type) && (!st.metal || c.getAttribute('data-metal') === st.metal) && (!st.q || c.getAttribute('data-name').indexOf(st.q) >= 0);
        c.hidden = !ok; if (ok) shown++; grid.appendChild(c);
      });
      if (count) count.textContent = count.getAttribute('data-count').replace('{n}', shown);
      if (empty) empty.hidden = shown > 0;
      $$('.chip[data-f]').forEach(function (b) { var on = st[b.getAttribute('data-f')] === b.getAttribute('data-v'); b.classList.toggle('is-on', on); b.setAttribute('aria-pressed', on ? 'true' : 'false'); });
    };
    document.addEventListener('click', function (e) {
      var b = e.target.closest('.chip[data-f]');
      if (b) { st[b.getAttribute('data-f')] = b.getAttribute('data-v'); apply(); return; }
      var a = e.target.closest('a[data-jump]');
      if (a) { e.preventDefault(); st.type = a.getAttribute('data-value'); st.metal = ''; apply(); $('#shop').scrollIntoView({ behavior: 'smooth' }); }
      if (e.target.closest('[data-reset]')) { st.type = st.metal = st.q = ''; var s = $('[data-search]'); if (s) s.value = ''; apply(); }
    });
    var search = $('[data-search]');
    if (search) search.addEventListener('input', function () { st.q = plain(search.value.trim()); apply(); });
    var sort = $('[data-sort]');
    if (sort) sort.addEventListener('change', function () { st.sort = sort.value; apply(); });
    apply();
  }

  // ── Tìm cỡ nhẫn (cùng công thức ringSize trong render.mjs) ──
  var ringSize = function (c) {
    if (!(c >= 38 && c <= 80)) return null;
    var d = c / Math.PI;
    return { diameter: Math.round(d * 10) / 10, us: Math.min(16, Math.max(1, Math.round(((d - 11.63) / 0.8128) * 2) / 2)), ind: Math.min(35, Math.max(1, Math.round(c - 40))) };
  };
  var rf = $('[data-ring]');
  if (rf) {
    var RL = JSON.parse(rf.getAttribute('data-l'));
    var rPaint = function () {
      var r = ringSize(parseFloat($('[data-circ]', rf).value));
      $('[data-ring-out]', rf).innerHTML = r ? esc(RL.out).replace('{us}', '<b>' + r.us + '</b>').replace('{in}', '<b>' + r.ind + '</b>').replace('{d}', r.diameter) : esc(RL.bad);
    };
    rf.addEventListener('input', rPaint); rf.addEventListener('submit', function (e) { e.preventDefault(); }); rPaint();
  }
  var bf = $('[data-bangle]');
  if (bf) {
    var BL = JSON.parse(bf.getAttribute('data-l')), SZ = JSON.parse(bf.getAttribute('data-sizes')).sort(function (a, b) { return a.mm - b.mm; });
    var bPaint = function () {
      var w = parseFloat($('[data-width]', bf).value) || 0;
      var s = w ? SZ.filter(function (x) { return x.mm >= w; })[0] : null;
      $('[data-bangle-out]', bf).innerHTML = s ? esc(BL.out).replace('{size}', '<b>' + esc(s.label) + '</b>').replace('{mm}', s.mm) : esc(BL.big);
      $$('tr[data-mm]', bf).forEach(function (tr) { tr.classList.toggle('is-on', !!s && +tr.getAttribute('data-mm') === s.mm); });
    };
    bf.addEventListener('input', bPaint); bf.addEventListener('submit', function (e) { e.preventDefault(); }); bPaint();
  }

  // ── Giỏ hàng ──
  var dlg = $('[data-bag]');
  var items = load('-bag', []);
  if (!Array.isArray(items)) items = [];
  var list = $('[data-bag-list]', dlg), bagBody = $('[data-bag-body]', dlg), emptyMsg = $('[data-bag-empty]', dlg);
  var fee = +dlg.getAttribute('data-fee') || 0, free = dlg.getAttribute('data-free') === '' ? null : +dlg.getAttribute('data-free');
  var method = function () { var r = dlg.querySelector('input[name="method"]:checked'); return r ? r.value : 'ship'; };
  var totals = function () {
    var sub = items.reduce(function (s, x) { return s + x.price * x.qty; }, 0);
    var shipping = method() === 'ship' && items.length > 0;
    var ship = !shipping ? 0 : free != null && sub >= free ? 0 : fee;
    return { sub: sub, ship: ship, total: sub + ship, shipping: shipping, qty: items.reduce(function (s, x) { return s + x.qty; }, 0) };
  };
  var paint = function () {
    var tt = totals();
    $$('[data-bag-count]').forEach(function (b) { b.textContent = tt.qty; b.hidden = !tt.qty; });
    emptyMsg.hidden = items.length > 0; bagBody.hidden = !items.length;
    list.innerHTML = items.map(function (x, i) {
      return '<li><a href="' + esc(x.href) + '"><img src="' + esc(x.img) + '" alt="" width="72" height="72"></a><div class="bi"><a href="' + esc(x.href) + '"><b>' + esc(x.name) + '</b></a>'
        + '<small>' + esc(x.opts || '') + '</small><span>' + esc(money(x.price)) + '</span></div>'
        + '<div class="bq"><button type="button" data-i="' + i + '" data-d="-1" aria-label="−">−</button><b>' + x.qty + '</b><button type="button" data-i="' + i + '" data-d="1" aria-label="+">+</button></div>'
        + '<button type="button" class="bx" data-rm="' + i + '" aria-label="' + esc(list.getAttribute('data-remove')) + '">✕</button></li>';
    }).join('');
    $('[data-s-sub]', dlg).textContent = money(tt.sub);
    var shipEl = $('[data-s-ship]', dlg);
    shipEl.textContent = tt.ship ? money(tt.ship) : shipEl.getAttribute('data-free-label');
    shipEl.parentNode.hidden = !tt.shipping;
    var so = $('[data-ship-only]', dlg); if (so) so.hidden = !tt.shipping;
    $('[data-s-total]', dlg).textContent = money(tt.total);
    var fb = $('[data-freebar]', dlg);
    fb.hidden = !(free != null && fee && tt.shipping);
    if (!fb.hidden) {
      var left = free - tt.sub;
      $('[data-freebar-text]', fb).textContent = left > 0 ? dlg.getAttribute('data-free-tpl').replace('{n}', money(left)) : dlg.getAttribute('data-free-ok');
      $('[data-freebar-fill]', fb).style.width = Math.min(100, Math.round(tt.sub / free * 100)) + '%';
    }
  };
  var store = function () { save('-bag', items); paint(); };
  list.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return;
    if (b.hasAttribute('data-rm')) items.splice(+b.getAttribute('data-rm'), 1);
    else { var x = items[+b.getAttribute('data-i')]; x.qty = Math.max(1, Math.min(10, x.qty + +b.getAttribute('data-d'))); }
    store();
  });
  var openBag = function () { paint(); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); };
  document.addEventListener('click', function (e) { if (e.target.closest('[data-bag-open]')) { e.preventDefault(); openBag(); } });
  $('[data-bag-close]', dlg).addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener('change', function (e) { if (e.target.name === 'method') paint(); });
  window.addEventListener('storage', function (e) { if (e.key === STORE + '-bag') { items = load('-bag', []); paint(); } });
  paint();

  // ── Trang sản phẩm ──
  var pdp = $('[data-product]');
  if (pdp) {
    var PL = JSON.parse(pdp.getAttribute('data-l'));
    var picked = function () { return pdp.querySelector('input[name="size"]:checked'); };
    var eng = $('[data-engrave]', pdp), engBox = $('[data-engr-box]', pdp), engText = $('[data-engr-text]', pdp), gift = $('[data-box]', pdp);
    var bdBox = $('[data-bd-box]', pdp);
    var tot = $('[data-pdp-total]', pdp);
    var unitBase = +(pdp.getAttribute('data-price') || 0);
    var unit = function () {
      var v = picked(); var b = v ? +v.getAttribute('data-price') : unitBase;
      return b + (eng && eng.checked ? +eng.getAttribute('data-add') || 0 : 0) + (gift && gift.checked ? +gift.getAttribute('data-add') || 0 : 0);
    };
    var showBd = function () {
      if (!bdBox) return;
      var v = picked(); var d = v ? JSON.parse(v.getAttribute('data-bd') || 'null') : JSON.parse(bdBox.getAttribute('data-one'));
      if (!d) return;
      var l = $('[data-bd-metal-l]', bdBox);
      l.textContent = l.getAttribute('data-tpl').replace('{g}', d.g).replace('{rate}', money(d.r));
      $('[data-bd-metal]', bdBox).textContent = money(d.m);
      $('[data-bd-making]', bdBox).textContent = money(d.k);
      $('[data-bd-tax]', bdBox).textContent = money(d.x);
    };
    var show = function () { tot.textContent = money(unit()); showBd(); };
    pdp.addEventListener('change', function (e) {
      if (e.target === eng) { engBox.hidden = !eng.checked; if (eng.checked) engText.focus(); }
      $('[data-added]', pdp).hidden = true; show();
    });
    var q = $('[data-qty] input', pdp);
    $$('[data-qty] button', pdp).forEach(function (b) { b.addEventListener('click', function () { q.value = Math.max(1, Math.min(10, (+q.value || 1) + +b.getAttribute('data-d'))); }); });
    $('[data-add-bag]', pdp).addEventListener('click', function () {
      var errE = $('[data-engr-err]', pdp);
      var words = eng && eng.checked ? engText.value.trim() : '';
      if (eng && eng.checked && !words) { errE.hidden = false; engText.setAttribute('aria-invalid', 'true'); engText.focus(); return; }
      errE.hidden = true; if (engText) engText.removeAttribute('aria-invalid');
      var v = picked();
      var opts = [v ? v.value : '', words ? PL.engr.replace('{text}', words) : '', gift && gift.checked ? gift.value : ''].filter(Boolean).join(' · ');
      var key = pdp.getAttribute('data-id') + '|' + opts;
      var qty = Math.max(1, Math.min(10, +q.value || 1));
      var ex = items.filter(function (x) { return x.key === key; })[0];
      if (ex) ex.qty = Math.min(10, ex.qty + qty);
      else items.push({ key: key, id: pdp.getAttribute('data-id'), name: pdp.getAttribute('data-name'), price: unit(), img: pdp.getAttribute('data-img'), href: pdp.getAttribute('data-href'), opts: opts, qty: qty });
      store();
      $('[data-added]', pdp).hidden = false;
    });
    show();
  }

  // ── Đặt hàng ──
  var form = $('[data-checkout]');
  var err = $('[data-err]', form);
  var FL = JSON.parse(form.getAttribute('data-l'));
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var tt = totals();
    return {
      name: get('name'), phone: get('phone'), address: tt.shipping ? FL.ship + ': ' + get('address') : FL.pickup, note: get('note'), date: get('date'),
      product: items.map(function (x) { return x.qty + ' × ' + x.name + (x.opts ? ' (' + x.opts + ')' : ''); }).join('; '),
      qty: String(tt.qty), price: money(tt.total) + (tt.ship ? ' (' + money(tt.sub) + ' + ' + money(tt.ship) + ')' : ''),
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function (o) {
    var ok = true;
    ['name', 'phone'].concat(totals().shipping ? ['address'] : []).forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]');
      var bad = k === 'phone' ? o.phone.replace(/\D/g, '').length < 7 : !(el.value || '').trim();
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
      var btn = $('[data-submit]', form);
      btn.disabled = true;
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
