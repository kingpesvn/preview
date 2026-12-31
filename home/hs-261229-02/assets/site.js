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

// Mẫu Cửa gara: ô "cửa đang bị gì" (triệu chứng → mức độ + việc + giá từ), ô giờ mở / đóng theo múi giờ tiệm, dựng cửa mới
// (cỡ có sẵn hoặc tự nhập, chất liệu, cách nhiệt, phần thêm → diện tích + tổng; cùng công thức doorQuote trong render.mjs),
// tuổi lò xo (loại lò xo, chu kỳ mỗi ngày, số năm → % đã dùng, còn bao lâu; cùng công thức springLife), chọn việc → form,
// đặt lịch thợ (14 ngày tới theo múi giờ tiệm, bỏ ngày nghỉ, khung giờ, khẩn cấp). Không có JavaScript thì trang vẫn đủ nội dung.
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

  // ── Cửa đang bị gì ──
  var tri = $('[data-triage]');
  if (tri) {
    var SY = JSON.parse(tri.getAttribute('data-d')), TL = JSON.parse(tri.getAttribute('data-l'));
    var sel = $('[data-sym]', tri);
    sel.addEventListener('change', function () {
      var s = SY.filter(function (x) { return x.id === sel.value; })[0];
      if (!s) return;
      var lvl = $('[data-lvl]', tri);
      lvl.className = 'lvl lvl--' + s.level; lvl.textContent = TL[s.level] || '';
      $('[data-sym-text]', tri).textContent = s.text;
      var j = $('[data-sym-job]', tri);
      j.hidden = !s.job;
      j.innerHTML = '';
      var b = document.createElement('b'); b.textContent = s.job;
      var sp = document.createElement('span'); sp.textContent = TL.priceFrom.replace('{price}', s.from);
      j.appendChild(b); j.appendChild(document.createTextNode(' ')); j.appendChild(sp);
      pickJob(s.job);
    });
  }

  // ── Đang mở / đóng (theo múi giờ tiệm) ──
  var openEl = $('[data-open]');
  var openTick = function () {
    if (!openEl) return;
    var L = JSON.parse(openEl.getAttribute('data-l')), now = parts(new Date());
    if (!now) return;
    var h = hoursOn(now.dow), txt = $('[data-open-text]', openEl);
    if (h && now.min >= toMin(h.from) && now.min < toMin(h.to)) { txt.textContent = L.open.replace('{to}', h.to); openEl.classList.add('is-open'); return; }
    openEl.classList.remove('is-open');
    for (var i = 0; i < 8; i++) {
      var iso = addDays(now.iso, i), hh = hoursOn(dowOf(iso));
      if (hh && (i > 0 || now.min < toMin(hh.from))) { txt.textContent = L.closed + ' · ' + L.at.replace('{day}', dayName(iso, { weekday: 'long' })).replace('{time}', hh.from); return; }
    }
    txt.textContent = L.closed;
  };
  openTick(); setInterval(openTick, 60000);

  // ── Dựng cửa mới (cùng công thức doorQuote trong render.mjs) ──
  var doorQuote = function (o) {
    var area = Math.round(Math.max(0, +o.w || 0) * Math.max(0, +o.h || 0) * 100) / 100;
    var panel = Math.round(area * ((+o.rate || 0) + (+o.ins || 0)));
    var extras = Math.round((+o.windows || 0) + (+o.opener || 0) + (+o.haul || 0) + (+o.install || 0));
    return { area: area, panel: panel, extras: extras, total: panel + extras };
  };
  var door = { text: '', total: 0 };
  var df = $('[data-door]'), out = $('[data-door-out]');
  if (df && out) {
    var D = JSON.parse(df.getAttribute('data-d'));
    var custom = $('[data-custom]', df), werr = $('[data-wh-err]', df);
    var calcDoor = function () {
      var sv = (df.querySelector('input[name="size"]:checked') || {}).value;
      var size = D.sizes.filter(function (s) { return s.id === sv; })[0];
      custom.hidden = sv !== 'custom';
      var w, h, bad = false;
      if (size) { w = size.w; h = size.h; }
      else {
        w = parseFloat(df.w.value); h = parseFloat(df.h.value);
        bad = !(w >= 6 && w <= D.maxW && h >= 6 && h <= D.maxH);
        w = Math.min(D.maxW, Math.max(6, w || 6)); h = Math.min(D.maxH, Math.max(6, h || 6));
      }
      werr.hidden = !bad;
      var mv = (df.querySelector('input[name="mat"]:checked') || {}).value;
      var mat = D.materials.filter(function (m) { return m.id === mv; })[0] || D.materials[0];
      var ins = D.insulation.filter(function (m) { return df.ins && m.id === df.ins.value; })[0];
      var on = function (k) { var c = df.querySelector('[data-x="' + k + '"]'); return !!(c && c.checked); };
      var q = doorQuote({ w: w, h: h, rate: mat.rate, ins: ins ? ins.rate : 0, windows: on('windows') ? D.windows : 0, opener: on('opener') ? D.opener : 0, haul: on('haul') ? D.haul : 0, install: D.install });
      $('[data-o-size]', out).textContent = w + ' × ' + h + ' ft';
      var aEl = $('[data-o-area]', out);
      if (!aEl.getAttribute('data-tpl')) aEl.setAttribute('data-tpl', aEl.textContent.replace(/[\d.,]+/, '{n}'));
      aEl.textContent = aEl.getAttribute('data-tpl').replace('{n}', nf(q.area));
      $('[data-o-panel]', out).textContent = money(q.panel);
      $('[data-o-extras]', out).textContent = money(q.extras - D.install);
      $('[data-o-total]', out).textContent = money(q.total);
      var pic = $('[data-pic]', out);
      if (pic) pic.style.aspectRatio = w + '/' + h;
      var extrasTxt = ['windows', 'opener', 'haul'].filter(on).map(function (k) { return (df.querySelector('[data-x="' + k + '"]').parentNode.querySelector('span') || {}).textContent; });
      door = { text: [w + ' × ' + h + ' ft', mat.n, ins ? ins.n : ''].concat(extrasTxt).filter(Boolean).join(', '), total: q.total };
    };
    df.addEventListener('input', calcDoor);
    df.addEventListener('change', calcDoor);
    calcDoor();
  }

  // ── Tuổi lò xo (cùng công thức springLife trong render.mjs) ──
  var springLife = function (rating, perDay, years) {
    rating = Math.max(1, +rating || 10000);
    var perYear = Math.max(0, +perDay || 0) * 365, used = Math.round(perYear * Math.max(0, +years || 0));
    var pct = Math.min(100, Math.round(used / rating * 100));
    var left = perYear ? Math.max(0, Math.round((rating - used) / perYear * 10) / 10) : null;
    return { used: used, pct: pct, left: left, status: used >= rating ? 'over' : pct >= 75 ? 'soon' : 'ok' };
  };
  var sf = $('[data-spring]');
  if (sf) {
    var SL = JSON.parse(sf.getAttribute('data-l'));
    var calcSpring = function () {
      var rating = +sf.rating.value, r = springLife(rating, sf.perDay.value, sf.years.value);
      $('[data-s-bar]').style.width = r.pct + '%';
      $('[data-s-pct]').textContent = r.pct + '%';
      $('[data-s-used]').textContent = SL.used.replace('{n}', nf(r.used)).replace('{max}', nf(rating));
      var st = $('[data-s-status]');
      st.className = 'lvl lvl--' + (r.status === 'over' ? 'stop' : r.status); st.textContent = SL[r.status];
      $('[data-s-left]').textContent = r.left == null ? SL.never : r.status === 'over' ? '' : SL.left.replace('{n}', nf(r.left));
    };
    $$('[data-step]', sf).forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = b.parentNode.querySelector('input');
        var v = Math.max(+inp.min || 0, Math.min(+inp.max || 99, (+inp.value || 0) + +b.getAttribute('data-step')));
        inp.value = v; calcSpring();
      });
    });
    sf.addEventListener('input', calcSpring);
    sf.addEventListener('change', calcSpring);
    calcSpring();
  }

  // ── Chọn việc → form ──
  var jobSel = $('[data-job]'), cfg = $('[data-cfg]');
  function pickJob(name) {
    if (!jobSel || !name) return;
    $$('option', jobSel).forEach(function (o) { if (o.textContent === name) jobSel.value = o.value || o.textContent; });
    if (cfg && jobSel.value !== 'door') cfg.hidden = true;
  }
  $$('[data-pick-job]').forEach(function (a) { a.addEventListener('click', function () { pickJob(a.getAttribute('data-pick-job')); }); });
  var useDoor = $('[data-use-door]');
  if (useDoor) useDoor.addEventListener('click', function () {
    if (jobSel) jobSel.value = 'door';
    if (cfg) { cfg.hidden = false; $('[data-cfg-text]', cfg).textContent = door.text + ' · ' + money(door.total); }
  });
  if (jobSel) jobSel.addEventListener('change', function () { if (cfg && jobSel.value !== 'door') cfg.hidden = true; });

  // ── Ngày đặt: 14 ngày tới theo múi giờ tiệm, bỏ ngày nghỉ; hôm nay chỉ khi còn ít nhất 2 giờ trước giờ đóng ──
  var daySel = $('[data-day]');
  if (daySel) {
    var now = parts(new Date());
    if (now) {
      var opts = [];
      for (var i = 0; i < 15 && opts.length < 14; i++) {
        var iso = addDays(now.iso, i), dw = dowOf(iso), hh = hoursOn(dw);
        if ((TIME.closed || []).indexOf(dw) >= 0 || !hh) continue;
        if (i === 0 && now.min > toMin(hh.to) - 120) continue;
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
    var isDoor = get('job') === 'door';
    var jobText = jobSel ? (jobSel.options[jobSel.selectedIndex] || {}).textContent : '';
    var day = get('day');
    return {
      name: get('name'), phone: get('phone'), address: get('address'),
      product: jobText, qty: isDoor ? door.text : '',
      date: (day ? dayName(day, { weekday: 'long', month: 'long', day: 'numeric' }) : get('date')) + (get('window') ? ' · ' + get('window') : ''),
      size: form.urgent && form.urgent.checked ? '✓' : '', note: get('note'), price: isDoor && door.total ? money(door.total) : '',
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'phone', 'address'].forEach(function (k) {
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
