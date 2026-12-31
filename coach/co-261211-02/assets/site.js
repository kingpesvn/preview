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

// Mẫu Tác giả, nhà văn (kiểu B tạp chí):
//   Ngày trên đầu trang theo múi giờ tác giả. Kệ sách: lọc theo bộ.
//   Thời gian đọc (cùng công thức readingTime trong render.mjs): phút = trang × chữ mỗi trang ÷ chữ mỗi phút; ngày = ceil(phút ÷ phút mỗi ngày);
//   đọc xong khoảng ngày (hôm nay + số ngày); so với tổng giờ sách nói của các cuốn có sách nói.
//   Sách ký tặng (cùng công thức shippingFor): tiền sách = giá định dạng × số lượng; phí gửi = cuốn đầu + mỗi cuốn thêm, miễn khi tiền sách ≥ mức;
//   gửi đi dự kiến = hôm nay + N ngày làm việc (bỏ thứ Bảy, Chủ nhật). Định dạng không có ở cuốn đã chọn thì ẩn.
//   Sự kiện: ẩn sự kiện đã qua (theo múi giờ tác giả), "hôm nay / ngày mai / còn N ngày"; sự kiện trực tuyến đổi giờ sang múi giờ người xem.
//   Bản tin: url là Google Form / dịch vụ email thì mở kèm email; mailto thì soạn thư. Nút chép tiểu sử.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var tz = body.getAttribute('data-tz') || 'America/New_York';
  var locale = body.getAttribute('data-locale') || 'en-US';
  var parts = function (d, zone) {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: zone, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(d).forEach(function (x) { p[x.type] = x.value; });
    return p;
  };
  var todayIn = function (zone) { var p = parts(new Date(), zone); return { date: p.year + '-' + p.month + '-' + p.day, min: +p.hour * 60 + +p.minute }; };
  var D = function (iso) { var p = iso.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2])); };
  var addDays = function (d, n) { var x = new Date(d.getTime()); x.setUTCDate(x.getUTCDate() + n); return x; };
  var dayFmt = new Intl.DateTimeFormat(locale, { weekday: 'short', month: 'short', day: 'numeric', timeZone: 'UTC' });
  // Giờ địa phương (y-m-d hh:mm ở múi giờ zone) → mốc UTC.
  var zonedToUtc = function (iso, hhmm, zone) {
    var a = iso.split('-').map(Number), b = String(hhmm || '00:00').split(':').map(Number);
    var guess = Date.UTC(a[0], a[1] - 1, a[2], b[0], b[1]);
    var off = function (t) { var p = parts(new Date(t), zone); return Date.UTC(+p.year, +p.month - 1, +p.day, +p.hour % 24, +p.minute) - t; };
    var t = guess - off(guess); return guess - off(t);
  };

  var td = $('[data-today]');
  if (td) td.textContent = new Intl.DateTimeFormat(td.getAttribute('data-lang') || locale, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric', timeZone: tz }).format(new Date());

  // ── Lọc bộ truyện ──
  var sf = $('[data-series]'), shelf = $('[data-shelf]');
  if (sf && shelf) sf.addEventListener('click', function (e) {
    var b = e.target.closest('[data-s]'); if (!b) return;
    var s = b.getAttribute('data-s');
    $$('[data-s]', sf).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
    $$('.book', shelf).forEach(function (x) { x.hidden = !!s && x.getAttribute('data-s') !== s; });
  });

  // ── Thời gian đọc ──
  var rd = $('[data-reader]');
  if (rd) {
    var wpp = +rd.getAttribute('data-wpp') || 275, RB = JSON.parse(rd.getAttribute('data-books')), RL = JSON.parse(rd.getAttribute('data-l'));
    var byId = {}; RB.forEach(function (b) { byId[b.id] = b; });
    var val = function (n) { var x = rd.querySelector('input[name="' + n + '"]:checked'); return x ? x.value : ''; };
    var hrs = function (m) { return RL.hours.replace('{n}', String(Math.round(m / 6) / 10)); };
    var rrun = function () {
      var g = val('grp'), wpm = +val('wpm') || 250, daily = +val('daily') || 30, total = 0, audio = 0, all = true;
      $$('[data-grp]', rd).forEach(function (ol) {
        var on = ol.getAttribute('data-grp') === g; ol.hidden = !on;
        if (!on) return;
        $$('li', ol).forEach(function (li) {
          var b = byId[li.getAttribute('data-id')]; if (!b) return;
          var m = Math.round(b.p * wpp / wpm); total += m;
          if (b.a) audio += b.a; else all = false;
          $('[data-each]', li).textContent = RL.each.replace('{h}', hrs(m));
        });
      });
      var days = Math.ceil(total / daily);
      $('[data-rt-hours]', rd).textContent = hrs(total);
      $('[data-rt-days]', rd).textContent = RL.days.replace('{n}', days).replace('{min}', daily) + ' ' + RL.finish.replace('{date}', dayFmt.format(addDays(D(todayIn(tz).date), days)));
      $('[data-rt-audio]', rd).textContent = audio && all ? RL.audio.replace('{h}', hrs(audio)) : '';
    };
    rd.addEventListener('change', rrun); rrun();
  }

  // ── Sự kiện ──
  var evs = $('[data-events]');
  if (evs) {
    var EL = JSON.parse(evs.getAttribute('data-l')), now = Date.now(), shown = 0;
    $$('.ev', evs).forEach(function (li) {
      var date = li.getAttribute('data-date'), time = li.getAttribute('data-time') || '23:59', zone = li.getAttribute('data-tz') || tz;
      var at = zonedToUtc(date, time, zone);
      if (at + 3 * 3600e3 < now) { li.hidden = true; return; }
      shown++;
      var diff = Math.round((D(date) - D(todayIn(zone).date)) / 864e5);
      $('[data-left]', li).textContent = diff <= 0 ? EL.today : diff === 1 ? EL.tomorrow : EL.left.replace('{n}', diff);
      var loc = $('[data-local]', li);
      if (loc) {
        var mine = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (mine && mine !== zone) loc.textContent = EL.local.replace('{time}', new Intl.DateTimeFormat(locale, { weekday: 'short', hour: 'numeric', minute: '2-digit' }).format(new Date(at)));
      }
    });
    if (!shown) $('[data-ev-empty]').hidden = false;
  }

  // ── Nút chép tiểu sử ──
  $$('[data-copy]').forEach(function (b) { b.addEventListener('click', function () {
    var txt = $('[data-bio="' + b.getAttribute('data-copy') + '"]').textContent, label = b.textContent;
    var ok = function () { b.textContent = b.getAttribute('data-done'); setTimeout(function () { b.textContent = label; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(ok, ok); else ok();
  }); });

  // ── Bản tin ──
  var nf = $('[data-news]');
  if (nf) nf.addEventListener('submit', function (e) {
    e.preventDefault();
    var em = nf.email.value.trim(); if (!/.+@.+\..+/.test(em)) { nf.email.setAttribute('aria-invalid', 'true'); nf.email.focus(); return; }
    var href = nf.getAttribute('action');
    if (/^mailto:/i.test(href)) window.open(href + '&body=' + encodeURIComponent(em), '_self');
    else window.open(href + (href.indexOf('?') >= 0 ? '&' : '?') + 'email=' + encodeURIComponent(em), '_blank', 'noopener');
    var m = $('.form-msg', nf); m.textContent = nf.getAttribute('data-ok'); m.hidden = false;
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

  // ── Sách ký tặng ──
  var form = $('[data-order]');
  if (!form) return;
  var O = JSON.parse(form.getAttribute('data-d')), OL = JSON.parse(form.getAttribute('data-l'));
  var f0 = new Intl.NumberFormat(locale, { style: 'currency', currency: form.getAttribute('data-currency'), minimumFractionDigits: 0, maximumFractionDigits: 2 });
  var money = function (v) { return f0.format(Math.round(v * 100) / 100); };
  var bookOf = function (id) { return O.books.filter(function (b) { return b.id === id; })[0] || O.books[0]; };
  var bizDays = function (d, n) { var x = d; while (n > 0) { x = addDays(x, 1); var w = x.getUTCDay(); if (w !== 0 && w !== 6) n--; } return x; };
  var last = null;
  var orun = function () {
    var b = bookOf(form.book.value);
    $$('[data-fmt]', form).forEach(function (lab) {
      var id = lab.getAttribute('data-fmt'), p = b.f[id]; lab.hidden = p == null;
      $('[data-fmt-price]', lab).textContent = p != null ? money(p) : '';
    });
    var cur = form.querySelector('input[name="fmt"]:checked');
    if (!cur || b.f[cur.value] == null) { var first = form.querySelector('[data-fmt]:not([hidden]) input'); if (first) first.checked = true; cur = first; }
    var fmt = cur ? cur.value : 'hardcover', price = b.f[fmt] || 0;
    var qty = Math.max(1, Math.min(10, Math.floor(+form.qty.value || 1)));
    var sub = price * qty;
    var ship = qty < 1 ? 0 : (O.ship.freeOver > 0 && sub >= O.ship.freeOver ? 0 : O.ship.first + O.ship.extra * (qty - 1));
    var rows = [{ n: OL.line.replace('{book}', b.n).replace('{fmt}', OL.fmt[fmt] || fmt).replace('{n}', qty), v: sub }, { n: ship ? OL.ship : OL.free, v: ship }];
    $('[data-lines]', form).innerHTML = rows.map(function (r) { return '<div><dt>' + esc(r.n) + '</dt><dd>' + esc(money(r.v)) + '</dd></div>'; }).join('');
    $('[data-total]', form).textContent = money(sub + ship);
    $('[data-ships]', form).textContent = OL.ships.replace('{date}', dayFmt.format(bizDays(D(todayIn(tz).date), O.ship.days)));
    var left = $('[data-left]', form); if (left) left.textContent = String(form.message.maxLength - form.message.value.length);
    last = { b: b, fmt: fmt, qty: qty, total: sub + ship };
  };
  form.addEventListener('input', orun); form.addEventListener('change', orun);
  $$('[data-pick-book]').forEach(function (a) { a.addEventListener('click', function () {
    form.book.value = a.getAttribute('data-pick-book');
    var f = a.getAttribute('data-pick-fmt'); var r = f && form.querySelector('input[name="fmt"][value="' + f + '"]'); if (r) r.checked = true;
    orun();
  }); });
  orun();

  var err = $('[data-err]', form), channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form), g = function (k) { return (d.get(k) || '').toString().trim(); };
    return {
      product: last.b.n + ' · ' + (OL.fmt[last.fmt] || last.fmt), qty: String(last.qty), version: [g('to'), g('message')].filter(Boolean).join(' — ') || '—',
      price: money(last.total), name: g('name'), phone: g('email'), address: g('address'), note: $('[data-ships]', form).textContent,
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: g('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'email', 'address'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
      var bad = k === 'email' ? !/.+@.+\..+/.test(v) : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    err.hidden = ok; if (!ok) form.querySelector('[aria-invalid="true"]').focus();
    return ok;
  };
  var gform = form.getAttribute('data-gform'), gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null, t0 = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault(); orun();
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
        btn.disabled = false; var f = box.querySelector('button[data-channel]');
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
