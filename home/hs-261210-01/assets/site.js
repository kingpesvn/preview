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

// Mẫu Thợ khóa: lọc dịch vụ (ở đâu, loại việc, cách tính giá, 24/7, tìm không dấu, sắp xếp giá), ô số lượng (ổ khóa, chìa) + lựa chọn trên thẻ,
// "Thêm vào báo giá" → danh sách lưu trong localStorage. Ô "thợ tới trong bao lâu" ở đầu trang: thời gian tới + phí đi lại theo khu vực, khung giờ hiện tại
// (theo múi giờ của tiệm) và phụ phí. Báo giá: dịch vụ + phí đi lại + phụ phí khung giờ (bây giờ hoặc giờ hẹn; Chủ nhật / ngày lễ lấy mức cao hơn) = tổng.
// "Đổi lõi hay thay khóa?": 3 câu → gợi ý + giá theo số cửa, thêm vào báo giá. Form bắt buộc xác nhận giấy tờ. Không có JavaScript thì trang vẫn đủ nội dung.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/Chicago';
  var holidays = (body.getAttribute('data-holidays') || '').split(' ').filter(Boolean);
  var fold = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); };
  var form = $('[data-book-form]');
  var cur = form ? form.getAttribute('data-currency') : 'USD';
  var fmt = new Intl.NumberFormat((form && form.getAttribute('data-lang')) || 'en', { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (n) { return fmt.format(Math.round(n * 100) / 100); };
  var dataEl = $('#kp-items');
  var ITEMS = dataEl ? JSON.parse(dataEl.textContent) : [];
  var bandsEl = $('#kp-bands');
  var BANDS = bandsEl ? JSON.parse(bandsEl.textContent) : [];
  var find = function (id) { return ITEMS.filter(function (x) { return x.id === id; })[0]; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ── Khung giờ: phút trong ngày, thứ, ngày ISO theo múi giờ của tiệm ──
  var nowParts = function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23', weekday: 'short' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { iso: p.year + '-' + p.month + '-' + p.day, min: (+p.hour % 24) * 60 + +p.minute, sun: p.weekday === 'Sun' };
  };
  var toMin = function (s) { var m = /^(\d{1,2}):(\d{2})/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : null; };
  var inRange = function (b, min) {
    var f = toMin(b.from), t = toMin(b.to);
    if (f == null || t == null) return false;
    return f <= t ? min >= f && min < t : min >= f || min < t;
  };
  /** Khung giờ áp dụng: theo giờ; Chủ nhật hoặc ngày lễ thì lấy mức cao hơn giữa khung giờ và "weekend". */
  var bandAt = function (iso, min, sun) {
    var timeBand = BANDS.filter(function (b) { return b.id !== 'weekend' && inRange(b, min); })[0] || BANDS.filter(function (b) { return b.id === 'day'; })[0];
    var wk = BANDS.filter(function (b) { return b.id === 'weekend'; })[0];
    if (wk && (sun || holidays.indexOf(iso) >= 0) && (!timeBand || wk.p > timeBand.p)) return wk;
    return timeBand || { label: '', p: 0 };
  };
  var bandNow = function () { var n = nowParts(); return bandAt(n.iso, n.min, n.sun); };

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

  // ── Báo giá (lưu trong trình duyệt) ──
  var KEY = body.getAttribute('data-store') || 'kp-lock';
  var quote = [];
  try { quote = JSON.parse(localStorage.getItem(KEY) || '[]').filter(function (x) { return find(x.id); }); } catch (e) { quote = []; }
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(quote)); } catch (e) { /* trình duyệt chặn lưu */ } };
  var add = function (id, v, q) {
    var it = find(id); if (!it) return;
    q = it.unit === 'job' ? 1 : Math.min(40, Math.max(1, Math.round(+q || 0)));
    var row = quote.filter(function (x) { return x.id === id && x.v === v; })[0];
    if (row) row.q = q; else quote.push({ id: id, v: v, q: q });
    save(); renderQuote();
  };

  // ── Bộ lọc ──
  var grid = $('[data-grid]');
  if (grid) {
    var cards = $$('.card', grid);
    var ff = $('[data-filter-form]');
    var countEl = $('[data-res-count]'), empty = $('[data-empty]'), fcount = $('[data-fcount]'), sortEl = $('[data-sort]');
    var filters = $('[data-filters]');
    if (filters && window.matchMedia('(max-width: 900px)').matches) filters.open = false;
    var apply = function () {
      var d = new FormData(ff);
      var want = { cat: d.getAll('cat'), unit: d.getAll('unit'), where: d.getAll('where') };
      var h24 = d.get('h24'), q = fold(d.get('q')).trim();
      var n = 0;
      cards.forEach(function (c) {
        var ok = (!want.cat.length || want.cat.indexOf(c.getAttribute('data-cat')) >= 0)
          && (!want.unit.length || want.unit.indexOf(c.getAttribute('data-unit')) >= 0)
          && (!want.where.length || want.where.some(function (f) { return (' ' + c.getAttribute('data-where') + ' ').indexOf(' ' + f + ' ') >= 0; }))
          && (!h24 || c.getAttribute('data-h24') === '1')
          && (!q || fold(c.getAttribute('data-name')).indexOf(q) >= 0);
        c.hidden = !ok; if (ok) n++;
      });
      var s = sortEl.value;
      cards.slice().sort(function (a, b) { return s === 'asc' ? a.getAttribute('data-from') - b.getAttribute('data-from') : s === 'desc' ? b.getAttribute('data-from') - a.getAttribute('data-from') : a.getAttribute('data-i') - b.getAttribute('data-i'); })
        .forEach(function (c) { grid.appendChild(c); });
      countEl.textContent = countEl.getAttribute('data-tpl').replace('{n}', n);
      empty.hidden = n > 0;
      var active = want.cat.length + want.unit.length + want.where.length + (h24 ? 1 : 0) + (q ? 1 : 0);
      fcount.hidden = !active; fcount.textContent = active;
    };
    ff.addEventListener('input', apply);
    ff.addEventListener('change', apply);
    ff.addEventListener('reset', function () { setTimeout(apply, 0); });
    sortEl.addEventListener('change', apply);
    // Link ?where=car hoặc ?type=<danh mục> để chia sẻ một nhóm dịch vụ.
    var sp = new URLSearchParams(location.search);
    $$('input[name="cat"]', ff).forEach(function (i) { if (i.value === sp.get('type')) i.checked = true; });
    $$('input[name="where"]', ff).forEach(function (i) { if (i.value === sp.get('where')) i.checked = true; });
    apply();

    $$('.buy-row', grid).forEach(function (row) {
      var id = row.getAttribute('data-item'), it = find(id), qty = $('[data-qty]', row), sel = $('[data-var]', row), out = $('[data-price-out]', row);
      var tpl = out.getAttribute('data-tpl');
      if (sel) sel.addEventListener('change', function () { out.textContent = tpl.replace('{price}', money(it.v[+sel.value].p)); });
      if (qty) {
        $$('[data-step]', row).forEach(function (b) {
          b.addEventListener('click', function () { qty.value = Math.min(40, Math.max(1, (+qty.value || 0) + +b.getAttribute('data-step'))); });
        });
        qty.addEventListener('change', function () { qty.value = Math.min(40, Math.max(1, Math.round(+qty.value || 0))); });
      }
      var btn = $('[data-add]', row), lab = $('[data-add-label]', row), orig = lab.textContent;
      btn.addEventListener('click', function () {
        add(id, sel ? +sel.value : 0, qty ? qty.value : 1);
        lab.textContent = lab.getAttribute('data-added');
        btn.classList.add('is-added');
        setTimeout(function () { lab.textContent = orig; btn.classList.remove('is-added'); }, 1800);
      });
    });
  }

  // ── Ô "thợ tới trong bao lâu" ──
  var zoneQ = $('[data-q-zone]');
  var eta = $('[data-eta]');
  if (eta) {
    var ez = $('[data-eta-zone]', eta), em = $('[data-eta-min]', eta), ef = $('[data-eta-fee]', eta), eb = $('[data-eta-band]', eta);
    var minTpl = em.textContent.replace(ez.options[0].getAttribute('data-eta'), '{n}');
    var calcEta = function () {
      var o = ez.options[ez.selectedIndex];
      em.textContent = minTpl.replace('{n}', o.getAttribute('data-eta'));
      ef.textContent = money(+o.getAttribute('data-fee'));
      var b = bandNow();
      eb.textContent = eb.getAttribute('data-tpl').replace('{band}', b.label).replace('{fee}', b.p ? '+' + money(b.p) : eb.getAttribute('data-free'));
      eb.classList.toggle('is-extra', b.p > 0);
    };
    ez.addEventListener('change', function () { calcEta(); if (zoneQ) { zoneQ.selectedIndex = ez.selectedIndex; renderQuote(); } });
    calcEta();
    setInterval(calcEta, 60000);
  }

  // ── Đổi lõi hay thay khóa? ──
  var adv = $('[data-advisor]');
  if (adv) {
    var recs = JSON.parse(adv.getAttribute('data-recs'));
    var txt = JSON.parse($('[data-adv-text]', adv).textContent);
    var pickRec = function () {
      var d = new FormData(adv), why = d.get('why'), state = d.get('state');
      var k = why === 'upgrade' ? 'smart' : (why === 'breakin' || state === 'broken') ? 'replace' : 'rekey';
      if (!recs[k]) k = Object.keys(recs)[0];
      return k;
    };
    var calcAdv = function () {
      var k = pickRec(), r = recs[k], doors = Math.min(20, Math.max(1, Math.round(+adv.querySelector('[name="doors"]').value || 1)));
      $('[data-adv-kind]', adv).textContent = txt.names[k];
      $('[data-adv-why]', adv).textContent = txt.why[k];
      $('[data-adv-price]', adv).textContent = money(r.p * (r.unit === 'job' ? 1 : doors));
      return { r: r, doors: doors };
    };
    adv.addEventListener('change', calcAdv);
    adv.addEventListener('input', calcAdv);
    calcAdv();
    $('[data-adv-add]', adv).addEventListener('click', function () {
      var x = calcAdv();
      add(x.r.id, 0, x.doors);
      var target = $('#quote'); if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // ── Phần Báo giá ──
  var list = $('[data-q-items]'), qEmpty = $('[data-q-empty]');
  var dateEl = $('[data-date]'), slotEl = $('[data-slot]'), later = $('[data-later]');
  var whenBand = function () {
    var w = document.querySelector('[name="when"]:checked');
    if (!w || w.value === 'now' || !dateEl || !dateEl.value) return bandNow();
    var dt = new Date(dateEl.value + 'T12:00:00Z');
    return bandAt(dateEl.value, toMin(slotEl ? slotEl.value : '') ?? 600, dt.getUTCDay() === 0);
  };
  var totals = function () {
    var sub = 0;
    quote.forEach(function (x) { var it = find(x.id); sub += it.v[x.v].p * x.q; });
    var trip = zoneQ ? +zoneQ.options[zoneQ.selectedIndex].getAttribute('data-fee') || 0 : 0;
    var b = whenBand();
    return { sub: sub, trip: trip, band: b, total: sub + trip + (b.p || 0) };
  };
  var renderQuote = function () {
    if (!list) return;
    list.innerHTML = quote.map(function (x, i) {
      var it = find(x.id), v = it.v[x.v];
      return '<li><div><b>' + esc(it.name) + '</b>' + (it.v.length > 1 ? '<small>' + esc(v.label) + '</small>' : '') + '<small>' + money(v.p) + (it.unit === 'job' ? '' : ' / ' + esc(it.u)) + '</small></div>'
        + (it.unit === 'job' ? '<span></span>' : '<label class="q-qty"><input type="number" inputmode="numeric" min="1" max="40" value="' + x.q + '" data-q-i="' + i + '" aria-label="' + esc(it.u) + '"><span>' + esc(it.u) + '</span></label>')
        + '<b class="q-line">' + money(v.p * x.q) + '</b><button type="button" class="q-x" data-q-del="' + i + '" aria-label="×">✕</button></li>';
    }).join('');
    qEmpty.hidden = quote.length > 0;
    var s = totals();
    $('[data-sum-sub]').textContent = money(s.sub);
    $('[data-sum-trip]').textContent = money(s.trip);
    var lab = $('[data-sum-band-label]');
    if (!lab.getAttribute('data-base')) lab.setAttribute('data-base', lab.textContent);
    lab.textContent = lab.getAttribute('data-base') + (s.band.label ? ' · ' + s.band.label : '');
    $('[data-sum-band]').textContent = (s.band.p ? '+' : '') + money(s.band.p || 0);
    $('[data-sum-total]').textContent = money(s.total);
    var n = quote.length;
    $$('[data-count]').forEach(function (c) { c.hidden = !n; c.textContent = n; });
  };
  if (list) {
    list.addEventListener('change', function (e) {
      var i = e.target.getAttribute('data-q-i'); if (i == null) return;
      quote[+i].q = Math.min(40, Math.max(1, Math.round(+e.target.value || 0))); save(); renderQuote();
    });
    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-q-del]'); if (!b) return;
      quote.splice(+b.getAttribute('data-q-del'), 1); save(); renderQuote();
    });
    if (zoneQ) zoneQ.addEventListener('change', function () { var ez2 = $('[data-eta-zone]'); if (ez2) { ez2.selectedIndex = zoneQ.selectedIndex; ez2.dispatchEvent(new Event('change')); } renderQuote(); });
    $$('[name="when"]').forEach(function (r) { r.addEventListener('change', function () { if (later) later.hidden = r.value !== 'later' || !r.checked; renderQuote(); }); });
    if (dateEl) {
      var n0 = nowParts();
      dateEl.min = n0.iso;
      var d0 = new Date(n0.iso + 'T12:00:00Z'); d0.setUTCDate(d0.getUTCDate() + 60);
      dateEl.max = d0.toISOString().slice(0, 10);
      var d1 = new Date(n0.iso + 'T12:00:00Z'); d1.setUTCDate(d1.getUTCDate() + 1);
      if (!dateEl.value) dateEl.value = d1.toISOString().slice(0, 10);
      dateEl.addEventListener('change', function () { if (dateEl.value < dateEl.min) dateEl.value = dateEl.min; renderQuote(); });
    }
    if (slotEl) slotEl.addEventListener('change', renderQuote);
    renderQuote();
    setInterval(renderQuote, 60000);
  }

  // ── Album ──
  var albumEl = $('[data-album]');
  if (albumEl) {
    var more = $('[data-album-more]');
    var extra = $$('.is-more', albumEl);
    extra.forEach(function (li) { li.hidden = true; });
    if (more) { more.hidden = false; more.addEventListener('click', function () { extra.forEach(function (li) { li.hidden = false; }); more.hidden = true; }); }
    var lb = $('[data-lightbox]');
    if (lb && lb.showModal) {
      var links = $$('a[data-zoom]', albumEl), img = $('[data-lb-img]', lb), at = 0;
      var open = function (i) { at = (i + links.length) % links.length; img.src = links[at].getAttribute('href'); };
      albumEl.addEventListener('click', function (e) { var a = e.target.closest('a[data-zoom]'); if (!a) return; e.preventDefault(); open(+a.getAttribute('data-zoom')); lb.showModal(); });
      $$('[data-lb-step]', lb).forEach(function (b) { b.addEventListener('click', function () { open(at + +b.getAttribute('data-lb-step')); }); });
      $('[data-lb-close]', lb).addEventListener('click', function () { lb.close(); });
      lb.addEventListener('click', function (e) { if (e.target === lb) lb.close(); });
      lb.addEventListener('keydown', function (e) { if (e.key === 'ArrowRight') open(at + 1); if (e.key === 'ArrowLeft') open(at - 1); });
    }
  }

  // ── Gọi thợ ──
  if (!form) return;
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var w = document.querySelector('[name="when"]:checked');
    var asap = w ? w.parentNode.textContent.trim() : '';
    var s = totals();
    return {
      name: get('name'), phone: get('phone'), address: [get('address'), zoneQ ? zoneQ.options[zoneQ.selectedIndex].textContent.split(' · ')[0] : ''].filter(Boolean).join(', '),
      product: quote.map(function (x) { var it = find(x.id), v = it.v[x.v]; return it.name + (it.v.length > 1 ? ' (' + v.label + ')' : '') + (it.unit === 'job' ? '' : ' ×' + x.q); }).join('; '),
      qty: String(quote.length), version: s.band.label || '',
      size: [get('where'), get('vehicle')].filter(Boolean).join(' · '),
      date: w && w.value === 'later' ? [get('date'), get('slot')].filter(Boolean).join(' ') : asap,
      note: get('note'), price: money(s.total),
      page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website'),
    };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'phone', 'address'].forEach(function (k) {
      var el = form.querySelector('[name="' + k + '"]');
      var v = (el.value || '').trim();
      var bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v;
      el.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) ok = false;
    });
    err.textContent = err.getAttribute('data-req-msg');
    if (!ok) { err.hidden = false; form.querySelector('[aria-invalid="true"]').focus(); return false; }
    var idBox = form.querySelector('[name="id"]');
    if (idBox && !idBox.checked) { err.textContent = err.getAttribute('data-id-msg'); err.hidden = false; idBox.focus(); return false; }
    if (!quote.length) { err.textContent = err.getAttribute('data-empty-msg'); err.hidden = false; return false; }
    err.hidden = true;
    return true;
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
      box.hidden = false;
      box.focus();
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
    var b = channel;
    channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.product);
  });
  var edit = $('[data-edit]', form);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
