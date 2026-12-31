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

// Mẫu Đại lý du lịch: cột lọc (kiểu chuyến / vùng / số đêm / mức giá: cùng nhóm "hoặc", khác nhóm "và"; tháng đi; tìm chữ không dấu; sắp xếp;
// ghi ?style=&month= trên địa chỉ), ô tìm nhanh đầu trang; báo giá (gói → ngày đi từ hôm nay + leadDays → ngày về, cảnh báo ngoài mùa đẹp
// → người lớn / trẻ em / phòng đơn → bảo hiểm → tổng, đặt cọc, hạn trả nốt hoặc trả đủ) → tin nhắn soạn sẵn / Google Form;
// kiểm tra hộ chiếu; danh sách trước chuyến đi tick được (localStorage, có try/catch) + in.
// pkgQuote / payPlan / addMonths / passportCheck: bản sao của render.mjs (giữ giống nhau).
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/New_York';
  var locale = body.getAttribute('data-locale') || 'en-US';
  var P = JSON.parse(body.getAttribute('data-pkgs') || '[]');
  var R = JSON.parse(body.getAttribute('data-rule') || '{}');
  var clock = (function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { date: p.year + '-' + p.month + '-' + p.day, min: +p.hour * 60 + +p.minute };
  })();
  if (window.kpNow) clock = window.kpNow;
  var addDays = function (d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var fmtDate = function (d, o) { try { return new Intl.DateTimeFormat(locale, Object.assign({ timeZone: 'UTC' }, o)).format(new Date(d + 'T00:00:00Z')); } catch (e) { return d; } };
  var cur = body.getAttribute('data-currency') || 'USD';
  var money = function (n) { return new Intl.NumberFormat(locale, { style: 'currency', currency: cur, maximumFractionDigits: n % 1 ? 2 : 0, minimumFractionDigits: n % 1 ? 2 : 0 }).format(n); };
  var longD = { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' };
  var fold = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd'); };

  function pkgQuote(pkg, opts, rule) {
    opts = opts || {}; rule = rule || {};
    var adults = Math.max(0, Math.floor(Number(opts.adults) || 0));
    var kids = Math.max(0, Math.floor(Number(opts.kids) || 0));
    var singles = Math.min(adults, Math.max(0, Math.floor(Number(opts.singles) || 0)));
    var price = Number(pkg.basePrice) || 0;
    var kp = Number(rule.kidsPct == null ? 100 : rule.kidsPct) / 100;
    var adultsAmt = r2(price * adults), kidsAmt = r2(price * kp * kids), single = r2(singles * (Number(pkg.singleSupp) || 0));
    var sub = r2(adultsAmt + kidsAmt + single);
    var ins = opts.insurance ? r2(sub * (Number(rule.insurancePct) || 0) / 100) : 0;
    var tax = r2(sub * (Number(rule.taxPct) || 0) / 100);
    var total = r2(sub + ins + tax);
    var deposit = Math.min(total, r2((Number(rule.depositPP) || 0) * (adults + kids)));
    return { adults: adults, kids: kids, singles: singles, travelers: adults + kids, adultsAmt: adultsAmt, kidsAmt: kidsAmt, single: single, sub: sub, ins: ins, tax: tax, total: total, deposit: deposit, balance: r2(total - deposit), ok: adults >= 1 };
  }
  function payPlan(depart, today, finalDays) {
    if (!depart) return { due: null, full: false };
    var due = addDays(depart, -Math.max(0, Number(finalDays) || 0));
    return { due: due, full: due <= today };
  }
  function addMonths(d, n) {
    var a = d.split('-').map(Number);
    var t = new Date(Date.UTC(a[0], a[1] - 1 + n, 1));
    var last = new Date(Date.UTC(t.getUTCFullYear(), t.getUTCMonth() + 1, 0)).getUTCDate();
    var p2 = function (x) { return String(x).padStart(2, '0'); };
    return t.getUTCFullYear() + '-' + p2(t.getUTCMonth() + 1) + '-' + p2(Math.min(a[2], last));
  }
  function passportCheck(expiry, ret, months) {
    if (!expiry || !ret) return null;
    var need = addMonths(ret, Number(months) || 0);
    return { ok: expiry >= need, need: need, expired: expiry < ret };
  }
  window.kpTa = { pkgQuote: pkgQuote, payPlan: payPlan, addMonths: addMonths, passportCheck: passportCheck, clock: clock };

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

  // ── Ô tăng giảm ──
  $$('[data-step]').forEach(function (st) {
    var input = $('input', st);
    $$('button', st).forEach(function (b) {
      b.addEventListener('click', function () {
        var v = (parseInt(input.value, 10) || 0) + +b.getAttribute('data-d');
        input.value = Math.min(+input.max, Math.max(+input.min, v));
        input.dispatchEvent(new Event('input', { bubbles: true }));
      });
    });
  });

  // ── Lọc gói ──
  var shop = $('[data-shop]');
  var applyFilter = function () { return 0; };
  if (shop) {
    var fbox = $('[data-filters]', shop), list = $('[data-cards]', shop), cards = $$('.card', list);
    var cnt = $('[data-count]', shop), empty = $('[data-empty]', shop), fcount = $('[data-fcount]', shop), sortSel = $('[data-sort]', shop);
    if (window.matchMedia && window.matchMedia('(max-width: 860px)').matches) fbox.open = false;
    var vals = function (n) { return $$('input[name="' + n + '"]:checked', fbox).map(function (x) { return x.value; }); };
    applyFilter = function () {
      var f = { cat: vals('cat'), region: vals('region'), nights: vals('nights'), band: vals('band') };
      var m = $('select[name="month"]', fbox).value, q = fold($('input[name="q"]', fbox).value.trim());
      var n = 0;
      cards.forEach(function (li) {
        var ok = Object.keys(f).every(function (k) { return !f[k].length || f[k].indexOf(li.getAttribute('data-' + k)) >= 0; });
        if (ok && m) ok = li.getAttribute('data-months').split(',').indexOf(m) >= 0;
        if (ok && q) ok = fold(li.getAttribute('data-text')).indexOf(q) >= 0;
        li.hidden = !ok; if (ok) n++;
      });
      var s = sortSel.value;
      var key = function (li) { return s === 'nights' ? +li.getAttribute('data-n') : s ? +li.getAttribute('data-price') : +li.getAttribute('data-i'); };
      cards.slice().sort(function (a, b) { return s === '-price' ? key(b) - key(a) : key(a) - key(b); }).forEach(function (li) { list.appendChild(li); });
      cnt.textContent = n === 1 ? cnt.getAttribute('data-one') : cnt.getAttribute('data-tpl').replace('{n}', n);
      empty.hidden = n > 0;
      var active = f.cat.length + f.region.length + f.nights.length + f.band.length + (m ? 1 : 0) + (q ? 1 : 0);
      fcount.hidden = !active; fcount.textContent = active;
      try {
        var u = new URL(location.href);
        ['style', 'month'].forEach(function (k) { u.searchParams.delete(k); });
        if (f.cat.length === 1) u.searchParams.set('style', f.cat[0]);
        if (m) u.searchParams.set('month', m);
        history.replaceState(null, '', u.pathname + u.search + u.hash);
      } catch (e) { /* file:// */ }
      return n;
    };
    fbox.addEventListener('input', applyFilter); fbox.addEventListener('change', applyFilter);
    sortSel.addEventListener('change', applyFilter);
    $$('[data-clear]', shop).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('input[type="checkbox"]', fbox).forEach(function (x) { x.checked = false; });
        $('select[name="month"]', fbox).value = ''; $('input[name="q"]', fbox).value = ''; applyFilter();
      });
    });
    var setPick = function (cat, month) {
      $$('input[name="cat"]', fbox).forEach(function (x) { x.checked = !!cat && x.value === cat; });
      if (month != null) $('select[name="month"]', fbox).value = month;
      return applyFilter();
    };
    window.kpTa.filter = applyFilter; window.kpTa.setPick = setPick;
    try {
      var sp = new URL(location.href).searchParams;
      if (sp.get('style') || sp.get('month')) setPick(sp.get('style') || '', sp.get('month') || '');
    } catch (e) { /* bỏ qua */ }
    var finder = $('[data-finder]');
    if (finder) finder.addEventListener('submit', function (e) {
      e.preventDefault();
      setPick(finder.elements.cat.value, finder.elements.month.value);
      var tg = $('#trips'); if (tg) tg.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ── Hộ chiếu ──
  var pp = $('[data-pp]');
  if (pp) {
    var PL = JSON.parse(pp.getAttribute('data-l')), out = $('[data-pp-out]', pp);
    var ppRun = function () {
      var r = passportCheck($('[name="ppexp"]', pp).value, $('[name="ppret"]', pp).value, +pp.getAttribute('data-months'));
      if (!r) return null;
      out.className = 'pp-out ' + (r.ok ? 'is-ok' : 'is-bad');
      out.textContent = (r.expired ? PL.expired : r.ok ? PL.ok : PL.renew) + ' ' + PL.need.replace('{d}', fmtDate(r.need, longD));
      return r;
    };
    pp.addEventListener('input', ppRun); pp.addEventListener('change', ppRun);
    window.kpTa.pp = ppRun;
  }

  // ── Danh sách trước chuyến đi ──
  var cl = $('[data-list]');
  if (cl) {
    var key = body.getAttribute('data-store') + '-list', saved = [];
    try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { saved = []; }
    var boxes = $$('input[type="checkbox"]', cl), lc = $('[data-list-count]');
    var paint = function () { lc.textContent = lc.getAttribute('data-tpl').replace('{a}', boxes.filter(function (b) { return b.checked; }).length).replace('{b}', boxes.length); };
    boxes.forEach(function (b) {
      b.checked = saved.indexOf(+b.getAttribute('data-i')) >= 0;
      b.addEventListener('change', function () {
        try { localStorage.setItem(key, JSON.stringify(boxes.filter(function (x) { return x.checked; }).map(function (x) { return +x.getAttribute('data-i'); }))); } catch (e) { /* chặn lưu: vẫn tick được */ }
        paint();
      });
    });
    paint();
    var pr = $('[data-print]'); if (pr) pr.addEventListener('click', function () { window.print(); });
  }

  // ── Báo giá ──
  var form = $('[data-quote-form]');
  if (!form) return;
  var pkgSel = $('[data-pkg-sel]', form), dateIn = $('[data-date]', form), retEl = $('[data-ret]', form), warn = $('[data-season-warn]', form), qBox = $('[data-quote]', form);
  var QL = JSON.parse(qBox.getAttribute('data-l'));
  var pOf = function (id) { return P.filter(function (x) { return x.id === id; })[0] || P[0]; };
  var num = function (k) { return parseInt(form.querySelector('[name="' + k + '"]').value, 10) || 0; };
  var minDate = addDays(clock.date, R.leadDays || 0);
  dateIn.min = minDate;
  var monthNames = []; for (var mi = 1; mi <= 12; mi++) monthNames.push(fmtDate('2027-' + String(mi).padStart(2, '0') + '-01', { month: 'long' }));
  var sumEl = $('[data-sum]', form);
  var last = null;
  var quote = function () {
    var p = pOf(pkgSel.value);
    var singles = $('[name="singles"]', form);
    singles.max = num('adults'); if (num('singles') > num('adults')) singles.value = num('adults');
    var q = pkgQuote(p, { adults: num('adults'), kids: num('kids'), singles: num('singles'), insurance: form.querySelector('[name="insurance"]').checked }, R);
    var d = dateIn.value;
    var dOk = !!d && d >= minDate;
    retEl.textContent = d ? fmtDate(addDays(d, Number(p.nights) || 0), longD) : '—';
    var m = d ? +d.slice(5, 7) : 0;
    warn.hidden = !d || !p.months.length || p.months.indexOf(m) >= 0;
    warn.textContent = warn.getAttribute('data-tpl').replace('{m}', m ? monthNames[m - 1] : '').replace('{best}', p.months.map(function (x) { return monthNames[x - 1]; }).join(', '));
    var plan = payPlan(dOk ? d : '', clock.date, R.finalDays);
    var rows = [[QL.adults.replace('{n}', q.adults).replace('{p}', money(p.basePrice)), q.adultsAmt]];
    if (q.kids) rows.push([QL.kids.replace('{n}', q.kids), q.kidsAmt]);
    if (q.singles) rows.push([QL.single.replace('{n}', q.singles), q.single]);
    if (q.ins) rows.push([QL.ins.replace('{p}', R.insurancePct), q.ins]);
    if (q.tax) rows.push([QL.tax.replace('{p}', R.taxPct), q.tax]);
    var pay = '';
    if (plan.full) pay = '<div class="q-note"><dt>' + QL.full.replace('{n}', R.finalDays) + '</dt><dd>' + money(q.total) + '</dd></div>';
    else if (q.deposit) pay = '<div><dt>' + QL.deposit.replace('{a}', money(Number(R.depositPP) || 0)) + '</dt><dd>' + money(q.deposit) + '</dd></div>' +
      '<div><dt>' + QL.due.replace('{d}', plan.due ? fmtDate(plan.due, longD) : '…') + '</dt><dd>' + money(q.balance) + '</dd></div>';
    qBox.innerHTML = '<dl>' + rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + money(r[1]) + '</dd></div>'; }).join('') +
      '<div class="q-total"><dt>' + QL.total + '</dt><dd>' + money(q.total) + '</dd></div>' +
      (q.travelers > 1 ? '<div class="q-pp"><dt>' + QL.pp + '</dt><dd>' + money(q.total % 1 ? r2(q.total / q.travelers) : Math.round(q.total / q.travelers)) + '</dd></div>' : '') + pay + '</dl>';
    sumEl.textContent = sumEl.getAttribute('data-tpl').replace('{p}', p.name).replace('{d}', d ? fmtDate(d, longD) : '—').replace('{n}', q.travelers).replace('{a}', money(q.total));
    last = Object.assign({}, q, { plan: plan, dOk: dOk, offSeason: !warn.hidden });
    return last;
  };
  window.kpTa.quote = quote;
  form.addEventListener('input', quote); form.addEventListener('change', quote);
  $$('[data-pick]').forEach(function (a) { a.addEventListener('click', function () { pkgSel.value = a.getAttribute('data-pick'); quote(); }); });
  quote();

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var p = pOf(pkgSel.value), q = quote();
    var notes = [
      q.singles ? QL.single.replace('{n}', q.singles) : '',
      q.ins ? QL.ins.replace('{p}', R.insurancePct) : '',
      QL.total + ' ' + money(q.total) + (q.plan.full ? '' : q.deposit ? ' (' + QL.deposit.replace('{a}', money(Number(R.depositPP) || 0)) + ' ' + money(q.deposit) + ')' : ''),
      get('note'),
    ].filter(Boolean).join(' · ');
    return {
      product: p.name, date: dateIn.value ? fmtDate(dateIn.value, longD) : '', size: num('adults') + ' + ' + num('kids'), note: notes,
      name: get('name'), phone: get('phone'), email: get('email'), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  window.kpTa.order = function () { return text(order()); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    var dBad = !(last && last.dOk); dateIn.setAttribute('aria-invalid', dBad ? 'true' : 'false'); if (dBad) ok = false;
    if (last && !last.ok) ok = false;
    err.hidden = ok;
    if (!ok) { var f = form.querySelector('[aria-invalid="true"]'); if (f) f.focus(); }
    return ok;
  };
  window.kpTa.valid = valid;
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
