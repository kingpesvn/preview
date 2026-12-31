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

// Mẫu Bãi cắm trại RV: lọc loại chỗ (chip) + ô tìm theo xe (chiều dài, điện 30/50 A) → đánh dấu chỗ vừa / không vừa, điền sẵn form;
// danh sách kiểm tra khi đến tick được (lưu localStorage, có try/catch) + nút in; form đặt chỗ: ngày đến (không trước hôm nay, theo múi giờ của bãi),
// số đêm → ngày đi, giá tuần / tháng, phụ thu mùa, khách thêm, thú cưng, xe thêm, dịch vụ thêm (theo đêm / theo lần), thuế, cọc; cảnh báo số đêm tối thiểu
// mùa cao điểm và xe dài hơn chỗ; gửi Google Form hoặc tin nhắn soạn sẵn; album "Xem thêm" + xem ảnh lớn.
// seasonPct / fitsRig / stayQuote: bản sao của render.mjs (giữ giống nhau).
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/Los_Angeles';
  var lang = document.documentElement.lang || 'en';
  var unit = body.getAttribute('data-unit') || 'ft';
  var FT = 0.3048;
  var today = (function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day;
  })();
  var fmtDate = function (d, o) { try { return new Intl.DateTimeFormat(lang, Object.assign({ timeZone: 'UTC' }, o)).format(new Date(d + 'T00:00:00Z')); } catch (e) { return d; } };
  var long = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  var r2 = function (v) { return Math.round(v * 100) / 100; };
  var addDays = function (d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  var toFt = function (v) { v = parseFloat(v); return v > 0 ? (unit === 'm' ? v / FT : v) : 0; };

  function seasonPct(date, seasons) {
    var md = String(date).slice(5, 10);
    for (var i = 0; i < (seasons || []).length; i++) {
      var s = seasons[i];
      if (!s || !s.from || !s.to) continue;
      var hit = s.from <= s.to ? md >= s.from && md <= s.to : md >= s.from || md <= s.to;
      if (hit) return Number(s.pct) || 0;
    }
    return 0;
  }
  function fitsRig(site, rig) {
    rig = rig || {};
    if (!rig.length && !rig.amps && !rig.sewer) return true;
    if (site.category !== 'rv') return false;
    if (rig.length && Number(site.maxLength) && Number(rig.length) > Number(site.maxLength)) return false;
    if (rig.amps && (site.amps || []).map(Number).indexOf(Number(rig.amps)) < 0) return false;
    if (rig.sewer && (site.hookups || []).indexOf('sewer') < 0) return false;
    return true;
  }
  function stayQuote(s, q, r) {
    r = r || {};
    var n = Math.max(1, Math.floor(Number(q.nights) || 1));
    var pcts = [];
    for (var i = 0; i < n; i++) pcts.push(seasonPct(addDays(q.arrive, i), r.seasons));
    var rest = n, base = 0, months = 0, weeks = 0;
    if (Number(s.monthly) && rest >= 28) { months = Math.floor(rest / 28); base += months * s.monthly; rest -= months * 28; }
    if (Number(s.weekly) && rest >= 7) { weeks = Math.floor(rest / 7); base += weeks * s.weekly; rest -= weeks * 7; }
    base += rest * (Number(s.nightly) || 0);
    var peakNights = pcts.filter(function (p) { return p > 0; }).length;
    var season = r2(base * pcts.reduce(function (a, b) { return a + b; }, 0) / n / 100);
    var people = Math.max(1, Number(q.adults) || 1) + Math.max(0, Number(q.kids) || 0);
    var guests = Math.max(0, people - (Number(r.includedGuests) || people)) * (Number(r.extraGuest) || 0) * n;
    var petN = Math.min(Math.max(0, Number(q.pets) || 0), Number(r.maxPets) || 99);
    var pets = Math.max(0, petN - (Number(r.freePets) || 0)) * (Number(r.petFee) || 0) * n;
    var vehicles = Math.max(0, (Number(q.vehicles) || 0) - (Number(r.includedVehicles) || 0)) * (Number(r.vehicleFee) || 0) * n;
    var addons = (q.addons || []).reduce(function (a, x) { return a + (Number(x.price) || 0) * (x.per === 'night' ? n : 1); }, 0);
    var sub = r2(base + season + guests + pets + vehicles + addons);
    var tax = r2(sub * (Number(r.taxPct) || 0) / 100);
    var total = r2(sub + tax);
    var minN = peakNights ? Number(r.peakMinNights) || Number(r.minNights) || 1 : Number(r.minNights) || 1;
    var deposit = r2(Math.min(total, (Number(r.depositNights) || 0) * (Number(s.nightly) || 0) * (1 + (pcts[0] || 0) / 100)));
    return { nights: n, months: months, weeks: weeks, rest: rest, base: r2(base), season: season, peakNights: peakNights, guests: r2(guests), pets: r2(pets), petN: petN, vehicles: r2(vehicles), addons: r2(addons), sub: sub, tax: tax, total: total, deposit: deposit, minN: minN, short: n < minN, checkout: addDays(q.arrive, n) };
  }
  window.kpRv = { seasonPct: seasonPct, fitsRig: fitsRig, stayQuote: stayQuote };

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

  // ── Lọc loại chỗ + xe ──
  var cat = '', rig = {};
  var chips = $('[data-cats]'), rigNote = $('[data-rig-note]'), none = $('[data-sites-none]');
  var cards = $$('.site[data-site]');
  var siteOf = function (li) {
    return { category: li.getAttribute('data-cat'), maxLength: +li.getAttribute('data-len') || 0, amps: (li.getAttribute('data-amps') || '').split(',').filter(Boolean).map(Number), hookups: (li.getAttribute('data-hook') || '').split(',').filter(Boolean) };
  };
  var hasRig = function () { return !!(rig.length || rig.amps); };
  function paintSites() {
    var n = 0;
    cards.forEach(function (li) {
      var ok = fitsRig(siteOf(li), rig);
      var hide = !!cat && li.getAttribute('data-cat') !== cat;
      li.hidden = hide;
      if (!hide && (!hasRig() || ok)) n++;
      $('[data-fit]', li).hidden = !(hasRig() && ok);
      $('[data-nofit]', li).hidden = !(hasRig() && !ok);
      li.classList.toggle('is-off', hasRig() && !ok);
    });
    if (chips) $$('[data-cat]', chips).forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-cat') === cat)); });
    if (rigNote) {
      rigNote.hidden = !hasRig();
      var parts = [];
      if (rig.length) parts.push(unit === 'm' ? (rig.length * FT).toFixed(1) + ' m' : Math.round(rig.length) + ' ft');
      if (rig.amps) parts.push(rig.amps + ' A');
      $('span', rigNote).textContent = rigNote.getAttribute('data-tpl').replace('{r}', parts.join(' · '));
    }
    if (none) none.hidden = n > 0;
  }
  if (chips) chips.addEventListener('click', function (e) { var b = e.target.closest('[data-cat]'); if (!b) return; cat = b.getAttribute('data-cat'); paintSites(); });
  var clear = $('[data-rig-clear]');
  if (clear) clear.addEventListener('click', function () { rig = {}; paintSites(); });
  $$('[data-arrive]').forEach(function (i) { i.min = today; if (!i.value) i.value = addDays(today, 1); });

  // ── Danh sách kiểm tra ──
  var pack = $('[data-packing]');
  if (pack) {
    var key = body.getAttribute('data-store') + '-check';
    var saved = [];
    try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { saved = []; }
    var boxes = $$('input[type="checkbox"]', pack), count = $('[data-pack-count]');
    var paint = function () {
      var n = boxes.filter(function (b) { return b.checked; }).length;
      if (count) count.textContent = count.getAttribute('data-tpl').replace('{a}', n).replace('{b}', boxes.length);
    };
    boxes.forEach(function (b) {
      b.checked = saved.indexOf(+b.getAttribute('data-i')) >= 0;
      b.addEventListener('change', function () {
        var list = boxes.filter(function (x) { return x.checked; }).map(function (x) { return +x.getAttribute('data-i'); });
        try { localStorage.setItem(key, JSON.stringify(list)); } catch (e) { /* trình duyệt chặn lưu: vẫn tick được */ }
        paint();
      });
    });
    paint();
    var pr = $('[data-print]');
    if (pr) pr.addEventListener('click', function () { window.print(); });
  }

  // ── Album ──
  var albumEl = $('[data-album]');
  if (albumEl) {
    var moreBtn = $('[data-album-more]');
    var extra = $$('.is-more', albumEl);
    extra.forEach(function (li) { li.hidden = true; });
    if (moreBtn) { moreBtn.hidden = false; moreBtn.addEventListener('click', function () { extra.forEach(function (li) { li.hidden = false; }); moreBtn.hidden = true; }); }
    var lb = $('[data-lightbox]');
    if (lb && lb.showModal) {
      var links = $$('a[data-zoom]', albumEl), img = $('[data-lb-img]', lb), at = 0;
      var openLb = function (i) { at = (i + links.length) % links.length; img.src = links[at].getAttribute('href'); };
      albumEl.addEventListener('click', function (e) { var a = e.target.closest('a[data-zoom]'); if (!a) return; e.preventDefault(); openLb(+a.getAttribute('data-zoom')); lb.showModal(); });
      $$('[data-lb-step]', lb).forEach(function (b) { b.addEventListener('click', function () { openLb(at + +b.getAttribute('data-lb-step')); }); });
      $('[data-lb-close]', lb).addEventListener('click', function () { lb.close(); });
      lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
    }
  }

  // ── Đặt chỗ ──
  var form = $('[data-book]');
  var finder = $('[data-finder]');
  if (!form) { if (finder) finder.addEventListener('submit', function (e) { e.preventDefault(); }); paintSites(); return; }
  var S = JSON.parse(form.getAttribute('data-sites')), R = JSON.parse(form.getAttribute('data-rules'));
  var cur = form.getAttribute('data-currency');
  var fmt = new Intl.NumberFormat(form.getAttribute('data-lang') || 'en', { style: 'currency', currency: cur });
  var money = function (v) { return fmt.format(v); };
  var siteSel = $('[data-site-sel]', form);
  var sOf = function (id) { return S.filter(function (x) { return x.id === id; })[0] || S[0]; };
  var asSite = function (x) { return { category: x.cat, maxLength: x.len, amps: x.amps, hookups: x.hook }; };
  var num = function (k) { return parseInt(form.querySelector('[name="' + k + '"]').value, 10) || 0; };
  var sum = $('.sum', form);
  var row = function (k, v) { var r = $('[data-s-' + k + '-row]', form); if (r) r.hidden = !v; var d = $('[data-s-' + k + ']', form); if (d) d.textContent = money(v); };
  function calc() {
    var s = sOf(siteSel.value);
    var arrive = form.arrive.value && form.arrive.value >= today ? form.arrive.value : addDays(today, 1);
    var addons = $$('[name="addon"]:checked', form).map(function (x) { return { price: +x.getAttribute('data-price'), per: x.getAttribute('data-per') }; });
    var q = stayQuote(s, { arrive: arrive, nights: num('nights'), adults: num('adults'), kids: num('kids'), pets: num('pets'), vehicles: num('vehicles'), addons: addons }, R);
    var parts = [];
    if (q.months) parts.push(sum.getAttribute('data-tpl-m').replace('{n}', q.months).replace('{p}', money(s.monthly)));
    if (q.weeks) parts.push(sum.getAttribute('data-tpl-w').replace('{n}', q.weeks).replace('{p}', money(s.weekly)));
    if (q.rest) parts.push(sum.getAttribute('data-tpl-n').replace('{n}', q.rest).replace('{p}', money(s.nightly)));
    $('[data-s-base-l]', form).textContent = parts.join(' + ');
    $('[data-s-base]', form).textContent = money(q.base);
    var sl = $('[data-s-season-l]', form); sl.textContent = sl.getAttribute('data-tpl').replace('{n}', q.peakNights);
    row('season', q.season); row('guests', q.guests); row('pets', q.pets); row('veh', q.vehicles); row('add', q.addons); row('tax', q.tax);
    $('[data-s-total]', form).textContent = money(q.total);
    var d = $('[data-s-dep]', form); if (d) d.textContent = money(q.deposit);
    var co = $('[data-checkout]', form); co.textContent = co.getAttribute('data-tpl').replace('{d}', fmtDate(q.checkout, long)).replace('{n}', q.nights);
    var mn = $('[data-min-note]', form); mn.hidden = !q.short; mn.textContent = mn.getAttribute('data-tpl').replace('{n}', q.minN);
    var len = toFt(form.rigLen.value);
    var rigType = form.rig.value;
    var fitOk = rigType === 'none' || !len || fitsRig(asSite(s), { length: len });
    var fn = $('[data-fit-note]', form); fn.hidden = fitOk || s.cat !== 'rv'; fn.textContent = fn.getAttribute('data-tpl').replace('{n}', unit === 'm' ? (s.len * FT).toFixed(1) + ' m' : s.len + ' ft');
    $('[data-rig-row]', form).hidden = s.cat !== 'rv';
    return { q: q, s: s, arrive: arrive, len: len };
  }
  $$('[data-step]', form).forEach(function (st) {
    var input = $('input', st);
    $$('button', st).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = (parseInt(input.value, 10) || 0) + +b.getAttribute('data-d');
        input.value = Math.min(+input.max, Math.max(+input.min, v)); calc();
      });
    });
  });
  form.addEventListener('change', calc);
  form.addEventListener('input', calc);
  calc();
  $$('[data-pick]').forEach(function (a) { a.addEventListener('click', function () { siteSel.value = a.getAttribute('data-pick'); calc(); }); });
  if (finder) finder.addEventListener('submit', function (e) {
    e.preventDefault();
    rig = { length: toFt(finder.rigLen.value), amps: +finder.amps.value || 0 };
    paintSites();
    if (finder.arrive.value) form.arrive.value = finder.arrive.value;
    var n = parseInt(finder.nights.value, 10); if (n > 0) form.nights.value = Math.min(120, n);
    if (finder.rigLen.value) form.rigLen.value = finder.rigLen.value;
    var first = S.filter(function (x) { return fitsRig(asSite(x), rig); })[0];
    if (first) siteSel.value = first.id;
    calc();
    var target = $('#sites');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  });
  paintSites();

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var c = calc(), q = c.q;
    var extras = d.getAll('addon');
    var noteText = [extras.length ? '+ ' + extras.join(', ') : '', get('note')].filter(Boolean).join(' · ');
    var rigTxt = c.s.cat !== 'rv' ? '—' : form.rig.options[form.rig.selectedIndex].text + (get('rigLen') ? ' ' + get('rigLen') + ' ' + unit : '');
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: siteSel.options[siteSel.selectedIndex].text.split(' · ')[0],
      version: fmtDate(c.arrive, { day: 'numeric', month: 'numeric', year: 'numeric' }) + ' → ' + fmtDate(q.checkout, { day: 'numeric', month: 'numeric', year: 'numeric' }) + ' (' + q.nights + ')',
      size: num('adults') + ' + ' + num('kids') + ' · ' + q.petN + ' pet · ' + num('vehicles') + ' car', color: rigTxt, note: noteText,
      price: money(q.total) + (q.deposit ? ' · ' + money(q.deposit) : ''), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 8 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    var badDate = !form.arrive.value || form.arrive.value < today;
    form.arrive.setAttribute('aria-invalid', badDate ? 'true' : 'false'); if (badDate) ok = false;
    err.hidden = ok;
    if (!ok) form.querySelector('[aria-invalid="true"]').focus();
    return ok;
  };
  window.kpRv.order = function () { return text(order()); };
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
