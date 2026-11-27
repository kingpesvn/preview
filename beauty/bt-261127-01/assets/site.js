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

// Mẫu Tiệm nước hoa: thanh lọc nhiều lựa chọn (cùng nhóm = "hoặc", khác nhóm = "và"; đọc / ghi ?type=…&family=… trên địa chỉ), tìm không dấu theo tên
// hoặc nốt hương, sắp xếp, nhãn lọc đang chọn, "Xem thêm"; ngăn kéo lọc trên điện thoại. Tìm mùi hợp với bạn (điểm: nhóm 3, dịp 2, độ đậm 2, mùa 1).
// Bộ thử tự chọn đủ N mùi. Chai dùng được bao lâu. Trang chai: dung tích (giá đổi), khắc tên (chai lớn), gói quà, "dùng được khoảng N tháng".
// Giỏ hàng lưu theo khu vực (localStorage, có try/catch): giảm khi đủ N chai lớn, phí giao + thanh miễn phí giao, gửi Google Form hoặc tin nhắn.
// Đặt lịch tư vấn: giờ trống theo giờ mở cửa, không chọn giờ đã qua.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var plain = function (s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/Đ/g, 'D').toLowerCase(); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };
  var STORE = body.getAttribute('data-store') || 'kp-scent';
  var load = function (k, d) { try { var v = JSON.parse(localStorage.getItem(STORE + k) || 'null'); return v == null ? d : v; } catch (e) { return d; } };
  var save = function (k, v) { try { localStorage.setItem(STORE + k, JSON.stringify(v)); } catch (e) { /* trình duyệt chặn lưu: giỏ chỉ sống trong trang */ } };
  var cur = body.getAttribute('data-currency');
  var fmt = new Intl.NumberFormat(body.getAttribute('data-lang') || 'en', { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (v) { return fmt.format(v); };
  var round2 = function (v) { return Math.round(v * 100) / 100; };
  var SPRAY = +body.getAttribute('data-spray') || 0.1;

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

  // ── Cửa hàng: lọc, tìm, sắp xếp ──
  var grid = $('[data-grid]');
  var side = $('[data-side]');
  if (grid && side) {
    var cards = Array.prototype.slice.call(grid.children);
    var KEYS = ['type', 'family', 'season', 'wear', 'strength', 'band'];
    var params = new URLSearchParams(location.search);
    var state = { q: '', sort: '', all: false };
    KEYS.forEach(function (k) { state[k] = (params.get(k) || '').split(',').filter(Boolean); });
    var boxes = $$('input[data-f]', side);
    var count = $('[data-count]'), empty = $('[data-empty]'), more = $('button[data-more]'), chosen = $('[data-chosen]'), nsel = $('[data-nsel]');
    var showBtn = $('[data-show-tpl]', side);
    var label = function (k, v) { var b = boxes.filter(function (x) { return x.getAttribute('data-f') === k && x.value === v; })[0]; return b ? b.parentNode.querySelector('span').textContent : v; };
    var match = function (c, k) {
      var sel = state[k];
      if (!sel.length) return true;
      var have = (' ' + (c.getAttribute('data-' + k) || '') + ' ');
      return sel.some(function (v) { return have.indexOf(' ' + v + ' ') >= 0; });
    };
    var write = function () {
      var p = new URLSearchParams();
      KEYS.forEach(function (k) { if (state[k].length) p.set(k, state[k].join(',')); });
      var s = p.toString();
      history.replaceState(null, '', location.pathname + (s ? '?' + s : '') + '#shop');
    };
    var apply = function () {
      var n = 0;
      KEYS.forEach(function (k) { n += state[k].length; });
      var filtering = n > 0 || !!state.q;
      var shown = 0;
      var sorted = cards.slice();
      if (state.sort) sorted.sort(function (a, b) { var d = a.getAttribute('data-price') - b.getAttribute('data-price'); return state.sort === 'asc' ? d : -d; });
      sorted.forEach(function (c) {
        var ok = KEYS.every(function (k) { return match(c, k); }) && (!state.q || c.getAttribute('data-name').indexOf(state.q) >= 0);
        if (ok) shown++;
        c.hidden = !ok || (!filtering && !state.all && shown > 24);
        grid.appendChild(c);
      });
      if (count) count.textContent = count.getAttribute('data-count').replace('{n}', shown);
      if (empty) empty.hidden = shown > 0;
      if (more) more.hidden = filtering || state.all || shown <= 24;
      if (showBtn) showBtn.textContent = showBtn.getAttribute('data-show-tpl').replace('{n}', shown);
      if (nsel) { nsel.hidden = !n; nsel.textContent = n; }
      boxes.forEach(function (b) { b.checked = state[b.getAttribute('data-f')].indexOf(b.value) >= 0; });
      if (chosen) {
        var html = '';
        KEYS.forEach(function (k) { state[k].forEach(function (v) { html += '<li><button type="button" data-unpick="' + k + '" data-v="' + esc(v) + '">' + esc(label(k, v)) + ' <span aria-hidden="true">✕</span></button></li>'; }); });
        chosen.innerHTML = html;
        chosen.hidden = !html;
      }
    };
    side.addEventListener('change', function (e) {
      var b = e.target.closest('input[data-f]');
      if (!b) return;
      var k = b.getAttribute('data-f'), i = state[k].indexOf(b.value);
      if (b.checked && i < 0) state[k].push(b.value);
      if (!b.checked && i >= 0) state[k].splice(i, 1);
      write(); apply();
    });
    if (chosen) chosen.addEventListener('click', function (e) {
      var b = e.target.closest('[data-unpick]');
      if (!b) return;
      var k = b.getAttribute('data-unpick'), i = state[k].indexOf(b.getAttribute('data-v'));
      if (i >= 0) state[k].splice(i, 1);
      write(); apply();
    });
    var reset = function () { KEYS.forEach(function (k) { state[k] = []; }); state.q = ''; var s = $('[data-search]'); if (s) s.value = ''; write(); apply(); };
    $$('[data-reset]').forEach(function (b) { b.addEventListener('click', reset); });
    var search = $('[data-search]');
    if (search) search.addEventListener('input', function () { state.q = plain(search.value.trim()); apply(); });
    var sort = $('[data-sort]');
    if (sort) sort.addEventListener('change', function () { state.sort = sort.value; apply(); });
    if (more) more.addEventListener('click', function () { state.all = true; apply(); });
    document.addEventListener('click', function (e) {
      var a = e.target.closest('a[data-jump]');
      if (!a) return;
      e.preventDefault();
      KEYS.forEach(function (k) { state[k] = []; });
      state[a.getAttribute('data-jump')] = [a.getAttribute('data-value')];
      write(); apply();
      document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    });
    var openSide = function () { side.classList.add('is-open'); body.classList.add('side-open'); var f = side.querySelector('input'); if (f) f.focus(); };
    var closeSide = function () { side.classList.remove('is-open'); body.classList.remove('side-open'); };
    $$('[data-side-open]').forEach(function (b) { b.addEventListener('click', openSide); });
    $$('[data-side-close]', side).forEach(function (b) { b.addEventListener('click', closeSide); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && side.classList.contains('is-open')) closeSide(); });
    apply();
  }

  // ── Tìm mùi hợp với bạn ──
  var ff = $('[data-finder]');
  if (ff) {
    var fd = JSON.parse(ff.getAttribute('data-d')), fn = JSON.parse(ff.getAttribute('data-names')), fl = JSON.parse(ff.getAttribute('data-l'));
    var fout = $('[data-finder-out]', ff), fmsg = $('[data-finder-msg]', ff);
    var score = function (p, want) {
      var s = 0, why = [];
      if (want.fam.indexOf(p.f) >= 0) { s += 3; why.push(fn.f[p.f]); }
      if (want.wear && p.w.indexOf(want.wear) >= 0) { s += 2; why.push(fn.w[want.wear]); }
      var d = Math.abs(p.st - want.st); s += Math.max(0, 2 - d); if (!d) why.push(fn.st[p.st]);
      if (!want.season || p.s.indexOf(want.season) >= 0) { s += 1; if (want.season) why.push(fn.s[want.season]); }
      return { p: p, s: s, pct: Math.round(s / 8 * 100), why: why };
    };
    var runFinder = function () {
      var fam = $$('input[name="fam"]:checked', ff).map(function (x) { return x.value; });
      // Tối đa 2 nhóm: khóa các ô còn lại khi đã chọn 2.
      $$('input[name="fam"]', ff).forEach(function (x) { x.disabled = !x.checked && fam.length >= 2; });
      if (!fam.length) { fout.innerHTML = ''; fmsg.hidden = false; fmsg.textContent = fl.pick; return []; }
      var w = $('input[name="wear"]:checked', ff), st = $('input[name="st"]:checked', ff), se = $('input[name="season"]:checked', ff);
      var want = { fam: fam, wear: w ? w.value : '', st: ['light', 'moderate', 'strong'].indexOf(st ? st.value : 'moderate'), season: se ? se.value : '' };
      var top = fd.map(function (p) { return score(p, want); }).sort(function (a, b) { return b.s - a.s || a.p.n.localeCompare(b.p.n); }).slice(0, 3);
      fmsg.hidden = true;
      fout.innerHTML = top.map(function (r) {
        return '<li><a href="' + esc(r.p.h) + '"><img src="' + esc(r.p.i) + '" alt="" width="96" height="120"><span><b>' + esc(r.p.n) + '</b><small>' + esc(r.why.join(' · ')) + '</small><em>' + esc(r.p.p) + '</em></span><strong>' + esc(fl.match.replace('{n}', r.pct)) + '</strong></a></li>';
      }).join('');
      return top;
    };
    ff.addEventListener('change', runFinder);
    runFinder();
    ff.kpFinder = runFinder;
  }

  // ── Chai dùng được bao lâu ──
  var wf = $('[data-wearcalc]');
  if (wf) {
    var wd = JSON.parse(wf.getAttribute('data-d')), wl = JSON.parse(wf.getAttribute('data-l'));
    var sizeSel = $('[data-wear-size]', wf);
    var fillSizes = function () {
      var p = wd.filter(function (x) { return x.id === wf.elements.scent.value; })[0] || wd[0];
      var keep = sizeSel.value;
      sizeSel.innerHTML = p.v.map(function (v) { return '<option value="' + v.ml + '" data-p="' + v.p + '"' + (String(v.ml) === keep ? ' selected' : '') + '>' + esc(v.l) + ' · ' + esc(money(v.p)) + '</option>'; }).join('');
      if (!keep) { var big = p.v.filter(function (v) { return v.ml >= 30; })[0]; if (big) sizeSel.value = String(big.ml); }
    };
    var calcWear = function () {
      var o = sizeSel.options[sizeSel.selectedIndex];
      var ml = +sizeSel.value, price = +o.getAttribute('data-p'), sprays = +wf.elements.sprays.value, days = +wf.elements.days.value;
      $('[data-out="sprays"]', wf).textContent = sprays; $('[data-out="days"]', wf).textContent = days;
      var wears = Math.floor(ml / (sprays * SPRAY));
      var weeks = wears / days;
      var months = weeks * 7 / 30.44;
      var per = round2(price / Math.max(1, wears));
      $('[data-wear-big]', wf).textContent = months >= 1.5 ? wl.months.replace('{n}', Math.round(months)) : wl.weeks.replace('{n}', Math.max(1, Math.round(weeks)));
      $('[data-wear-sub]', wf).textContent = wl.wears.replace('{n}', wears) + ' · ' + wl.per.replace('{price}', money(per));
      return { wears: wears, months: round2(months), per: per };
    };
    wf.addEventListener('change', function (e) { if (e.target.name === 'scent') fillSizes(); calcWear(); });
    wf.addEventListener('input', calcWear);
    fillSizes(); calcWear();
    wf.kpWear = calcWear;
  }

  // ── Ảnh trang sản phẩm ──
  var gal = $('[data-gallery]');
  if (gal) {
    var track = gal.querySelector('.g-track'), dots = $$('.g-dots i', gal);
    var links = $$('[data-zoom]', track);
    var t0;
    track.addEventListener('scroll', function () {
      clearTimeout(t0);
      t0 = setTimeout(function () { var i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth)); dots.forEach(function (d, k) { d.classList.toggle('on', k === i); }); }, 60);
    });
    var lb = $('[data-lightbox]', gal);
    if (lb && lb.showModal) {
      var img = $('[data-lb-img]', lb), at = 0;
      var open = function (i) { at = (i + links.length) % links.length; img.src = links[at].getAttribute('href'); };
      track.addEventListener('click', function (e) { var a = e.target.closest('[data-zoom]'); if (!a) return; e.preventDefault(); open(+a.getAttribute('data-zoom')); lb.showModal(); });
      $$('[data-lb-step]', lb).forEach(function (b) { b.addEventListener('click', function () { open(at + +b.getAttribute('data-lb-step')); }); });
      $('[data-lb-close]', lb).addEventListener('click', function () { lb.close(); });
      lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
    }
  }

  // ── Giỏ hàng ──
  var dlg = $('[data-bag]');
  var items = load('-bag', []);
  if (!Array.isArray(items)) items = [];
  var list = $('[data-bag-list]', dlg), bagBody = $('[data-bag-body]', dlg), emptyMsg = $('[data-bag-empty]', dlg);
  var fee = +dlg.getAttribute('data-fee') || 0, free = dlg.getAttribute('data-free') === '' ? null : +dlg.getAttribute('data-free');
  var bundle = dlg.getAttribute('data-bundle') ? JSON.parse(dlg.getAttribute('data-bundle')) : null;
  // Giảm khi giỏ có từ bundle.min chai lớn: trừ off% trên tiền các chai lớn (không trừ khắc tên, gói quà).
  var totals = function () {
    var sub = items.reduce(function (s, x) { return s + x.price * x.qty; }, 0);
    var fullQty = items.reduce(function (s, x) { return s + (x.full ? x.qty : 0); }, 0);
    var fullSum = items.reduce(function (s, x) { return s + (x.full ? (x.base || x.price) * x.qty : 0); }, 0);
    var off = bundle && fullQty >= bundle.min ? round2(fullSum * bundle.off / 100) : 0;
    var after = round2(sub - off);
    var ship = !items.length ? 0 : free != null && after >= free ? 0 : fee;
    return { sub: round2(sub), off: off, ship: ship, total: round2(after + ship), qty: items.reduce(function (s, x) { return s + x.qty; }, 0), fullQty: fullQty };
  };
  var paint = function () {
    var tt = totals();
    $$('[data-bag-count]').forEach(function (b) { b.textContent = tt.qty; b.hidden = !tt.qty; });
    emptyMsg.hidden = items.length > 0; bagBody.hidden = !items.length;
    list.innerHTML = items.map(function (x, i) {
      return '<li><a href="' + esc(x.href || '#') + '"><img src="' + esc(x.img) + '" alt="" width="72" height="72"></a><div class="bi"><a href="' + esc(x.href || '#') + '"><b>' + esc(x.name) + '</b></a>'
        + '<small>' + esc(x.size || '') + '</small><span>' + esc(money(x.price)) + '</span></div>'
        + '<div class="bq"><button type="button" data-i="' + i + '" data-d="-1" aria-label="−">−</button><b>' + x.qty + '</b><button type="button" data-i="' + i + '" data-d="1" aria-label="+">+</button></div>'
        + '<button type="button" class="bx" data-rm="' + i + '" aria-label="' + esc(list.getAttribute('data-remove')) + '">✕</button></li>';
    }).join('');
    $('[data-s-sub]', dlg).textContent = money(tt.sub);
    var offRow = $('[data-s-off-row]', dlg);
    if (offRow) { offRow.hidden = !tt.off; $('[data-s-off]', dlg).textContent = '−' + money(tt.off); }
    var bm = $('[data-bundle-msg]', dlg);
    if (bm && bundle) bm.textContent = tt.fullQty >= bundle.min ? dlg.getAttribute('data-bundle-ok').replace('{off}', bundle.off) : dlg.getAttribute('data-bundle-tpl').replace('{n}', bundle.min - tt.fullQty).replace('{off}', bundle.off);
    var shipEl = $('[data-s-ship]', dlg);
    shipEl.textContent = tt.ship ? money(tt.ship) : shipEl.getAttribute('data-free-label');
    $('[data-s-total]', dlg).textContent = money(tt.total);
    var fb = $('[data-freebar]', dlg);
    if (free != null && fee) {
      fb.hidden = false;
      var left = free - (tt.sub - tt.off);
      $('[data-freebar-text]', fb).textContent = left > 0 ? dlg.getAttribute('data-free-tpl').replace('{n}', money(round2(left))) : dlg.getAttribute('data-free-ok');
      $('[data-freebar-fill]', fb).style.width = Math.min(100, Math.round((tt.sub - tt.off) / free * 100)) + '%';
    }
    return tt;
  };
  var store = function () { save('-bag', items); paint(); };
  var addItem = function (it) {
    var ex = items.filter(function (x) { return x.key === it.key; })[0];
    if (ex) ex.qty = Math.min(20, ex.qty + it.qty); else items.push(it);
    store();
  };
  list.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    if (b.hasAttribute('data-rm')) items.splice(+b.getAttribute('data-rm'), 1);
    else { var x = items[+b.getAttribute('data-i')]; x.qty = Math.max(1, Math.min(50, x.qty + +b.getAttribute('data-d'))); }
    store();
  });
  var openBag = function () { paint(); if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', ''); };
  document.addEventListener('click', function (e) { if (e.target.closest('[data-bag-open]')) { e.preventDefault(); openBag(); } });
  $('[data-bag-close]', dlg).addEventListener('click', function () { dlg.close(); });
  dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  window.addEventListener('storage', function (e) { if (e.key === STORE + '-bag') { items = load('-bag', []); paint(); } });
  dlg.kpTotals = paint;
  paint();

  // ── Bộ thử tự chọn ──
  var disc = $('[data-disc]');
  if (disc) {
    var need = +disc.getAttribute('data-n');
    var dn = $('[data-disc-n]', disc), dmsg = $('[data-disc-msg]', disc), dadd = $('[data-disc-add]', disc);
    var dsync = function () {
      var picked = $$('input:checked', disc);
      $$('input[type="checkbox"]', disc).forEach(function (x) { x.disabled = !x.checked && picked.length >= need; });
      dn.textContent = picked.length;
      dmsg.textContent = picked.length >= need ? disc.getAttribute('data-full') : disc.getAttribute('data-left').replace('{n}', need - picked.length);
      dadd.disabled = picked.length !== need;
      return picked;
    };
    disc.addEventListener('change', dsync);
    dadd.addEventListener('click', function () {
      var names = dsync().map(function (x) { return x.value; });
      if (names.length !== need) return;
      addItem({ key: 'set|' + names.join('|'), id: 'discovery', name: disc.getAttribute('data-name'), price: +disc.getAttribute('data-price'), img: disc.getAttribute('data-img'), href: location.pathname + '#discovery', size: names.join(', '), qty: 1 });
      $$('input:checked', disc).forEach(function (x) { x.checked = false; });
      dsync();
      $('[data-disc-added]', disc).hidden = false;
    });
    dsync();
  }

  // ── Trang chai: dung tích (giá), khắc tên (chai lớn), gói quà, số lượng, thêm vào giỏ ──
  var pdp = $('[data-product]');
  if (pdp) {
    var totalEl = $('[data-pdp-total]', pdp);
    var engr = +pdp.getAttribute('data-engrave') || 0, wrapP = +pdp.getAttribute('data-wrap') || 0, minMl = +pdp.getAttribute('data-min-ml') || 30;
    var picked = function () { return pdp.querySelector('input[name="size"]:checked'); };
    var on = function (n) { var x = pdp.querySelector('input[name="' + n + '"]'); return !!(x && x.checked && !x.disabled); };
    var unit = function () {
      var s = picked(), base = s ? +s.getAttribute('data-price') : 0;
      return { base: base, price: round2(base + (on('engrave') ? engr : 0) + (on('wrap') ? wrapP : 0)) };
    };
    var lastsEl = $('[data-lasts-out]', pdp);
    var sync = function () {
      var s = picked(), ml = s ? +s.getAttribute('data-ml') : 0;
      var eb = pdp.querySelector('input[name="engrave"]');
      if (eb) {
        eb.disabled = ml < minMl;
        $('[data-engrave-note]', pdp).hidden = ml >= minMl;
        $('[data-engrave-field]', pdp).hidden = !(eb.checked && !eb.disabled);
      }
      totalEl.textContent = money(unit().price);
      if (lastsEl) {
        // Ước tính: 3 lần xịt mỗi ngày.
        var days = Math.floor(ml / (3 * SPRAY));
        lastsEl.hidden = ml < 5;
        lastsEl.querySelector('span').textContent = pdp.getAttribute('data-lasts').replace('{n}', Math.max(1, Math.round(days / 30.44)));
      }
    };
    pdp.addEventListener('change', sync);
    var q = $('[data-qty] input', pdp);
    $$('[data-qty] button', pdp).forEach(function (b) { b.addEventListener('click', function () { q.value = Math.max(1, Math.min(10, (+q.value || 1) + +b.getAttribute('data-d'))); }); });
    $('[data-add-bag]', pdp).addEventListener('click', function () {
      var s = picked(), u = unit(), ml = s ? +s.getAttribute('data-ml') : 0;
      var txt = on('engrave') ? (pdp.querySelector('input[name="engraveText"]').value || '').trim().slice(0, 30) : '';
      var extras = [s ? s.value : '', on('engrave') ? '✎ ' + (txt || '—') : '', on('wrap') ? '🎁' : ''].filter(Boolean).join(' · ');
      addItem({ key: pdp.getAttribute('data-id') + '|' + (s ? s.value : '') + '|' + txt + '|' + on('wrap'), id: pdp.getAttribute('data-id'), name: pdp.getAttribute('data-name'), price: u.price, base: u.base, full: ml >= minMl, img: pdp.getAttribute('data-img'), href: pdp.getAttribute('data-href'), size: extras, qty: Math.max(1, Math.min(10, +q.value || 1)) });
      $('[data-added]', pdp).hidden = false;
    });
    sync();
  }

  // ── Đặt lịch tư vấn: giờ trống theo giờ mở cửa của ngày đã chọn ──
  var ef = $('[data-exam]');
  if (ef) {
    var tz = body.getAttribute('data-tz') || 'America/Denver';
    var now = function () { var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; }); return { day: p.year + '-' + p.month + '-' + p.day, min: +p.hour * 60 + +p.minute }; };
    var hhmm = function (n) { return ('0' + Math.floor(n / 60)).slice(-2) + ':' + ('0' + (n % 60)).slice(-2); };
    var addDay = function (d, n) { var x = new Date(d + 'T00:00:00Z'); x.setUTCDate(x.getUTCDate() + n); return x.toISOString().slice(0, 10); };
    var hours = JSON.parse(ef.getAttribute('data-hours') || '[]'), step = +ef.getAttribute('data-step') || 30, lead = +ef.getAttribute('data-lead') || 60, len = +ef.getAttribute('data-len') || 30;
    var dEl = $('[data-date]', ef), tEl = $('[data-time]', ef), tNote = $('[data-time-note]', ef);
    var today = now().day;
    dEl.min = today; dEl.max = addDay(today, 60);
    var slots = function () {
      var wday = new Date(dEl.value + 'T00:00:00Z').getUTCDay(), arr = [];
      var spans = hours.filter(function (h) { return h.d.indexOf(wday) >= 0; });
      spans.forEach(function (h) { for (var m = h.o; m + len <= h.c; m += step) if (!(dEl.value === today && m < now().min + lead)) arr.push(hhmm(m)); });
      tEl.innerHTML = arr.map(function (x) { return '<option>' + x + '</option>'; }).join('');
      tNote.hidden = arr.length > 0;
      tNote.textContent = spans.length ? tNote.getAttribute('data-none') : tNote.getAttribute('data-closed');
      return arr.length;
    };
    dEl.value = today;
    for (var k2 = 0; k2 < 8 && !slots(); k2++) dEl.value = addDay(today, k2 + 1);
    dEl.addEventListener('change', function () { if (!dEl.value || dEl.value < today) dEl.value = today; slots(); });
    var eErr = $('[data-err]', ef), eChannel = null;
    $$('button[data-channel]', ef).forEach(function (b) { b.addEventListener('click', function () { eChannel = b; }); });
    var eOrder = function () {
      var d = new FormData(ef), get = function (k) { return (d.get(k) || '').toString().trim(); };
      return { name: get('name'), phone: get('phone'), product: get('need'), date: get('date') + ' ' + get('time'), note: get('note'), page: location.href.split('#')[0], market: ef.getAttribute('data-market'), website: get('website') };
    };
    var eText = function (o) { return ef.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
    var eValid = function () {
      var ok = true;
      ['name', 'phone', 'time'].forEach(function (k) {
        var el = ef.querySelector('[name="' + k + '"]'), v = (el.value || '').trim();
        var bad = k === 'phone' ? v.replace(/\D/g, '').length < 8 : !v;
        el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
      });
      eErr.hidden = ok;
      if (!ok) ef.querySelector('[aria-invalid="true"]').focus();
      return ok;
    };
    var egform = ef.getAttribute('data-gform'), egmap = egform ? JSON.parse(ef.getAttribute('data-gmap')) : null, et0 = Date.now();
    ef.addEventListener('submit', function (e) {
      e.preventDefault();
      var o = eOrder();
      if (o.website || Date.now() - et0 < 2500) return;
      if (!eChannel && !eValid()) return;
      var msg = eText(o), box = $('[data-done]', ef);
      var done = function () { $('.order-fields', ef).hidden = true; box.hidden = false; box.focus(); $$('button[data-channel]', box).forEach(function (x) { x.setAttribute('data-msg', msg); }); };
      if (!eChannel) {
        if (!egform) { done(); return; }
        var data = new URLSearchParams();
        Object.keys(egmap).forEach(function (k) { data.append(egmap[k], o[k] || ''); });
        fetch(egform, { method: 'POST', mode: 'no-cors', body: data }).then(done, done);
        return;
      }
      var b = eChannel; eChannel = null;
      send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', ef), o.product);
    });
    var eEdit = $('[data-edit]', ef);
    if (eEdit) eEdit.addEventListener('click', function () { $('[data-done]', ef).hidden = true; $('.order-fields', ef).hidden = false; });
  }

  // ── Đặt hàng ──
  var form = $('[data-checkout]');
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var tt = totals();
    return {
      intent: get('intent'), name: get('name'), phone: get('phone'), address: get('address'), note: get('note'),
      product: items.map(function (x) { return x.qty + ' × ' + x.name + (x.size ? ' (' + x.size + ')' : ''); }).join('; '),
      qty: String(tt.qty), price: money(tt.total) + ' (' + money(tt.sub) + (tt.off ? ' − ' + money(tt.off) : '') + (tt.ship ? ' + ' + money(tt.ship) : '') + ')',
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function (o) {
    var ok = true;
    ['name', 'phone'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]');
      var bad = k === 'phone' ? o.phone.replace(/\D/g, '').length < 8 : !o.name;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false;
    });
    err.hidden = ok;
    if (!ok) form.querySelector('[aria-invalid="true"]').focus();
    return ok;
  };
  var gform = form.getAttribute('data-gform');
  var gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null;
  var t0f = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = order();
    if (o.website || Date.now() - t0f < 2500) return;
    if (!channel && !valid(o)) return;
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
      Object.keys(gmap).forEach(function (k) { data.append(gmap[k], k === 'note' && o.intent ? o.intent + (o.note ? ' · ' + o.note : '') : (o[k] || '')); });
      var btn = $('[data-submit]', form);
      btn.disabled = true;
      fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(function () { done(); items = []; store(); }, function () {
        btn.disabled = false;
        var f = box.querySelector('button[data-channel]');
        if (f) send(f.getAttribute('data-channel'), f.getAttribute('data-href'), msg, $('.form-msg', form), o.product);
      });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.product);
  });
  $('[data-edit]', form).addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
