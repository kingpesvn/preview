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

// Mẫu Vườn nho (kiểu B): cổng tuổi (nhớ trong localStorage), lọc rượu theo loại, giỏ hàng (giảm theo thùng, phí giao, miễn phí từ N chai,
// chỉ giao tới các bang cho phép; cùng công thức cartTotal trong render.mjs), đặt nếm rượu (thứ mở cửa, phí mỗi người, miễn khi mua từ N chai;
// cùng tastingFee) hoặc đăng ký câu lạc bộ. Gửi Google Form hoặc tin nhắn.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var cur = body.getAttribute('data-currency') || 'USD', loc = body.getAttribute('data-locale') || 'en-US';
  var money = function (v) { var i = Math.round(v * 100) % 100 === 0; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, minimumFractionDigits: i ? 0 : 2, maximumFractionDigits: 2 }).format(v); };
  var r2 = function (n) { return Math.round(n * 100) / 100; };
  var STORE = body.getAttribute('data-store') || 'winery';
  var load = function (k, d) { try { var v = JSON.parse(localStorage.getItem(STORE + k)); return v == null ? d : v; } catch (e) { return d; } };
  var save = function (k, v) { try { localStorage.setItem(STORE + k, JSON.stringify(v)); } catch (e) { /* bỏ qua */ } };

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // Gửi form chung: Google Form nếu có, không thì hiện nút nhắn tin; nút kênh gửi thẳng.
  function wire(form, order, valid) {
    var err = $('[data-err]', form), channel = null;
    $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
    var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
    var gform = form.getAttribute('data-gform');
    var gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null;
    var t0 = Date.now();
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var o = order();
      if (o.website || Date.now() - t0 < 2500) return;
      if (!channel) { var ok = valid(); err.hidden = ok; if (!ok) { var bad = form.querySelector('[aria-invalid="true"]'); if (bad) bad.focus(); return; } }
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
  }
  var need = function (form, names) {
    var ok = true;
    names.forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]'); if (!el) return;
      var v = (el.value || '').trim();
      var bad = el.type === 'checkbox' ? !el.checked : k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    return ok;
  };

  // ── Cổng tuổi ──
  var gate = $('[data-gate]');
  if (gate && !load('-age', false) && !/[?&]embed=1/.test(location.search)) {
    gate.hidden = false; body.classList.add('is-gated');
    $('[data-gate-yes]', gate).focus();
    $('[data-gate-yes]', gate).addEventListener('click', function () { save('-age', true); gate.hidden = true; body.classList.remove('is-gated'); });
    $('[data-gate-no]', gate).addEventListener('click', function () { $('[data-gate-sorry]', gate).hidden = false; });
  }

  // ── Lọc loại rượu ──
  $$('.chips button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('.chips button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var k = b.getAttribute('data-type');
      $$('.wine').forEach(function (li) { li.hidden = k !== 'all' && li.getAttribute('data-type') !== k; });
    });
  });

  // ── Giỏ hàng ──
  var dlg = $('[data-bag]');
  var items = load('-bag', []);
  var bottles = function () { return items.reduce(function (a, x) { return a + x.qty; }, 0); };
  var paintBag = function () {};
  if (dlg) {
    var co = $('[data-checkout]', dlg), BL = JSON.parse(co.getAttribute('data-l')), RULES = JSON.parse(co.getAttribute('data-rules'));
    var FEE = +co.getAttribute('data-fee') || 0, FREE = +co.getAttribute('data-free') || 0, STATES = JSON.parse(co.getAttribute('data-states'));
    var list = $('[data-bag-list]', dlg), bodyEl = $('[data-bag-body]', dlg), empty = $('[data-bag-empty]', dlg);
    var tot = null;
    var calc = function () {
      var n = bottles(), sub = r2(items.reduce(function (a, x) { return a + x.price * x.qty; }, 0));
      var rule = RULES.slice().sort(function (a, b) { return b.min - a.min; }).filter(function (r) { return n >= r.min; })[0];
      var pct = rule ? rule.pct : 0, disc = r2(sub * pct / 100);
      var pickup = co.method && co.method.value === 'pickup';
      var ship = !n || pickup || (FREE && n >= FREE) ? 0 : FEE;
      return { bottles: n, sub: sub, pct: pct, discount: disc, ship: ship, total: r2(sub - disc + ship), pickup: pickup };
    };
    paintBag = function () {
      var n = bottles();
      $$('[data-bag-count]').forEach(function (b) { b.textContent = n; b.hidden = !n; });
      empty.hidden = items.length > 0; bodyEl.hidden = !items.length;
      list.innerHTML = '';
      items.forEach(function (x, i) {
        var li = document.createElement('li'); li.className = 'line';
        li.innerHTML = '<span class="line-n"></span><span class="qty"><button type="button" data-d="-1" aria-label="−">−</button><b></b><button type="button" data-d="1" aria-label="+">+</button></span><span class="line-p"></span><button type="button" class="line-x"></button>';
        $('.line-n', li).textContent = x.name; $('.qty b', li).textContent = x.qty;
        $('.line-p', li).textContent = money(x.price * x.qty);
        var rm = $('.line-x', li); rm.textContent = '✕'; rm.setAttribute('aria-label', BL.remove + ' ' + x.name);
        rm.addEventListener('click', function () { items.splice(i, 1); store(); });
        $$('.qty button', li).forEach(function (b) { b.addEventListener('click', function () { x.qty = Math.max(1, Math.min(99, x.qty + +b.getAttribute('data-d'))); store(); }); });
        list.appendChild(li);
      });
      tot = calc();
      $('[data-s-sub]', co).textContent = money(tot.sub);
      $('[data-row-disc]', co).hidden = !tot.pct;
      $('[data-l-disc]', co).textContent = BL.discount.replace('{pct}', tot.pct);
      $('[data-s-disc]', co).textContent = '−' + money(tot.discount);
      $('[data-s-ship]', co).textContent = tot.ship ? money(tot.ship) : BL.free;
      $('[data-s-total]', co).textContent = money(tot.total);
      var next = RULES.slice().sort(function (a, b) { return a.min - b.min; }).filter(function (r) { return n < r.min; })[0];
      $('[data-case]', co).textContent = BL.bottles.replace('{n}', n) + (next ? ' · ' + BL.nextCase.replace('{n}', next.min - n).replace('{pct}', next.pct) : '');
      $$('[data-ship-only]', co).forEach(function (el) { el.hidden = tot.pickup; });
      checkState();
    };
    var checkState = function () {
      var sel = co.state, warn = $('[data-noship]', co); if (!sel || !warn) return true;
      var bad = !tot.pickup && sel.value && STATES.indexOf(sel.value) < 0;
      warn.hidden = !bad; return !bad;
    };
    var store = function () { save('-bag', items); paintBag(); };
    var openBag = function () { paintBag(); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); };
    document.addEventListener('click', function (e) {
      var add = e.target.closest('[data-add]');
      if (add) {
        var id = add.getAttribute('data-add'), ex = items.filter(function (x) { return x.id === id; })[0];
        if (ex) ex.qty = Math.min(99, ex.qty + 1); else items.push({ id: id, name: add.getAttribute('data-name'), price: +add.getAttribute('data-price'), qty: 1 });
        store(); openBag(); return;
      }
      if (e.target.closest('[data-bag-open]')) { e.preventDefault(); openBag(); }
    });
    $('[data-bag-close]', dlg).addEventListener('click', function () { dlg.close(); });
    co.addEventListener('change', paintBag);
    window.addEventListener('storage', function (e) { if (e.key === STORE + '-bag') { items = load('-bag', []); paintBag(); } });
    wire(co, function () {
      var d = new FormData(co), get = function (k) { return (d.get(k) || '').toString().trim(); };
      return {
        name: get('name'), phone: get('phone'), product: items.map(function (x) { return x.qty + '× ' + x.name; }).join(', '), qty: String(tot.bottles),
        price: money(tot.total) + (tot.pct ? ' (−' + tot.pct + '%)' : ''), address: tot.pickup ? BL.pickupTxt || 'pickup' : [get('state'), get('address')].filter(Boolean).join(' · '),
        note: get('note'), page: location.href.split('#')[0], market: co.getAttribute('data-market'), website: get('website'),
      };
    }, function () {
      var f = ['name', 'phone', 'age'].concat(tot.pickup ? [] : (co.state ? ['state', 'address'] : ['address']));
      return need(co, f) && checkState();
    });
    paintBag();
  }

  // ── Nếm rượu / câu lạc bộ ──
  var form = $('[data-req]');
  if (!form) return;
  var TL = JSON.parse(form.getAttribute('data-l')), TFEE = +form.getAttribute('data-fee') || 0, WAIVE = +form.getAttribute('data-waive') || 0, DAYS = JSON.parse(form.getAttribute('data-days'));
  var dateIn = $('[data-date]', form), feeOut = $('[data-fee-out]', form);
  var pad = function (n) { return (n < 10 ? '0' : '') + n; };
  var dn = new Date(); dateIn.min = dn.getFullYear() + '-' + pad(dn.getMonth() + 1) + '-' + pad(dn.getDate());
  var kind = function () { var k = form.querySelector('input[name="kind"]:checked'); return k ? k.value : 'tasting'; };
  var dayOk = function () {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateIn.value); if (!m) return null;
    return DAYS.indexOf(new Date(Date.UTC(+m[1], +m[2] - 1, +m[3])).getUTCDay()) >= 0;
  };
  var fee = null;
  var tpaint = function () {
    var k = kind();
    $$('[data-for]', form).forEach(function (el) { el.hidden = el.getAttribute('data-for') !== k; });
    var party = Math.max(1, Math.floor(+form.party.value || 1));
    var buy = form.buy && form.buy.checked;
    var waived = !!WAIVE && (buy || bottles() >= WAIVE);
    fee = { party: party, waived: waived, total: waived ? 0 : r2(party * TFEE) };
    var ok = dayOk();
    feeOut.textContent = ok === false ? TL.closed : waived ? TL.waived : TL.fee.replace('{price}', money(fee.total)).replace('{per}', TL.per.replace('{price}', money(TFEE)).replace('{n}', party));
    feeOut.className = 'fee' + (ok === false ? ' is-bad' : waived ? ' is-ok' : '');
  };
  form.addEventListener('input', tpaint); form.addEventListener('change', tpaint);
  $$('[data-join]').forEach(function (a) {
    a.addEventListener('click', function () {
      var r = form.querySelector('input[name="kind"][value="club"]'); if (r) r.checked = true;
      if (form.tier) form.tier.value = a.getAttribute('data-join');
      tpaint();
    });
  });
  tpaint();
  wire(form, function () {
    var d = new FormData(form), get = function (k) { return (d.get(k) || '').toString().trim(); };
    var club = kind() === 'club', sel = form.tier ? form.tier.options[form.tier.selectedIndex] : null;
    return {
      name: get('name'), phone: get('phone'), email: get('email'),
      product: club ? TL.summaryC.replace('{tier}', sel ? sel.text : '') : TL.summaryT,
      date: club ? '' : get('date') + ' ' + get('slot'), qty: club ? '' : String(fee.party), price: club ? '' : fee.waived ? TL.waived : money(fee.total),
      note: get('note'), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  }, function () {
    var club = kind() === 'club';
    var ok = need(form, ['name', 'phone', 'age'].concat(club ? [] : ['date']));
    if (!club && dayOk() === false) { dateIn.setAttribute('aria-invalid', 'true'); ok = false; }
    return ok;
  });
})();
