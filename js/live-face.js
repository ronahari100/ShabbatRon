/* ===== שעון חי: רקע מוכן + ספרות + פרשה וזמני שבת (תל אביב) =====
   כל תמונת שעון שיש לה שכבות ב-images/faces/live מצוירת מחדש עם השעה הנוכחית, בכל דקה.
   הפרשה: האירוע הקרוב שתאריכו היום או אחריו. הזמנים: של השבת הקרובה (בשבת עצמה, של היום).
   כך הכול עובר לשבוע הבא ב-00:00 של מוצאי שבת. בלי JavaScript נשארות התמונות הקבועות. */
window.LiveFace = (() => {
  const me = document.currentScript && document.currentScript.src;
  const v = me && new URL(me).searchParams.get('v');
  const base = 'images/faces/live/';
  const url = f => base + f + (v ? '?v=' + v : '');
  const api = {clock: () => new Date()};
  const nodes = new Set();
  const images = {};
  let data = null, week = null;

  const loadImg = f => images[f] || (images[f] = new Promise((done, fail) => {
    const i = new Image();
    i.onload = () => done(i);
    i.onerror = () => { delete images[f]; fail(new Error(f)); };  /* הלחיצה הבאה תנסה שוב */
    i.src = url(f);
  }));
  const ready = Promise.all([
    fetch(url('faces.json')).then(r => r.json()),
    fetch(url('week.json')).then(r => r.json())
  ]).then(([f, w]) => { data = f; week = w; });

  const nameOf = src => (src.match(/images\/faces\/([a-z0-9-]+)\.webp/) || [])[1];
  const iso = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

  function values(now){
    const hh = String(now.getHours()).padStart(2, '0'), mm = String(now.getMinutes()).padStart(2, '0');
    const today = iso(now);
    const sat = new Date(now.getFullYear(), now.getMonth(), now.getDate() + (6 - now.getDay()));
    const ev = week.events.find(e => e[0] >= today);
    /* כמו בשעון: הרשומה הקרובה ביותר לשבת (חלק מהרשומות לפי יום שישי) */
    const day = s => Date.UTC(+s.slice(0, 4), +s.slice(5, 7) - 1, +s.slice(8, 10)) / 864e5;
    const target = day(iso(sat));
    let t = week.times.reduce((b, e) => Math.abs(day(e[0]) - target) < Math.abs(day((b || e)[0]) - target) ? e : (b || e), null);
    if (t && Math.abs(day(t[0]) - target) > 3) t = null;
    return {hh, mm, time: `${hh}:${mm}`, date: String(now.getDate()), parasha: ev ? ev[1] : '', times: t ? `${t[1]} | ${t[2]}` : ''};
  }

  const scratch = document.createElement('canvas');
  function digits(ctx, op, str, sprite, img){
    const w = [...str].reduce((s, c) => s + sprite.adv[c], 0), h = sprite.h;
    scratch.width = w; scratch.height = h;
    const s = scratch.getContext('2d');
    let x = 0;
    for (const c of str) { s.drawImage(img, c * sprite.cw, 0, sprite.cw, h, x - sprite.pad, 0, sprite.cw, h); x += sprite.adv[c]; }
    ctx.drawImage(scratch, Math.round(op.a === 'left' ? op.x : op.x - w / 2), Math.round(op.y - h / 2));
  }

  async function paint(name, now){
    const face = data.faces[name];
    const used = [...new Set(face.ops.filter(o => o.k === 'd').map(o => o.s))];
    const [bg, ...strips] = await Promise.all([loadImg(face.bg), ...used.map(s => loadImg(data.sprites[s].img))]);
    if (document.fonts) await Promise.all([...new Set(face.ops.filter(o => o.k === 't').map(o => o.f))].map(f => document.fonts.load(f, 'אב12').catch(() => {})));
    const val = values(now);
    const cv = document.createElement('canvas');
    cv.width = cv.height = face.size;
    const ctx = cv.getContext('2d');
    ctx.drawImage(bg, 0, 0);
    ctx.lineCap = 'round';
    for (const op of face.ops) {
      ctx.strokeStyle = ctx.fillStyle = op.c || '#000';
      ctx.lineWidth = op.lw || 1;
      if (op.k === 'd') digits(ctx, op, val[op.v], data.sprites[op.s], strips[used.indexOf(op.s)]);
      else if (op.k === 't') {
        const str = op.v ? val[op.v] : op.s;
        if (!str) continue;
        ctx.font = op.f; ctx.textAlign = op.a; ctx.textBaseline = 'alphabetic';
        ctx.direction = /[֐-׿]/.test(str) ? 'rtl' : 'ltr';
        ctx.fillText(str, op.x, op.y);
      } else if (op.k === 'h') {
        const h = now.getHours(), m = now.getMinutes();
        const a = op.w === 'h' ? ((h % 12) * 60 + m) / 720 * 2 * Math.PI - Math.PI / 2 : m / 60 * 2 * Math.PI - Math.PI / 2;
        ctx.beginPath(); ctx.moveTo(op.x, op.y);
        ctx.lineTo(Math.trunc(op.x + op.len * Math.cos(a)), Math.trunc(op.y + op.len * Math.sin(a))); ctx.stroke();
      } else if (op.k === 'l') { ctx.beginPath(); ctx.moveTo(op.x1, op.y1); ctx.lineTo(op.x2, op.y2); ctx.stroke(); }
      else if (op.k === 'c') { ctx.beginPath(); ctx.arc(op.x, op.y, op.r, 0, 7); ctx.stroke(); }
      else if (op.k === 'o') { ctx.beginPath(); ctx.arc(op.x, op.y, op.r, 0, 7); ctx.fill(); }
    }
    return cv.toDataURL('image/webp', .92);
  }

  async function draw(node){
    const want = node.dataset.face, name = nameOf(want);
    if (!data || !data.faces[name]) return;
    const now = api.clock();
    try {
      const src = await paint(name, now);
      if (node.dataset.face === want) node.src = src;
    } catch (e) { /* נשארת התמונה הקבועה */ }
  }

  /* מחליף תמונה של שעון; אם יש לה שכבות, היא תצויר עם השעה הנוכחית */
  api.set = (node, src) => {
    if (node.dataset.face === src) return;
    node.dataset.face = src;
    nodes.add(node);
    if (!data || !data.faces[nameOf(src)]) node.src = src;
    draw(node);
  };
  api.refresh = () => nodes.forEach(draw);
  /* מוריד מראש את התמונות, כדי שהחלפת צבע תהיה מיידית */
  api.preload = names => ready.then(() => names.forEach(n => {
    const f = data.faces[n];
    if (f) [f.bg, ...f.ops.filter(o => o.k === 'd').map(o => data.sprites[o.s].img)].forEach(x => loadImg(x).catch(() => {}));
  })).catch(() => {});
  api.values = now => week && values(now);

  ready.then(() => {
    nodes.forEach(draw);
    document.querySelectorAll('img.screen').forEach(n => { if (!n.dataset.face) api.set(n, n.getAttribute('src')); });
    const tick = () => { api.refresh(); setTimeout(tick, 60000 - Date.now() % 60000 + 50); };
    setTimeout(tick, 60000 - Date.now() % 60000 + 50);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) api.refresh(); });
  }).catch(() => {});
  return api;
})();
