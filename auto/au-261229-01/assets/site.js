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

// Mẫu Sửa thân vỏ xe, đồng sơn: ước tính hư hỏng (bấm tấm trên sơ đồ xe hoặc chọn trong danh sách → giá từng tấm, phí sơn một lần, giờ, ngày;
// cùng công thức damageQuote trong render.mjs), tự trả hay báo bảo hiểm (ước tính + mức miễn thường → bạn trả / bảo hiểm trả + gợi ý;
// cùng công thức claimSplit), giờ mở theo múi giờ xưởng, đặt lịch xem xe (14 ngày tới, bỏ ngày không mở). Không JS: trang vẫn đủ nội dung.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = body.getAttribute('data-lang') || 'en';
  var cur = body.getAttribute('data-currency') || 'USD';
  var fmt = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (n) { return fmt.format(Math.round(n * 100) / 100); };
  var nf = function (n) { return new Intl.NumberFormat(lang).format(n); };
  var TIME = JSON.parse(body.getAttribute('data-time') || '{}');
  var toMin = function (s) { var m = /^(\d{1,2}):(\d{2})/.exec(s || ''); return m ? (+m[1] % 24) * 60 + +m[2] : null; };
  var parts = function (d) {
    var p = {};
    try { new Intl.DateTimeFormat('en-US', { timeZone: TIME.tz || 'UTC', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23' }).formatToParts(d).forEach(function (x) { p[x.type] = x.value; }); } catch (e) { return null; }
    return { iso: p.year + '-' + p.month + '-' + p.day, dow: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: (+p.hour % 24) * 60 + +p.minute };
  };
  var dayName = function (iso, opt) { return new Intl.DateTimeFormat(lang, Object.assign({ timeZone: 'UTC' }, opt)).format(new Date(iso + 'T12:00:00Z')); };
  var addDays = function (iso, n) { var d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  var dowOf = function (iso) { return new Date(iso + 'T12:00:00Z').getUTCDay(); };
  var hoursOn = function (dow) { return (TIME.hours || []).filter(function (h) { return h.days.indexOf(dow) >= 0; })[0]; };

  // ── Ước tính hư hỏng (cùng công thức damageQuote trong render.mjs) ──
  var damageQuote = function (sel, panels, types, fee, day, cure) {
    var out = [], labor = 0, hours = 0, paint = false;
    sel.forEach(function (s) {
      var p = panels.filter(function (x) { return x.id === s.panel; })[0], d = types.filter(function (x) { return x.id === s.type; })[0];
      if (!p || !d) return;
      var f = +p.size || 1, price = Math.round((+d.rate || 0) * f), h = Math.round((+d.hours || 0) * f * 10) / 10;
      labor += price; hours += h; if (d.paint) paint = true;
      out.push({ panel: p.id, type: d.id, price: price, hours: h });
    });
    hours = Math.round(hours * 10) / 10;
    var f2 = paint ? Math.round(+fee || 0) : 0;
    var days = out.length ? Math.max(1, Math.ceil(hours / (+day || 6)) + (paint ? +cure || 0 : 0)) : 0;
    return { lines: out, labor: labor, fee: f2, total: labor + f2, hours: hours, days: days, paint: paint };
  };
  var est = $('[data-est]'), Q = { lines: [], total: 0 }, D = null;
  var summary = function () {
    if (!D) return '';
    return Q.lines.map(function (l) {
      var p = D.panels.filter(function (x) { return x.id === l.panel; })[0], d = D.types.filter(function (x) { return x.id === l.type; })[0];
      return (p ? p.n : l.panel) + ': ' + (d ? d.n : l.type);
    }).join('; ');
  };
  if (est) {
    D = JSON.parse(est.getAttribute('data-d'));
    var EL = JSON.parse(est.getAttribute('data-l'));
    var calc = function () {
      var sel = $$('[data-dmg]', est).filter(function (s) { return s.value; }).map(function (s) { return { panel: s.getAttribute('data-dmg'), type: s.value }; });
      Q = damageQuote(sel, D.panels, D.types, D.fee, D.day, D.cure);
      $$('[data-row]', est).forEach(function (row) {
        var id = row.getAttribute('data-row'), l = Q.lines.filter(function (x) { return x.panel === id; })[0];
        row.classList.toggle('on', !!l);
        $('[data-pprice]', row).textContent = l ? money(l.price) : '';
        var path = $('[data-panel="' + id + '"]', est);
        if (path) { path.setAttribute('class', 'pnl' + (l ? ' is-' + l.type : '')); path.setAttribute('aria-pressed', l ? 'true' : 'false'); }
      });
      $('[data-empty]', est).hidden = Q.lines.length > 0;
      $('[data-e-labor]', est).textContent = money(Q.labor);
      $('[data-e-fee]', est).textContent = money(Q.fee);
      $('[data-e-total]', est).textContent = money(Q.total);
      $('[data-e-time]', est).textContent = Q.lines.length ? EL.days.replace('{n}', Q.days) + ' · ' + EL.hours.replace('{n}', nf(Q.hours)) : '—';
      if (claimEst && !claimTouched) { claimEst.value = Q.total; calcClaim(); }
    };
    var toggle = function (id) {
      var s = $('[data-dmg="' + id + '"]', est);
      if (!s) return;
      if (s.value) { var i = D.types.map(function (x) { return x.id; }).indexOf(s.value); s.value = i < D.types.length - 1 ? D.types[i + 1].id : ''; }
      else s.value = D.types[0].id;
      calc();
      var row = $('[data-row="' + id + '"]', est);
      if (row && s.value) row.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    };
    $$('[data-panel]', est).forEach(function (p) {
      p.addEventListener('click', function () { toggle(p.getAttribute('data-panel')); });
      p.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(p.getAttribute('data-panel')); } });
    });
    $$('[data-off]', est).forEach(function (b) { b.addEventListener('click', function () { $('select', b.parentNode).value = ''; calc(); }); });
    est.addEventListener('change', calc);
  }

  // ── Tự trả hay báo bảo hiểm (cùng công thức claimSplit trong render.mjs) ──
  var claimSplit = function (e, d, gap) {
    e = Math.max(0, +e || 0); d = Math.max(0, +d || 0);
    var you = Math.min(e, d), ins = Math.max(0, e - d);
    return { you: you, ins: ins, advice: ins <= 0 ? 'below' : ins < (+gap || 0) ? 'consider' : 'claim' };
  };
  var cf = $('[data-claim]'), claimEst = cf ? cf.est : null, claimTouched = false;
  function calcClaim() {
    if (!cf) return;
    var CL = JSON.parse(cf.getAttribute('data-l')), gap = +cf.getAttribute('data-gap') || 0;
    var ded = (cf.querySelector('input[name="ded"]:checked') || {}).value;
    var r = claimSplit(cf.est.value, ded, gap), e = Math.max(0, +cf.est.value || 0);
    $('[data-c-you]').textContent = money(r.you);
    $('[data-c-ins]').textContent = money(r.ins);
    $('[data-c-bar]').style.width = (e ? Math.round(r.you / e * 100) : 100) + '%';
    var a = $('[data-c-advice]');
    a.className = 'advice advice--' + r.advice;
    a.textContent = r.advice === 'below' ? CL.below : r.advice === 'consider' ? CL.consider.replace('{price}', money(gap)) : CL.claim;
  }
  if (cf) {
    cf.addEventListener('input', function (e) { if (e.target === cf.est) claimTouched = true; calcClaim(); });
    cf.addEventListener('change', calcClaim);
    var toClaim = $('[data-to-claim]');
    if (toClaim) toClaim.addEventListener('click', function () { claimTouched = false; cf.est.value = Q.total; calcClaim(); });
  }
  if (est) calc();

  // ── Dùng ước tính / chọn dịch vụ → form ──
  var svc = $('[data-svc]'), cfg = $('[data-cfg]');
  $$('[data-pick]').forEach(function (a) {
    a.addEventListener('click', function () { var n = a.getAttribute('data-pick'); if (svc) $$('option', svc).forEach(function (o) { if (o.textContent === n) svc.value = o.value || o.textContent; }); });
  });
  var useEst = $('[data-use-est]');
  if (useEst) useEst.addEventListener('click', function () {
    if (svc) svc.value = 'estimate';
    if (cfg && Q.lines.length) { cfg.hidden = false; $('[data-cfg-text]', cfg).textContent = summary() + ' · ' + money(Q.total); }
  });

  // ── Giờ mở (theo múi giờ xưởng) ──
  var openEl = $('[data-open]');
  var openTick = function () {
    if (!openEl) return;
    var L = JSON.parse(openEl.getAttribute('data-l')), now = parts(new Date());
    if (!now) return;
    var h = hoursOn(now.dow);
    if (h && now.min >= toMin(h.from) && now.min < toMin(h.to)) { openEl.textContent = L.open.replace('{to}', h.to); openEl.classList.add('is-open'); return; }
    openEl.classList.remove('is-open');
    for (var i = 0; i < 8; i++) {
      var iso = addDays(now.iso, i), hh = hoursOn(dowOf(iso));
      if (hh && (i > 0 || now.min < toMin(hh.from))) { openEl.textContent = L.closed + ' · ' + L.at.replace('{day}', dayName(iso, { weekday: 'long' })).replace('{time}', hh.from); return; }
    }
    openEl.textContent = L.closed;
  };
  openTick(); setInterval(openTick, 60000);

  // ── Ngày đặt: 14 ngày tới có giờ mở; hôm nay chỉ khi còn ít nhất 2 giờ trước giờ đóng ──
  var daySel = $('[data-day]');
  if (daySel) {
    var now = parts(new Date());
    if (now) {
      var opts = [];
      for (var i = 0; i < 21 && opts.length < 14; i++) {
        var iso = addDays(now.iso, i), hh = hoursOn(dowOf(iso));
        if (!hh || (i === 0 && now.min > toMin(hh.to) - 120)) continue;
        opts.push('<option value="' + iso + '">' + dayName(iso, { weekday: 'short', month: 'short', day: 'numeric' }) + '</option>');
      }
      daySel.insertAdjacentHTML('beforeend', opts.join(''));
    }
  }

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Gửi yêu cầu ──
  var form = $('[data-book]');
  if (!form) return;
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var day = get('day');
    var sum = summary();
    return {
      name: get('name'), phone: get('phone'), address: get('email'),
      product: svc ? (svc.options[svc.selectedIndex] || {}).textContent : '', qty: get('car'),
      date: (day ? dayName(day, { weekday: 'long', month: 'long', day: 'numeric' }) : get('date')) + (get('window') ? ' · ' + get('window') : ''),
      size: [get('insurer'), get('claimNo')].filter(Boolean).join(' #'), note: [get('note'), sum].filter(Boolean).join(' | '), price: Q.lines.length ? money(Q.total) : '',
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]');
      var v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) ok = false;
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
      var btn = $('[data-order-submit]', form);
      btn.disabled = true;
      fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () {
        btn.disabled = false;
        var f = box.querySelector('button[data-channel]');
        if (f) send(f.getAttribute('data-channel'), f.getAttribute('data-href'), msg, $('.form-msg', form), o.product);
      });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.product);
  });
  var edit = $('[data-edit]', form);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
