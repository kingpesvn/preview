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

// Mẫu Bowling: ưu đãi hôm nay theo thứ (múi giờ của tiệm); form đặt làn: theo ván (người × ván × giá) hoặc theo giờ (số làn × giờ × giá),
// giá cao điểm theo ngày + giờ đã chọn, thuê giày, ngày nghỉ / quá giờ hôm nay; tiệc sinh nhật (gói + bé thêm, cọc, đặt trước N ngày) đưa vào form;
// giải đấu: còn bao nhiêu ngày tới buổi đầu / đang diễn ra; tính điểm bowling (X, /, -, số). Form gửi Google Form hoặc tin nhắn. Thử: ?today=YYYY-MM-DD&now=HH:MM.
(function () {
  var body = document.body;
  document.documentElement.classList.add('js');
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var lang = body.getAttribute('data-lang') || 'en';
  var cur = body.getAttribute('data-currency');
  var loc = body.getAttribute('data-locale') || lang;
  var money = function (v) { v = Math.round((v || 0) * 100) / 100; return new Intl.NumberFormat(loc, { style: 'currency', currency: cur, maximumFractionDigits: v % 1 ? 2 : 0, minimumFractionDigits: v % 1 ? 2 : 0 }).format(v); };
  var R = JSON.parse(body.getAttribute('data-rates') || '{}');
  var closedDays = JSON.parse(body.getAttribute('data-closed') || '[]');
  var tz = body.getAttribute('data-tz') || 'America/Detroit';
  var qs = new URLSearchParams(location.search);
  var parts = {};
  try { new Intl.DateTimeFormat('en-US', { timeZone: tz, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { parts[x.type] = x.value; }); } catch (e) { var d0 = new Date(); parts = { year: d0.getFullYear(), month: ('0' + (d0.getMonth() + 1)).slice(-2), day: ('0' + d0.getDate()).slice(-2), hour: d0.getHours(), minute: d0.getMinutes() }; }
  var today = /^\d{4}-\d{2}-\d{2}$/.test(qs.get('today') || '') ? qs.get('today') : parts.year + '-' + parts.month + '-' + parts.day;
  var mins = function (s) { var m = /^(\d{1,2}):(\d{2})$/.exec(s || ''); return m ? +m[1] * 60 + +m[2] : null; };
  var nowMin = mins(qs.get('now')) != null ? mins(qs.get('now')) : (+parts.hour || 0) * 60 + (+parts.minute || 0);
  var dow = function (iso) { return new Date(iso + 'T00:00:00Z').getUTCDay(); };
  var addDays = function (iso, n) { var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
  var fDate = function (iso) { return new Intl.DateTimeFormat(loc, { timeZone: 'UTC', weekday: 'short', day: 'numeric', month: 'short' }).format(new Date(iso + 'T00:00:00Z')); };
  var daysBetween = function (a, b) { return Math.round((Date.parse(b + 'T00:00:00Z') - Date.parse(a + 'T00:00:00Z')) / 864e5); };
  var isPeak = function (d, time) { var t = mins(time); if (t == null) return false; return (R.peak || []).some(function (r) { return (r.days || []).indexOf(d) >= 0 && t >= (mins(r.from) || 0) && t < (mins(r.to) == null ? 1440 : mins(r.to)); }); };

  function send(channel, href, text, msg, subject) {
    if (channel === 'whatsapp') href = 'https://wa.me/' + body.getAttribute('data-wa') + '?text=' + encodeURIComponent(text);
    if (channel === 'email') href = 'mailto:' + body.getAttribute('data-email') + '?subject=' + encodeURIComponent(subject || text) + '&body=' + encodeURIComponent(text);
    var open = function () { window.open(href, channel === 'phone' || channel === 'email' ? '_self' : '_blank', 'noopener'); };
    if (channel === 'whatsapp' || channel === 'email') { open(); return; }
    var show = function (s) { if (msg) { msg.textContent = s; msg.hidden = false; } open(); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(function () { show(body.getAttribute('data-copied')); }, function () { show(text); });
    else show(text);
  }

  // ── Ưu đãi hôm nay ──
  var sp = $('[data-special]');
  if (sp) {
    var S = JSON.parse(sp.getAttribute('data-s')), hit = S.filter(function (x) { return x.d.indexOf(dow(today)) >= 0; })[0];
    if (hit) { $('[data-special-name]', sp).textContent = hit.n; $('[data-special-text]', sp).textContent = hit.x; sp.hidden = false; }
  }

  // ── Giải đấu: còn N ngày / đang diễn ra ──
  $$('[data-lg-status]').forEach(function (el) {
    var li = el.closest('[data-start]'), st = li.getAttribute('data-start'), LL = JSON.parse(li.parentNode.getAttribute('data-l') || '{}');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(st)) return;
    var n = daysBetween(today, st);
    el.textContent = (n > 0 ? LL.soon : LL.on).replace('{n}', n);
    li.classList.toggle('is-on', n <= 0);
  });

  // ── Form đặt làn ──
  var form = $('[data-book]'), last = null, party = null, useP = false;
  if (!form) return;
  var BL = JSON.parse(form.getAttribute('data-l'));
  var dateEl = $('[data-date]', form), timeEl = form.querySelector('[name="time"]');
  var gamesBox = $('[data-games]', form), hoursBox = $('[data-hours]', form);
  dateEl.min = today; if (!dateEl.value) dateEl.value = today;
  var quote = function () {
    var mode = (form.querySelector('[name="mode"]:checked') || {}).value || 'game';
    var players = Math.max(1, Math.min(60, Math.round(+form.players.value || 1)));
    var games = +form.games.value || 1, hours = +form.hours.value || 1;
    var shoesEl = form.querySelector('[name="shoes"]'), shoes = shoesEl ? Math.max(0, Math.min(players, Math.round(+shoesEl.value || 0))) : 0;
    var d = dateEl.value || today, peak = isPeak(dow(d), timeEl ? timeEl.value : '');
    var per = mode === 'hour' ? (peak && R.hourPeak ? R.hourPeak : R.hour) : (peak && R.gamePeak ? R.gamePeak : R.game);
    // Số làn = trần(người ÷ tối đa mỗi làn); theo ván: người × ván × giá; theo giờ: làn × giờ × giá.
    var lanes = Math.ceil(players / (R.max || 6));
    var base = Math.round((mode === 'hour' ? lanes * hours * per : players * games * per) * 100) / 100;
    var sh = Math.round(shoes * (R.shoe || 0) * 100) / 100;
    gamesBox.hidden = mode === 'hour'; hoursBox.hidden = mode !== 'hour';
    var lines = [[BL.lanes.replace('{n}', lanes), ''], [mode === 'hour' ? BL.hours.replace('{l}', lanes).replace('{h}', hours).replace('{p}', money(per)) : BL.games.replace('{n}', players).replace('{g}', games).replace('{p}', money(per)), money(base)]];
    if (sh) lines.push([BL.shoes.replace('{n}', shoes), money(sh)]);
    $('[data-lines]', form).innerHTML = '';
    lines.forEach(function (l) { var dv = document.createElement('div'), dt = document.createElement('dt'), dd = document.createElement('dd'); dt.textContent = l[0]; dd.textContent = l[1]; dv.appendChild(dt); dv.appendChild(dd); $('[data-lines]', form).appendChild(dv); });
    var total = Math.round((base + sh) * 100) / 100;
    $('[data-total]', form).textContent = money(total);
    var pk = $('[data-peak]', form); pk.textContent = peak ? BL.peak : BL.off; pk.classList.toggle('on', peak);
    var warn = [];
    if (closedDays.indexOf(dow(d)) >= 0) warn.push(BL.closed);
    else if (d === today && timeEl && mins(timeEl.value) != null && mins(timeEl.value) <= nowMin) warn.push(BL.past);
    var wm = $('[data-when-msg]', form); wm.textContent = warn.join(' '); wm.hidden = !warn.length;
    last = { mode: mode === 'hour' ? BL.hour : BL.game, lanes: lanes, players: players, peak: peak, total: total, text: BL.lanes.replace('{n}', lanes) + ' · ' + (mode === 'hour' ? hours + ' h' : games + ' × ' + players), date: d + (timeEl ? ' ' + timeEl.value : '') };
  };
  form.addEventListener('input', quote); form.addEventListener('change', quote); quote();

  // ── Tiệc sinh nhật ──
  var pt = $('[data-party]');
  if (pt) {
    var PK = JSON.parse(pt.getAttribute('data-p')), PL = JSON.parse(pt.getAttribute('data-l')), dep = +pt.getAttribute('data-dep') || 0, lead = +pt.getAttribute('data-lead') || 0;
    var pd = $('[data-pdate]', pt); pd.min = addDays(today, lead); if (!pd.value) pd.value = addDays(today, Math.max(lead, 7));
    var pRun = function () {
      var id = (pt.querySelector('[name="pkg"]:checked') || {}).value, o = PK.filter(function (x) { return x.id === id; })[0] || PK[0];
      var n = Math.max(1, Math.min(40, Math.round(+pt.querySelector('[name="kids"]').value || 1)));
      var extra = Math.max(0, n - o.kids), total = Math.round((o.p + extra * o.ex) * 100) / 100, dp = Math.round(total * dep) / 100;
      $('[data-p-total]', pt).textContent = money(total);
      var de = $('[data-p-dep]', pt); if (de) de.textContent = money(dp);
      var msg = [];
      if (extra) msg.push(PL.extra.replace('{n}', extra).replace('{price}', money(extra * o.ex)));
      if (pd.value && daysBetween(today, pd.value) < lead) msg.push(PL.lead.replace('{n}', lead));
      $('[data-p-msg]', pt).textContent = msg.join(' ');
      party = { text: o.n + ' · ' + n + ' · ' + (pd.value ? fDate(pd.value) : ''), total: total, dep: dp, n: n, date: pd.value, ok: !(pd.value && daysBetween(today, pd.value) < lead) };
    };
    pt.addEventListener('input', pRun); pt.addEventListener('change', pRun); pRun();
    $('[data-p-use]', pt).addEventListener('click', function () { useP = true; var b = $('[data-party-sum]', form); $('[data-party-text]', form).textContent = party.text + ' · ' + money(party.total) + (party.dep ? ' (' + money(party.dep) + ')' : ''); b.hidden = false; });
  }

  // ── Tính điểm ──
  var sc = $('[data-score]'), lastScore = null;
  var parseRolls = function (s) {
    var out = [], frame = 1, roll = 0, prev = 0, stand = 10, tenth = 0, str = String(s || '').toUpperCase().replace(/[\s,|]+/g, '');
    for (var i = 0; i < str.length; i++) {
      var ch = str[i], n = ch === 'X' ? 10 : ch === '/' ? -1 : ch === '-' ? 0 : /\d/.test(ch) ? +ch : NaN;
      if (isNaN(n)) return null;
      if (frame <= 9) {
        if (ch === 'X') { if (roll) return null; out.push(10); frame++; continue; }
        if (n === -1) { if (!roll) return null; out.push(10 - prev); frame++; roll = 0; continue; }
        if (!roll) { out.push(n); prev = n; roll = 1; continue; }
        if (prev + n > 10) return null;
        out.push(n); frame++; roll = 0; continue;
      }
      if (++tenth > 3) return null;
      if (ch === 'X') { if (stand !== 10) return null; out.push(10); stand = 10; continue; }
      if (n === -1) { if (stand === 10) return null; out.push(stand); stand = 10; continue; }
      if (n > stand) return null;
      out.push(n); stand = stand - n || 10;
    }
    return out;
  };
  // Strike = 10 + 2 lượt sau; spare = 10 + 1 lượt sau; frame chưa đủ lượt thì để trống.
  var scoreOf = function (r) {
    var fr = [], i = 0, sum = 0;
    for (var f = 0; f < 10; f++) {
      if (i >= r.length) { fr.push(null); continue; }
      if (r[i] === 10) { if (r.length < i + 3) { fr.push(null); i += 1; continue; } sum += 10 + r[i + 1] + r[i + 2]; i += 1; }
      else { if (r.length < i + 2) { fr.push(null); i += 2; continue; } var two = r[i] + r[i + 1]; if (two === 10) { if (r.length < i + 3) { fr.push(null); i += 2; continue; } sum += 10 + r[i + 2]; } else sum += two; i += 2; }
      fr.push(sum);
    }
    return fr;
  };
  if (sc) {
    var SL = JSON.parse(sc.getAttribute('data-l')), inp = sc.querySelector('[name="rolls"]');
    var sRun = function () {
      var r = parseRolls(inp.value), w = $('[data-score-warn]', sc);
      if (!r) { w.textContent = SL.bad; w.hidden = false; return; }
      w.hidden = true;
      var fr = scoreOf(r), tot = fr.filter(function (x) { return x != null; }).pop() || 0;
      fr.forEach(function (v, k) { $('[data-fr="' + k + '"]', sc).textContent = v == null ? '·' : v; });
      $('[data-score-total]', sc).textContent = tot + (tot === 300 ? ' · ' + SL.perfect : '');
      lastScore = { frames: fr, total: tot };
    };
    inp.addEventListener('input', sRun); sRun();
  }
  window.kpBowl = { today: today, quote: function () { return last; }, party: function () { return party; }, score: function () { return lastScore; } };

  // ── Gửi form ──
  var err = $('[data-err]', form), channel = null;
  $$('button[data-channel]', form).forEach(function (b) { b.addEventListener('click', function () { channel = b; }); });
  var order = function () {
    var d = new FormData(form), get = function (k) { return (d.get(k) || '').toString().trim(); };
    var p = useP && party ? BL.party + ': ' + party.text : '';
    var g = Math.round(((last ? last.total : 0) + (useP && party ? party.total : 0)) * 100) / 100;
    return { name: get('name'), phone: get('phone'), product: [last ? last.text : '', p].filter(Boolean).join('; '), qty: last ? String(last.players) : '', date: last ? last.date : '', version: last ? last.mode : '', price: g ? money(g) : '', note: get('note'), page: location.href.split('#')[0], market: form.getAttribute('data-market'), website: get('website') };
  };
  var text = function (o) { return form.getAttribute('data-text').replace(/\{(\w+)\}/g, function (_, k) { return o[k] || '…'; }).replace(/\s+/g, ' '); };
  var valid = function () {
    var ok = true;
    ['name', 'phone'].forEach(function (k) { var el = form.querySelector('[name="' + k + '"]'), v = (el.value || '').trim(), bad = k === 'phone' ? v.replace(/\D/g, '').length < 7 : !v; el.setAttribute('aria-invalid', bad ? 'true' : 'false'); if (bad) ok = false; });
    err.hidden = ok; if (!ok) form.querySelector('[aria-invalid="true"]').focus();
    return ok;
  };
  var gform = form.getAttribute('data-gform'), gmap = gform ? JSON.parse(form.getAttribute('data-gmap')) : null, t0 = Date.now();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var o = order();
    if (o.website || Date.now() - t0 < 2500) return;
    if (!channel && !valid()) return;
    var msg = text(o), box = $('[data-done]', form);
    var done = function () { $('.order-fields', form).hidden = true; box.hidden = false; box.focus(); $$('button[data-channel]', box).forEach(function (x) { x.setAttribute('data-msg', msg); }); };
    if (!channel) {
      if (!gform) { done(); return; }
      var data = new URLSearchParams(); Object.keys(gmap).forEach(function (k) { data.append(gmap[k], o[k] || ''); });
      var btn = $('[data-submit]', form); btn.disabled = true;
      fetch(gform, { method: 'POST', mode: 'no-cors', body: data }).then(done, function () { btn.disabled = false; var f3 = box.querySelector('button[data-channel]'); if (f3) send(f3.getAttribute('data-channel'), f3.getAttribute('data-href'), msg, $('.form-msg', form), o.product); });
      return;
    }
    var b = channel; channel = null;
    send(b.getAttribute('data-channel'), b.getAttribute('data-href'), b.getAttribute('data-msg') || msg, $('.form-msg', form), o.product);
  });
  var edit = $('[data-edit]', form);
  if (edit) edit.addEventListener('click', function () { $('[data-done]', form).hidden = true; $('.order-fields', form).hidden = false; });
})();
