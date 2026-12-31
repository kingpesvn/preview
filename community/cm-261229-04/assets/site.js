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

// Mẫu Hội phụ huynh: sự kiện tiếp theo (đầu trang) + lịch sự kiện (ẩn sự kiện đã qua theo giờ địa phương, "còn N ngày", lọc loại);
// gây quỹ (số ngày còn lại, mỗi gia đình); ngày họp hội (thứ n trong tháng); form tham gia: vào hội (loại, số người, ủng hộ, công ty góp cùng → tổng)
// / tình nguyện (chọn ca; nút "Nhận ca" chọn sẵn) / hỏi → tin nhắn soạn sẵn / Google Form.
// nextMeeting / upcoming / memberQuote / goalProgress: bản sao của render.mjs (giữ giống nhau).
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/Chicago';
  var locale = body.getAttribute('data-locale') || 'en-US';
  var TYPES = JSON.parse(body.getAttribute('data-types') || '[]');
  var clock = (function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { date: p.year + '-' + p.month + '-' + p.day, min: +p.hour * 60 + +p.minute };
  })();
  if (window.kpNow) clock = window.kpNow;
  var pad = function (n) { return String(n).padStart(2, '0'); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var dayDiff = function (a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 86400000); };
  var toMin = function (s) { var p = String(s || '23:59').split(':'); return +p[0] * 60 + (+p[1] || 0); };
  var fmtDate = function (d, o) { try { return new Intl.DateTimeFormat(locale, Object.assign({ timeZone: 'UTC' }, o)).format(new Date(d + 'T00:00:00Z')); } catch (e) { return d; } };
  var fmtTime = function (s) { var p = String(s).split(':'); try { return new Intl.DateTimeFormat(locale, { hour: 'numeric', minute: '2-digit', timeZone: 'UTC' }).format(new Date(Date.UTC(2027, 0, 1, +p[0], +p[1] || 0))); } catch (e) { return s; } };
  var cur = body.getAttribute('data-currency') || 'USD';
  var money = function (n) { return new Intl.NumberFormat(locale, { style: 'currency', currency: cur, maximumFractionDigits: n % 1 ? 2 : 0, minimumFractionDigits: n % 1 ? 2 : 0 }).format(n); };

  function nextMeeting(today, nth, weekday) {
    var a = today.split('-').map(Number);
    for (var k = 0; k < 3; k++) {
      var mm = ((a[1] - 1 + k) % 12) + 1, yy = a[0] + Math.floor((a[1] - 1 + k) / 12);
      var first = new Date(Date.UTC(yy, mm - 1, 1)).getUTCDay();
      var day = 1 + ((Number(weekday) - first + 7) % 7) + 7 * (Math.max(1, Number(nth) || 1) - 1);
      var dim = new Date(Date.UTC(yy, mm, 0)).getUTCDate();
      while (day > dim) day -= 7;
      var date = yy + '-' + pad(mm) + '-' + pad(day);
      if (date >= today) return date;
    }
    return null;
  }
  function upcoming(events, today, nowMin) {
    return (events || []).filter(function (e) { return e && e.date && (e.date > today || (e.date === today && toMin(e.end || e.time) > (nowMin || 0))); })
      .map(function (e) { return Object.assign({}, e, { days: dayDiff(today, e.date) }); })
      .sort(function (a, b) { return (a.date + (a.time || '')).localeCompare(b.date + (b.time || '')); });
  }
  function memberQuote(type, opts) {
    opts = opts || {};
    var max = Number(type.max) || 10;
    var members = type.perPerson ? Math.min(max, Math.max(1, Math.floor(Number(opts.members) || 1))) : 1;
    var dues = r2((Number(type.basePrice) || 0) * members);
    var donation = Math.max(0, r2(Number(opts.donation) || 0));
    var pay = r2(dues + donation);
    var match = opts.match ? donation : 0;
    return { members: members, dues: dues, donation: donation, pay: pay, match: match, total: r2(pay + match) };
  }
  function goalProgress(goal, raised, today, deadline, families) {
    var g = Number(goal) || 0, r = Math.max(0, Number(raised) || 0);
    var left = Math.max(0, r2(g - r));
    var days = deadline ? Math.max(0, dayDiff(today, deadline)) : null;
    return { pct: g ? Math.min(100, Math.round((r / g) * 100)) : 0, left: left, days: days, done: g > 0 && r >= g, perFamily: families > 0 && left > 0 ? Math.ceil(left / families) : 0 };
  }
  window.kpPta = { nextMeeting: nextMeeting, upcoming: upcoming, memberQuote: memberQuote, goalProgress: goalProgress, clock: clock };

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
  var inText = function (L, days) { return days === 0 ? L.today : days === 1 ? L.tomorrow : L.inDays.replace('{n}', days); };

  // ── Lịch sự kiện ──
  var evList = $('[data-events]');
  var evs = [];
  if (evList) {
    var EL = JSON.parse(evList.getAttribute('data-l'));
    var items = $$('.ev', evList);
    evs = upcoming(items.map(function (li) { return { date: li.getAttribute('data-date'), end: li.getAttribute('data-end'), time: li.getAttribute('data-time'), title: li.getAttribute('data-title'), tag: li.getAttribute('data-tag'), li: li }; }), clock.date, clock.min);
    items.forEach(function (li) { li.hidden = true; li.setAttribute('data-past', '1'); });
    evs.forEach(function (e) { e.li.removeAttribute('data-past'); e.li.hidden = false; $('[data-in]', e.li).textContent = inText(EL, e.days); });
    var empty = $('[data-ev-empty]');
    var tagF = function (tag) {
      var n = 0;
      items.forEach(function (li) { var ok = !li.hasAttribute('data-past') && (!tag || li.getAttribute('data-tag') === tag); li.hidden = !ok; if (ok) n++; });
      empty.hidden = n > 0; return n;
    };
    tagF('');
    var chips = $('[data-tags]');
    if (chips) chips.addEventListener('click', function (e) {
      var b = e.target.closest('[data-tag]'); if (!b) return;
      $$('[data-tag]', chips).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      tagF(b.getAttribute('data-tag'));
    });
    window.kpPta.tag = tagF;
  }
  var nx = $('[data-next]');
  if (nx) {
    var NL = JSON.parse(nx.getAttribute('data-l'));
    var e0 = evs[0];
    if (e0) {
      $('[data-next-title]', nx).textContent = e0.title;
      $('[data-next-when]', nx).textContent = fmtDate(e0.date, { weekday: 'short', day: 'numeric', month: 'short' }) + (e0.time ? ' · ' + fmtTime(e0.time) : '');
      $('[data-next-in]', nx).textContent = inText(NL, e0.days);
    } else { $('[data-next-title]', nx).textContent = NL.none; $('[data-next-when]', nx).textContent = ''; }
  }

  // ── Gây quỹ ──
  var fb = $('[data-fund]');
  if (fb) {
    var FL = JSON.parse(fb.getAttribute('data-l'));
    var g = goalProgress(+fb.getAttribute('data-goal'), +fb.getAttribute('data-raised'), clock.date, fb.getAttribute('data-deadline'), +fb.getAttribute('data-families'));
    var de = $('[data-fund-days]', fb);
    if (de) de.textContent = g.days === null ? '—' : g.days === 0 ? (fb.getAttribute('data-deadline') < clock.date ? FL.ended : FL.last) : FL.days.replace('{n}', g.days);
    var per = $('[data-fund-per]', fb);
    if (g.done) per.textContent = FL.done;
    window.kpPta.fund = g;
  }

  // ── Họp hội ──
  var mt = $('[data-meeting]');
  if (mt) {
    var md = nextMeeting(clock.date, +mt.getAttribute('data-nth'), +mt.getAttribute('data-wd'));
    if (md) $('[data-meet-date]', mt).textContent = fmtDate(md, { weekday: 'long', day: 'numeric', month: 'long' });
    window.kpPta.meet = md;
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

  // ── Form tham gia ──
  var form = $('[data-join]');
  if (!form) return;
  var need = function () { return (form.querySelector('[name="need"]:checked') || {}).value || 'question'; };
  var typeSel = $('[data-type-sel]', form), qBox = $('[data-quote]', form), other = $('[name="other"]', form), memWrap = $('[data-members]', form);
  var QL = qBox ? JSON.parse(qBox.getAttribute('data-l')) : {};
  var tOf = function (id) { return TYPES.filter(function (x) { return x.id === id; })[0] || TYPES[0]; };
  var last = null;
  var quote = function () {
    $$('[data-if]', form).forEach(function (el) { el.hidden = el.getAttribute('data-if') !== need(); });
    if (!typeSel) return null;
    var ty = tOf(typeSel.value);
    memWrap.hidden = !ty.perPerson;
    var mi = $('[name="members"]', form); mi.max = ty.max || 10;
    var gv = (form.querySelector('[name="give"]:checked') || {}).value;
    other.hidden = gv !== 'other';
    var q = memberQuote(ty, { members: +mi.value, donation: gv === 'other' ? +other.value : +gv, match: form.querySelector('[name="match"]').checked });
    var rows = [[ty.perPerson ? QL.dues.replace('{t}', ty.name).replace('{n}', q.members) : ty.name, q.dues]];
    if (q.donation) rows.push([QL.gift, q.donation]);
    var html = rows.map(function (r) { return '<div><dt>' + r[0] + '</dt><dd>' + money(r[1]) + '</dd></div>'; }).join('') + '<div class="q-total"><dt>' + QL.pay + '</dt><dd>' + money(q.pay) + '</dd></div>';
    if (q.match) html += '<div><dt>' + QL.match + '</dt><dd>+' + money(q.match) + '</dd></div><div class="q-pp"><dt>' + QL.total + '</dt><dd>' + money(q.total) + '</dd></div>';
    qBox.innerHTML = '<dl>' + html + '</dl>';
    last = Object.assign({ type: ty }, q);
    return last;
  };
  window.kpPta.quote = quote;
  form.addEventListener('input', quote); form.addEventListener('change', quote);
  var shiftSel = $('[data-shift-sel]', form);
  var setNeed = function (v) { var r = form.querySelector('[name="need"][value="' + v + '"]'); if (r) r.checked = true; quote(); };
  $$('[data-take]').forEach(function (a) { a.addEventListener('click', function () { setNeed('volunteer'); if (shiftSel) shiftSel.value = a.getAttribute('data-take'); }); });
  $$('[data-give]').forEach(function (a) { a.addEventListener('click', function () { setNeed('join'); }); });
  window.kpPta.setNeed = setNeed;
  quote();

  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var n = need();
    var lab = form.querySelector('[name="need"]:checked').parentNode.textContent.trim();
    var size = '', price = '';
    if (n === 'join' && last) { size = last.type.name + (last.type.perPerson ? ' × ' + last.members : ''); price = money(last.pay) + (last.donation ? ' (' + QL.gift + ' ' + money(last.donation) + (last.match ? ', ' + QL.match + ' +' + money(last.match) : '') + ')' : ''); }
    if (n === 'volunteer' && shiftSel) size = shiftSel.options[shiftSel.selectedIndex].textContent;
    return { product: lab, size: size, price: price, note: [get('child'), get('note')].filter(Boolean).join(' · '), name: get('name'), phone: get('phone'), email: get('email'), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website') };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  window.kpPta.order = function () { return text(order()); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    err.hidden = ok;
    if (!ok) { var f = form.querySelector('[aria-invalid="true"]'); if (f) f.focus(); }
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
