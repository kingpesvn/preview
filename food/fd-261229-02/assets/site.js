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

// Mẫu Personal chef: ảnh bên trái đổi theo phần đang đọc; báo giá bữa tiệc (số khách, gói thực đơn, phần thêm, khoảng cách
// → phí đầu bếp có tối thiểu, đi chợ, phục vụ thêm mỗi N khách, đi lại ngoài vùng miễn phí, tổng, mỗi khách, cọc, giờ tại nhà);
// chọn thực đơn (lọc theo chế độ ăn, một món mỗi phần); bữa đã nấu lọc theo loại, xem lớn; phiếu hỏi → Google Form hoặc tin nhắn.
(function () {
  var body = document.body;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var mo = JSON.parse(body.getAttribute('data-money') || '{}');
  var money = function (n) {
    try { return new Intl.NumberFormat(mo.locale, { style: 'currency', currency: mo.currency, maximumFractionDigits: Number.isInteger(n) ? 0 : 2 }).format(n); } catch (e) { return String(n); }
  };
  var form = $('form[data-book]');

  function send(channel, href, text, msg) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(text.split('\n')[0]) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    } else show(text);
  }

  // ── Ảnh bên trái theo phần đang đọc ──
  var imgs = $$('[data-side-img]');
  if (imgs.length > 1 && 'IntersectionObserver' in window) {
    var setSide = function (k) {
      var has = imgs.some(function (i) { return i.getAttribute('data-side-img') === k; });
      if (!has) return;
      imgs.forEach(function (i) { i.classList.toggle('on', i.getAttribute('data-side-img') === k); });
    };
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) setSide(e.target.getAttribute('data-side')); });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('[data-side]').forEach(function (s) { io.observe(s); });
  }

  // ── Dự án: lọc theo loại phòng + xem lớn ──
  var grid = $('[data-stories]');
  if (grid) {
    var cards = $$('.story', grid), more = $('[data-stories-more]'), tag = '', shown = 4;
    var none = $('[data-vn-none]');
    var apply = function () {
      var n = 0;
      cards.forEach(function (c) {
        var ok = !tag || c.getAttribute('data-t') === tag;
        c.classList.toggle('off', !ok);
        if (ok) { n++; c.classList.toggle('show', n <= shown); }
      });
      if (more) more.parentNode.hidden = n <= shown;
      if (none) none.hidden = n > 0;
    };
    $$('.chip[data-tag]').forEach(function (b) {
      b.addEventListener('click', function () {
        tag = b.getAttribute('data-tag'); shown = 4;
        $$('.chip[data-tag]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        apply();
      });
    });
    if (more) more.addEventListener('click', function () { shown += 4; apply(); });
    cards.forEach(function (c) { c.classList.add('more'); });
    apply();
    var lb = $('[data-lb]');
    if (lb && lb.showModal) {
      var cur = null, k = 0, img = $('[data-lb-img]', lb);
      var show = function (i) { k = (i + cur.images.length) % cur.images.length; img.src = cur.images[k]; img.alt = cur.title; $('[data-lb-count]', lb).textContent = (k + 1) + ' / ' + cur.images.length; };
      grid.addEventListener('click', function (e) {
        var a = e.target.closest('[data-open]'); if (!a) return;
        e.preventDefault();
        cur = JSON.parse($('[data-story]', a.closest('.story')).textContent);
        $('[data-lb-title]', lb).textContent = cur.title;
        $('[data-lb-facts]', lb).textContent = cur.facts.join(' · ');
        show(0); lb.showModal();
      });
      $('[data-lb-prev]', lb).addEventListener('click', function () { show(k - 1); });
      $('[data-lb-next]', lb).addEventListener('click', function () { show(k + 1); });
      $('[data-lb-close]', lb).addEventListener('click', function () { lb.close(); });
      lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
      lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') show(k + 1); if (e.key === 'ArrowLeft') show(k - 1); });
    }
  }

  // ── Báo giá bữa tiệc (cùng công thức với eventQuote() trong render.mjs) ──
  var qLast = null;
  var qb = $('[data-quote]');
  if (qb) {
    var QD = JSON.parse(qb.getAttribute('data-quote')), QL = JSON.parse(qb.getAttribute('data-l'));
    var r2 = function (n) { return Math.round(n * 100) / 100; };
    var quoteOf = function (sel) {
      var tier = null; QD.tiers.forEach(function (x) { if (x.id === sel.tier) tier = x; }); tier = tier || QD.tiers[0];
      var g = Math.max(0, Math.floor(Number(sel.guests) || 0));
      if (!tier || !g) return { ok: false, guests: g, lines: [], total: 0, deposit: 0, hours: 0, perHead: 0 };
      var lines = [], chefRaw = tier.price * g, chef = r2(Math.max(QD.minimum || 0, chefRaw));
      lines.push({ k: 'chef', v: chef, min: chef > chefRaw });
      var groc = r2(tier.groc * g); if (groc) lines.push({ k: 'groc', v: groc });
      QD.extras.forEach(function (x) { if (sel.extras.indexOf(x.id) >= 0) lines.push({ k: 'extra', id: x.id, n: x.n, v: r2(x.per === 'guest' ? x.price * g : x.price) }); });
      var st = QD.staff || {}, servers = st.every ? Math.floor((g - 1) / st.every) : 0;
      if (servers > 0) lines.push({ k: 'staff', n: servers, v: r2(servers * st.price) });
      var tr = QD.travel || {}, over = Math.max(0, Math.ceil((Number(sel.dist) || 0) - (tr.free || 0)));
      if (over > 0) lines.push({ k: 'travel', n: over, v: r2(over * (tr.rate || 0)) });
      var total = r2(lines.reduce(function (s2, l) { return s2 + l.v; }, 0));
      var hours = Math.max(tier.hours || 3, Math.round(((tier.hours || 3) + Math.max(0, g - 6) * 0.15) * 2) / 2);
      return { ok: true, tier: tier, guests: g, lines: lines, total: total, deposit: Math.round(total * (QD.deposit || 0) / 100), hours: hours, perHead: r2(total / g), servers: servers };
    };
    var gIn = $('[data-q-guests]', qb), dIn = $('[data-q-dist]', qb);
    var calcQ = function () {
      var tIn = $('input[name="q-tier"]:checked', qb);
      var sel = { guests: gIn.value, tier: tIn ? tIn.value : '', dist: dIn ? dIn.value : 0, extras: $$('[data-q-extra]:checked', qb).map(function (c) { return c.value; }) };
      var q = quoteOf(sel), warn = $('[data-q-warn]', qb);
      var g = Number(gIn.value) || 0;
      warn.hidden = !(g && (g < QD.guests.min || g > QD.guests.max));
      warn.textContent = g < QD.guests.min ? QL.few.replace('{n}', QD.guests.min) : QL.many.replace('{n}', QD.guests.max);
      $('[data-q-total]', qb).textContent = money(q.total);
      $('[data-q-head]', qb).textContent = q.ok ? QL.perHead.replace('{price}', money(q.perHead)).replace('{n}', q.guests) : '';
      var ul = $('[data-q-lines]', qb); ul.innerHTML = '';
      q.lines.forEach(function (l) {
        var name = l.k === 'chef' ? (l.min ? QL.min : QL.chef).replace('{tier}', q.tier.n) : l.k === 'groc' ? QL.groc : l.k === 'staff' ? QL.staff.replace('{n}', l.n) : l.k === 'travel' ? QL.travel.replace('{n}', l.n).replace('{unit}', QL.unit) : l.n;
        var li = document.createElement('li'); li.innerHTML = '<span></span><b></b>';
        li.firstChild.textContent = name; li.lastChild.textContent = money(l.v); ul.appendChild(li);
      });
      $('[data-q-hours]', qb).textContent = q.ok ? QL.hours.replace('{n}', new Intl.NumberFormat(mo.locale).format(q.hours)) : '';
      $('[data-q-dep]', qb).textContent = q.ok && QD.deposit ? QL.deposit.replace('{p}', QD.deposit).replace('{price}', money(q.deposit)) : '';
      qLast = q.ok ? { guests: q.guests, total: q.total, text: QL.chip.replace('{n}', q.guests).replace('{tier}', q.tier.n).replace('{total}', money(q.total)) } : null;
      qb.__q = q;
    };
    qb.addEventListener('input', calcQ);
    qb.addEventListener('change', calcQ);
    calcQ();
    $('[data-q-send]', qb).addEventListener('click', function () {
      if (!form || !qLast) return;
      form.querySelector('[name="budget"]').value = money(qLast.total);
      form.querySelector('[name="guests"]').value = qLast.guests;
      form.querySelector('[name="estimate"]').value = qLast.text;
      var chip = $('[data-est-chip]', form); chip.textContent = qLast.text; chip.hidden = false;
    });
  }

  // ── Chọn thực đơn: lọc theo chế độ ăn (món phải có mọi nhãn đã bật), một món mỗi phần ──
  var mn = $('[data-menu]');
  if (mn) {
    var ML = JSON.parse(mn.getAttribute('data-l'));
    var courses = $$('[data-course]', mn), useBtn = $('[data-mn-use]', mn), leftP = $('[data-mn-left]', mn);
    var diets = function () { return $$('[data-diet][aria-pressed="true"]', mn).map(function (b) { return b.getAttribute('data-diet'); }); };
    var runM = function () {
      var need = diets(), picked = [];
      courses.forEach(function (c) {
        var shown = 0;
        $$('.dish', c).forEach(function (d) {
          var tg = (d.getAttribute('data-tags') || '').split(' ');
          var ok = need.every(function (x) { return tg.indexOf(x) >= 0; });
          d.hidden = !ok;
          var inp = $('input', d);
          if (!ok && inp.checked) inp.checked = false;
          if (ok) shown++;
        });
        $('[data-mn-none]', c).hidden = shown > 0;
        var on = $('input:checked', c);
        var li = $('[data-for="' + c.getAttribute('data-course') + '"] b', mn);
        li.textContent = on ? on.getAttribute('data-dish') : '—';
        if (on) picked.push(c.getAttribute('data-name') + ': ' + on.getAttribute('data-dish'));
      });
      var rest = courses.length - picked.length;
      leftP.hidden = !rest;
      leftP.textContent = ML.left.replace('{n}', rest);
      useBtn.disabled = !!rest;
      mn.__menu = picked;
    };
    $$('[data-diet]', mn).forEach(function (b) {
      b.addEventListener('click', function () { b.setAttribute('aria-pressed', String(b.getAttribute('aria-pressed') !== 'true')); runM(); });
    });
    mn.addEventListener('change', runM);
    runM();
    useBtn.addEventListener('click', function () {
      if (!form) return;
      var d = diets().map(function (id) { var b = $('[data-diet="' + id + '"]', mn); return b ? b.textContent : id; });
      form.querySelector('[name="menu"]').value = (d.length ? '(' + d.join(', ') + ') ' : '') + mn.__menu.join(' · ');
      var chip = $('[data-est-chip]', form);
      chip.textContent = [form.querySelector('[name="estimate"]').value, ML.chip.replace('{menu}', mn.__menu.join(' · '))].filter(Boolean).join(' — ');
      chip.hidden = false;
      location.hash = '#inquiry';
    });
  }

  document.addEventListener('click', function (e) {
    var a = e.target.closest('[data-choose]'); if (!a || !form) return;
    var sel = form.querySelector('[name="product"]');
    Array.prototype.forEach.call(sel.options, function (o) { if (o.text === a.getAttribute('data-choose')) sel.value = o.value; });
  });

  // ── Phiếu hỏi lịch ──
  if (!form) return;
  var fields = $('.book-fields', form), box = $('[data-done]', form), err = $('[data-err]', form), btn = $('[data-submit]', form);
  var gform = form.getAttribute('data-gform');
  var gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null;
  var t0 = Date.now();
  var label = function (name) { var el = form.querySelector('[name="' + name + '"]'); var s = el && el.closest('.field') && $('span', el.closest('.field')); return s ? s.textContent.replace(/\s*\*$/, '') : name; };
  var read = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    return {
      name: get('name'), phone: [get('phone'), get('email')].filter(Boolean).join(' · '), product: get('product'), date: get('day'),
      address: [get('venue'), get('where')].filter(Boolean).join(' · '), qty: get('guests'), price: [get('budget'), get('estimate')].filter(Boolean).join(' · '), note: [get('note'), get('menu'), get('how')].filter(Boolean).join(' · '),
      page: location.href.split('#')[0], market: body.getAttribute('data-market'), website: get('website'),
      _email: get('email'), _phone: get('phone'), _note: get('note'), _how: get('how'), _budget: get('budget'), _where: get('where'), _est: get('estimate'), _menu: get('menu'),
    };
  };
  var text = function (x) {
    var rows = [['name', x.name], ['day', x.date], ['where', x._where], ['venue', x.address.split(' · ')[0] === x._where ? '' : x.address.split(' · ')[0]], ['guests', x.qty], ['budget', x._budget], ['product', x.product], ['estimate', x._est], ['email', x._email], ['phone', x._phone], ['menu', x._menu], ['note', x._note], ['how', x._how]];
    return [form.getAttribute('data-order-text')].concat(rows.filter(function (r) { return r[1]; }).map(function (r) { return r[0] === 'estimate' ? '≈ ' + r[1] : r[0] === 'menu' ? '🍽 ' + r[1] : label(r[0]) + ': ' + r[1]; })).join('\n');
  };
  var valid = function (x) {
    var ok = true;
    [['name', !x.name], ['email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(x._email)]].forEach(function (y) {
      var el = form.querySelector('[name="' + y[0] + '"]');
      el.setAttribute('aria-invalid', y[1] ? 'true' : 'false');
      if (y[1]) ok = false;
    });
    err.hidden = ok;
    if (!ok) $('[aria-invalid="true"]', form).focus();
    return ok;
  };
  var done = function (msg) {
    fields.hidden = true; box.hidden = false; box.focus();
    $$('button[data-channel]', box).forEach(function (x) { x.setAttribute('data-msg', msg); });
  };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var x = read();
    if (x.website || Date.now() - t0 < 2500) return;
    if (!valid(x)) return;
    var msg = text(x);
    if (!gform) { done(msg); return; }
    var data = new URLSearchParams();
    Object.keys(gmap).forEach(function (k) { data.append(gmap[k], x[k] || ''); });
    btn.disabled = true;
    var old = btn.innerHTML;
    btn.textContent = btn.getAttribute('data-sending');
    fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(function () { done(msg); }, function () {
      btn.disabled = false; btn.innerHTML = old;
      send((body.getAttribute('data-wa') && 'whatsapp') || 'email', '', msg, null);
    });
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-channel]');
    if (!b) return;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg'), $('[data-msg]', box));
  });
  var edit = $('[data-edit]', form);
  if (edit) edit.addEventListener('click', function () { box.hidden = true; fields.hidden = false; });
})();
