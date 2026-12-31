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

// Mẫu Coach cuộc sống, kinh doanh (kiểu H kể chuyện theo bước): thanh chương tô chương đang đọc + vạch tiến độ cuộn;
// trắc nghiệm: cộng điểm data-scores của các lựa chọn đã chọn theo id chương trình, đủ câu thì hiện chương trình điểm cao nhất (hòa → chương trình
// đứng trước), nút "Xem chương trình" tô thẻ chương trình và điền sẵn vào form; công tắc trả một lần / theo tháng đổi giá trên mọi thẻ;
// chọn giờ gọi làm quen (cùng công thức zonedToUtc trong render.mjs): từ hôm nay (theo múi giờ coach) + lead ngày, trong span ngày, lấy ngày
// thuộc days, bỏ booked; mỗi giờ 'HH:MM' giờ coach đổi ra mốc UTC rồi hiện theo giờ máy người xem; bỏ giờ đã qua.
// Form: tên + email bắt buộc, gửi Google Form hoặc tin nhắn soạn sẵn kèm chương trình, giờ đã chọn (giờ người xem + giờ coach).
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var loc = body.getAttribute('data-locale') || 'en-US';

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
    var y = window.scrollY + window.innerHeight * 0.35, cur = '';
    chs.forEach(function (c) { if (c.offsetTop <= y) cur = c.id; });
    if (!rail) return;
    rail.classList.toggle('is-on', chs.length && window.scrollY + window.innerHeight * 0.6 > chs[0].offsetTop && window.scrollY < (chs[chs.length - 1].offsetTop + chs[chs.length - 1].offsetHeight - window.innerHeight * 0.3));
    $$('[data-rail-to]', rail).forEach(function (a) { var on = a.getAttribute('data-rail-to') === cur; a.classList.toggle('is-cur', on); if (on) a.setAttribute('aria-current', 'step'); else a.removeAttribute('aria-current'); });
    if (fill && chs.length) {
      var a0 = chs[0].offsetTop, a1 = chs[chs.length - 1].offsetTop + chs[chs.length - 1].offsetHeight - window.innerHeight;
      fill.style.transform = 'scaleX(' + Math.max(0, Math.min(1, (window.scrollY - a0) / Math.max(1, a1 - a0))) + ')';
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true }); window.addEventListener('resize', onScroll); onScroll();

  var form = $('[data-req]');
  var progSel = $('[data-program]');
  var pickProgram = function (id) {
    if (progSel && id) progSel.value = id;
    $$('[data-prog]').forEach(function (p) { p.classList.toggle('is-pick', p.getAttribute('data-prog') === id); });
  };

  // ── Trắc nghiệm ──
  var quiz = $('[data-quiz]');
  if (quiz) {
    var progs = JSON.parse(quiz.getAttribute('data-progs') || '[]');
    var nq = $$('.q', quiz).length, best = null;
    var upd = function () {
      var picked = $$('input:checked', quiz), score = {};
      $('[data-quiz-n]', quiz).textContent = picked.length;
      picked.forEach(function (i) { var s = JSON.parse(i.getAttribute('data-scores') || '{}'); Object.keys(s).forEach(function (k) { score[k] = (score[k] || 0) + (+s[k] || 0); }); });
      best = null;
      progs.forEach(function (p) { if ((score[p.id] || 0) > 0 && (!best || score[p.id] > score[best.id])) best = p; });
      var out = $('[data-quiz-out]', quiz), done = picked.length === nq && best;
      out.hidden = !done; $('[data-quiz-hint]', quiz).hidden = !!done;
      if (done) { $('[data-quiz-name]', quiz).textContent = best.name; $('[data-quiz-text]', quiz).textContent = best.text; $('[data-quiz-go]', quiz).setAttribute('href', '#prog-' + best.id); }
      quiz.setAttribute('data-best', done ? best.id : '');
    };
    quiz.addEventListener('change', upd); upd();
    $('[data-quiz-go]', quiz).addEventListener('click', function () { if (best) pickProgram(best.id); });
    $('[data-quiz-reset]', quiz).addEventListener('click', function () { $$('input', quiz).forEach(function (i) { i.checked = false; }); upd(); });
  }

  // ── Trả một lần / theo tháng ──
  var pay = $('[data-pay]');
  if (pay) pay.addEventListener('change', function () {
    var v = ($('input:checked', pay) || {}).value || 'full';
    $$('[data-show]').forEach(function (el) { el.hidden = el.getAttribute('data-show') !== v; });
  });
  $$('[data-pick]').forEach(function (b) { b.addEventListener('click', function () { pickProgram(b.getAttribute('data-pick')); }); });

  if (!form) return;
  // ── Chọn giờ gọi làm quen ──
  var S = JSON.parse(form.getAttribute('data-slots') || '{}'), SL = JSON.parse(form.getAttribute('data-l') || '{}');
  var zonedToUtc = function (y, m, d, hh, mm, tz) {
    var guess = Date.UTC(y, m - 1, d, hh, mm);
    var off = function (t) {
      var p = new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit' }).formatToParts(new Date(t));
      var g = function (k) { return +p.filter(function (x) { return x.type === k; })[0].value; };
      return Date.UTC(g('year'), g('month') - 1, g('day'), g('hour') % 24, g('minute')) - t;
    };
    var t = guess - off(guess); return guess - off(t);
  };
  var pad = function (x) { return (x < 10 ? '0' : '') + x; };
  var myTz = (Intl.DateTimeFormat().resolvedOptions().timeZone) || '';
  var fmtDay = new Intl.DateTimeFormat(loc, { weekday: 'short', day: 'numeric', month: 'short' });
  var fmtTime = new Intl.DateTimeFormat(loc, { hour: 'numeric', minute: '2-digit' });
  var fmtCoach = new Intl.DateTimeFormat(loc, { weekday: 'short', hour: 'numeric', minute: '2-digit', timeZone: S.tz, timeZoneName: 'short' });
  var fmtFull = new Intl.DateTimeFormat(loc, { weekday: 'long', day: 'numeric', month: 'long', hour: 'numeric', minute: '2-digit', timeZoneName: 'short' });
  // Ngày hôm nay theo múi giờ coach.
  var tp = new Intl.DateTimeFormat('en-US', { timeZone: S.tz, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date());
  var tg = function (k) { return +tp.filter(function (x) { return x.type === k; })[0].value; };
  var base = Date.UTC(tg('year'), tg('month') - 1, tg('day'));
  var now = Date.now(), slots = [];
  for (var i = S.lead; i < S.lead + S.span; i++) {
    var d = new Date(base + i * 864e5), ds = d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
    if (S.days.indexOf(d.getUTCDay()) < 0 || S.booked.indexOf(ds) >= 0) continue;
    var times = S.times.map(function (tm) { var p = tm.split(':'); return zonedToUtc(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), +p[0], +p[1], S.tz); }).filter(function (t) { return t > now + 36e5; });
    if (times.length) slots.push({ ds: ds, times: times });
  }
  var daysEl = $('[data-days]', form), timesEl = $('[data-times]', form), chosen = $('[data-chosen]', form), tzLine = $('[data-tz-line]', form);
  var pick = { day: null, t: 0 };
  var showTimes = function () {
    timesEl.innerHTML = '';
    var s = slots.filter(function (x) { return x.ds === pick.day; })[0]; if (!s) return;
    s.times.forEach(function (t) {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'slot'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', pick.t === t ? 'true' : 'false');
      b.innerHTML = '<b></b><small></small>'; b.firstChild.textContent = fmtTime.format(new Date(t)); b.lastChild.textContent = SL.coach.replace('{time}', fmtCoach.format(new Date(t)));
      b.addEventListener('click', function () { pick.t = t; showTimes(); chosen.textContent = SL.picked.replace('{time}', fmtFull.format(new Date(t))); chosen.hidden = false; });
      timesEl.appendChild(b);
    });
  };
  if (!slots.length) { tzLine.textContent = SL.none; }
  else {
    tzLine.textContent = SL.yours.replace('{tz}', myTz.replace(/_/g, ' '));
    slots.slice(0, 8).forEach(function (s, k) {
      var p = s.ds.split('-'), b = document.createElement('button');
      b.type = 'button'; b.className = 'day'; b.setAttribute('role', 'radio'); b.setAttribute('data-ds', s.ds);
      b.textContent = fmtDay.format(new Date(+p[0], +p[1] - 1, +p[2], 12));
      b.addEventListener('click', function () { pick.day = s.ds; pick.t = 0; chosen.hidden = true; $$('.day', daysEl).forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); }); showTimes(); });
      daysEl.appendChild(b);
      if (!k) { pick.day = s.ds; b.setAttribute('aria-checked', 'true'); } else b.setAttribute('aria-checked', 'false');
    });
    showTimes();
  }

  // ── Form ──
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var opt = progSel && progSel.value ? progSel.options[progSel.selectedIndex] : null;
    return {
      name: get('name'), phone: get('phone'), email: get('email'), product: opt ? opt.text : (progSel ? progSel.options[0].text : ''),
      version: pick.t ? fmtFull.format(new Date(pick.t)) + ' (' + fmtCoach.format(new Date(pick.t)) + ')' : '', date: pick.day || '',
      qty: myTz, note: get('note'), price: opt ? opt.getAttribute('data-price') : '',
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'email'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'email' ? !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) : !v;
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
