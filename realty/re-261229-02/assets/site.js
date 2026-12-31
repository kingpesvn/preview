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

// Mẫu Công ty xây nhà: lọc mẫu nhà (số phòng ngủ, số tầng), ước tính giá xây (cùng công thức homeQuote trong render.mjs), lô đất (lọc lô còn,
// chọn lô vào ước tính), tiến độ (cùng công thức buildTimeline), giờ mở theo múi giờ, hẹn tư vấn (14 ngày tới, bỏ ngày nghỉ). Không JS: trang vẫn đủ nội dung.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = body.getAttribute('data-lang') || 'en';
  var cur = body.getAttribute('data-currency') || 'USD';
  var fmt = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (n) { return fmt.format(Math.round(n * 100) / 100).replace(/[.,]00(?=\D*$)/, ""); };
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

  // ── Lọc mẫu nhà ──
  var pf = $('[data-plan-filter]');
  if (pf) {
    var pfilter = function () {
      var b = +((pf.querySelector('input[name="beds"]:checked') || {}).value || 0), st = +((pf.querySelector('input[name="stories"]:checked') || {}).value || 0), n = 0;
      $$('[data-plan]').forEach(function (c) {
        var ok = (+c.getAttribute('data-beds') >= b) && (!st || +c.getAttribute('data-stories') === st);
        c.hidden = !ok; if (ok) n++;
      });
      var cnt = $('[data-plan-count]'); if (cnt) cnt.textContent = cnt.getAttribute('data-t').replace('{n}', n);
      var none = $('[data-plan-none]'); if (none) none.hidden = n > 0;
    };
    pf.addEventListener('change', pfilter);
  }

  // ── Ước tính giá xây (cùng công thức homeQuote trong render.mjs) ──
  var homeQuote = function (o) {
    var base = Math.max(0, +o.base || 0), finish = Math.round(base * ((+o.factor || 1) - 1)), garage = Math.max(0, +o.garage || 0), land = Math.max(0, +o.land || 0);
    var ups = (o.upgrades || []).reduce(function (a, x) { return a + (+x || 0); }, 0);
    var total = base ? base + finish + garage + land + ups : 0, area = +o.area || 0;
    return { base: base, finish: finish, garage: garage, land: land, upgrades: ups, total: total, perArea: area > 0 && total ? Math.round(total / area) : 0, months: base ? (+o.months || 0) + (+o.finishMonths || 0) : 0 };
  };
  var EQ = null, ES = '', EP = null;
  var ef = $('[data-est]');
  if (ef) {
    var ED = JSON.parse(ef.getAttribute('data-d')), EL = JSON.parse(ef.getAttribute('data-l'));
    var ecalc = function () {
      var p = ED.plans.filter(function (x) { return x.id === ef.elements.plan.value; })[0] || ED.plans[0];
      var fid = (ef.querySelector('input[name="finish"]:checked') || {}).value, f = ED.finishes.filter(function (x) { return x.id === fid; })[0] || { factor: 1, months: 0, n: '' };
      var g3 = ef.elements.garage3, gRow = $('[data-e-garage]', ef);
      if (gRow) { gRow.hidden = p.garage >= 3; if (p.garage >= 3) g3.checked = false; }
      var landV = (ef.querySelector('input[name="land"]:checked') || {}).value || 'own';
      var lotRow = $('[data-e-lotrow]', ef), ownRow = $('[data-e-ownrow]', ef);
      if (lotRow) lotRow.hidden = landV !== 'lot';
      if (ownRow) ownRow.hidden = landV !== 'own';
      var lot = landV === 'lot' && ef.elements.lot ? ED.lots.filter(function (x) { return x.id === ef.elements.lot.value; })[0] : null;
      var ups = $$('input[name="up"]:checked', ef).map(function (c) { return ED.upgrades.filter(function (x) { return x.id === c.value; })[0]; }).filter(Boolean);
      EQ = homeQuote({ base: p.price, area: p.area, factor: f.factor, finishMonths: f.months, garage: g3 && g3.checked ? ED.garage3 : 0, land: lot ? lot.premium : landV === 'own' ? ED.ownLand : 0, upgrades: ups.map(function (x) { return x.price; }), months: p.months });
      $('[data-e-base]', ef).textContent = money(EQ.base);
      $('[data-e-finish]', ef).textContent = money(EQ.finish);
      $('[data-e-garagec]', ef).textContent = money(EQ.garage);
      $('[data-e-land]', ef).textContent = money(EQ.land);
      $('[data-e-ups]', ef).textContent = money(EQ.upgrades);
      $('[data-e-total]', ef).textContent = money(EQ.total);
      $('[data-e-per]', ef).textContent = money(EQ.perArea);
      $('[data-e-months]', ef).textContent = EL.months.replace('{n}', EQ.months);
      EP = { plan: p, land: landV, lot: lot, finish: f };
      ES = p.n + ' · ' + f.n + (g3 && g3.checked ? ' · ' + EL.g3 : '') + ' · ' + (lot ? lot.n : EL.own) + ups.map(function (x) { return ' · ' + x.n; }).join('');
      var tp = $('[data-tl-plan]');
      if (tp && tp.value !== p.id) { tp.value = p.id; tp.dispatchEvent(new Event('change', { bubbles: true })); }
    };
    ef.addEventListener('input', ecalc); ef.addEventListener('change', ecalc);
    $$('[data-pick-plan]').forEach(function (a) { a.addEventListener('click', function () { ef.elements.plan.value = a.getAttribute('data-pick-plan'); ecalc(); }); });
    $$('[data-pick-lot]').forEach(function (a) {
      a.addEventListener('click', function () {
        var r = ef.querySelector('input[name="land"][value="lot"]');
        if (r) { r.disabled = false; r.checked = true; }
        if (ef.elements.lot) ef.elements.lot.value = a.getAttribute('data-pick-lot');
        $$('[data-lot]').forEach(function (x) { x.classList.toggle('is-chosen', x.getAttribute('data-lot') === a.getAttribute('data-pick-lot')); });
        ecalc();
      });
    });
    ecalc();
  }
  var lo = $('[data-lot-open]');
  if (lo) lo.addEventListener('change', function () { $$('[data-lot]').forEach(function (x) { x.hidden = lo.checked && x.getAttribute('data-status') !== 'available'; }); });

  // ── Tiến độ (cùng công thức buildTimeline trong render.mjs) ──
  var buildTimeline = function (start, phases, factor) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(start || '')) return { rows: [], end: '', weeks: 0 };
    var at = start, total = 0;
    var rows = phases.map(function (p) {
      var w = Math.max(1, Math.ceil((+p.weeks || 1) * (+factor || 1))), from = at, to = addDays(at, w * 7 - 1);
      at = addDays(to, 1); total += w;
      return { id: p.id, weeks: w, from: from, to: to };
    });
    return { rows: rows, end: rows.length ? rows[rows.length - 1].to : '', weeks: total };
  };
  var tf = $('[data-tl]');
  if (tf) {
    var TD = JSON.parse(tf.getAttribute('data-d')), TL = JSON.parse(tf.getAttribute('data-l'));
    var dfmt = function (iso) { return dayName(iso, { month: 'short', day: 'numeric', year: 'numeric' }); };
    var st0 = $('[data-tl-start]', tf), nowP = parts(new Date());
    if (nowP) { st0.value = addDays(nowP.iso, TD.lead); st0.min = nowP.iso; }
    var tcalc = function () {
      var opt = tf.elements.tlplan.options[tf.elements.tlplan.selectedIndex];
      var fac = opt && +opt.getAttribute('data-stories') > 1 ? TD.storyFactor : 1;
      var q = buildTimeline(st0.value, TD.phases, fac);
      if (!q.rows.length) return;
      q.rows.forEach(function (r) {
        var li = $('[data-ph="' + r.id + '"]', tf);
        $('[data-ph-w]', li).textContent = TL.weeks.replace('{n}', nf(r.weeks));
        $('[data-ph-d]', li).textContent = dfmt(r.from) + ' – ' + dfmt(r.to);
      });
      $('[data-tl-end]', tf).textContent = dfmt(q.end);
      $('[data-tl-weeks]', tf).textContent = TL.weeks.replace('{n}', nf(q.weeks));
    };
    tf.addEventListener('input', tcalc); tf.addEventListener('change', tcalc);
    tcalc();
  }

  // ── Dùng ước tính → form hẹn tư vấn ──
  var cfg = $('[data-cfg]'), used = false;
  $$('[data-use]').forEach(function (a) {
    a.addEventListener('click', function () {
      used = true;
      var hs = $('[data-home]'), ls = $('[data-land]');
      if (EP) { if (hs) hs.value = EP.plan.id; if (ls) ls.value = EP.land; }
      if (cfg && EQ && EQ.total) { cfg.hidden = false; $('[data-cfg-text]', cfg).textContent = ES + ' · ' + money(EQ.total); }
    });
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
    var day = get('day'), hs = $('[data-home]'), ls = $('[data-land]');
    var same = used && EP && hs && hs.value === EP.plan.id;
    return {
      name: get('name'), phone: get('phone'), address: get('email'),
      product: hs ? (hs.options[hs.selectedIndex] || {}).textContent : '',
      qty: (ls ? (ls.options[ls.selectedIndex] || {}).textContent : '') + (same && EP.lot ? ' · ' + EP.lot.n : ''),
      date: (day ? dayName(day, { weekday: 'long', month: 'long', day: 'numeric' }) : get('date')) + (get('window') ? ' · ' + get('window') : ''),
      size: get('site'), note: get('note') + (same ? (get('note') ? ' · ' : '') + ES : ''), price: same && EQ ? money(EQ.total) : '',
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['site', 'name', 'phone'].forEach(function (k) {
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
