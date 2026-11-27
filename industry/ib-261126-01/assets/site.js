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

// Mẫu Nhà máy sản xuất nhỏ: **ước tính giá** (đơn giá gốc của quy trình × hệ số vật liệu × cỡ × độ phức tạp, trừ % theo bậc số lượng,
// cộng tiền hoàn thiện mỗi chi tiết; phí cài đặt = phí quy trình × hệ số phức tạp + phí cài đặt hoàn thiện; gấp cộng % và bớt % số ngày;
// dưới mức đơn tối thiểu thì tính bằng mức tối thiểu) → giá mỗi chi tiết (đã gồm cài đặt), tổng, ngày giao = hôm nay + số ngày làm việc
// (bỏ ngày nghỉ), bảng giá theo số lượng. **Phiếu RFQ**: nút "Gửi yêu cầu với ước tính này" chép quy trình / vật liệu / số lượng sang phiếu;
// phiếu tự tính lại ước tính, cảnh báo khi ngày cần hàng sớm hơn ngày giao. Gửi Google Form hoặc email / gọi. Thử: ?today=YYYY-MM-DD.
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
  var lang = document.documentElement.lang || 'en';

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

  // Cộng N ngày làm việc (bỏ ngày nghỉ trong tuần) từ hôm nay.
  var addWork = function (iso, n, closed) {
    var d = new Date(iso + 'T00:00:00Z');
    while (n > 0) { d.setUTCDate(d.getUTCDate() + 1); if (closed.indexOf(d.getUTCDay()) < 0) n--; }
    return d.toISOString().slice(0, 10);
  };
  var showDate = function (iso) { try { return new Intl.DateTimeFormat(lang, { month: 'short', day: 'numeric', weekday: 'short', timeZone: 'UTC' }).format(new Date(iso + 'T00:00:00Z')); } catch (e) { return iso; } };

  var est = $('[data-est]');
  var D = est ? JSON.parse(est.getAttribute('data-d')) : null;
  var EL = est ? JSON.parse(est.getAttribute('data-l')) : {};
  var rfqForm = $('[data-rfq]');
  var cur = '', money = function (v) { return String(v); };
  (function () {
    var m = JSON.parse(body.getAttribute('data-markets') || '[]').filter(function (x) { return x.id === body.getAttribute('data-market'); })[0];
    cur = m ? m.currency : 'USD';
    money = function (v) { var r = Math.round(v * 100) / 100; var small = r < 100 && r % 1; return new Intl.NumberFormat(lang, { style: 'currency', currency: cur, maximumFractionDigits: small ? 2 : 0, minimumFractionDigits: small ? 2 : 0 }).format(small ? r : Math.round(r)); };
  })();
  var byId = function (list, id) { return (list || []).filter(function (x) { return x.id === id; })[0] || (list || [])[0] || { m: 1, sm: 1, dm: 1, u: 0, s: 0, d: 0 }; };

  /** Tính ước tính cho một bộ lựa chọn. */
  function quote(o) {
    var p = byId(D.procs, o.proc), m = byId(D.mats, o.mat), s = byId(D.sizes, o.size), x = byId(D.cx, o.cx), f = byId(D.fins, o.fin);
    var q = Math.max(1, Math.round(+o.qty || 1));
    var off = 0; D.volume.forEach(function (v) { if (q >= v.min) off = v.off; });
    var each = p.u * m.m * s.m * x.m * (1 - off / 100) + (f.u || 0);
    var setup = p.s * x.sm + (f.s || 0);
    var partsT = each * q, sub = setup + partsT;
    var rush = o.rush ? sub * D.rush.pct / 100 : 0;
    var total = sub + rush, minHit = false;
    if (D.min && total < D.min) { total = D.min; minHit = true; }
    var lead = p.d + Math.max(0, Math.ceil((q * s.dm) / p.pd) - 1) + (f.d || 0);
    if (o.rush && D.rush.cut) lead = Math.max(2, Math.ceil(lead * (1 - D.rush.cut / 100)));
    var warn = [];
    if (q < p.min) warn.push(EL.minQty.replace('{n}', p.min));
    if ((m.o && m.o.indexOf(p.id) < 0) || (f.o && f.o.indexOf(p.id) < 0)) warn.push(EL.onlyWarn);
    if (minHit) warn.push(EL.minWarn);
    return { p: p, q: q, off: off, each: each, setup: setup, parts: partsT, rush: rush, total: total, per: total / q, lead: lead, ship: addWork(today, lead, D.closed), warn: warn };
  }
  var choice = function () {
    var f = new FormData(est);
    return { proc: f.get('proc'), mat: f.get('mat'), size: f.get('size'), cx: f.get('cx'), fin: f.get('fin'), qty: f.get('qty'), rush: !!f.get('rush') };
  };

  var last = null;
  function runEst() {
    var o = choice(), r = quote(o);
    var v = function (k) { return $('[data-v="' + k + '"]', est); };
    v('each').textContent = money(r.per);
    v('setup').textContent = money(r.setup);
    v('parts').textContent = r.q.toLocaleString(lang) + ' × ' + money(r.each) + (r.off ? ' (' + EL.off.replace('{pct}', r.off) + ')' : '');
    $('[data-r="rush"]', est).hidden = !r.rush; v('rush').textContent = '+' + money(r.rush);
    v('total').textContent = money(r.total);
    v('ship').textContent = EL.ship.replace('{days}', EL.days.replace('{n}', r.lead)).replace('{date}', showDate(r.ship));
    v('warn').textContent = r.warn.join(' '); v('warn').hidden = !r.warn.length;
    $$('[data-breaks] tr', est).forEach(function (tr) {
      var n = +tr.getAttribute('data-q'), b = quote(Object.assign({}, o, { qty: n }));
      tr.children[1].textContent = money(b.per); tr.children[2].textContent = money(b.total);
      tr.classList.toggle('is-on', n <= r.q && !$$('[data-breaks] tr', est).some(function (t2) { var m2 = +t2.getAttribute('data-q'); return m2 > n && m2 <= r.q; }));
    });
    last = { o: o, r: r };
    runRfq();
  }
  if (est) {
    est.addEventListener('input', runEst); est.addEventListener('change', runEst);
    $$('[data-pick-proc]').forEach(function (a) {
      a.addEventListener('click', function () { var r = est.querySelector('[name="proc"][value="' + a.getAttribute('data-pick-proc') + '"]'); if (r) { r.checked = true; runEst(); } });
    });
  }

  // ── Phiếu RFQ ──
  var fab = $('[data-fab]');
  if (fab && rfqForm && 'IntersectionObserver' in window) {
    new IntersectionObserver(function (es) { fab.classList.toggle('is-off', es[0].isIntersecting); }, { threshold: 0.15 }).observe(rfqForm);
  }
  var rLast = {};
  function runRfq() {
    if (!rfqForm) return;
    var f = new FormData(rfqForm);
    var proc = f.get('proc'), mat = f.get('mat'), qty = Math.max(1, Math.round(+f.get('qty') || 1));
    var sel = rfqForm.querySelector('[name="proc"]');
    var s = function (k) { return $('[data-s="' + k + '"]', rfqForm); };
    s('proc').textContent = sel.options[sel.selectedIndex].text;
    s('qty').textContent = qty.toLocaleString(lang);
    var r = null;
    if (D && proc !== 'other' && mat !== 'other') {
      var base = est ? choice() : {};
      r = quote(Object.assign({}, base, { proc: proc, mat: mat, qty: qty }));
    }
    var noEst = s('est').getAttribute('data-none') || s('est').textContent;
    if (!s('est').getAttribute('data-none')) s('est').setAttribute('data-none', noEst);
    s('est').textContent = r ? money(r.total) + ' · ' + money(r.per) + EL.each : noEst;
    s('ship').textContent = r ? showDate(r.ship) : '—';
    var need = f.get('date');
    s('late').hidden = !(r && need && need < r.ship);
    rLast = { r: r, qty: qty };
  }
  if (rfqForm) {
    var dateEl = $('[data-date]', rfqForm);
    dateEl.min = today;
    rfqForm.addEventListener('input', runRfq); rfqForm.addEventListener('change', runRfq);
    var useBtn = $('[data-use-est]');
    if (useBtn) useBtn.addEventListener('click', function () {
      var o = choice();
      ['proc', 'mat'].forEach(function (k) { var el = rfqForm.querySelector('[name="' + k + '"]'); if (el && el.querySelector('option[value="' + o[k] + '"]')) el.value = o[k]; });
      rfqForm.querySelector('[name="qty"]').value = Math.max(1, Math.round(+o.qty || 1));
      runRfq();
    });
  }
  if (est) runEst(); else runRfq();
  if (!rfqForm) return;

  var err = $('[data-err]', rfqForm);
  var channel = null;
  $$('button[data-channel]', rfqForm).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var label = function (name) { var el = rfqForm.querySelector('[name="' + name + '"]'); return el && el.options ? el.options[el.selectedIndex].text : ''; };
  var estLabel = function (name) { if (!est) return ''; var el = est.querySelector('[name="' + name + '"]'); if (!el) return ''; if (el.options) return el.options[el.selectedIndex].text; var c = est.querySelector('[name="' + name + '"]:checked'); return c ? c.parentNode.querySelector('b').textContent : ''; };
  var order = function () {
    var d = new FormData(rfqForm);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    runRfq();
    var r = rLast.r;
    return {
      name: get('name'), phone: [get('email'), get('phone')].filter(Boolean).join(' · '), product: label('proc'),
      version: [label('mat'), estLabel('fin')].filter(Boolean).join(' · '), size: [estLabel('size'), estLabel('cx')].filter(Boolean).join(' · '),
      qty: String(rLast.qty), date: get('date'), address: get('company'),
      note: [get('link'), d.get('nda') ? 'NDA' : '', get('note')].filter(Boolean).join(' · '),
      price: r ? money(r.total) + ' · ' + showDate(r.ship) : '—',
      page: location.href.split('#')[0], market: rfqForm.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return rfqForm.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'email'].forEach(function (k) {
      var el = rfqForm.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    err.hidden = ok;
    if (!ok) rfqForm.querySelector('[aria-invalid="true"]').focus();
    return ok;
  };
  var gform = rfqForm.getAttribute('data-gform');
  var gmap = gform ? JSON.parse(rfqForm.getAttribute('data-gmap')) : null;
  var t0 = Date.now();
  rfqForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = order();
    if (o.website || Date.now() - t0 < 2500) return;
    if (!channel && !valid()) return;
    var msg = text(o);
    var subject = rfqForm.getAttribute('data-subject').replace('{product}', o.product).replace('{qty}', o.qty);
    var box = $('[data-done]', rfqForm);
    var done = function () {
      $('.order-fields', rfqForm).hidden = true;
      box.hidden = false; box.focus();
      $$('button[data-channel]', box).forEach(function (x) { x.setAttribute('data-msg', msg); });
    };
    if (!channel) {
      if (!gform) { done(); return; }
      var data = new URLSearchParams();
      Object.keys(gmap).forEach(function (k) { data.append(gmap[k], o[k] || ''); });
      var btn = $('[data-submit]', rfqForm);
      btn.disabled = true;
      fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () {
        btn.disabled = false;
        var f3 = box.querySelector('button[data-channel]');
        if (f3) send(f3.getAttribute('data-channel'), f3.getAttribute('data-href'), msg, $('.form-msg', rfqForm), subject);
      });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', rfqForm), subject);
  });
  var edit = $('[data-edit]', rfqForm);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', rfqForm).hidden = true; $('.order-fields', rfqForm).hidden = false; });
})();
