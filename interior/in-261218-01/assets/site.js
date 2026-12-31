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

// Mẫu Thầu xây dựng, sửa nhà lớn (kiểu H kể chuyện theo bước): thanh chương tô chương đang đọc + vạch tiến độ cuộn.
// Ngân sách (cùng công thức remodelBudget trong render.mjs): diện tích × giá thấp/cao × hệ số mức hoàn thiện = thi công; + thiết kế % + giấy phép %
// (bỏ nếu công trình không cần phép) + dự phòng % trên (thi công + thiết kế); lịch thanh toán = % × giữa khoảng tổng.
// Lịch (cùng công thức remodelSchedule): thiết kế → giấy phép (× hệ số khu vực) → phần thô 45% → nghiệm thu → hoàn thiện → bàn giao, tính theo tuần
// từ ngày bắt đầu (mặc định thứ Hai tuần sau); thanh ngang tỉ lệ theo tổng số tuần. Vật liệu: ngày đặt = ngày bắt đầu giai đoạn cần (thô / hoàn thiện)
// − số tuần chờ hàng; trước hôm nay → "đặt ngay". Đổi công trình / diện tích / ngày → cả 3 phần cập nhật. Thử bằng ?today=YYYY-MM-DD.
// Form hẹn tư vấn: ZIP / mã bưu chính trong vùng phục vụ, ngày từ ngày mai (bỏ ngày nghỉ), ngân sách điền sẵn; gửi Google Form hoặc tin nhắn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, maximumFractionDigits: 0 }).format(v); };
  var round = function (v) { return v >= 10000 ? Math.round(v / 100) * 100 : Math.round(v / 10) * 10; };
  var fmtDate = function (d) { return new Intl.DateTimeFormat(loc, { month: 'short', day: 'numeric', year: 'numeric' }).format(d); };
  var qs = new URLSearchParams(location.search);
  var now = /^\d{4}-\d{2}-\d{2}$/.test(qs.get('today') || '') ? new Date(qs.get('today') + 'T12:00:00') : new Date();
  var today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  var pad = function (x) { return (x < 10 ? '0' : '') + x; };
  var iso = function (d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); };
  var addDays = function (d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); };

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Thanh chương ──
  var rail = $('[data-rail]'), fill = $('[data-rail-fill]'), chs = $$('[data-ch]');
  var onScroll = function () {
    var y = window.scrollY + window.innerHeight * 0.35, curId = '';
    chs.forEach(function (c) { if (c.offsetTop <= y) curId = c.id; });
    if (rail) {
      rail.classList.toggle('is-on', chs.length && window.scrollY + window.innerHeight * 0.6 > chs[0].offsetTop && window.scrollY < (chs[chs.length - 1].offsetTop + chs[chs.length - 1].offsetHeight - window.innerHeight * 0.3));
      $$('[data-rail-to]', rail).forEach(function (a) { var on = a.getAttribute('data-rail-to') === curId; a.classList.toggle('is-cur', on); if (on) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
      if (fill && chs.length) {
        var a0 = chs[0].offsetTop, a1 = chs[chs.length - 1].offsetTop + chs[chs.length - 1].offsetHeight - window.innerHeight;
        fill.style.transform = 'scaleX(' + Math.max(0, Math.min(1, (window.scrollY - a0) / Math.max(1, a1 - a0))) + ')';
      }
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll); onScroll();

  // ── Ngân sách + lịch + vật liệu ──
  var plan = $('[data-plan]');
  var quote = { text: '', project: '' };
  if (plan) {
    var C = JSON.parse(plan.getAttribute('data-cfg') || '{}'), PL = JSON.parse(plan.getAttribute('data-l') || '{}');
    var f = $('[data-plan-form]', plan);
    var sizeN = $('[name="size"]', f), sizeR = $('[name="sizeR"]', f), contEl = $('[name="cont"]', f);
    var tl = $('[data-tl]'), TL = tl ? JSON.parse(tl.getAttribute('data-l') || '{}') : {};
    var startEl = tl ? $('[data-start]', tl) : null;
    var proj = function () { var id = ($('[name="project"]:checked', f) || {}).value; return C.projects.filter(function (p) { return p.id === id; })[0] || C.projects[0]; };
    if (startEl) {
      var mon = addDays(today, ((8 - today.getDay()) % 7) || 7); // thứ Hai tới
      startEl.min = iso(addDays(today, 1)); startEl.value = iso(mon);
    }
    var weeksTxt = function (n) { return PL.weeks.replace('{n}', n); };
    var calc = function () {
      var p = proj();
      var size = Math.max(0, +sizeN.value || 0);
      var lv = C.levels[+(($('[name="level"]:checked', f) || {}).value || 0)] || C.levels[0];
      var cont = +contEl.value || C.cont;
      $('[data-cont-v]', plan).textContent = cont + '%';
      // Ngân sách
      var b = { build: [size * p.low * lv.mult, size * p.high * lv.mult] };
      b.design = b.build.map(function (v) { return v * C.designPct / 100; });
      b.permits = b.build.map(function (v) { return p.permit ? v * C.permitPct / 100 : 0; });
      b.cont = b.build.map(function (v, i) { return (v + b.design[i]) * cont / 100; });
      b.total = b.build.map(function (v, i) { return v + b.design[i] + b.permits[i] + b.cont[i]; });
      var rng = function (a) { return money(round(a[0])) + ' – ' + money(round(a[1])); };
      var set = function (sel, v) { var el = $(sel, plan); if (el) el.textContent = v; };
      set('[data-p-total]', size ? rng(b.total) : '—');
      set('[data-p-build]', size ? rng(b.build) : '—');
      set('[data-p-design]', size ? rng(b.design) : '—');
      set('[data-p-permits]', size ? (p.permit ? rng(b.permits) : PL.noPermit) : '—');
      set('[data-p-cont]', size ? rng(b.cont) : '—');
      var mid = (b.total[0] + b.total[1]) / 2;
      $$('[data-pay]', plan).forEach(function (el, i) { el.textContent = size ? money(round(mid * C.pays[i].pct / 100)) : '—'; });
      // Lịch
      var extra = p.def && size > p.def ? Math.ceil((size - p.def) / 100 * p.per100) : 0;
      var build = Math.max(2, p.weeks.build + extra), rough = Math.max(1, Math.round(build * 0.45));
      var list = [['design', Math.max(1, p.weeks.design)], ['permit', p.permit ? Math.max(1, Math.ceil(p.weeks.permit * C.permitFactor)) : 0], ['rough', rough], ['inspect', C.inspect], ['finish', Math.max(1, build - rough)], ['punch', C.punch]];
      var at = 0, ph = {};
      list.forEach(function (x) { if (x[1] > 0) { ph[x[0]] = { start: at, len: x[1] }; at += x[1]; } });
      set('[data-p-weeks]', weeksTxt(at));
      var p0 = startEl && startEl.value ? new Date(startEl.value + 'T00:00:00') : today;
      if (tl) {
        $$('[data-ph]', tl).forEach(function (li) {
          var x = ph[li.getAttribute('data-ph')];
          li.hidden = !x; if (!x) return;
          var bar = $('.g-bar', li); bar.style.left = (x.start / at * 100) + '%'; bar.style.width = (x.len / at * 100) + '%';
          $('[data-ph-d]', li).textContent = TL.weekOf.replace('{date}', fmtDate(addDays(p0, x.start * 7))) + ' · ' + TL.w.replace('{n}', x.len);
        });
        $('[data-no-permit]', tl).hidden = p.permit;
        $('[data-tl-total]', tl).textContent = TL.total.replace('{n}', at);
        $('[data-tl-end]', tl).textContent = TL.moveIn.replace('{date}', fmtDate(addDays(p0, at * 7)));
      }
      // Vật liệu đặt trước
      var sels = $('[data-sels]');
      if (sels) {
        var need = { rough: ph.rough.start, finish: ph.finish.start };
        $$('[data-need]', sels).forEach(function (li) {
          var by = addDays(p0, need[li.getAttribute('data-need')] * 7 - (+li.getAttribute('data-weeks') || 0) * 7);
          var late = by < today;
          var el = $('[data-by]', li); el.textContent = late ? sels.getAttribute('data-now') : sels.getAttribute('data-by').replace('{date}', fmtDate(by));
          li.classList.toggle('is-late', late);
        });
        var ss = $('[data-sel-start]'); if (ss) ss.textContent = sels.getAttribute('data-start').replace('{date}', fmtDate(addDays(p0, ph.rough.start * 7)));
      }
      quote.project = p.id;
      quote.text = size ? rng(b.total) + ' · ' + p.n + ', ' + size + ' ' + PL.unit + ', ' + lv.n + ' · ' + weeksTxt(at) : '';
    };
    var setProject = function () {
      var p = proj();
      [sizeN, sizeR].forEach(function (el) { el.min = p.min; el.max = p.max; el.value = p.def; });
    };
    f.addEventListener('input', function (e) {
      if (e.target === sizeR) sizeN.value = sizeR.value;
      if (e.target === sizeN) sizeR.value = sizeN.value;
      calc();
    });
    f.addEventListener('change', function (e) { if (e.target.name === 'project') setProject(); calc(); });
    if (startEl) startEl.addEventListener('change', calc);
    $$('[data-pick]').forEach(function (a) {
      a.addEventListener('click', function () { var r = $('[name="project"][value="' + a.getAttribute('data-pick') + '"]', f); if (r) { r.checked = true; setProject(); calc(); } });
    });
    calc();
  }
  var toBook = $('[data-to-book]');
  if (toBook) toBook.addEventListener('click', function () {
    var ch = $('[data-chosen]'); if (ch && quote.text) { ch.textContent = quote.text; ch.hidden = false; }
    var j = $('[data-job]'); if (j && quote.project) j.value = quote.project;
  });

  // ── Form hẹn tư vấn ──
  var form = $('[data-req]');
  if (!form) return;
  var QL = JSON.parse(form.getAttribute('data-l') || '{}');
  var areas = JSON.parse(form.getAttribute('data-areas') || '[]').map(function (a) { return a.toLowerCase().replace(/\s+/g, ' ').trim(); });
  var zipEl = $('[data-zip]', form), areaMsg = $('[data-area-msg]', form);
  var inArea = function (v) {
    v = (v || '').toLowerCase().replace(/\s+/g, ' ').trim(); if (!v || !areas.length) return null;
    var vz = v.replace(/\s/g, '');
    return areas.some(function (a) { return /^[\da-z]\d/.test(a) ? vz.indexOf(a.replace(/\s/g, '')) === 0 : v.indexOf(a) >= 0; });
  };
  if (zipEl) zipEl.addEventListener('input', function () {
    var ia = inArea(zipEl.value);
    areaMsg.hidden = ia === null; areaMsg.textContent = ia ? QL.inArea : QL.out; areaMsg.classList.toggle('is-bad', ia === false);
  });
  var dateEl = $('[data-date]', form), dateMsg = $('[data-date-msg]', form);
  var closed = JSON.parse(form.getAttribute('data-closed') || '[]');
  if (dateEl) {
    var first = addDays(today, 1);
    for (var k = 0; k < 7 && closed.indexOf(first.getDay()) >= 0; k++) first = addDays(first, 1);
    dateEl.min = iso(first); dateEl.value = iso(first);
    dateEl.addEventListener('change', function () {
      var p = (dateEl.value || '').split('-'); if (p.length < 3) { dateMsg.hidden = true; return; }
      var bad = closed.indexOf(new Date(+p[0], +p[1] - 1, +p[2]).getDay()) >= 0;
      dateMsg.textContent = bad ? QL.closed : ''; dateMsg.hidden = !bad;
    });
  }
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var job = $('[data-job]', form);
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: job && job.selectedOptions[0] ? job.selectedOptions[0].textContent : '', version: get('budget'),
      date: get('date'), address: get('address'), qty: get('zip'), note: get('note'), price: quote.text,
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
