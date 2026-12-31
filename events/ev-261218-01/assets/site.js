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

// Mẫu Cho thuê đồ tiệc, nhà hơi (kiểu app): tab theo #hash (Trang chủ · Đồ thuê · Lên kế hoạch · Đặt), giữ vị trí cuộn mỗi tab.
// Ngày tiệc (chọn ở Trang chủ hoặc tab Đặt, đồng bộ) → mỗi món còn mấy cái (số cái có − đã cho thuê ngày đó), giới hạn số lượng;
// giỏ đồ (+/−) → số món trên tab Đặt + nút "tiếp tục"; sân có vừa không (dài × rộng + khoảng chừa) cho từng nhà hơi;
// số khách → bàn, ghế, khăn, lều nhỏ nhất đủ chỗ → "thêm hết vào giỏ"; báo giá: thời gian thuê × hệ số, đơn tối thiểu, bao cát theo mặt bằng
// mỗi nhà hơi, phí giao theo vùng (miễn khi đủ mức), bảo hiểm hư hỏng %, tổng + cọc %; trong nhà → kiểm tra chiều cao trần.
// Gửi Google Form hoặc tin nhắn soạn sẵn. ?today=YYYY-MM-DD để thử ngày (mặc định hôm nay).
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { var i = Math.round(v * 100) % 100 === 0; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: i ? 0 : 2, maximumFractionDigits: i ? 0 : 2 }).format(v); };
  var num = function (v) { return new Intl.NumberFormat(loc, { maximumFractionDigits: 1 }).format(v); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var D = JSON.parse(body.getAttribute('data-d') || '{}');
  var items = D.items || [], byId = {};
  items.forEach(function (x) { byId[x.id] = x; });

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

  var form = $('[data-req]');
  var Q = form ? JSON.parse(form.getAttribute('data-l') || '{}') : {};

  // ── Ngày tiệc ──
  var pad = function (x) { return (x < 10 ? '0' : '') + x; };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var parse = function (s) { var p = (s || '').split('-'); return p.length === 3 ? new Date(+p[0], +p[1] - 1, +p[2]) : null; };
  var tq = /[?&]today=(\d{4}-\d{2}-\d{2})/.exec(location.search);
  var today = tq ? parse(tq[1]) : new Date();
  today = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  var first = new Date(today); first.setDate(first.getDate() + (D.lead || 0));
  for (var k = 0; k < 7 && (D.closed || []).indexOf(first.getDay()) >= 0; k++) first.setDate(first.getDate() + 1);
  var dateEls = $$('[data-party-date], [data-date]');
  var date = '';
  var fmtDate = function (s) { var d = parse(s); return d ? new Intl.DateTimeFormat(loc, { weekday: 'short', month: 'short', day: 'numeric' }).format(d) : ''; };
  var left = function (x) { return Math.max(0, x.u - (date && D.booked[date] && +D.booked[date][x.id] || 0)); };
  dateEls.forEach(function (el) {
    el.min = iso(first);
    el.addEventListener('change', function () { setDate(el.value); });
  });

  // ── Giỏ đồ ──
  var qtyEls = $$('[data-qty]');
  var qty = function (id) { var el = $('[data-qty="' + id + '"]'); return el ? Math.max(0, Math.floor(+el.value || 0)) : 0; };
  var setQty = function (id, n) {
    var el = $('[data-qty="' + id + '"]'), x = byId[id]; if (!el || !x) return;
    el.value = Math.max(0, Math.min(left(x), Math.floor(n) || 0));
  };
  qtyEls.forEach(function (el) {
    var li = el.closest('.job');
    $$('button[data-d]', li).forEach(function (b) { b.addEventListener('click', function () { setQty(el.getAttribute('data-qty'), qty(el.getAttribute('data-qty')) + +b.getAttribute('data-d')); update(); }); });
    el.addEventListener('input', function () { update(); });
    el.addEventListener('change', function () { setQty(el.getAttribute('data-qty'), el.value); update(); });
  });
  $$('button[data-group]').forEach(function (b) { b.addEventListener('click', function () { setGroup(b.getAttribute('data-group')); }); });
  var setGroup = function (id) {
    $$('button[data-group]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-group') === id)); });
    $$('.job').forEach(function (li) { li.hidden = !(id === 'all' || li.getAttribute('data-group') === id); });
  };
  $$('[data-go-group]').forEach(function (a) { a.addEventListener('click', function () { setGroup(a.getAttribute('data-go-group')); }); });
  var toDate = $('[data-to-date]');
  if (toDate) toDate.addEventListener('click', function () { setTimeout(function () { var d = $('[data-party-date]'); if (d) { d.focus(); if (d.showPicker) try { d.showPicker(); } catch (e) {} } }, 50); });

  function setDate(v) {
    date = v && v >= iso(first) ? v : (v || '');
    dateEls.forEach(function (el) { if (el.value !== v) el.value = v; });
    update();
  }

  // ── Sân có vừa không ──
  var yl = $('[data-yard-l]'), yw = $('[data-yard-w]');
  var fit = function () {
    if (!yl) return;
    var l = (+yl.value || 0) * D.ftPerUnit, w = (+yw.value || 0) * D.ftPerUnit, c = D.clearance;
    $$('[data-fit-id]').forEach(function (li) {
      var x = byId[li.getAttribute('data-fit-id')], say = $('[data-fit-say]', li);
      if (!(l > 0 && w > 0) || !x || !x.s) { li.className = ''; say.textContent = ''; return; }
      var a = x.s.w + 2 * c, b = x.s.l + 2 * c, ok = (a <= w && b <= l) || (a <= l && b <= w);
      li.className = ok ? 'is-ok' : 'is-no'; say.textContent = ok ? Q.fits : Q.nofit;
    });
  };
  if (yl) { yl.addEventListener('input', fit); yw.addEventListener('input', fit); }

  // ── Số khách → bàn ghế lều ──
  var gbox = $('[data-guests]');
  var plan = [];
  var planCalc = function () {
    if (!gbox) return;
    var GL = JSON.parse(gbox.getAttribute('data-l')), P = D.planner || {};
    var n = Math.max(0, Math.floor(+$('[data-guest-n]', gbox).value || 0));
    var kind = $('[data-table-kind]', gbox).value;
    var seats = kind === 'round' ? +P.round || 8 : +P.banquet || 8;
    var tid = kind === 'round' ? P.roundId : P.banquetId;
    plan = [];
    var out = [];
    if (n > 0) {
      var tables = Math.ceil(n / seats);
      if (tid && byId[tid]) { plan.push([tid, tables]); out.push(GL[kind].replace('{n}', tables) + ' · ' + byId[tid].n); }
      if (P.chairId && byId[P.chairId]) { plan.push([P.chairId, n]); out.push(GL.chairs.replace('{n}', n)); }
      if (P.linenId && byId[P.linenId]) { plan.push([P.linenId, tables]); out.push(GL.linens.replace('{n}', tables)); }
      if ($('[data-want-tent]', gbox).checked) {
        var per = +P.sqftPerGuest || 12, best = null;
        (P.tents || []).forEach(function (id) {
          var x = byId[id]; if (!x || !x.s) return;
          var cap = Math.floor(x.s.w * x.s.l / per);
          if (cap >= n && (!best || cap < best.cap)) best = { id: id, cap: cap };
        });
        if (best) { plan.push([best.id, 1]); out.push(GL.tent.replace('{name}', byId[best.id].n).replace('{n}', best.cap)); }
        else out.push(GL.noTent);
      }
    }
    $('[data-plan-out]', gbox).innerHTML = out.map(function (s) { return '<li></li>'; }).join('');
    $$('[data-plan-out] li', gbox).forEach(function (li, i) { li.textContent = out[i]; });
    $('[data-plan-add]', gbox).disabled = !plan.length;
    var mirror = $('[data-guests-mirror]'); if (mirror && n) mirror.value = n;
  };
  if (gbox) {
    $$('input, select', gbox).forEach(function (el) { el.addEventListener('input', planCalc); el.addEventListener('change', planCalc); });
    $('[data-plan-add]', gbox).addEventListener('click', function () {
      plan.forEach(function (p) { setQty(p[0], p[1]); });
      update(); location.hash = 'rentals';
    });
  }

  // ── Báo giá ──
  var radio = function (name) { var el = form && form.querySelector('input[name="' + name + '"]:checked'); return el ? el.value : ''; };
  var find = function (list, id) { for (var i = 0; i < (list || []).length; i++) if (list[i].id === id) return list[i]; return (list || [])[0] || null; };
  var quote = { list: '', total: 0, deposit: 0 };
  function update() {
    // còn mấy cái
    var dateBar = $('[data-date-text]');
    if (dateBar) dateBar.textContent = date ? Q.dateText.replace('{date}', fmtDate(date)) : Q.pick;
    var freeN = 0;
    qtyEls.forEach(function (el) {
      var x = byId[el.getAttribute('data-qty')], li = el.closest('.job'), n = left(x);
      el.max = n; if (+el.value > n) el.value = n;
      var lf = $('[data-left]', li);
      lf.textContent = date ? (n ? Q.left.replace('{n}', n).replace('{u}', x.u) : Q.none) : '';
      lf.className = 'left' + (date && !n ? ' is-out' : '');
      li.classList.toggle('is-out', !!date && !n);
      li.classList.toggle('is-on', +el.value > 0);
      if (n) freeN++;
    });
    var sum = $('[data-avail-sum]');
    if (sum) { sum.hidden = !date; if (date) sum.textContent = Q.sum.replace('{date}', fmtDate(date)).replace('{free}', freeN).replace('{total}', items.length); }
    // giỏ
    var lines = items.map(function (x) { return { x: x, q: qty(x.id) }; }).filter(function (l) { return l.q > 0; });
    var count = lines.reduce(function (s, l) { return s + l.q; }, 0);
    var perDay = r2(lines.reduce(function (s, l) { return s + l.x.p * l.q; }, 0));
    $$('[data-cart-n]').forEach(function (b) { b.hidden = !lines.length; b.textContent = lines.length; });
    var ct = $('[data-cart-text]'); if (ct) ct.textContent = lines.length ? Q.cart.replace('{n}', count).replace('{price}', money(perDay)) : Q.cartEmpty;
    if (!form) return;
    $('[data-cart-empty]', form).hidden = !!lines.length;
    var ul = $('[data-cart-l]', form); ul.innerHTML = '';
    lines.forEach(function (l) {
      var li = document.createElement('li'), a = document.createElement('span'), b = document.createElement('b');
      a.textContent = l.q + ' × ' + l.x.n; b.textContent = money(l.x.p * l.q); li.appendChild(a); li.appendChild(b); ul.appendChild(li);
    });
    var dur = find(D.durations, radio('duration')), zone = find(D.zones, radio('zone')), surf = find(D.surfaces, radio('surface'));
    var mult = dur ? dur.mult : 1;
    var inf = lines.reduce(function (s, l) { return s + (l.x.inf ? l.q : 0); }, 0);
    var res = { sub: perDay, rent: 0, min: false, bags: 0, del: 0, delFree: false, waiver: 0, total: 0, dep: 0 };
    if (perDay > 0) {
      var rent0 = r2(perDay * mult);
      res.min = D.minOrder > 0 && rent0 < D.minOrder; res.rent = res.min ? D.minOrder : rent0;
      res.bags = r2((surf ? surf.fee : 0) * inf);
      var zf = zone ? zone.fee : 0;
      res.delFree = zf > 0 && zone.free && D.freeOver > 0 && res.rent >= D.freeOver; res.del = res.delFree ? 0 : zf;
      var wv = $('[data-waiver]', form);
      res.waiver = wv && wv.checked ? r2(res.rent * D.waiver / 100) : 0;
      res.total = r2(res.rent + res.bags + res.del + res.waiver);
      res.dep = Math.round(res.total * D.deposit / 100);
    }
    var set = function (k, v) { var el = $('[data-s-' + k + ']', form); if (el) el.textContent = v; };
    var row = function (k, on) { var el = $('[data-s-' + k + '-row]', form); if (el) el.hidden = !on; };
    set('rent', perDay ? money(res.min ? r2(perDay * mult) : res.rent) : '—');
    row('min', res.min); set('min', '+' + money(r2(res.rent - perDay * mult)));
    row('bags', res.bags > 0); set('bags-l', Q.bags.replace('{n}', inf)); set('bags', money(res.bags));
    row('del', perDay > 0 && zone && zone.fee > 0); set('del-l', (res.delFree ? Q.delFree : Q.del).replace('{zone}', zone ? zone.n : '')); set('del', money(res.del));
    row('waiver', res.waiver > 0); set('waiver', money(res.waiver));
    set('total', perDay ? money(res.total) : '—'); set('dep', perDay ? money(res.dep) : '—');
    // trần nhà khi dựng trong nhà
    var cw = $('[data-ceiling-wrap]', form), msgs = [];
    if (cw) {
      cw.hidden = !(surf && surf.indoor);
      var ch = (+$('[data-ceiling]', form).value || 0) * D.ftPerUnit;
      if (surf && surf.indoor && ch > 0) lines.forEach(function (l) {
        if (l.x.inf && l.x.s && l.x.s.h + 1 > ch) msgs.push(Q.ceiling.replace('{name}', l.x.n).replace('{h}', D.metric ? num(Math.round((l.x.s.h + 1) / D.ftPerUnit * 10) / 10) + ' m' : Math.ceil(l.x.s.h + 1) + ' ft'));
      });
    }
    // ngày
    var d = parse(date);
    if (date && d) {
      if ((D.closed || []).indexOf(d.getDay()) >= 0) msgs.unshift(Q.closed);
      else if (date < iso(first)) msgs.unshift(Q.lead.replace('{date}', fmtDate(iso(first))));
    }
    var dm = $('[data-date-msg]', form); dm.textContent = msgs.join(' '); dm.hidden = !msgs.length;
    quote = {
      list: lines.map(function (l) { return l.q + ' × ' + l.x.n; }).join(', '),
      dur: dur ? dur.n : '', place: [zone ? zone.n : '', surf ? surf.n : ''].filter(Boolean).join(' · '),
      total: res.total, deposit: res.dep, waiver: res.waiver > 0,
    };
    body.setAttribute('data-total', res.total);
  }
  if (form) $$('input[name="duration"], input[name="zone"], input[name="surface"], [data-waiver], [data-ceiling]', form).forEach(function (el) { el.addEventListener('change', update); el.addEventListener('input', update); });
  planCalc();
  setDate('');
  if (!form) return;

  // ── Gửi ──
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    update();
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: quote.list || Q.empty, version: quote.dur, size: quote.place,
      date: [get('date'), get('time')].filter(Boolean).join(' · '), address: get('address'), qty: get('guests'), note: get('note'),
      price: quote.total ? money(quote.total) + (quote.deposit ? ' · ' + money(quote.deposit) : '') : '', page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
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
