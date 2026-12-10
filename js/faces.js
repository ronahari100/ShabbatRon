/* ===== תצוגות השעון (תמונות מוכנות ב-images/faces) ===== */
{
  const FACES = [['classic','קלאסי','Classic',false],['line','שורה: חלול ומלא','Row: outline and solid',true],['stack','שעה מעל דקות','Hour over minutes',true],['diag','אלכסון','Diagonal',true],
    ['white','לבן חלק','Plain white',false],['date','נחושת עם תאריך','Copper with date',false],['brass','נחושת עם ספרות','Copper with numbers',false],['gray','אפור עם ספרות','Gray with numbers',false]]
    .map(([id, name, en, colored]) => ({id, name, en, colored}));
  const MINUTE = [['לבן','#FFFFFF','White'],['כתום','#FF8C1A','Orange'],['אדום','#FF3B30','Red'],['ירוק','#34C759','Green'],['טורקיז','#1ED6D6','Turquoise'],['צהוב','#FFD60A','Yellow'],['סגול','#B066FF','Purple']];
  const state = {face:'line', color:2};  /* אדום */
  let beforeInstinct = null;
  const val = id => el(id).value;

  /* שם הקובץ של התמונה לפי הבחירות */
  function file(screen, mode, face){
    if (mode !== 'locked') return `images/faces/${screen}-${mode}-${page}.webp`;
    if (screen === 'instinct') return `images/faces/instinct-${face.id}-${page}.webp`;
    return `images/faces/${screen}-${face.id}${face.colored ? '-' + state.color : ''}.webp`;
  }
  const show = (node, src) => { if (window.LiveFace) LiveFace.set(node, src); else if (node.getAttribute('src') !== src) node.src = src; };

  const thumbs = FACES.map(f => {
    const b = document.createElement('button');
    b.type = 'button';
    const c = document.createElement('img');
    c.alt = ''; c.width = c.height = 454; c.loading = 'lazy';
    b.append(c, document.createElement('span'));
    b.onclick = () => { state.face = f.id; beforeInstinct = null; draw(); };
    el('thumbs').append(b);
    return {f, b, c};
  });
  const swatches = MINUTE.map(([name, color], i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.style.background = color;
    b.onclick = () => { state.color = i; draw(); };
    el('swatches').append(b);
    return b;
  });

  /* ב-Instinct מוצגות רק התצוגה הקלאסית והאנלוגית הלבנה */
  const onInstinct = f => f.id === 'classic' || f.id === 'white';

  /* אחרי שהדף נטען: כל צבעי הדקות של סוג השעון שנבחר */
  let loaded = document.readyState === 'complete';
  function preload(){
    const screen = val('o-screen');
    if (!loaded || !window.LiveFace || screen === 'instinct') return;
    LiveFace.preload(FACES.filter(f => f.colored).flatMap(f => MINUTE.map((_, i) => `${screen}-${f.id}-${i}`)));
  }
  window.addEventListener('load', () => { loaded = true; preload(); });

  function draw(){
    preload();
    thumbs.forEach(({f, b}) => b.lastChild.textContent = L(f.name, f.en));
    swatches.forEach((b, i) => b.setAttribute('aria-label', L('דקות בצבע ' + MINUTE[i][0], MINUTE[i][2] + ' minutes')));
    show(document.querySelector('[data-shot="heart"]'), `images/faces/amoled-heart-${page}.webp`);
    const screen = val('o-screen'), mode = val('o-state');
    const instinct = screen === 'instinct';
    const selected = FACES.find(f => f.id === state.face);
    if (instinct && !onInstinct(selected)) { beforeInstinct = state.face; state.face = 'classic'; }
    else if (!instinct && beforeInstinct) { state.face = beforeInstinct; beforeInstinct = null; }
    const face = FACES.find(f => f.id === state.face);
    el('swatches').hidden = instinct || !face.colored || mode !== 'locked';
    show(el('big-face'), file(screen, mode, face));
    thumbs.forEach(({f, b, c}) => {
      b.hidden = instinct && !onInstinct(f);
      b.setAttribute('aria-pressed', f.id === state.face);
      if (!b.hidden) show(c, file(screen, 'locked', f));
    });
    swatches.forEach((b, i) => b.setAttribute('aria-pressed', i === state.color));
    el('face-caption').textContent = mode === 'locked' ? L(face.name, face.en) : el('o-state').selectedOptions[0].textContent;
  }
  document.querySelectorAll('.controls select').forEach(s => s.onchange = draw);

  onLang.push(draw);
}
