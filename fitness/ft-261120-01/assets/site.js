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

// Mẫu Dance studio (kiểu app): tab theo #hash (Trang chủ · Lịch học · Bảng giá · Đăng ký), giữ vị trí cuộn mỗi tab;
// lịch học: "bây giờ" theo site.timezone (?now=YYYY-MM-DDTHH:MM để thử), thanh 7 ngày mặc định hôm nay (hôm nay không có lớp → ngày có lớp kế tiếp),
// lọc điệu nhảy / trình độ / độ tuổi, đánh dấu lớp đang học + lớp kế tiếp, thẻ "lớp kế tiếp" ở cột trái;
// bảng giá: chi phí mỗi tháng của từng gói theo số buổi / tuần (cùng công thức monthlyCost trong render.mjs), gói rẻ nhất có nhãn;
// đăng ký: nhận lớp / gói / học thử đã chọn, ngày học = lần kế tiếp của lớp đó, trình độ + nhóm tuổi; gửi Google Form hoặc tin nhắn soạn sẵn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { var i = Math.round(v * 100) % 100 === 0 || /^(KRW|JPY|VND|IDR)$/.test(cur); return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: i ? 0 : 2, maximumFractionDigits: i ? 0 : 2 }).format(v); };
  var pad = function (x) { return (x < 10 ? '0' : '') + x; };

  // ── Giờ địa phương của studio ──
  var tz = body.getAttribute('data-tz');
  var now = (function () {
    var q = /[?&]now=(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})/.exec(location.search);
    if (q) return { y: +q[1], m: +q[2], d: +q[3], min: +q[4] * 60 + +q[5] };
    var parts = {};
    try { new Intl.DateTimeFormat('en-US', { timeZone: tz || undefined, year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (p) { parts[p.type] = p.value; }); }
    catch (e) { var x = new Date(); parts = { year: x.getFullYear(), month: x.getMonth() + 1, day: x.getDate(), hour: x.getHours(), minute: x.getMinutes() }; }
    return { y: +parts.year, m: +parts.month, d: +parts.day, min: (+parts.hour % 24) * 60 + +parts.minute };
  })();
  var today = new Date(now.y, now.m - 1, now.d);
  var wdToday = today.getDay();
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var addDays = function (n) { return new Date(now.y, now.m - 1, now.d + n); };
  var offsetOf = function (day) { return (day - wdToday + 7) % 7; };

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

  // ── Buổi biểu diễn: đếm ngày ──
  var sh = $('[data-show]');
  if (sh) {
    var SL = JSON.parse(sh.getAttribute('data-l') || '{}');
    var p = sh.getAttribute('data-show').split('-');
    var days = Math.round((new Date(+p[0], +p[1] - 1, +p[2]) - today) / 864e5);
    if (days < 0) sh.hidden = true;
    else { $('[data-show-n]', sh).textContent = days === 0 ? '★' : days; $('[data-show-u]', sh).textContent = days === 0 ? SL.today : SL.days; }
  }

  // ── Lịch học ──
  var cls = $$('.cls');
  var filters = { style: 'all', level: 'all', age: 'all' }, day = null;
  var liveL = body.getAttribute('data-live') || '', nextL = body.getAttribute('data-next') || '';
  // Lớp đang học / kế tiếp (tính theo tuần, bắt đầu từ hôm nay)
  var rel = function (li) { var d = offsetOf(+li.getAttribute('data-day')); return d * 1440 + +li.getAttribute('data-start'); };
  var live = cls.filter(function (li) { return +li.getAttribute('data-day') === wdToday && +li.getAttribute('data-start') <= now.min && now.min < +li.getAttribute('data-end'); });
  var upcoming = cls.filter(function (li) { return rel(li) > now.min && !li.classList.contains('is-full'); }).sort(function (a, b) { return rel(a) - rel(b); });
  if (!upcoming.length) upcoming = cls.filter(function (li) { return !li.classList.contains('is-full'); }).sort(function (a, b) { return rel(a) + (rel(a) <= now.min ? 7 * 1440 : 0) - rel(b) - (rel(b) <= now.min ? 7 * 1440 : 0); });
  var nextLi = upcoming[0];
  live.forEach(function (li) { li.classList.add('is-live'); var b = $('[data-now]', li); b.hidden = false; b.textContent = liveL; });
  if (nextLi) {
    nextLi.classList.add('is-next'); var b = $('[data-now]', nextLi); b.hidden = false; b.textContent = nextL;
    var card = $('[data-next-card]');
    if (card) {
      var a = $('[data-pick-class]', nextLi);
      $('[data-next-t]', card).textContent = a ? a.getAttribute('data-pick-class') : '';
      card.hidden = false;
    }
  }
  var empty = $('[data-empty]');
  var apply = function () {
    var shown = 0;
    $$('[data-day-group]').forEach(function (g) {
      var gd = g.getAttribute('data-day-group'), n = 0;
      $$('.cls', g).forEach(function (li) {
        var ok = (filters.style === 'all' || li.getAttribute('data-style') === filters.style) && (filters.level === 'all' || li.getAttribute('data-level') === filters.level) && (filters.age === 'all' || li.getAttribute('data-age') === filters.age);
        li.hidden = !ok; if (ok) n++;
      });
      var vis = (day === 'all' || day === gd) && n > 0;
      g.hidden = !vis; if (vis) shown += n;
    });
    if (empty) empty.hidden = shown > 0;
    $$('[data-wd]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-wd') === day)); });
  };
  var wds = $$('[data-wd]');
  wds.forEach(function (b) {
    var d = b.getAttribute('data-wd');
    if (d !== 'all') { var dt = addDays(offsetOf(+d)); $('[data-wd-date]', b).textContent = dt.getDate(); if (+d === wdToday) b.classList.add('is-today'); }
    b.addEventListener('click', function () { day = d; apply(); });
  });
  if (wds.length) {
    var has = wds.filter(function (b) { return b.getAttribute('data-wd') !== 'all'; }).map(function (b) { return +b.getAttribute('data-wd'); });
    var first = has.sort(function (a, b) { return offsetOf(a) - offsetOf(b); })[0];
    if (has.indexOf(wdToday) >= 0) {
      var left = cls.some(function (li) { return +li.getAttribute('data-day') === wdToday && +li.getAttribute('data-end') > now.min; });
      first = left ? wdToday : (nextLi ? +nextLi.getAttribute('data-day') : wdToday);
    }
    day = String(first);
  }
  $$('[data-filter]').forEach(function (g) {
    var key = g.getAttribute('data-filter');
    $$('button', g).forEach(function (b) { b.addEventListener('click', function () { filters[key] = b.getAttribute('data-v'); $$('button', g).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); apply(); }); });
  });
  var setStyle = function (id) {
    var g = $('[data-filter="style"]'); if (!g) return;
    filters.style = id; $$('button', g).forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-v') === id)); });
    day = 'all'; scrolls.classes = 0; apply();
  };
  $$('[data-go-style]').forEach(function (a) { a.addEventListener('click', function () { setStyle(a.getAttribute('data-go-style')); }); });
  apply();

  // ── So sánh gói ──
  var calc = $('[data-calc]');
  var best = null;
  var monthly = function (x, pw) {
    var m = pw * 52 / 12;
    if (x.kind === 'drop') return m * x.price;
    if (x.kind === 'pack') return x.price * Math.max(m / (x.classes || 1), x.validDays > 0 ? 30 / x.validDays : 0);
    if (x.kind === 'unlimited') return x.price;
    if (x.kind === 'weekly') return pw <= x.classes ? x.price : null;
    return null;
  };
  var round = function (v) { return /^(KRW|JPY|VND|IDR)$/.test(cur) ? Math.round(v / 100) * 100 : Math.round(v); };
  var runCalc = function () {
    if (!calc) return;
    var CL = JSON.parse(calc.getAttribute('data-l') || '{}');
    var passes = JSON.parse(calc.getAttribute('data-passes') || '[]');
    var r = $('[name="pw"]:checked', calc), pw = r ? +r.value : 2, m = pw * 52 / 12;
    var rows = passes.map(function (x) { return { x: x, c: monthly(x, pw) }; });
    var ok = rows.filter(function (r) { return r.c != null; });
    best = ok.length ? ok.reduce(function (a, b) { return b.c < a.c ? b : a; }).x.id : null;
    rows.forEach(function (r) {
      var li = $('[data-cmp-id="' + r.x.id + '"]', calc);
      li.classList.toggle('is-best', r.x.id === best); li.classList.toggle('is-na', r.c == null);
      $('[data-cmp-m]', li).textContent = r.c == null ? CL.na : CL.month.replace('{price}', money(round(r.c)));
      $('[data-cmp-e]', li).textContent = r.c == null ? '' : CL.each.replace('{price}', money(round(r.c / m)));
    });
    $$('[data-pass]').forEach(function (li) { $('[data-best]', li).hidden = li.getAttribute('data-pass') !== best; });
  };
  if (calc) calc.addEventListener('change', runCalc);
  runCalc();

  // ── Đăng ký ──
  var form = $('[data-req]');
  if (!form) return;
  var chosen = $('[data-chosen]', form), dateEl = $('[data-date]', form), lvEl = $('[data-level]', form), agEl = $('[data-age]', form), kid = $('[data-kid-msg]', form);
  var pick = { label: form.getAttribute('data-trial') || '', wait: false };
  dateEl.min = iso(today); dateEl.value = iso(today);
  var setChosen = function () { if (pick.label) chosen.textContent = pick.label; };
  var syncKid = function () { var o = agEl && agEl.selectedOptions[0]; if (kid) kid.hidden = !(o && o.getAttribute('data-minor')); };
  if (agEl) agEl.addEventListener('change', syncKid);
  $$('[data-pick-class]').forEach(function (a) {
    a.addEventListener('click', function () {
      var d = +a.getAttribute('data-pick-day'), tm = a.getAttribute('data-pick-time').split(':');
      var off = offsetOf(d); if (off === 0 && +tm[0] * 60 + +tm[1] <= now.min) off = 7;
      dateEl.value = iso(addDays(off));
      if (lvEl && a.getAttribute('data-pick-level')) lvEl.value = a.getAttribute('data-pick-level');
      if (agEl && a.getAttribute('data-pick-age')) agEl.value = a.getAttribute('data-pick-age');
      pick = { label: a.getAttribute('data-pick-class') + (form.getAttribute('data-trial') ? ' · ' + form.getAttribute('data-trial') : ''), wait: !!a.getAttribute('data-wait') };
      setChosen(); syncKid(); chosen.classList.toggle('is-wait', pick.wait);
      scrolls.join = 0;
    });
  });
  $$('[data-pick-pass]').forEach(function (a) { a.addEventListener('click', function () { pick = { label: a.getAttribute('data-pick-pass'), wait: false }; setChosen(); chosen.classList.remove('is-wait'); scrolls.join = 0; }); });
  $$('[data-pick-trial]').forEach(function (a) { a.addEventListener('click', function () { if (form.getAttribute('data-trial')) { pick = { label: form.getAttribute('data-trial'), wait: false }; setChosen(); } scrolls.join = 0; }); });
  syncKid();

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var optText = function (el) { return el && el.selectedOptions[0] ? el.selectedOptions[0].textContent : ''; };
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var price = (/·\s*([^·]+)$/.exec(pick.label) || [])[1] || '';
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: (pick.wait ? '[waitlist] ' : '') + (pick.label || chosen.textContent), version: optText(lvEl), qty: optText(agEl),
      date: get('date'), note: get('note'), price: price.trim(), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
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
