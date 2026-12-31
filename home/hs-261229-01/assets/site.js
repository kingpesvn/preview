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

// Mẫu Sửa thiết bị gia dụng: lọc việc sửa (loại máy, bếp / giặt, gas / điện, thường xong ngay lần đầu, tìm theo triệu chứng không dấu, sắp xếp giá),
// ô chọn kiểu máy trên thẻ, "Thêm vào báo giá" → danh sách lưu trong localStorage. Ô "thợ ở khu bạn ngày nào": ngày chạy tuyến của khu vực,
// ngày sớm nhất còn đặt được (giờ chốt nhận lịch trong ngày theo múi giờ của tiệm), phí đi xa. "Sửa hay mua mới?": chi phí mỗi năm dùng còn lại
// so với máy mới + quy tắc 50 % (cùng công thức repairOrReplace trong render.mjs). Báo giá: việc sửa + phí kiểm tra (trừ khi có việc sửa)
// + phí đi xa + phụ phí thứ Bảy = tổng. Form đặt lịch chỉ nhận ngày thợ chạy tuyến khu đó. Không có JavaScript thì trang vẫn đủ nội dung.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var tz = body.getAttribute('data-tz') || 'America/New_York';
  var lang = body.getAttribute('data-lang') || 'en';
  var cutoff = body.getAttribute('data-cutoff') || '';
  var fold = function (s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); };
  var form = $('[data-book-form]');
  var cur = form ? form.getAttribute('data-currency') : 'USD';
  var fmt = new Intl.NumberFormat(lang, { style: 'currency', currency: cur, maximumFractionDigits: /^(VND|JPY|KRW|IDR)$/.test(cur) ? 0 : 2 });
  var money = function (n) { return fmt.format(Math.round(n * 100) / 100); };
  var dataEl = $('#kp-items');
  var ITEMS = dataEl ? JSON.parse(dataEl.textContent) : [];
  var find = function (id) { return ITEMS.filter(function (x) { return x.id === id; })[0]; };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  // ── Ngày giờ theo múi giờ của tiệm ──
  var nowParts = function () {
    var p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return { iso: p.year + '-' + p.month + '-' + p.day, min: (+p.hour % 24) * 60 + +p.minute };
  };
  var toMin = function (s) { var m = /^(\d{1,2}):(\d{2})/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : null; };
  var addDays = function (iso, n) { var d = new Date(iso + 'T12:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  var dow = function (iso) { return new Date(iso + 'T12:00:00Z').getUTCDay(); };
  /** Ngày sớm nhất thợ chạy tuyến khu này: hôm nay chỉ tính khi còn trước giờ chốt. Trả { iso, off } (off = số ngày từ hôm nay) hoặc null. */
  var nextVisit = function (days) {
    if (!days.length) return null;
    var n = nowParts(), c = toMin(cutoff);
    for (var i = 0; i < 21; i++) {
      var iso = addDays(n.iso, i);
      if (days.indexOf(dow(iso)) < 0) continue;
      if (i === 0 && (c == null || n.min >= c)) continue;
      return { iso: iso, off: i };
    }
    return null;
  };
  var dateText = function (iso) { return new Intl.DateTimeFormat(lang, { weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC' }).format(new Date(iso + 'T12:00:00Z')); };
  var shortDays = function (days) { return days.map(function (d) { return new Intl.DateTimeFormat(lang, { weekday: 'short', timeZone: 'UTC' }).format(new Date(Date.UTC(2023, 0, 1 + d, 12))); }).join(' · '); };
  var zoneDays = function (opt) { return (opt.getAttribute('data-days') || '').split(' ').filter(Boolean).map(Number); };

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
  var KEY = body.getAttribute('data-store') || 'kp-appl';
  var quote = [];
  try { quote = JSON.parse(localStorage.getItem(KEY) || '[]').filter(function (x) { var it = find(x.id); return it && it.v[x.v]; }); } catch (e) { quote = []; }
  var save = function () { try { localStorage.setItem(KEY, JSON.stringify(quote)); } catch (e) { /* trình duyệt chặn lưu */ } };
  var add = function (id, v) {
    if (!find(id)) return;
    if (!quote.some(function (x) { return x.id === id && x.v === v; })) quote.push({ id: id, v: v });
    save(); renderQuote();
  };

  // ── Bộ lọc ──
  var grid = $('[data-grid]');
  var ff = $('[data-filter-form]');
  var apply = function () {};
  if (grid && ff) {
    var cards = $$('.card', grid);
    var countEl = $('[data-res-count]'), empty = $('[data-empty]'), fcount = $('[data-fcount]'), sortEl = $('[data-sort]');
    var filters = $('[data-filters]');
    if (filters && window.matchMedia('(max-width: 900px)').matches) filters.open = false;
    apply = function () {
      var d = new FormData(ff);
      var want = { cat: d.getAll('cat'), room: d.getAll('room'), fuel: d.getAll('fuel') };
      var one = d.get('one'), q = fold(d.get('q')).trim();
      var words = q.split(/\s+/).filter(Boolean);
      var n = 0;
      cards.forEach(function (c) {
        var name = fold(c.getAttribute('data-name'));
        var fuel = c.getAttribute('data-fuel');
        var ok = (!want.cat.length || want.cat.indexOf(c.getAttribute('data-cat')) >= 0)
          && (!want.room.length || want.room.indexOf(c.getAttribute('data-room')) >= 0)
          && (!want.fuel.length || fuel === 'any' || want.fuel.indexOf(fuel) >= 0)
          && (!one || c.getAttribute('data-one') === '1')
          && words.every(function (w) { return name.indexOf(w) >= 0; });
        c.hidden = !ok; if (ok) n++;
      });
      var s = sortEl.value;
      cards.slice().sort(function (a, b) { return s === 'asc' ? a.getAttribute('data-from') - b.getAttribute('data-from') : s === 'desc' ? b.getAttribute('data-from') - a.getAttribute('data-from') : a.getAttribute('data-i') - b.getAttribute('data-i'); })
        .forEach(function (c) { grid.appendChild(c); });
      countEl.textContent = countEl.getAttribute('data-tpl').replace('{n}', n);
      empty.hidden = n > 0;
      var active = want.cat.length + want.room.length + want.fuel.length + (one ? 1 : 0) + (q ? 1 : 0);
      fcount.hidden = !active; fcount.textContent = active;
      $$('[data-quick]').forEach(function (a) { a.classList.toggle('is-on', want.cat.length === 1 && want.cat[0] === a.getAttribute('data-quick')); });
    };
    ff.addEventListener('input', apply);
    ff.addEventListener('change', apply);
    ff.addEventListener('reset', function () { setTimeout(apply, 0); });
    sortEl.addEventListener('change', apply);
    var setType = function (id) { $$('input[name="cat"]', ff).forEach(function (i) { i.checked = i.value === id; }); apply(); };
    // Link ?type=<loại máy> để chia sẻ một nhóm việc sửa; ô ảnh loại máy phía trên lọc nhanh.
    var sp = new URLSearchParams(location.search);
    if (sp.get('type')) setType(sp.get('type')); else apply();
    $$('[data-quick]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        var id = a.getAttribute('data-quick');
        setType(a.classList.contains('is-on') ? '' : id);
        grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    $$('.buy-row', grid).forEach(function (row) {
      var id = row.getAttribute('data-item'), it = find(id), sel = $('[data-var]', row), out = $('[data-price-out]', row);
      if (sel) sel.addEventListener('change', function () { out.textContent = money(it.v[+sel.value].p); });
      var btn = $('[data-add]', row), lab = $('[data-add-label]', row), orig = lab.textContent;
      btn.addEventListener('click', function () {
        add(id, sel ? +sel.value : 0);
        lab.textContent = lab.getAttribute('data-added');
        btn.classList.add('is-added');
        setTimeout(function () { lab.textContent = orig; btn.classList.remove('is-added'); }, 1800);
      });
    });
  }

  // ── Ô "thợ ở khu bạn ngày nào" ──
  var zoneQ = $('[data-q-zone]');
  var finder = $('[data-finder]');
  var calcFinder = function () {};
  if (finder) {
    var fz = $('[data-finder-zone]', finder), fd = $('[data-finder-days]', finder), fn = $('[data-finder-next]', finder), fe = $('[data-finder-fee]', finder);
    calcFinder = function () {
      var o = fz.options[fz.selectedIndex], days = zoneDays(o), nv = nextVisit(days);
      fd.textContent = days.length ? shortDays(days) : '—';
      fn.textContent = !nv ? fn.getAttribute('data-none') : nv.off === 0 ? fn.getAttribute('data-today') + ' · ' + dateText(nv.iso) : nv.off === 1 ? fn.getAttribute('data-tomorrow') + ' · ' + dateText(nv.iso) : dateText(nv.iso);
      var fee = +o.getAttribute('data-fee') || 0;
      fe.textContent = fee ? money(fee) : fe.getAttribute('data-free');
    };
    fz.addEventListener('change', function () { calcFinder(); if (zoneQ) { zoneQ.selectedIndex = fz.selectedIndex; zoneQ.dispatchEvent(new Event('change')); } });
    calcFinder();
    setInterval(calcFinder, 60000);
  }

  // ── Sửa hay mua mới? (cùng công thức repairOrReplace trong render.mjs) ──
  var adv = $('[data-advisor]');
  if (adv) {
    var D = JSON.parse(adv.getAttribute('data-d'));
    var txt = JSON.parse($('[data-adv-text]', adv).textContent);
    var out = $('[data-adv-out]', adv);
    var f = function (n) { return adv.querySelector('[name="' + n + '"]'); };
    var rr = function (life, age, repair, price) {
      life = Math.max(1, life || 12); age = Math.max(0, age || 0); repair = Math.max(0, repair || 0); price = Math.max(1, price || 1);
      var left = Math.max(1, life - age), perRepair = repair / left, perNew = price / life, share = repair / price;
      var v = 'repair';
      if (share > 0.5 || perRepair > perNew * 1.1) v = 'replace';
      else if (perRepair > perNew * 0.75 || age >= life) v = 'close';
      return { verdict: v, perRepair: perRepair, perNew: perNew, share: share };
    };
    var calcAdv = function () {
      var d = D[f('type').value] || {};
      var r = rr(d.life, +f('age').value, +f('repair').value, +f('price').value);
      $('[data-adv-kind]', adv).textContent = txt.verdicts[r.verdict];
      $('[data-adv-why]', adv).textContent = txt.why[r.verdict];
      $('[data-adv-pr]', adv).textContent = money(Math.round(r.perRepair));
      $('[data-adv-pn]', adv).textContent = money(Math.round(r.perNew));
      $('[data-adv-sh]', adv).textContent = Math.round(r.share * 100) + '%';
      out.className = 'adv-out adv-out--' + r.verdict;
    };
    f('type').addEventListener('change', function () {
      var d = D[f('type').value] || {};
      f('age').value = Math.round((d.life || 12) / 2);
      if (d.repair) f('repair').value = d.repair;
      if (d.price) f('price').value = d.price;
      calcAdv();
    });
    adv.addEventListener('input', calcAdv);
    calcAdv();
    var go = $('[data-adv-go]', adv);
    if (go && ff) go.addEventListener('click', function () { var id = f('type').value; $$('input[name="cat"]', ff).forEach(function (i) { i.checked = i.value === id; }); apply(); });
  }

  // ── Phần Báo giá ──
  var list = $('[data-q-items]'), qEmpty = $('[data-q-empty]'), sum = $('.sum');
  var dateEl = $('[data-date]'), dateMsg = $('[data-date-msg]');
  var curDays = function () { return zoneQ ? zoneDays(zoneQ.options[zoneQ.selectedIndex]) : [0, 1, 2, 3, 4, 5, 6]; };
  var totals = function () {
    var sub = 0;
    quote.forEach(function (x) { sub += find(x.id).v[x.v].p; });
    var call = sum ? +sum.getAttribute('data-call') || 0 : 0;
    var waived = sum && sum.getAttribute('data-waived') === '1' && sub > 0;
    var trip = zoneQ ? +zoneQ.options[zoneQ.selectedIndex].getAttribute('data-fee') || 0 : 0;
    var sat = sum && dateEl && dateEl.value && dow(dateEl.value) === 6 ? +sum.getAttribute('data-sat') || 0 : 0;
    var callPaid = waived ? 0 : call;
    return { sub: sub, call: call, waived: waived, trip: trip, sat: sat, total: sub + callPaid + trip + sat };
  };
  var checkDate = function () {
    if (!dateEl || !dateMsg) return true;
    var days = curDays(), v = dateEl.value, n = nowParts(), msg = '';
    if (v && v < n.iso) msg = dateMsg.getAttribute('data-past');
    else if (v && days.length && days.indexOf(dow(v)) < 0) msg = dateMsg.getAttribute('data-off').replace('{days}', shortDays(days));
    dateMsg.textContent = msg; dateMsg.hidden = !msg;
    return !msg;
  };
  var setFirstDate = function () {
    if (!dateEl) return;
    var nv = nextVisit(curDays());
    if (nv && (!dateEl.value || !checkDate())) dateEl.value = nv.iso;
    checkDate();
  };
  var renderQuote = function () {
    if (!list) return;
    list.innerHTML = quote.map(function (x, i) {
      var it = find(x.id), v = it.v[x.v];
      return '<li><div><b>' + esc(it.name) + '</b>' + (it.v.length > 1 ? '<small>' + esc(v.label) + '</small>' : '') + '</div><span></span>'
        + '<b class="q-line">' + money(v.p) + '</b><button type="button" class="q-x" data-q-del="' + i + '" aria-label="×">✕</button></li>';
    }).join('');
    qEmpty.hidden = quote.length > 0;
    var s = totals();
    $('[data-sum-sub]').textContent = money(s.sub);
    var cl = $('[data-sum-call-label]'), cv = $('[data-sum-call]');
    if (cl) {
      if (!cl.getAttribute('data-base')) cl.setAttribute('data-base', cl.textContent);
      cl.textContent = s.waived ? cl.getAttribute('data-waived-text') : cl.getAttribute('data-base');
      cv.innerHTML = s.waived ? '<s>' + money(s.call) + '</s> ' + money(0) : money(s.call);
    }
    $('[data-sum-trip]').textContent = money(s.trip);
    var satRow = $('[data-sum-sat-row]'); if (satRow) satRow.hidden = !s.sat;
    $('[data-sum-total]').textContent = money(s.total);
    var n = quote.length;
    $$('[data-count]').forEach(function (c) { c.hidden = !n; c.textContent = n; });
  };
  if (list) {
    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-q-del]'); if (!b) return;
      quote.splice(+b.getAttribute('data-q-del'), 1); save(); renderQuote();
    });
    if (zoneQ) zoneQ.addEventListener('change', function () {
      var fz2 = $('[data-finder-zone]');
      if (fz2 && fz2.selectedIndex !== zoneQ.selectedIndex) { fz2.selectedIndex = zoneQ.selectedIndex; calcFinder(); }
      setFirstDate(); renderQuote();
    });
    if (dateEl) {
      var n0 = nowParts();
      dateEl.min = n0.iso;
      dateEl.max = addDays(n0.iso, 60);
      dateEl.addEventListener('change', function () { checkDate(); renderQuote(); });
    }
    setFirstDate();
    renderQuote();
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

  // ── Đặt lịch ──
  if (!form) return;
  var err = $('[data-err]', form);
  var channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form);
    var get = function (k) { return (d.get(k) || '').toString().trim(); };
    var s = totals();
    var zone = zoneQ ? zoneQ.options[zoneQ.selectedIndex].textContent.split(' · ')[0] : '';
    return {
      name: get('name'), phone: get('phone'), address: get('address'),
      product: quote.map(function (x) { var it = find(x.id), v = it.v[x.v]; return it.name + (it.v.length > 1 ? ' (' + v.label + ')' : ''); }).join('; '),
      qty: String(quote.length), version: [get('brand'), get('model'), get('age') ? get('age') + 'y' : ''].filter(Boolean).join(' · '),
      size: zone, date: [get('date'), get('slot')].filter(Boolean).join(' '),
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
    if (!checkDate()) { err.hidden = true; dateEl.focus(); return false; }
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
