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

// Mẫu Sửa điện lạnh: **tra lỗi** (bấm triệu chứng → hiện khung chi tiết, phím mũi tên chuyển tab); **tính công suất** (diện tích × BTU/sq ft
// của khí hậu × (1 + nắng) + 600 BTU cho mỗi người quá 2 + 4.000 BTU nếu có bếp; m² đổi sang sq ft × 10,764 → BTU/h, tấn = BTU ÷ 12.000
// làm tròn lên 0,5 trong các cỡ 1,5–5 tấn, kW = BTU × 0,000293); **gói bảo trì** (trả từng lần = máy × lần × giá bảo dưỡng + tiền sửa;
// có gói = máy × giá gói + tiền sửa × (1 − giảm %)); **form đặt thợ**: dịch vụ → khoảng giá, phí kiểm tra (được trừ khi sửa), phụ phí ngoài giờ khi
// chọn hôm nay sau giờ chốt hoặc ngày nghỉ (theo múi giờ của tiệm), mã vùng / khu vực không có trong danh sách → cảnh báo; các nút
// "Đặt sửa lỗi này" chọn sẵn dịch vụ + triệu chứng. Gửi Google Form hoặc tin nhắn soạn sẵn; nút đặt nổi ẩn khi form đang trên màn hình.
// Thử: ?today=YYYY-MM-DD&now=HH:MM.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/Phoenix';
  var qs = new URLSearchParams(location.search);
  var parts = {};
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { parts[x.type] = x.value; }); } catch (e) { var d0 = new Date(); parts = { year: d0.getFullYear(), month: ('0' + (d0.getMonth() + 1)).slice(-2), day: ('0' + d0.getDate()).slice(-2), hour: d0.getHours(), minute: d0.getMinutes() }; }
  var today = /^\d{4}-\d{2}-\d{2}$/.test(qs.get('today') || '') ? qs.get('today') : parts.year + '-' + parts.month + '-' + parts.day;
  var nowMin = /^\d{1,2}:\d{2}$/.test(qs.get('now') || '') ? +qs.get('now').split(':')[0] * 60 + +qs.get('now').split(':')[1] : (+parts.hour || 0) * 60 + (+parts.minute || 0);
  var dow = function (iso) { return new Date(iso + 'T00:00:00Z').getUTCDay(); };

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

  // ── Tra lỗi theo triệu chứng ──
  var fixer = $('[data-fixer]');
  if (fixer) {
    var tabs = $$('[data-sym]', fixer);
    var show = function (b, focus) {
      tabs.forEach(function (x) { var on = x === b; x.setAttribute('aria-selected', String(on)); x.tabIndex = on ? 0 : -1; var p = document.getElementById(x.getAttribute('aria-controls')); if (p) p.hidden = !on; });
      if (focus) b.focus();
    };
    tabs.forEach(function (b, i) {
      b.addEventListener('click', function () { show(b); });
      b.addEventListener('keydown', function (e) {
        var k = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0;
        if (!k) return; e.preventDefault(); show(tabs[(i + k + tabs.length) % tabs.length], true);
      });
    });
    $$('[data-hide]', fixer).forEach(function (p) { p.hidden = true; p.removeAttribute('data-hide'); });
    if (tabs[0]) show(tabs[0]);
  }

  // ── Tính công suất máy ──
  var sz = $('[data-sizer]');
  if (sz) {
    var SL = JSON.parse(sz.getAttribute('data-l'));
    var metric = sz.getAttribute('data-sys') === 'metric';
    var nf = function (v, d) { return new Intl.NumberFormat(document.documentElement.lang || 'en', { maximumFractionDigits: d || 0 }).format(v); };
    var SIZES = [1.5, 2, 2.5, 3, 3.5, 4, 5];
    var runSize = function () {
      var f = new FormData(sz);
      var area = Math.max(0, +f.get('area') || 0) * (metric ? 10.764 : 1);
      var per = +f.get('climate') || 25, sun = +f.get('sun') || 0;
      var people = Math.max(1, Math.round(+f.get('people') || 1));
      var btu = area * per * (1 + sun) + Math.max(0, people - 2) * 600 + (f.get('kitchen') ? 4000 : 0);
      btu = Math.round(btu / 100) * 100;
      var tons = btu / 12000;
      var pickT = SIZES.filter(function (x) { return x >= tons - 0.01; })[0];
      $('[data-sz-btu]', sz).textContent = btu ? nf(btu) + ' BTU/h' : '—';
      $('[data-sz-kw]', sz).textContent = btu ? nf(btu * 0.000293071, 1) + ' kW' : '—';
      $('[data-sz-tons]', sz).textContent = !btu ? '—' : pickT ? SL.tons.replace('{n}', nf(pickT, 1)) : SL.big;
    };
    sz.addEventListener('input', runSize); sz.addEventListener('change', runSize);
    runSize();
  }

  // ── Gói bảo trì ──
  var pl = $('[data-plan]');
  var cur = (($('[data-quote]') || {}).getAttribute ? $('[data-quote]').getAttribute('data-currency') : '') || 'USD';
  var lang = (($('[data-quote]') || {}).getAttribute ? $('[data-quote]').getAttribute('data-lang') : '') || 'en';
  var fmt = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (v) { var r = Math.round(v * 100) / 100; return new Intl.NumberFormat(lang, { style: 'currency', currency: cur, maximumFractionDigits: r % 1 ? 2 : 0, minimumFractionDigits: r % 1 ? 2 : 0 }).format(r); };
  if (pl) {
    var PL = JSON.parse(pl.getAttribute('data-l'));
    var runPlan = function () {
      var f = new FormData(pl);
      var n = Math.max(1, Math.min(6, Math.round(+f.get('systems') || 1)));
      var rep = Math.max(0, +f.get('repairs') || 0);
      var price = +pl.getAttribute('data-price'), tune = +pl.getAttribute('data-tune'), visits = +pl.getAttribute('data-visits'), off = +pl.getAttribute('data-off') / 100;
      var go = n * visits * tune + rep, wi = n * price + rep * (1 - off), diff = go - wi;
      $('[data-pl-go]', pl).textContent = money(go);
      $('[data-pl-with]', pl).textContent = money(wi);
      $('[data-pl-label]', pl).textContent = diff >= 0 ? PL.save : PL.more;
      $('[data-pl-diff]', pl).textContent = money(Math.abs(diff));
    };
    pl.addEventListener('input', runPlan); runPlan();
  }

  // ── Form đặt thợ ──
  var form = $('[data-quote]');
  var fab = $('[data-fab]');
  if (fab && form && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { fab.classList.toggle('is-off', es[0].isIntersecting); }, { threshold: 0.15 }).observe(form);
  }
  if (!form) return;
  var S = JSON.parse(form.getAttribute('data-svc'));
  var QL = JSON.parse(form.getAttribute('data-l'));
  var diagId = form.getAttribute('data-diag'), diagP = +form.getAttribute('data-diag-price') || 0;
  var after = +form.getAttribute('data-after') || 0;
  var cutoff = form.getAttribute('data-cutoff');
  var cutMin = cutoff ? +cutoff.split(':')[0] * 60 + +cutoff.split(':')[1] : 0;
  var closedDays = JSON.parse(form.getAttribute('data-closed') || '[]');
  var areas = JSON.parse(form.getAttribute('data-areas') || '[]').map(function (a) { return a.toLowerCase().trim(); });
  var dateEl = $('[data-date]', form), zipEl = $('[data-zip]', form), areaMsg = $('[data-area-msg]', form);
  dateEl.min = today; if (!dateEl.value) dateEl.value = today;
  var svc = function () { var r = form.querySelector('[name="svc"]:checked'); return S.filter(function (s) { return r && s.id === r.value; })[0] || S[0]; };
  // Khu vực: khớp nếu ô nhập bắt đầu bằng một mục trong danh sách (mã vùng 5 số hoặc tiền tố) hoặc chứa tên khu vực.
  var inArea = function (v) {
    v = (v || '').toLowerCase().trim(); if (!v || !areas.length) return null;
    return areas.some(function (a) { return /^\d/.test(a) ? v.indexOf(a) === 0 : v.indexOf(a) >= 0; });
  };
  var last = {};
  function calc() {
    var s = svc();
    var date = dateEl.value || today;
    var isAfter = after && (closedDays.indexOf(dow(date)) >= 0 || (date === today && cutMin && nowMin >= cutMin));
    var diag = s.k === 'repair' && diagId && diagP ? diagP : 0;
    var low = s.f + (isAfter ? after : 0), high = s.t + (isAfter ? after : 0);
    $('[data-l-svc]', form).textContent = s.n;
    $('[data-v-svc]', form).textContent = s.t > s.f ? money(s.f) + ' – ' + money(s.t) : money(s.f);
    $('[data-r-diag]', form).hidden = !diag; $('[data-v-diag]', form).textContent = QL.waived.replace('{price}', money(diagP));
    $('[data-r-after]', form).hidden = !isAfter; $('[data-v-after]', form).textContent = money(after);
    $('[data-total]', form).textContent = high > low ? money(low) + ' – ' + money(high) : money(low);
    var warn = [];
    if (isAfter) warn.push(QL.after);
    var ia = inArea(zipEl.value);
    areaMsg.hidden = ia === null; areaMsg.textContent = ia ? QL.inArea : QL.out; areaMsg.classList.toggle('is-bad', ia === false);
    var w = $('[data-q-warn]', form); w.textContent = warn.join(' '); w.hidden = !warn.length;
    last = { svc: s.n, low: low, high: high, after: isAfter };
  }
  form.addEventListener('input', calc); form.addEventListener('change', calc);
  calc();

  // Nút "Đặt …" ở các phần trên: chọn sẵn dịch vụ / triệu chứng.
  $$('[data-pick-svc]').forEach(function (a) {
    a.addEventListener('click', function () {
      var id = a.getAttribute('data-pick-svc'), sym = a.getAttribute('data-pick-sym');
      var r = id && form.querySelector('[name="svc"][value="' + id + '"]'); if (r) r.checked = true;
      if (sym) { var sel = form.querySelector('[name="sym"]'); if (sel) sel.value = sym; }
      calc();
    });
  });

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var symSel = form.querySelector('[name="sym"]');
    calc();
    return {
      name: get('name'), phone: get('phone'), product: last.svc, version: symSel && symSel.value ? symSel.options[symSel.selectedIndex].text : '—',
      size: [get('system'), get('age')].filter(Boolean).join(' · '), date: [get('date'), get('window')].filter(Boolean).join(' · '),
      address: get('address'), qty: get('zip'), note: get('note'),
      price: last.high > last.low ? money(last.low) + ' – ' + money(last.high) : money(last.low),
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
      var btn = $('[data-submit]', form);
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
