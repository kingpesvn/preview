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

// Mẫu Photo booth rental: ô "ngày còn trống?" (theo múi giờ, ngày đã kín, ngày cao điểm có phụ phí, quá gấp), báo giá booth
// (booth, số giờ, số khách → gợi ý số giờ, phần thêm theo sự kiện / theo giờ, quãng đường ngoài vùng miễn phí, phụ phí cao điểm
// → tổng + đặt cọc; cùng công thức boothQuote trong render.mjs), chọn phông nền → form, giữ ngày (gửi Google Form hoặc tin nhắn).
// Không có JavaScript thì trang vẫn đủ nội dung (báo giá tính sẵn theo booth mặc định).
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = body.getAttribute('data-lang') || 'en';
  var cur = body.getAttribute('data-currency') || 'USD';
  var noDec = /^(VND|JPY|KRW|IDR)$/.test(cur);
  var fmt0 = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, minimumFractionDigits: 0, maximumFractionDigits: 0 });
  var fmt2 = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, minimumFractionDigits: 2, maximumFractionDigits: 2 });
  var money = function (n) { n = Math.round(n * 100) / 100; return (noDec || Number.isInteger(n) ? fmt0 : fmt2).format(n); };
  var TIME = JSON.parse(body.getAttribute('data-time') || '{}');
  var todayIso = (function () {
    var q = /[?&]today=(\d{4}-\d{2}-\d{2})/.exec(location.search);
    if (q) return q[1];
    var p = {};
    try { new Intl.DateTimeFormat('en-US', { timeZone: TIME.tz || 'UTC', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; }); }
    catch (e) { return new Date().toISOString().slice(0, 10); }
    return p.year + '-' + p.month + '-' + p.day;
  })();
  var addDays = function (iso, n) { var d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  var dowOf = function (iso) { return new Date(iso + 'T12:00:00Z').getUTCDay(); };
  var dayName = function (iso) { try { return new Intl.DateTimeFormat(lang, { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }).format(new Date(iso + 'T12:00:00Z')); } catch (e) { return iso; } };
  var form = $('[data-book]');
  var dayField = form ? $('[data-day]', form) : null;

  // ── Ngày còn trống? ──
  var peakOn = false;
  var status = function (iso) {
    if (!iso) return '';
    if (iso < todayIso) return 'past';
    if (iso < addDays(todayIso, TIME.lead || 0)) return 'soon';
    if ((TIME.booked || []).indexOf(iso) >= 0) return 'booked';
    return (TIME.peak || []).indexOf(dowOf(iso)) >= 0 && TIME.fee ? 'peak' : 'free';
  };
  var av = $('[data-avail]');
  var setDate = function (iso, from) {
    var st = status(iso);
    peakOn = st === 'peak';
    if (av) {
      var AL = JSON.parse(av.getAttribute('data-l')), out = $('[data-avail-out]', av), inp = $('[data-avail-date]', av);
      if (from !== av && inp.value !== iso) inp.value = iso;
      out.hidden = !st;
      if (st) {
        out.className = 'lvl lvl--' + (st === 'free' || st === 'peak' ? 'ok' : st === 'booked' || st === 'past' ? 'stop' : 'soon');
        out.textContent = st === 'peak' ? AL.peak.replace('{price}', money(TIME.fee)) : AL[st];
      }
      av.setAttribute('data-st', st);
    }
    if (dayField && from !== dayField && iso && st !== 'past') dayField.value = iso;
    calcQ();
  };
  if (av) {
    var ai = $('[data-avail-date]', av);
    ai.min = todayIso;
    ai.addEventListener('change', function () { setDate(ai.value, av); });
  }
  if (dayField) { dayField.min = todayIso; dayField.addEventListener('change', function () { setDate(dayField.value, dayField); }); }

  // ── Báo giá (cùng công thức boothQuote trong render.mjs) ──
  var boothQuote = function (o) {
    var h = Math.max(+o.minHours || 1, Math.round(+o.hours || 0));
    var booth = Math.round(+o.base + (h - (+o.minHours || 1)) * (+o.extraHour || 0));
    var extras = Math.round((o.addons || []).reduce(function (t, a) { return t + (+a.price || 0) * (a.per === 'hour' ? h : 1); }, 0));
    var travel = Math.round(Math.max(0, (+o.miles || 0) - (+o.free || 0)) * (+o.rate || 0));
    var peak = Math.round(+o.peak || 0), total = booth + extras + travel + peak;
    return { hours: h, booth: booth, extras: extras, travel: travel, peak: peak, total: total, deposit: Math.round(total * (+o.deposit || 0) / 100) };
  };
  var last = null;
  var qf = $('[data-quote]'), qo = $('[data-q-out]');
  var Q = qf ? JSON.parse(qf.getAttribute('data-d')) : null, QL = qf ? JSON.parse(qf.getAttribute('data-l')) : null;
  var boothOf = function (id) { return Q.booths.filter(function (b) { return b.id === id; })[0] || Q.booths[0]; };
  var prevBooth = null;
  function calcQ() {
    if (!qf || !qo) return;
    var b = boothOf((qf.querySelector('input[name="booth"]:checked') || {}).value);
    var hIn = qf.hours, gIn = qf.guests;
    hIn.min = b.min;
    // Đổi booth: số giờ không dưới mức tối thiểu của booth mới.
    if (prevBooth !== b.id && +hIn.value < b.min) hIn.value = b.min;
    prevBooth = b.id;
    var guests = Math.max(0, +gIn.value || 0), need = Math.max(b.min, Math.ceil(guests / Math.max(1, b.per)));
    var adds = $$('input[name="addon"]:checked', qf).map(function (c) { return Q.addons.filter(function (a) { return a.id === c.value; })[0]; }).filter(Boolean);
    var miles = qf.miles ? Math.min(Q.travel.max, Math.max(0, +qf.miles.value || 0)) : 0;
    var q = boothQuote({ base: b.base, minHours: b.min, extraHour: b.extra, hours: hIn.value, addons: adds, miles: miles, free: Q.travel.free, rate: Q.travel.rate, peak: peakOn ? TIME.fee : 0, deposit: Q.deposit });
    if (+hIn.value !== q.hours) hIn.value = q.hours;
    var tip = $('[data-q-tip]', qf);
    tip.textContent = (q.hours < need ? QL.tip : QL.tipOk).replace('{g}', guests).replace('{h}', q.hours < need ? need : q.hours);
    tip.className = 'tip small' + (q.hours < need ? ' warn' : '');
    $('[data-q-name]', qo).textContent = b.n;
    $('[data-q-hrs]', qo).textContent = QL.hrs.replace('{n}', q.hours);
    $('[data-q-booth]', qo).textContent = money(q.booth);
    $('[data-q-extras]', qo).textContent = money(q.extras);
    $('[data-q-trow]', qo).hidden = !q.travel; $('[data-q-travel]', qo).textContent = money(q.travel);
    $('[data-q-prow]', qo).hidden = !q.peak; $('[data-q-peak]', qo).textContent = money(q.peak);
    $('[data-q-total]', qo).textContent = money(q.total);
    var dep = $('[data-q-dep]', qo); if (dep) dep.textContent = money(q.deposit);
    last = { booth: b, q: q, guests: guests, adds: adds, text: QL.chip.replace('{booth}', b.n).replace('{n}', q.hours).replace('{guests}', guests).replace('{total}', money(q.total)) + (adds.length ? ' · ' + adds.map(function (a) { return a.n; }).join(', ') : '') };
  }
  if (qf) {
    $$('[data-step]', qf).forEach(function (b) {
      b.addEventListener('click', function () {
        var inp = b.parentNode.querySelector('input');
        inp.value = Math.max(+inp.min || 0, Math.min(+inp.max || 999, (+inp.value || 0) + +b.getAttribute('data-step')));
        calcQ();
      });
    });
    qf.addEventListener('input', calcQ);
    qf.addEventListener('change', calcQ);
    calcQ();
  }
  $$('[data-pick-booth]').forEach(function (a) {
    a.addEventListener('click', function () {
      var r = qf && qf.querySelector('input[name="booth"][value="' + a.getAttribute('data-pick-booth') + '"]');
      if (r) { r.checked = true; calcQ(); }
    });
  });
  var cfg = form ? $('[data-cfg]', form) : null;
  var useQ = $('[data-use-quote]');
  if (useQ) useQ.addEventListener('click', function () {
    if (!form || !last) return;
    form.booth.value = last.booth.id;
    form.hours.value = last.q.hours;
    if (last.guests) form.guests.value = last.guests;
    if (cfg) { cfg.hidden = false; $('[data-cfg-text]', cfg).textContent = last.text; }
  });

  // ── Phông nền ──
  var bdOut = $('[data-bd-out]'), bdField = form ? $('[data-bd-field]', form) : null;
  $$('[data-bd]').forEach(function (r) {
    r.addEventListener('change', function () {
      if (bdOut) bdOut.textContent = bdOut.getAttribute('data-tpl').replace('{name}', r.value);
      if (bdField) bdField.value = r.value;
    });
  });

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Giữ ngày ──
  if (!form) return;
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  form.booth.addEventListener('change', function () { if (cfg && last && form.booth.value !== last.booth.id) cfg.hidden = true; });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var bSel = form.booth, day = get('day');
    var quoted = cfg && !cfg.hidden && last;
    return {
      name: get('name'), phone: get('phone'), address: get('address'),
      product: (bSel.options[bSel.selectedIndex] || {}).textContent || '',
      date: (day ? dayName(day) : '') + (get('start') ? ' · ' + get('start') : ''),
      qty: [get('hours') ? get('hours') + ' h' : '', get('guests')].filter(Boolean).join(' · '),
      size: get('backdrop'), note: get('note'), price: quoted ? last.text : '',
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['day', 'address', 'name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]');
      var v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : k === 'day' ? !v || v < todayIso : !v;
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
