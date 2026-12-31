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

// Mẫu Podcast: đếm ngược tới tập mới theo lịch phát (đổi sang giờ người xem), lọc / tìm / sắp xếp tập, "Xem thêm";
// bắt kịp chương trình (từ tập …, tốc độ, phút mỗi ngày → tổng giờ, số ngày, ngày nghe xong); tài trợ (vị trí × số tập − giảm theo gói
// + phí sản xuất, lịch phát quảng cáo theo lịch phát); giờ thu âm trống đổi sang múi giờ người xem; form gửi Google Form hoặc tin nhắn soạn sẵn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var D = JSON.parse(($('#pod-data') || {}).textContent || '{}');
  var loc = body.getAttribute('data-locale') || 'en-US', cur = body.getAttribute('data-currency') || 'USD';
  var money = function (v) { var i = Math.round(v * 100) % 100 === 0; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: i ? 0 : 2, maximumFractionDigits: i ? 0 : 2 }).format(v); };
  var fmtDate = function (d, o) { return new Intl.DateTimeFormat(loc, o || { weekday: 'short', month: 'short', day: 'numeric' }).format(d); };
  var fmtTime = function (d) { return new Intl.DateTimeFormat(loc, { hour: 'numeric', minute: '2-digit' }).format(d); };
  var userTz = (Intl.DateTimeFormat().resolvedOptions().timeZone || '');

  // Giờ treo tường ở múi giờ tz → thời điểm UTC (lặp 2 lần để đúng cả ngày đổi giờ mùa hè).
  var wall = function (ms, tz) {
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' }).formatToParts(new Date(ms)).forEach(function (x) { p[x.type] = +x.value; });
    return Date.UTC(p.year, p.month - 1, p.day, p.hour % 24, p.minute, p.second);
  };
  var zoned = function (y, mo, d, h, mi, tz) {
    var g = Date.UTC(y, mo, d, h, mi);
    var t = g - (wall(g, tz) - g);
    return g - (wall(t, tz) - t);
  };
  // Ngày hôm nay ở múi giờ tz: { y, m, d, dow }
  var todayIn = function (tz, ms) { var w = new Date(wall(ms || Date.now(), tz)); return { y: w.getUTCFullYear(), m: w.getUTCMonth(), d: w.getUTCDate(), dow: w.getUTCDay() }; };
  // Các lần phát kế tiếp (thời điểm UTC) kể từ ms.
  var airings = function (fromMs, count) {
    var s = D.sch || {}, hm = (s.time || '06:00').split(':'), out = [], t = todayIn(s.tz, fromMs);
    for (var k = 0; out.length < count && k < 400; k++) {
      var dow = (t.dow + k) % 7;
      if (dow !== s.day) continue;
      var at = zoned(t.y, t.m, t.d + k, +hm[0], +hm[1], s.tz);
      if (at > fromMs) out.push(at);
    }
    return out;
  };

  // ── Ngày tập theo ngôn ngữ trang ──
  $$('time[data-date]').forEach(function (el) { var p = el.getAttribute('data-date').split('-'); if (p.length === 3) el.textContent = fmtDate(new Date(+p[0], +p[1] - 1, +p[2]), { year: 'numeric', month: 'short', day: 'numeric' }); });

  // ── Tập mới sau … ──
  var nx = $('[data-next]'), nxw = $('[data-next-when]');
  var tick = function () {
    var at = airings(Date.now(), 1)[0]; if (!at || !nx) return;
    var left = Math.max(0, at - Date.now()), d = Math.floor(left / 864e5), h = Math.floor(left % 864e5 / 36e5), m = Math.floor(left % 36e5 / 6e4);
    var rtf = function (v, u) { return new Intl.NumberFormat(loc, { style: 'unit', unit: u, unitDisplay: 'narrow' }).format(v); };
    nx.textContent = (d ? rtf(d, 'day') + ' ' : '') + rtf(h, 'hour') + (d ? '' : ' ' + rtf(m, 'minute'));
    nxw.textContent = fmtDate(new Date(at)) + ' · ' + fmtTime(new Date(at)) + (userTz ? ' (' + userTz.replace(/_/g, ' ') + ')' : '');
  };
  tick(); setInterval(tick, 30000);

  // ── Danh sách tập ──
  var list = $('[data-eps]');
  if (list) {
    var topic = 'all', q = '', all = false, moreBtn = $('[data-more-btn]');
    var norm = function (s) { return (s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim(); };
    var apply = function () {
      var items = $$('.ep', list), shown = 0;
      items.forEach(function (li) {
        var ok = (topic === 'all' || (' ' + li.getAttribute('data-topics') + ' ').indexOf(' ' + topic + ' ') >= 0) && (!q || li.getAttribute('data-text').indexOf(q) >= 0);
        var filtered = topic !== 'all' || q;
        li.hidden = !ok || (!all && !filtered && li.hasAttribute('data-more'));
        if (ok) shown++;
      });
      $('[data-empty]').hidden = shown > 0;
      if (moreBtn) moreBtn.hidden = all || topic !== 'all' || !!q;
    };
    $$('[data-topic]').forEach(function (b) { b.addEventListener('click', function () { topic = b.getAttribute('data-topic'); $$('[data-topic]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); }); apply(); }); });
    $('[data-q]').addEventListener('input', function (e) { q = norm(e.target.value); apply(); });
    $('[data-sort]').addEventListener('change', function (e) {
      var items = $$('.ep', list).sort(function (a, b) { return (e.target.value === 'old' ? 1 : -1) * (+a.getAttribute('data-n') - +b.getAttribute('data-n')); });
      items.forEach(function (li, i) { if (i >= 6) li.setAttribute('data-more', ''); else li.removeAttribute('data-more'); list.appendChild(li); });
      apply();
    });
    if (moreBtn) moreBtn.addEventListener('click', function () { all = true; apply(); });
    apply();
  }

  // ── Bắt kịp chương trình ──
  var cu = $('[data-cu]');
  if (cu) {
    var CL = JSON.parse(cu.getAttribute('data-l') || '{}');
    var pd = $('[data-cu-pd]', cu), pdo = $('[data-cu-pd-out]', cu);
    var calcCu = function () {
      var from = +$('[data-cu-from]', cu).value, sp = +($('[name="speed"]:checked', cu) || {}).value || 1, per = +pd.value;
      var mins = (D.eps || []).filter(function (e) { return e.n >= from; }).reduce(function (s, e) { return s + e.m; }, 0);
      var listen = Math.round(mins / sp), days = Math.ceil(listen / per);
      pdo.textContent = per;
      $('[data-cu-total]', cu).textContent = CL.h.replace('{h}', Math.floor(listen / 60)).replace('{m}', listen % 60);
      $('[data-cu-days]', cu).textContent = CL.days.replace('{n}', days);
      var f = new Date(); f.setDate(f.getDate() + Math.max(0, days - 1));
      $('[data-cu-finish]', cu).textContent = days <= 1 ? CL.done : fmtDate(f, { weekday: 'short', month: 'long', day: 'numeric' });
    };
    cu.addEventListener('input', calcCu); cu.addEventListener('change', calcCu); calcCu();
  }

  // ── Tài trợ ──
  var sp = $('[data-sp]'), spSum = '';
  if (sp) {
    var SL = JSON.parse(sp.getAttribute('data-l') || '{}');
    var nEl = $('[data-sp-n]', sp), start = $('[data-sp-start]', sp);
    var pad = function (x) { return (x < 10 ? '0' : '') + x; };
    var t0 = new Date(Date.now() + 14 * 864e5); start.value = t0.getFullYear() + '-' + pad(t0.getMonth() + 1) + '-' + pad(t0.getDate());
    var calcSp = function () {
      var s = $('[name="spot"]:checked', sp), price = s ? +s.getAttribute('data-price') : 0;
      var n = Math.min(52, Math.max(1, parseInt(nEl.value, 10) || 1));
      var tier = (D.pk || []).filter(function (p) { return n >= p.episodes; }).sort(function (a, b) { return b.episodes - a.episodes; })[0];
      var gross = price * n, off = tier ? Math.round(gross * tier.off) / 100 : 0, total = Math.round((gross - off + (D.fee || 0)) * 100) / 100;
      $('[data-sp-gross]', sp).textContent = money(gross);
      $('[data-sp-off-row]', sp).hidden = !off;
      if (tier) $('[data-sp-off-l]', sp).textContent = SL.off.replace('{pct}', tier.off);
      $('[data-sp-off]', sp).textContent = '−' + money(off);
      $('[data-sp-total]', sp).textContent = money(total);
      $('[data-sp-each]', sp).textContent = money(Math.round(total / n * 100) / 100);
      $$('[data-tier]', sp).forEach(function (x) { x.classList.toggle('on', tier && +x.getAttribute('data-tier') === tier.episodes); });
      var p = (start.value || '').split('-'), from = p.length === 3 ? zoned(+p[0], +p[1] - 1, +p[2], 0, 0, D.sch.tz) - 1 : Date.now();
      var air = airings(Math.max(from, Date.now()), n), ol = $('[data-sp-air]', sp);
      var last = (D.eps || []).reduce(function (m, e) { return Math.max(m, e.n); }, 0), nextN = last + airings(Date.now(), 60).filter(function (a) { return a < air[0]; }).length + 1;
      ol.innerHTML = '';
      air.forEach(function (a, i) { var li = document.createElement('li'); li.textContent = SL.ep.replace('{n}', nextN + i) + ' · ' + fmtDate(new Date(a)); ol.appendChild(li); });
      spSum = [s ? s.value : '', n + '×', money(total), air.length ? SL.air.replace('{from}', fmtDate(new Date(air[0]))).replace('{to}', fmtDate(new Date(air[air.length - 1]))) : ''].filter(Boolean).join(' · ');
      var ch = $('[data-sp-chosen]'); if (ch && ch.getAttribute('data-on')) ch.textContent = spSum;
    };
    $$('.step button', sp).forEach(function (b) { b.addEventListener('click', function () { nEl.value = Math.min(52, Math.max(1, (parseInt(nEl.value, 10) || 1) + +b.getAttribute('data-d'))); calcSp(); }); });
    sp.addEventListener('input', calcSp); sp.addEventListener('change', calcSp); calcSp();
    $('[data-sp-go]', sp).addEventListener('click', function () { var r = $('[data-why="sponsor"]'); if (r) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); } });
  }

  // ── Giờ thu âm (múi giờ chương trình → người xem) ──
  var slotSel = $('[data-slot-select]'), slotsBox = $('[data-slots-box]');
  if ((D.slots || []).length && slotSel) {
    var ul = $('[data-slots]'), seen = 0;
    var t = todayIn(D.tz);
    for (var k = 1; k <= 21 && seen < 6; k++) {
      var dow = (t.dow + k) % 7;
      D.slots.forEach(function (s) {
        if (s.day !== dow || seen >= 6) return;
        var a = s.from.split(':'), b = s.to.split(':');
        var at = zoned(t.y, t.m, t.d + k, +a[0], +a[1], D.tz), to = zoned(t.y, t.m, t.d + k, +b[0], +b[1], D.tz);
        var txt = fmtDate(new Date(at)) + ' · ' + fmtTime(new Date(at)) + '–' + fmtTime(new Date(to));
        var li = document.createElement('li'); li.textContent = txt; ul.appendChild(li);
        var o = document.createElement('option'); o.textContent = txt; slotSel.appendChild(o); seen++;
      });
    }
    $('[data-slots-tz]').textContent = userTz ? '(' + userTz.replace(/_/g, ' ') + ')' : '';
    slotsBox.hidden = !seen;
  }

  // ── Form ──
  var form = $('[data-req]');
  if (!form) return;
  var FL = JSON.parse(form.getAttribute('data-l') || '{}');
  var why = function () { var r = $('[name="why"]:checked', form); return r ? r.getAttribute('data-why') : 'guest'; };
  var syncWhy = function () {
    var w = why();
    $$('[data-for]', form).forEach(function (el) { el.hidden = el.getAttribute('data-for').split(' ').indexOf(w) < 0; });
    var ch = $('[data-sp-chosen]', form);
    if (ch) { ch.hidden = w !== 'sponsor' || !spSum; ch.setAttribute('data-on', w === 'sponsor' ? '1' : ''); ch.textContent = FL.sponsorSum + ': ' + spSum; }
  };
  form.addEventListener('change', syncWhy); syncWhy();
  var send = function (channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || '') + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  };
  var err = $('[data-err]', form), channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form), get = function (k) { return (d.get(k) || '').toString().trim(); }, w = why();
    var r = $('[name="why"]:checked', form);
    return {
      name: get('name'), email: get('email'), phone: '', product: [r ? r.value : '', w === 'sponsor' ? spSum : ''].filter(Boolean).join(' · '),
      qty: w === 'sponsor' && $('[data-sp-n]') ? $('[data-sp-n]').value : '', date: w === 'guest' ? get('slot') : (w === 'sponsor' && $('[data-sp-start]') ? $('[data-sp-start]').value : ''),
      price: '', note: [get('company'), get('note')].filter(Boolean).join(' · '), page: location.href.split('#')[0], website: get('website'),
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
  var gform = form.getAttribute('data-gform'), gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null, t1 = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = order();
    if (o.website || Date.now() - t1 < 2500) return;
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
