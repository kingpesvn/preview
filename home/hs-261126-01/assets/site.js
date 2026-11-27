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

// Mẫu Diệt côn trùng: ảnh bên trái đổi theo phần đang đọc; **nhận diện côn trùng** (tab, phím mũi tên); **báo giá nhanh**:
// giá một lần = (giá dịch vụ hợp loài × hệ số loại nhà × hệ số mức độ) + giá thêm mỗi 1.000 sq ft trên baseFt (m² × 10,764);
// các gói có bao loài đó: năm đầu = phí lần đầu + số lần × giá mỗi lần; "gói rẻ hơn khi phải gọi lại từ N lần/năm" = ceil(năm đầu ÷ giá một lần);
// **mùa hoạt động**: tô cột tháng hiện tại (theo múi giờ công ty), liệt kê loài đang hoạt động; **chuẩn bị**: lọc việc theo dịch vụ, đếm việc đã tick,
// thời gian quay lại nhà; **đặt lịch**: ngày nghỉ, khu vực phục vụ, ước tính theo dịch vụ + diện tích ở bảng báo giá. Thử: ?today=YYYY-MM-DD.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/New_York';
  var qs = new URLSearchParams(location.search);
  var parts = {};
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { parts[x.type] = x.value; }); } catch (e) { var d0 = new Date(); parts = { year: d0.getFullYear(), month: ('0' + (d0.getMonth() + 1)).slice(-2), day: ('0' + d0.getDate()).slice(-2) }; }
  var today = /^\d{4}-\d{2}-\d{2}$/.test(qs.get('today') || '') ? qs.get('today') : parts.year + '-' + parts.month + '-' + parts.day;
  var month = +today.slice(5, 7);
  var mcfg = JSON.parse(body.getAttribute('data-money') || '{}');
  var money = function (v) { var r = Math.round(v); try { return new Intl.NumberFormat(mcfg.locale || 'en-US', { style: 'currency', currency: mcfg.currency || 'USD', maximumFractionDigits: 0 }).format(r); } catch (e) { return String(r); } };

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

  // ── Ảnh bên trái theo phần đang đọc ──
  var imgs = $$('[data-side-img]');
  if (imgs.length > 1 && 'IntersectionObserver' in window) {
    var setSide = function (k) {
      if (!imgs.some(function (i) { return i.getAttribute('data-side-img') === k; })) return;
      imgs.forEach(function (i) { i.classList.toggle('on', i.getAttribute('data-side-img') === k); });
    };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setSide(e.target.getAttribute('data-side')); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('[data-side]').forEach(function (s) { io.observe(s); });
  }

  // ── Nhận diện côn trùng ──
  var tabs = $$('[data-pest]');
  var showPest = function (b, focus) {
    tabs.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
    if (focus) b.focus();
  };
  tabs.forEach(function (b, i) {
    b.addEventListener('click', function () { showPest(b); });
    b.addEventListener('keydown', function (e) {
      var k = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
      if (!k) return; e.preventDefault(); showPest(tabs[(i + k + tabs.length) % tabs.length], true);
    });
  });
  $$('[data-hide]').forEach(function (p) { p.hidden = true; p.removeAttribute('data-hide'); });
  if (tabs[0]) showPest(tabs[0]);

  // ── Báo giá nhanh ──
  var calc = $('[data-calc]');
  var D = calc ? JSON.parse(calc.getAttribute('data-d')) : null;
  var CL = calc ? JSON.parse(calc.getAttribute('data-l')) : {};
  var byId = function (list, id) { return (list || []).filter(function (x) { return x.id === id; })[0]; };
  var lastQ = null;
  /** Giá một lần của dịch vụ s với diện tích (sq ft), hệ số nhà, mức độ. */
  var oncePrice = function (s, ft, hm, lm) { return s.p * hm * lm + s.pk * Math.max(0, ft - D.baseFt) / 1000; };
  function runCalc() {
    if (!calc) return;
    var f = new FormData(calc);
    var pest = byId(D.pests, f.get('pest')) || D.pests[0];
    var ft = Math.max(0, +f.get('area') || 0) * (D.m2 ? 10.764 : 1);
    var hm = (byId(D.homes, f.get('home')) || { m: 1 }).m, lm = (byId(D.levels, f.get('level')) || { m: 1 }).m;
    var s = byId(D.svc, pest.s) || D.svc.filter(function (x) { return x.k === 'once' && x.pe.indexOf(pest.id) >= 0; })[0] || D.svc[0];
    var once = oncePrice(s, ft, hm, lm);
    $('[data-c="svc"]', calc).textContent = s.n;
    $('[data-c="once"]', calc).textContent = money(once);
    var plans = D.svc.filter(function (x) { return x.k === 'plan' && x.pe.indexOf(pest.id) >= 0; });
    var ul = $('[data-c="plans"]', calc);
    ul.innerHTML = '';
    if (!plans.length) { var li0 = document.createElement('li'); li0.className = 'muted'; li0.textContent = CL.noPlan; ul.appendChild(li0); }
    var best = null;
    plans.forEach(function (p) {
      var visit = p.p * hm + p.pk * Math.max(0, ft - D.baseFt) / 1000;
      var y1 = p.i + p.v * visit;
      var n = Math.ceil(y1 / Math.max(1, once));
      var li = document.createElement('li');
      li.innerHTML = '<b></b><span class="pc-y"></span><small></small>';
      li.children[0].textContent = p.n;
      li.children[1].textContent = CL.year1.replace('{price}', money(y1));
      li.children[2].textContent = CL.perVisit.replace('{price}', money(visit)) + ' · ' + CL.visits.replace('{n}', p.v) + (p.i ? ' · ' + CL.initial.replace('{price}', money(p.i)) : '') + ' — ' + (p.a ? CL.after : n <= 12 ? CL.breakeven.replace('{n}', n) : CL.never);
      li.setAttribute('data-n', n);
      ul.appendChild(li);
      if (!p.a && (!best || n < best.n)) best = { n: n, li: li };
    });
    if (best && best.n <= 3) best.li.classList.add('is-best');
    lastQ = { svc: s, once: once, pest: pest, ft: ft, hm: hm, lm: lm, area: f.get('area'), home: calc.querySelector('[name="home"]:checked'), level: calc.querySelector('[name="level"]:checked') };
    runBook();
  }
  if (calc) { calc.addEventListener('input', runCalc); calc.addEventListener('change', runCalc); }
  $$('[data-pick-pest]').forEach(function (a) {
    a.addEventListener('click', function () {
      var id = a.getAttribute('data-pick-pest');
      if (calc) { var sel = calc.querySelector('[name="pest"]'); if (sel) sel.value = id; }
      var bs = bookForm && bookForm.querySelector('[name="pest"]'); if (bs) bs.value = id;
      var svc = a.getAttribute('data-pick-svc'); var bv = bookForm && bookForm.querySelector('[name="svc"]'); if (svc && bv) bv.value = svc;
      runCalc();
    });
  });

  // ── Mùa hoạt động ──
  var cal = $('[data-cal]');
  if (cal) {
    $$('[data-m="' + month + '"]', cal).forEach(function (c) { c.classList.add('cur'); });
    var act = $$('[data-pest-row]', cal).filter(function (r) { var c = r.querySelector('td[data-m="' + month + '"]'); return c && c.classList.contains('on'); }).map(function (r) { return r.getAttribute('data-name'); });
    var nt = $('[data-now-t]'), now = $('[data-now]');
    if (nt && now) { nt.textContent = act.length ? nt.getAttribute('data-l').replace('{list}', act.join(', ')) : nt.getAttribute('data-none'); now.hidden = false; }
  }

  // ── Chuẩn bị ──
  var prep = $('[data-prep]');
  if (prep) {
    var ps = $('[data-prep-svc]', prep), re = JSON.parse(prep.getAttribute('data-re') || '{}');
    var runPrep = function () {
      var id = ps ? ps.value : '';
      var items = $$('.prep-list li', prep);
      items.forEach(function (li) { var f = li.getAttribute('data-for'); li.hidden = !(f === 'all' || !id || (' ' + f + ' ').indexOf(' ' + id + ' ') >= 0); });
      var vis = items.filter(function (li) { return !li.hidden; });
      var done = vis.filter(function (li) { return li.querySelector('input').checked; }).length;
      $('[data-prep-n]', prep).textContent = done + ' / ' + vis.length + (vis.length && done === vis.length ? ' · ' + prep.getAttribute('data-l') : '');
      $('[data-prep-bar]', prep).style.width = (vis.length ? (done / vis.length) * 100 : 0) + '%';
      var h = re[id] || 0, rt = $('[data-reentry-t]', prep);
      rt.hidden = !h; rt.querySelector('span').textContent = prep.getAttribute('data-reentry').replace('{n}', h);
    };
    prep.addEventListener('change', runPrep); runPrep();
  }

  // ── Đặt lịch ──
  var bookForm = $('[data-book]');
  var dock = $('.dock');
  if (dock && bookForm && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { dock.classList.toggle('is-off', es[0].isIntersecting); }, { threshold: 0.1 }).observe(bookForm);
  }
  var BL = bookForm ? JSON.parse(bookForm.getAttribute('data-l')) : {};
  var closed = bookForm ? JSON.parse(bookForm.getAttribute('data-closed') || '[]') : [];
  var areas = bookForm ? JSON.parse(bookForm.getAttribute('data-areas') || '[]').map(function (a) { return a.toLowerCase().trim(); }) : [];
  var inArea = function (v) {
    v = (v || '').toLowerCase().trim(); if (!v || !areas.length) return null;
    return areas.some(function (a) { return /^\d/.test(a) ? v.indexOf(a) === 0 : v.indexOf(a) >= 0; });
  };
  var bLast = {};
  function runBook() {
    if (!bookForm) return;
    var f = new FormData(bookForm);
    var s = D && byId(D.svc, f.get('svc'));
    var price = '—';
    if (s) {
      var ft = lastQ ? lastQ.ft : D.baseFt, hm = lastQ ? lastQ.hm : 1, lm = lastQ ? lastQ.lm : 1;
      if (s.k === 'plan') { var visit = s.p * hm + s.pk * Math.max(0, ft - D.baseFt) / 1000; price = (s.i ? money(s.i) + ' + ' : '') + CL.perVisit.replace('{price}', money(visit)); }
      else price = money(oncePrice(s, ft, hm, lm));
    }
    var sel = bookForm.querySelector('[name="svc"]');
    $('[data-b="svc"]', bookForm).textContent = sel.options[sel.selectedIndex].text;
    $('[data-b="price"]', bookForm).textContent = price;
    var warn = [];
    var date = f.get('date');
    if (date && closed.indexOf(new Date(date + 'T00:00:00Z').getUTCDay()) >= 0) warn.push(BL.closed);
    var w = $('[data-b="warn"]', bookForm); w.textContent = warn.join(' '); w.hidden = !warn.length;
    var ia = inArea(f.get('zip')), am = $('[data-area-msg]', bookForm);
    am.hidden = ia === null; am.textContent = ia ? BL.inArea : BL.out; am.classList.toggle('is-bad', ia === false);
    bLast = { price: price, ft: lastQ ? lastQ.area : '' };
  }
  if (bookForm) {
    var de = $('[data-date]', bookForm); de.min = today;
    var nd = new Date(today + 'T00:00:00Z'); nd.setUTCDate(nd.getUTCDate() + 1);
    while (closed.indexOf(nd.getUTCDay()) >= 0) nd.setUTCDate(nd.getUTCDate() + 1);
    if (!de.value) de.value = nd.toISOString().slice(0, 10);
    bookForm.addEventListener('input', runBook); bookForm.addEventListener('change', runBook);
    $$('[data-pick-svc]').forEach(function (a) {
      if (a.hasAttribute('data-pick-pest')) return;
      a.addEventListener('click', function () { bookForm.querySelector('[name="svc"]').value = a.getAttribute('data-pick-svc'); runBook(); });
    });
    var use = $('[data-use-calc]');
    if (use) use.addEventListener('click', function () {
      if (lastQ) { bookForm.querySelector('[name="svc"]').value = lastQ.svc.id; bookForm.querySelector('[name="pest"]').value = lastQ.pest.id; }
      runBook();
    });
  }
  runCalc();
  if (!calc) runBook();
  if (!bookForm) return;

  var err = $('[data-err]', bookForm);
  var channel = null;
  $$('button[data-channel]', bookForm).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var txt = function (name) { var el = bookForm.querySelector('[name="' + name + '"]'); return el && el.options ? el.options[el.selectedIndex].text : ''; };
  var order = function () {
    var d = new FormData(bookForm);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    runBook();
    var size = lastQ ? [lastQ.area + ' ' + (D.m2 ? 'm²' : 'sq ft'), lastQ.home ? lastQ.home.parentNode.textContent.trim() : '', lastQ.level ? lastQ.level.parentNode.querySelector('b').textContent : ''].filter(Boolean).join(' · ') : '';
    return {
      name: get('name'), phone: get('phone'), product: txt('svc'), version: get('pest') ? txt('pest') : '—', size: size,
      date: [get('date'), get('window')].filter(Boolean).join(' · '), address: get('address'), qty: get('zip'),
      note: [d.get('kids') ? BL.kids : '', d.get('pets') ? BL.pets : '', get('note')].filter(Boolean).join(' · '),
      price: bLast.price, page: location.href.split('#')[0], market: bookForm.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return bookForm.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].forEach(function (k) {
      var el = bookForm.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    err.hidden = ok;
    if (!ok) bookForm.querySelector('[aria-invalid="true"]').focus();
    return ok;
  };
  var gform = bookForm.getAttribute('data-gform');
  var gmap = gform ? JSON.parse(bookForm.getAttribute('data-gmap')) : null;
  var t0 = Date.now();
  bookForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = order();
    if (o.website || Date.now() - t0 < 2500) return;
    if (!channel && !valid()) return;
    var msg = text(o);
    var box = $('[data-done]', bookForm);
    var done = function () {
      $('.order-fields', bookForm).hidden = true;
      box.hidden = false; box.focus();
      $$('button[data-channel]', box).forEach(function (x) { x.setAttribute('data-msg', msg); });
    };
    if (!channel) {
      if (!gform) { done(); return; }
      var data = new URLSearchParams();
      Object.keys(gmap).forEach(function (k) { data.append(gmap[k], o[k] || ''); });
      var btn = $('[data-submit]', bookForm);
      btn.disabled = true;
      fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () {
        btn.disabled = false;
        var f3 = box.querySelector('button[data-channel]');
        if (f3) send(f3.getAttribute('data-channel'), f3.getAttribute('data-href'), msg, $('.form-msg', bookForm), o.product);
      });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', bookForm), o.product);
  });
  var edit = $('[data-edit]', bookForm);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', bookForm).hidden = true; $('.order-fields', bookForm).hidden = false; });
})();
