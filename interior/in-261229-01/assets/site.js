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

// Mẫu Làm hàng rào, sàn gỗ: lên kế hoạch hàng rào (bật / tắt cạnh sân trên sơ đồ hoặc ô chọn, chiều dài, kiểu, chiều cao, cổng, tháo rào cũ →
// chiều dài, số cột, giá, giá tối thiểu, số ngày; cùng công thức fencePlan trong render.mjs), ước tính sàn gỗ (cùng công thức deckPlan, sơ đồ
// nhìn từ trên vẽ lại theo tỉ lệ), giờ mở theo múi giờ, hẹn khảo sát (14 ngày tới, bỏ ngày nghỉ). Không JS: trang vẫn đủ nội dung.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = body.getAttribute('data-lang') || 'en';
  var cur = body.getAttribute('data-currency') || 'USD';
  var fmt = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (n) { return fmt.format(Math.round(n * 100) / 100); };
  var nf = function (n) { return new Intl.NumberFormat(lang).format(n); };
  var TIME = JSON.parse(body.getAttribute('data-time') || '{}');
  var toMin = function (s) { var m = /^(\d{1,2}):(\d{2})/.exec(s || ''); return m ? (+m[1] % 24) * 60 + +m[2] : null; };
  var parts = function (d) {
    var p = {};
    try { new Intl.DateTimeFormat('en-US', { timeZone: TIME.tz || 'UTC', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23' }).formatToParts(d).forEach(function (x) { p[x.type] = x.value; }); } catch (e) { return null; }
    return { iso: p.year + '-' + p.month + '-' + p.day, dow: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday), min: (+p.hour % 24) * 60 + +p.minute };
  };
  var dayName = function (iso, opt) { return new Intl.DateTimeFormat(lang, Object.assign({ timeZone: 'UTC' }, opt)).format(new Date(iso + 'T12:00:00Z')); };
  var addDays = function (iso, n) { var d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  var dowOf = function (iso) { return new Date(iso + 'T12:00:00Z').getUTCDay(); };
  var hoursOn = function (dow) { return (TIME.hours || []).filter(function (h) { return h.days.indexOf(dow) >= 0; })[0]; };

  var r1 = function (n) { return Math.round(n * 10) / 10; };
  // Nút − / + của ô số
  $$('[data-dec],[data-inc]').forEach(function (b) {
    b.addEventListener('click', function () {
      var inp = $('input', b.parentNode), v = (+inp.value || 0) + (b.hasAttribute('data-inc') ? 1 : -1);
      inp.value = Math.max(+inp.min || 0, Math.min(+inp.max || 99, v));
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    });
  });

  // ── Kế hoạch hàng rào (cùng công thức fencePlan trong render.mjs) ──
  var fencePlan = function (sides, o) {
    var on = sides.map(function (s) { return !!s.on && (+s.len || 0) > 0; });
    var len = r1(sides.reduce(function (a, s, i) { return a + (on[i] ? +s.len || 0 : 0); }, 0));
    var gates = (o.gates || []).map(function (g) { return { n: Math.max(0, Math.round(+g.n || 0)), width: +g.width || 0, price: +g.price || 0 }; });
    var gateLen = r1(gates.reduce(function (a, g) { return a + g.n * g.width; }, 0));
    var fenceLen = r1(Math.max(0, len - gateLen)), sp = +o.spacing || 8, posts = 0;
    if (len > 0) {
      sides.forEach(function (s, i) { if (on[i]) posts += Math.ceil((+s.len || 0) / sp) + 1; });
      on.forEach(function (v, i) { if (v && on[(i + 1) % on.length] && on.length > 2) posts -= 1; });
      posts += gates.reduce(function (a, g) { return a + g.n; }, 0);
    }
    var fence = Math.round(fenceLen * (+o.price || 0) * (+o.factor || 1));
    var gc = len > 0 ? gates.reduce(function (a, g) { return a + g.n * g.price; }, 0) : 0;
    var rem = Math.round(len * (+o.removal || 0)), sub = fence + gc + rem, min = +o.min || 0;
    return { len: len, gateLen: gateLen, fenceLen: fenceLen, posts: posts, fence: fence, gates: gc, removal: rem, subtotal: sub, total: len > 0 ? Math.max(min, sub) : 0, minApplied: len > 0 && sub < min, days: len > 0 ? Math.max(1, Math.ceil(len / (+o.perDay || 150))) : 0, over: gateLen > len };
  };
  var FQ = null, FS = '', DQ = null, DS = '';
  var ff = $('[data-fence]');
  if (ff) {
    var FD = JSON.parse(ff.getAttribute('data-d')), FL = JSON.parse(ff.getAttribute('data-l'));
    var fcalc = function () {
      var sides = FD.sides.map(function (s) {
        var row = $('[data-side-row="' + s.id + '"]', ff), inp = $('[data-side-input]', row), on = $('[data-side-on]', row).checked;
        var v = Math.max(0, Math.min(FD.max, +inp.value || 0));
        if (+inp.value > FD.max) inp.value = FD.max;
        row.classList.toggle('on', on);
        var g = $('[data-side="' + s.id + '"]', ff);
        if (g) { g.classList.toggle('on', on); g.setAttribute('aria-checked', on ? 'true' : 'false'); $('[data-side-len]', g).textContent = nf(v) + ' ' + FL.u; }
        return { id: s.id, n: s.n, len: v, on: on };
      });
      var st = FD.styles.filter(function (x) { return x.id === ff.elements.fstyle.value; })[0] || FD.styles[0];
      var hv = +((ff.querySelector('input[name="height"]:checked') || {}).value || FD.height);
      $$('input[name="height"]', ff).forEach(function (r) {
        var ok = !st.heights.length || st.heights.indexOf(+r.value) >= 0;
        r.disabled = !ok; r.parentNode.classList.toggle('off', !ok);
      });
      if (st.heights.length && st.heights.indexOf(hv) < 0) {
        var first = $$('input[name="height"]', ff).filter(function (r) { return !r.disabled; }).sort(function (a, b) { return Math.abs(a.value - hv) - Math.abs(b.value - hv); })[0];
        if (first) { first.checked = true; hv = +first.value; }
      }
      var h = FD.heights.filter(function (x) { return x.ft === hv; })[0] || { factor: 1, label: '' };
      var gates = FD.gates.map(function (g) { return { id: g.id, n: +($('[data-gate="' + g.id + '"] input', ff) || {}).value || 0, width: g.width, price: g.price, name: g.n }; });
      var rem = $('[data-removal]', ff);
      FQ = fencePlan(sides, { price: st.price, factor: h.factor, spacing: FD.spacing, gates: gates, removal: rem && rem.checked ? FD.removal : 0, perDay: FD.perDay, min: FD.min });
      $('[data-f-len]', ff).textContent = nf(FQ.len) + ' ' + FL.u;
      $('[data-f-posts]', ff).textContent = nf(FQ.posts);
      $('[data-f-fence]', ff).textContent = money(FQ.fence);
      $('[data-f-gates]', ff).textContent = money(FQ.gates);
      $('[data-f-removal]', ff).textContent = money(FQ.removal);
      $('[data-f-total]', ff).textContent = money(FQ.total);
      $('[data-f-days]', ff).textContent = FQ.days ? FL.days.replace('{n}', FQ.days) : '—';
      var m = $('[data-f-msg]', ff);
      m.textContent = !FQ.len ? FL.none : FQ.over ? FL.over : FQ.minApplied ? FL.min.replace('{price}', money(FD.min)) : '';
      m.hidden = !m.textContent;
      FS = st.n + ' · ' + h.label + ' · ' + nf(FQ.len) + ' ' + FL.u + gates.filter(function (g) { return g.n; }).map(function (g) { return ' · ' + g.n + '× ' + g.name; }).join('') + (rem && rem.checked ? ' · ' + rem.parentNode.querySelector('span').firstChild.textContent.trim() : '');
    };
    var flip = function (id) { var c = $('[data-side-row="' + id + '"] [data-side-on]', ff); if (c) { c.checked = !c.checked; fcalc(); } };
    $$('[data-side]', ff).forEach(function (g) {
      g.addEventListener('click', function () { flip(g.getAttribute('data-side')); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); flip(g.getAttribute('data-side')); } });
    });
    ff.addEventListener('input', fcalc); ff.addEventListener('change', fcalc);
    $$('[data-pick-style]').forEach(function (a) { a.addEventListener('click', function () { ff.elements.fstyle.value = a.getAttribute('data-pick-style'); fcalc(); }); });
    fcalc();
  }

  // ── Ước tính sàn gỗ (cùng công thức deckPlan trong render.mjs) ──
  var deckPlan = function (w, d, o) {
    w = Math.max(0, +w || 0); d = Math.max(0, +d || 0);
    var area = r1(w * d), railLen = r1(o.rail === 'front' ? w : o.rail === 'three' ? w + 2 * d : 0);
    var deck = Math.round(area * (+o.price || 0) * (+o.factor || 1)), rails = Math.round(railLen * (+o.railPrice || 0));
    var n = Math.max(0, Math.round(+o.stairs || 0)), stairs = area > 0 ? n * (+o.stairPrice || 0) : 0;
    return { area: area, railLen: railLen, deck: deck, rails: rails, stairs: stairs, total: area > 0 ? deck + rails + stairs : 0, days: area > 0 ? Math.max(1, Math.ceil(area / (+o.perDay || 80))) : 0 };
  };
  var df = $('[data-deck]');
  if (df) {
    var DD = JSON.parse(df.getAttribute('data-d')), DL = JSON.parse(df.getAttribute('data-l'));
    var NS = 'http://www.w3.org/2000/svg';
    var el = function (tag, a) { var e = document.createElementNS(NS, tag); Object.keys(a).forEach(function (k) { e.setAttribute(k, a[k]); }); return e; };
    var dcalc = function () {
      var w = Math.max(0, Math.min(DD.maxW, +df.elements.w.value || 0)), d = Math.max(0, Math.min(DD.maxD, +df.elements.d.value || 0));
      if (+df.elements.w.value > DD.maxW) df.elements.w.value = DD.maxW;
      if (+df.elements.d.value > DD.maxD) df.elements.d.value = DD.maxD;
      var matId = (df.querySelector('input[name="mat"]:checked') || {}).value, mat = DD.mats.filter(function (m) { return m.id === matId; })[0] || DD.mats[0];
      var raised = (df.querySelector('input[name="lift"]:checked') || {}).value === 'raised';
      var rail = (df.querySelector('input[name="rail"]:checked') || {}).value || 'none';
      var n = +df.elements.stairs.value || 0;
      DQ = deckPlan(w, d, { price: mat.price, factor: raised ? DD.raised : 1, rail: rail, railPrice: DD.rail, stairs: n, stairPrice: DD.stair, perDay: DD.perDay });
      $('[data-d-area]', df).textContent = nf(DQ.area) + ' ' + DL.u2;
      $('[data-d-deck]', df).textContent = money(DQ.deck);
      $('[data-d-railc]', df).textContent = money(DQ.rails);
      $('[data-d-stairc]', df).textContent = money(DQ.stairs);
      $('[data-d-total]', df).textContent = money(DQ.total);
      $('[data-d-days]', df).textContent = DQ.days ? DL.days.replace('{n}', DQ.days) : '—';
      $('[data-d-msg]', df).hidden = !(raised && rail === 'none');
      // Sơ đồ: khung tối đa 240 × 170, nhà ở cạnh trên.
      var s = Math.min(240 / (w || 1), 170 / (d || 1)), rw = Math.max(8, w * s), rh = Math.max(8, d * s), x = 160 - rw / 2, y = 24;
      var r = $('[data-d-rect]', df); r.setAttribute('x', x); r.setAttribute('y', y); r.setAttribute('width', rw); r.setAttribute('height', rh);
      var g = $('[data-d-rails]', df); g.textContent = '';
      if (rail !== 'none') g.appendChild(el('line', { x1: x, y1: y + rh, x2: x + rw, y2: y + rh, class: 'rail' }));
      if (rail === 'three') { g.appendChild(el('line', { x1: x, y1: y, x2: x, y2: y + rh, class: 'rail' })); g.appendChild(el('line', { x1: x + rw, y1: y, x2: x + rw, y2: y + rh, class: 'rail' })); }
      var sg = $('[data-d-stairs]', df); sg.textContent = '';
      for (var i = 0; i < Math.min(n, 8); i++) sg.appendChild(el('rect', { x: 160 - 22, y: y + rh + 2 + i * 5, width: 44, height: 4, class: 'stair' }));
      $('[data-d-dims]', df).textContent = nf(w) + ' × ' + nf(d) + ' ' + DL.u;
      var lab = function (name) { var x = df.querySelector('input[name="' + name + '"]:checked'); return x ? (x.parentNode.querySelector('b') || x.parentNode).textContent.trim() : ''; };
      var stl = $('[data-stairs] span', df).firstChild.textContent.trim();
      DS = nf(w) + ' × ' + nf(d) + ' ' + DL.u + ' · ' + lab('mat') + (raised ? ' · ' + lab('lift') : '') + (rail !== 'none' ? ' · ' + lab('rail') : '') + (n ? ' · ' + stl + ' ' + n : '');
    };
    df.addEventListener('input', dcalc); df.addEventListener('change', dcalc);
    dcalc();
  }

  // ── Dùng kế hoạch → form hẹn khảo sát ──
  var proj = $('[data-project]'), cfg = $('[data-cfg]'), last = null;
  $$('[data-use]').forEach(function (a) {
    a.addEventListener('click', function () {
      last = a.getAttribute('data-use');
      if (proj) proj.value = last;
      var q = last === 'fence' ? FQ : DQ, s = last === 'fence' ? FS : DS;
      if (cfg && q && q.total) { cfg.hidden = false; $('[data-cfg-text]', cfg).textContent = s + ' · ' + money(q.total); }
    });
  });
  var planFor = function () {
    var p = proj ? proj.value : '';
    if (p === 'fence' && FQ && FQ.total && last === 'fence') return { s: FS, price: money(FQ.total), size: nf(FQ.len) };
    if (p === 'deck' && DQ && DQ.total && last === 'deck') return { s: DS, price: money(DQ.total) };
    return null;
  };

  // ── Giờ mở (theo múi giờ xưởng) ──
  var openEl = $('[data-open]');
  var openTick = function () {
    if (!openEl) return;
    var L = JSON.parse(openEl.getAttribute('data-l')), now = parts(new Date());
    if (!now) return;
    var h = hoursOn(now.dow);
    if (h && now.min >= toMin(h.from) && now.min < toMin(h.to)) { openEl.textContent = L.open.replace('{to}', h.to); openEl.classList.add('is-open'); return; }
    openEl.classList.remove('is-open');
    for (var i = 0; i < 8; i++) {
      var iso = addDays(now.iso, i), hh = hoursOn(dowOf(iso));
      if (hh && (i > 0 || now.min < toMin(hh.from))) { openEl.textContent = L.closed + ' · ' + L.at.replace('{day}', dayName(iso, { weekday: 'long' })).replace('{time}', hh.from); return; }
    }
    openEl.textContent = L.closed;
  };
  openTick(); setInterval(openTick, 60000);

  // ── Ngày đặt: 14 ngày tới có giờ mở; hôm nay chỉ khi còn ít nhất 2 giờ trước giờ đóng ──
  var daySel = $('[data-day]');
  if (daySel) {
    var now = parts(new Date());
    if (now) {
      var opts = [];
      for (var i = 0; i < 21 && opts.length < 14; i++) {
        var iso = addDays(now.iso, i), hh = hoursOn(dowOf(iso));
        if (!hh || (i === 0 && now.min > toMin(hh.to) - 120)) continue;
        opts.push('<option value="' + iso + '">' + dayName(iso, { weekday: 'short', month: 'short', day: 'numeric' }) + '</option>');
      }
      daySel.insertAdjacentHTML('beforeend', opts.join(''));
    }
  }

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Gửi yêu cầu ──
  var form = $('[data-book]');
  if (!form) return;
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var day = get('day');
    var pl = planFor();
    return {
      name: get('name'), phone: get('phone'), address: get('email'),
      product: proj ? (proj.options[proj.selectedIndex] || {}).textContent : '', qty: pl ? pl.s : '',
      date: (day ? dayName(day, { weekday: 'long', month: 'long', day: 'numeric' }) : get('date')) + (get('window') ? ' · ' + get('window') : ''),
      size: get('site'), note: get('note'), price: pl ? pl.price : '',
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['site', 'name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]');
      var v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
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
