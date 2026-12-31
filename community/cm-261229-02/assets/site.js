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

// Mẫu Ngân hàng thực phẩm: buổi phát gần nhất (đầu trang + từng thẻ, theo múi giờ nơi phát); lọc chương trình (chip); kiểm tra điều kiện
// (số người, thu nhập tuần / tháng / năm → hạn mức tháng); form đặt giờ nhận: chương trình → ngày phát (21 ngày tới) → khung giờ, người lớn / trẻ em /
// cao tuổi, nhu cầu ăn uống, lần đầu, nhận hộ → tin nhắn soạn sẵn / Google Form; ủng hộ: số tiền → số bữa ăn + gia đình-tuần, nút quyên góp;
// đồ cần nhất tick được (localStorage, có try/catch) + in; ca tình nguyện: ngày tới + đăng ký qua tin nhắn soạn sẵn.
// eligible / sessions / slotsFor / giftImpact: bản sao của render.mjs (giữ giống nhau).
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/New_York';
  var locale = body.getAttribute('data-locale') || 'en-US';
  var P = JSON.parse(body.getAttribute('data-programs') || '[]');
  var clock = (function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { date: p.year + '-' + p.month + '-' + p.day, min: +p.hour * 60 + +p.minute };
  })();
  if (window.kpNow) clock = window.kpNow;
  var toMin = function (s) { var p = String(s).split(':'); return +p[0] * 60 + (+p[1] || 0); };
  var addDays = function (d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
  var wday = function (d) { return new Date(d + 'T00:00:00Z').getUTCDay(); };
  var fmtDate = function (d, o) { try { return new Intl.DateTimeFormat(locale, Object.assign({ timeZone: 'UTC' }, o)).format(new Date(d + 'T00:00:00Z')); } catch (e) { return d; } };
  var fmtTime = function (s) { var p = String(s).split(':'); try { return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2027, 0, 1, +p[0], +p[1] || 0))); } catch (e) { return s; } };
  var longD = { weekday: 'short', day: 'numeric', month: 'short' };

  function eligible(size, income, period, rule) {
    rule = rule || {};
    var n = Math.max(1, Math.floor(Number(size) || 1));
    var inc = Math.max(0, Number(income) || 0);
    var monthly = period === 'week' ? inc * 52 / 12 : period === 'year' ? inc / 12 : inc;
    var limit = (Number(rule.base) || 0) + (Number(rule.perPerson) || 0) * (n - 1);
    return { size: n, monthly: Math.round(monthly * 100) / 100, limit: limit, ok: limit > 0 ? monthly <= limit : true };
  }
  function sessions(p, today, nowMin, count, span) {
    count = count || 6; span = span || 21;
    var out = [];
    for (var i = 0; i < span && out.length < count; i++) {
      var d = addDays(today, i);
      if ((p.days || []).map(Number).indexOf(wday(d)) < 0) continue;
      if (i === 0 && nowMin >= toMin(p.to)) continue;
      out.push({ date: d, from: p.from, to: p.to, live: i === 0 && nowMin >= toMin(p.from) });
    }
    return out;
  }
  function slotsFor(p, date, today, nowMin) {
    var step = Math.max(5, Number(p.slotMin) || 15), out = [];
    for (var m = toMin(p.from); m + step <= toMin(p.to); m += step) {
      if (date === today && m <= nowMin) continue;
      out.push((m < 600 ? '0' : '') + Math.floor(m / 60) + ':' + (m % 60 < 10 ? '0' : '') + (m % 60));
    }
    return out;
  }
  function giftImpact(amount, give, monthly) {
    give = give || {};
    var a = Math.max(0, Number(amount) || 0);
    var meals = Math.floor(a * (Number(give.mealsPerDollar) || 0));
    var weeks = Number(give.familyWeek) > 0 ? Math.floor(a / Number(give.familyWeek)) : 0;
    return { meals: meals, weeks: weeks, yearMeals: monthly ? meals * 12 : meals };
  }
  window.kpFb = { eligible: eligible, sessions: sessions, slotsFor: slotsFor, giftImpact: giftImpact, clock: clock };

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

  // ── Buổi phát gần nhất ──
  var whenText = function (s, L) {
    var day = s.date === clock.date ? L.today : s.date === addDays(clock.date, 1) ? L.tomorrow : L.on.replace('{d}', fmtDate(s.date, longD));
    return (s.live ? L.now : day).replace('{t}', fmtTime(s.from) + ' – ' + fmtTime(s.to)).replace('{e}', fmtTime(s.to));
  };
  var nx = $('[data-next]');
  var L0 = nx ? JSON.parse(nx.getAttribute('data-l')) : null;
  var soon = P.map(function (p) { var s = sessions(p, clock.date, clock.min, 1); return s[0] ? { p: p, s: s[0] } : null; }).filter(Boolean)
    .sort(function (a, b) { return (a.s.date + a.s.from).localeCompare(b.s.date + b.s.from); });
  if (nx) {
    $('[data-next-text]', nx).textContent = soon[0] ? soon[0].p.name + ': ' + whenText(soon[0].s, L0) : L0.none;
    nx.hidden = false;
    nx.classList.toggle('is-live', !!(soon[0] && soon[0].s.live));
  }
  $$('[data-prog]').forEach(function (li) {
    var p = P.filter(function (x) { return x.id === li.getAttribute('data-prog'); })[0], el = $('[data-prog-next]', li);
    if (!p || !el || !L0) return;
    var s = sessions(p, clock.date, clock.min, 1)[0];
    el.textContent = s ? whenText(s, L0) : L0.none; el.hidden = false; el.classList.toggle('is-live', !!(s && s.live));
  });

  // ── Lọc chương trình ──
  var chips = $('[data-cats]');
  if (chips) chips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cat]'); if (!b) return;
    var c = b.getAttribute('data-cat');
    $$('[data-cat]', chips).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    $$('.prog').forEach(function (li) { li.hidden = !!c && li.getAttribute('data-cat') !== c; });
  });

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

  // ── Kiểm tra điều kiện ──
  var ef = $('[data-elig]');
  if (ef) {
    var rule = JSON.parse(ef.getAttribute('data-rule'));
    var cur = new Intl.NumberFormat(locale, { style: 'currency', currency: ef.getAttribute('data-currency'), maximumFractionDigits: 0 });
    var out = $('[data-elig-out]', ef);
    var runE = function () {
      var per = (ef.querySelector('[name="period"]:checked') || {}).value || 'month';
      var r = eligible(ef.size.value, ef.income.value, per, rule);
      var lim = out.getAttribute('data-limit').replace('{n}', r.size).replace('{l}', cur.format(r.limit));
      if (!ef.income.value) { out.textContent = lim; out.className = 'elig-out'; return r; }
      out.textContent = (r.ok ? out.getAttribute('data-ok') : out.getAttribute('data-no')) + ' ' + lim;
      out.className = 'elig-out ' + (r.ok ? 'is-ok' : 'is-no');
      return r;
    };
    ef.addEventListener('input', runE); ef.addEventListener('change', runE); runE();
    window.kpFb.runE = runE;
  }

  // ── Ủng hộ ──
  var gv = $('[data-give]');
  if (gv) {
    var G = { mealsPerDollar: +gv.getAttribute('data-meals'), familyWeek: +gv.getAttribute('data-week') };
    var gm = new Intl.NumberFormat(gv.getAttribute('data-locale') || locale, { style: 'currency', currency: gv.getAttribute('data-currency'), maximumFractionDigits: 0 });
    var nf = new Intl.NumberFormat(gv.getAttribute('data-locale') || locale);
    var imp = $('[data-impact]', gv), lab = $('[data-give-label]', gv);
    var runG = function () {
      var other = parseFloat(gv.other.value);
      var a = other > 0 ? other : +((gv.querySelector('[name="amt"]:checked') || {}).value || 0);
      var monthly = ((gv.querySelector('[name="freq"]:checked') || {}).value) === 'monthly';
      var r = giftImpact(a, G, monthly);
      var txt = (monthly ? imp.getAttribute('data-tpl-m') : imp.getAttribute('data-tpl')).replace('{m}', nf.format(r.meals)).replace('{y}', nf.format(r.yearMeals));
      if (r.weeks) txt += ' ' + imp.getAttribute('data-week-tpl').replace('{n}', nf.format(r.weeks));
      imp.textContent = txt;
      lab.textContent = lab.getAttribute('data-tpl').replace('{a}', gm.format(a) + (monthly ? lab.getAttribute('data-mo') : ''));
      return r;
    };
    gv.addEventListener('input', runG); gv.addEventListener('change', runG);
    gv.addEventListener('click', function (e) { if (e.target.name === 'amt') gv.other.value = ''; });
    runG(); window.kpFb.runG = runG;
  }

  // ── Đồ cần nhất ──
  var needs = $('[data-needs]');
  if (needs) {
    var key = body.getAttribute('data-store') + '-needs', saved = [];
    try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) { saved = []; }
    var boxes = $$('input[type="checkbox"]', needs), cnt = $('[data-needs-count]');
    var paint = function () { cnt.textContent = cnt.getAttribute('data-tpl').replace('{a}', boxes.filter(function (b) { return b.checked; }).length).replace('{b}', boxes.length); };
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

  // ── Ca tình nguyện ──
  var sh = $('[data-shifts]');
  if (sh) {
    $$('[data-shift]', sh).forEach(function (li) {
      var d = +li.getAttribute('data-day'), k = 0;
      while (k < 7 && wday(addDays(clock.date, k)) !== d) k++;
      li.setAttribute('data-date', addDays(clock.date, k));
      $('[data-shift-next]', li).textContent = sh.getAttribute('data-tpl').replace('{d}', fmtDate(addDays(clock.date, k), longD));
    });
    sh.addEventListener('click', function (e) {
      var b = e.target.closest('[data-signup]'); if (!b) return;
      var li = b.closest('[data-shift]');
      var text = sh.getAttribute('data-msg').replace('{s}', li.getAttribute('data-name')).replace('{d}', fmtDate(li.getAttribute('data-date'), longD)).replace('{t}', li.getAttribute('data-time'));
      window.kpFb.lastVol = text;
      send(sh.getAttribute('data-ch'), sh.getAttribute('data-href'), text, $('[data-vol-msg]'), li.getAttribute('data-name'));
    });
  }

  // ── Đặt giờ nhận ──
  var form = $('[data-book]');
  if (!form) return;
  var progSel = $('[data-prog-sel]', form), dateSel = $('[data-date-sel]', form), timeSel = $('[data-time-sel]', form), walk = $('[data-walk-note]', form);
  var pOf = function (id) { return P.filter(function (x) { return x.id === id; })[0] || P[0]; };
  var renderTimes = function () {
    var p = pOf(progSel.value);
    var sl = dateSel.value ? slotsFor(p, dateSel.value, clock.date, clock.min) : [];
    timeSel.disabled = !p.appt;
    walk.hidden = p.appt;
    timeSel.innerHTML = p.appt ? (sl.length ? sl.map(function (s) { return '<option value="' + s + '">' + fmtTime(s) + '</option>'; }).join('') : '<option value="">' + form.getAttribute('data-noslot') + '</option>')
      : '<option value="">' + form.getAttribute('data-walkin').replace('{t}', fmtTime(p.from) + ' – ' + fmtTime(p.to)) + '</option>';
  };
  var renderDates = function () {
    var p = pOf(progSel.value);
    var ss = sessions(p, clock.date, clock.min, 8).filter(function (s) { return !p.appt || slotsFor(p, s.date, clock.date, clock.min).length; });
    dateSel.innerHTML = ss.map(function (s) { return '<option value="' + s.date + '">' + fmtDate(s.date, longD) + '</option>'; }).join('');
    renderTimes(); sum();
  };
  var num = function (k) { return parseInt(form.querySelector('[name="' + k + '"]').value, 10) || 0; };
  var sumEl = $('[data-sum]', form);
  var sum = function () {
    var p = pOf(progSel.value);
    sumEl.textContent = sumEl.getAttribute('data-tpl').replace('{p}', p.name).replace('{d}', dateSel.value ? fmtDate(dateSel.value, longD) : '—').replace('{t}', timeSel.value ? fmtTime(timeSel.value) : fmtTime(p.from) + ' – ' + fmtTime(p.to)).replace('{n}', num('adults') + num('kids') + num('seniors'));
  };
  progSel.addEventListener('change', renderDates);
  dateSel.addEventListener('change', function () { renderTimes(); sum(); });
  form.addEventListener('input', sum); form.addEventListener('change', sum);
  $$('[data-pick]').forEach(function (a) { a.addEventListener('click', function () { progSel.value = a.getAttribute('data-pick'); renderDates(); }); });
  renderDates();

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var p = pOf(progSel.value);
    var notes = [d.getAll('diet').join(', '), get('firstVisit') ? $('[data-first]', form).parentNode.textContent.trim() : '', get('proxy') ? '→ ' + get('proxy') : '', get('note')].filter(Boolean).join(' · ');
    return {
      product: p.name, date: (dateSel.value ? fmtDate(dateSel.value, longD) : '') + ' · ' + (timeSel.value ? fmtTime(timeSel.value) : fmtTime(p.from) + '–' + fmtTime(p.to)),
      size: num('adults') + ' + ' + num('kids') + ' + ' + num('seniors'), note: notes, name: get('name'), phone: get('phone'), email: get('email'),
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  window.kpFb.order = function () { return text(order()); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    var noDate = !dateSel.value;
    dateSel.setAttribute('aria-invalid', noDate ? 'true' : 'false'); if (noDate) ok = false;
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
