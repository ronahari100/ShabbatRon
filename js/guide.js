/* ===== נתוני המדריך: כאן עורכים טקסטים ונתיבים ===== */
const SERIES = [
  /* קיבוץ לפי מבנה התפריטים, לפי מדריכי Garmin (לא לפי שם הסדרה) */
  {id:'new', name:'fēnix 8 / FR 570 / 970', screens:['amoled','mip'],
   models:{amoled:'fēnix 8 AMOLED, fēnix 8 Pro, Forerunner 570, Forerunner 970', mip:'fēnix 8 Solar'}},
  {id:'fr', name:'Forerunner 165 / 265 / 965', screens:['amoled'],
   models:{amoled:'Forerunner 165, 165 Music, 265, 965'}},
  {id:'instinct', name:'Instinct', screens:['amoled','mip'],
   models:{amoled:'Instinct 3 AMOLED, Instinct Crossover AMOLED', mip:'Instinct 2 / 2S / 2X, Instinct 3 Solar, Instinct E, Instinct Crossover'}},
  {id:'fenix', name:'fēnix 7 / epix', screens:['amoled','mip'],
   models:{amoled:'epix, epix Pro, fēnix E, ודגמי AMOLED בסדרות MARQ, tactix ו־quatix', mip:'fēnix 7, fēnix 7 Pro, Enduro, ודגמי Solar בסדרות tactix ו־quatix'},
   en:{amoled:'epix, epix Pro, fēnix E, and AMOLED MARQ, tactix and quatix models', mip:'fēnix 7, fēnix 7 Pro, Enduro, and Solar tactix and quatix models'}},
  {id:'venunew', name:'Venu 4 / vívoactive 6', screens:['amoled'], touch:true,
   models:{amoled:'Venu 4, vívoactive 6'}},
  /* מרובע, אבל מבנה התפריטים כמו ב־Venu 4 */
  {id:'x1', like:'venunew', name:'Venu X1', screens:['amoled'], touch:true,
   models:{amoled:'Venu X1'}},
  {id:'venu', name:'Venu 3 / vívoactive 5', screens:['amoled','mip'], touch:true, fewButtons:true,
   models:{amoled:'Venu, Venu 2, Venu 3, Venu 3S, Venu Sq 2, vívoactive 5', mip:'vívoactive 4, vívoactive 4S'}},
  {id:'frmip', name:'Forerunner MIP', screens:['mip'],
   models:{mip:'55, 255, 645 Music, 745, 945, 955'}},
  {id:'fenix6', name:'fēnix 6', screens:['mip'],
   models:{mip:'fēnix 6, 6 Pro, 6 Sapphire, quatix 6, tactix Delta'}},
  {id:'other', name:'דגם אחר', enName:'Other model', screens:['amoled','mip'],
   models:{amoled:'למשל Approach S70, D2, Descent MK3, MARQ', mip:'למשל MARQ מדור ראשון'},
   en:{amoled:'e.g. Approach S70, D2, Descent MK3, MARQ', mip:'e.g. first-generation MARQ'}}
];
const screenName = k => k === 'amoled' ? L('AMOLED (צבעוני ובוהק)', 'AMOLED (vivid color)') : L('MIP / Solar (נראה היטב בשמש)', 'MIP / Solar (sunlight readable)');
const seriesName = x => page === 'en' && x.enName || x.name;

/* שמות התפריטים כפי שמופיעים בשעון בעברית */
const MENU_HE = {'Watch Sensors':'חיישני שעון','Shortcut':'קיצור דרך','Disable':'השבתה','Touch':'מגע','Heart Rate Options':'אפשרויות דופק','Activity':'פעילות','Shortcuts':'קיצורי מקשים','None':'ללא','Watch Settings':'הגדרות השעון','Display & Brightness':'תצוגה ובהירות','Settings':'הגדרות','Sensors & Accessories':'חיישנים ואביזרים','Status':'סטטוס','Always On Display':'תצוגה שמופ\' תמיד','On':'מופעל','System':'מערכת','Display':'תצוגה','During Activity':'בזמן פעילות','Always On':'מופעל',
  'Brightness':'בהירות','Max':'מקסימום','Focus Modes':'מצבי מיקוד','Activities':'פעילויות','Backlight / Display':'תאורה אחורית / תצוגה',
  'Backlight or Display':'תאורה אחורית או תצוגה','Gesture':'מחווה','Off':'כבוי','Health & Wellness':'בריאות ורווחה',
  'Wrist Heart Rate':'צמיד חיישן דופק','Touch Lock':'נעילת מגע','Touch During Activity':'מגע בזמן פעילות',
  'Passcode':'סיסמה','Wallet Only':'ארנק בלבד','Backlight':'תאורה אחורית','Always':'מופעל תמיד','Sound & Vibe':'צליל ורטט','Add':'הוספה','System Vibration':'רטט מערכת','Haptics':'חוש המישוש'};
const menu = name => Array.isArray(name) ? name[lang === 'he' ? 1 : 0] : lang === 'he' ? (MENU_HE[name] || name) : name;
/* שם תפריט בתוך משפט */
const term = (name, he) => `<bdi>${lang === 'he' ? (he || menu(name)) : name}</bdi>`;
const trail = names => `<bdi dir="${lang === 'he' ? 'rtl' : 'ltr'}">${names.map(menu).join(' › ')}</bdi>`;

/* מה שונה בין הקבוצות: נתיבי התפריטים לפי מדריכי Garmin */
function stepsFor(s, screen){
  const amoled = screen === 'amoled';
  const id = s.like || s.id;
  const instAmoled = id === 'instinct' && amoled;
  const steps = [];

  const hotKeys = ['Hot Keys','הגדר מקשים'];
  const MENU_KEY = L('לחיצה ארוכה על MENU (הכפתור האמצעי בצד שמאל).', 'Long press MENU (middle left button).');
  const opener = {
    venunew: L('לוחצים על הכפתור הימני העליון, גוללים במסך הפקדים עד סמל ההגדרות ⚙ ונוגעים בו.', 'Press the top right button, scroll the controls screen down to the settings icon ⚙ and tap it.'),
    venu: L('לחיצה ארוכה על כפתור התפריט (ברוב הדגמים התחתון), ואז "הגדרות".', 'Long press the menu button (the lower one on most models), then Settings.'),
    other: L('פותחים את הגדרות השעון, ברוב הדגמים בלחיצה ארוכה על הכפתור האמצעי בצד שמאל.', 'Open the watch settings, on most models by long pressing the middle left button.')
  }[id] || MENU_KEY;

  /* בסיס הנתיב של תצוגה בזמן פעילות */
  const during = {
    new: ['Watch Settings','Focus Modes','Activity','Display & Brightness'],
    venunew: ['Settings','Focus Modes','Activity','Display & Brightness'],
    fr: ['System','Display','During Activity'],
    fenix: ['System','Display','During Activity'],
    frmip: ['System','Display','During Activity'],
    fenix6: ['System','Backlight','During Activity'],
    instinct: amoled ? ['Settings','System','Display','During Activity'] : ['System','Backlight','During Activity'],
    venu: ['Settings','System','Display','During Activity'],
    other: ['System','Display','During Activity']
  }[id];
  const aod = id === 'venu' ? ['Always On','תמיד מופעל'] : instAmoled || id === 'new' || id === 'venunew' ? ['Always On Display','תצוגה שמופעלת תמיד'] : 'Always On Display';
  const gesture = id === 'new' || id === 'venunew' ? ['Gesture','מחוות השכמה']
    : instAmoled || id === 'fenix' ? ['Wrist Gesture','מחוות פרק כף היד']
    : 'Gesture';

  if (amoled) {
    steps.push({t:L('משאירים את המסך דולק בזמן פעילות', 'Keep the screen on during activity'), d:L('בלי זה המסך ייכבה באמצע השבת. ', 'Without this the screen turns off during Shabbat. ') + opener,
      p:[...during, aod, 'On']});
  }
  steps.push({t:L('מכבים הדלקת תאורה בתנועת יד', 'Turn off the wrist-gesture light'),
    d: id === 'venunew' ? L('ההגדרה לא מופיעה ברשימה, ולכן מוסיפים אותה: בתחתית מצב הפעילות לוחצים על "הוספה".', 'It is not in the list, so add it: at the bottom of the Activity focus mode tap Add.')
      : amoled ? L('באותו אזור הגדרות של התצוגה.', 'In the same display settings.')
      : id === 'new' ? L('ב־fēnix 8 Solar השם הוא "מחוות השכמה או תאורה אחורית במחווה".', 'On fēnix 8 Solar the item also mentions the gesture backlight.')
      : opener,
    p: id === 'venunew' ? ['Settings','Focus Modes','Activity','Add','Display & Brightness',gesture,'Off'] : [...during, gesture, 'Off']});

  /* רטט מערכת / חוש המישוש: במסך מגע נוגעים בטעות, והרטט מפעיל מסך */
  const vibTitle = L('מכבים את רטט המערכת', 'Turn off system vibration');
  if (amoled && ['new','venunew','venu'].includes(id)) steps.push({t:vibTitle,
    d:L('מומלץ בשעון עם מסך מגע. ההגדרה נמצאת בתוך מצב המיקוד של פעילות.', 'Recommended on touchscreen watches. The setting is inside the Activity focus mode.'),
    p:[id === 'new' ? 'Watch Settings' : 'Settings','Focus Modes','Activity','Add','Sound & Vibe','System Vibration','Off']});
  else if (id === 'fr' || amoled && id === 'fenix') steps.push({t:L('מכבים את חוש המישוש (רטט)', 'Turn off haptics (vibration)'),
    d:L('מומלץ בשעון עם מסך מגע.', 'Recommended on touchscreen watches.'),
    p:['System','Sound & Vibe','Haptics','Off']});
  else if (id === 'other' && amoled) steps.push({t:vibTitle,
    d:L('בדגמים עם מסך מגע מומלץ לכבות את הרטט של המערכת, אם האפשרות מופיעה (בדרך כלל תחת "צליל ורטט").', 'On touchscreen models it is recommended to turn off system vibration, if shown (usually under Sound & Vibe).')});

  const hrPath = {
    new: ['Watch Settings','Health & Wellness','Wrist Heart Rate'],
    venunew: ['Settings','Health & Wellness','Wrist Heart Rate'],
    venu: ['Settings','Watch Sensors','Wrist Heart Rate'],
    instinct: amoled ? ['Settings','Sensors & Accessories','Wrist Heart Rate'] : ['Sensors & Accessories','Wrist Heart Rate'],
    fenix: ['Sensors & Accessories','Wrist Heart Rate'],
    fenix6: ['Heart Rate Options']
  }[id] || ['Health & Wellness','Wrist Heart Rate'];
  const hrOpen = id === 'fenix6'
    ? L('ממסך הדופק (widget) לוחצים לחיצה ארוכה על MENU.', 'From the heart-rate widget, long press MENU.')
    : instAmoled ? MENU_KEY + L(' נכנסים להגדרות ⚙.', ' Open Settings ⚙.')
    : opener;
  const hrExtra = id === 'other' ? L(` בחלק מהדגמים זה תחת ${term('Sensors & Accessories')}.`, ` On some models it is under ${term('Sensors & Accessories')}.`) : '';
  steps.push({weekly:true, t:L('מכבים את חיישן הדופק', 'Turn off the heart-rate sensor'),
    d: hrOpen + ' ' + L('משנים את "סטטוס" ל"כבוי". כמנגנון בטיחות, האפליקציה לא תינעל כל עוד חיישן הדופק פעיל ותציג התראה.', 'Set Status to Off. As a safety mechanism, the app will not lock while the heart-rate sensor is on, and shows a warning.') + hrExtra,
    p:[...hrPath, 'Status', 'Off']});

  /* מגע */
  const lockTitle = L('מסתירים את סמל המנעול', 'Hide the lock icon');
  if (id === 'new') steps.push({t:lockTitle, d:L('בדגמים עם מסך מגע.', 'On touchscreen models.'), p:[...during, 'Touch Lock', 'Off']});
  if (id === 'venunew') steps.push({t:lockTitle, d:L('כדאי לוודא שנעילת המגע כבויה.', 'Make sure Touch Lock is off.'), p:[...during, 'Touch Lock', 'Off']});
  if (id === 'fenix') steps.push({t:lockTitle, d:L('בדגמים עם מסך מגע מכבים את המגע בזמן פעילות.', 'On touchscreen models turn touch off during activity.'), p:['System','Touch','During Activity','Off']});
  if (id === 'fr' || id === 'venu' || id === 'other') steps.push({t:lockTitle, d:L('בדגמים עם מסך מגע מכבים את המגע בזמן פעילות, אם האפשרות מופיעה.', 'On touchscreen models turn off touch during activity, if shown.')});

  /* קוד נעילה */
  if (id !== 'fenix6') {
    const base = {new:['Watch Settings','System'], venunew:['Settings','System'], venu:['Settings','System'],
      instinct: amoled ? ['Settings','System'] : ['System'], other:['System']}[id] || ['System'];
    const wallet = id === 'venunew' || instAmoled;
    const off = id === 'new';
    steps.push({t:L('קוד נעילה: רק לארנק', 'Passcode: wallet only'),
      d:L('רלוונטי רק אם הגדרת קוד או Garmin Pay. ', 'Relevant only if you set a passcode or Garmin Pay. ') + (
        wallet ? L(`בוחרים ${term('Wallet Only')}. `, `Choose ${term('Wallet Only')}. `)
        : off ? L(`בוחרים ${term('Wallet Only')}. אם האפשרות לא מופיעה, בוחרים ${term('Off')}. `, `Choose ${term('Wallet Only')}. If it is not shown, choose ${term('Off')}.`)
        : L(`בוחרים ${term('Wallet Only')}, אם מופיע.`, `Choose ${term('Wallet Only')} if shown.`))
        + L(` לא לבחור ${term('Always On','מופעל תמיד')}, אחרת האפליקציה תצא כשהשעון יורד מהיד.`, ` Do not choose ${term('Always On')}, or the app will exit when the watch leaves your wrist.`)
        + (id === 'instinct' && !amoled ? L(' ב־Instinct 2 אין קוד נעילה.', ' Instinct 2 has no passcode.') : ''),
      p: wallet || off ? [...base, 'Passcode', 'Passcode', 'Wallet Only'] : [...base, 'Passcode']});
  }

  /* קיצור דרך על לחיצה ארוכה */
  const free = L('מפנים את הלחיצה הארוכה על START', 'Free up the long press on START');
  const why = L('זו הדרך לצאת ממצב שבת.', 'That press is how you exit Shabbat mode.');
  if (id === 'new') steps.push({t:free,
    d:L(`ב־fēnix 8 לחיצה ארוכה על START פותחת כברירת מחדל ${term('Voice Command','פקודה קולית')}. בוחרים במקומה ${term('None')}, כי זו הדרך לצאת ממצב שבת. ב־570 וב־970 מבטלים כל קיצור שהוגדר שם.`, `On fēnix 8 a long press on START opens ${term('Voice Command')} by default. Set it to ${term('None')}, because that press is how you exit Shabbat mode. On 570 and 970, remove any shortcut set there.`),
    p:['Watch Settings','System','Shortcuts',['Hold START','לחיצה ארוכה על START'],'None']});
  else {
    const p = {
      fr:['System',hotKeys], fenix:['System',hotKeys], fenix6:['System',hotKeys],
      instinct: amoled ? ['Settings','System',hotKeys] : ['System',hotKeys],
      venunew:['Settings','System','Shortcuts'],
      venu:['Settings','Shortcut']
    }[id];
    const how = id === 'venu' ? L(`בוחרים את הכפתור העליון ואז ${term('Disable')}. `, `Choose the top button, then ${term('Disable')}. `)
      : L('אם הוגדר קיצור דרך ללחיצה ארוכה על START, מבטלים אותו. ', 'If a shortcut is assigned to a long press on START, remove it. ');
    steps.push({t:free, d:how + why, p});
  }
  return steps;
}

function notesFor(s, screen){
  const n = [];
  const id = s.like || s.id;
  if (id === 'instinct' && screen === 'mip') n.push(L('ב־Instinct Crossover המחוגים הפיזיים עלולים להסתיר את התצוגה. חשוב לבדוק לפני רכישה.', 'On Instinct Crossover the physical hands may hide the display. Check before buying.'));
  if (['instinct','venu','venunew','frmip'].includes(id)) n.push(L('בדגמים בעלי זיכרון מוגבל ניתן לבחור בין ירושלים, תל אביב וחיפה בלבד.', 'On models with limited memory you can choose only Jerusalem, Tel Aviv or Haifa.'));
  if (screen === 'mip') n.push(L('במסך MIP התאורה נשארת חלשה וקבועה.', 'On MIP screens the backlight stays low and constant.'));
  return n;
}

function onWatch(s, screen){
  const custom = s.touch
    ? L('לחיצה ארוכה על המסך במסך הפתיחה (או לחיצה ארוכה על MENU).', 'long press the screen on the opening screen (or long press MENU).')
    : L('לחיצה ארוכה על START במסך הפתיחה, בערך שנייה.', 'long press START on the opening screen for about a second.');
  const open = (s.id === 'instinct' && screen === 'mip')
    ? L('מסך פתיחה מצומצם: "מצב שבת", לנעילה START, ליציאה לחיצה ארוכה על START.', 'A compact opening screen: "Shabbat Mode", START to lock, long press START to exit.')
    : screen === 'mip'
      ? L('מסך הפתיחה מזכיר לוודא ש"מחווה" בזמן פעילות כבויה.', 'The opening screen reminds you to make sure gestures are off during activity.')
      : L('מסך הפתיחה ממליץ להפעיל חיסכון בסוללה ולכבות בלוטוס.', 'The opening screen suggests enabling battery saver and turning Bluetooth off.');
  const bright = screen === 'amoled' ? L('בתפריט ההגדרות יש גם בחירת בהירות.', 'The settings menu also has a brightness option.') : L('בתפריט ההגדרות אין בחירת בהירות.', 'The settings menu has no brightness option.');
  return `<div class="on-watch"><h4>${L('מה תראו באפליקציה', 'What you will see in the app')}</h4><p>${open}</p><p>${L('להתאמה אישית:', 'To customize:')} ${custom} ${bright}</p></div>`;
}

/* ===== תצוגת המדריך ===== */
/* הדגם והמסך נשמרים, כדי שקישור guide.html#weekly יפתח ביום שישי את השעון שנבחר */
const saved = key => { try { return localStorage.getItem(key); } catch { return null; } };
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const partFromHash = () => location.hash === '#weekly' ? 'weekly' : 'once';
let series = SERIES.find(s => s.id === saved('series')) || SERIES[0], screen = saved('screen') || 'amoled', lang = page, part = partFromHash();

function buttons(box, items, current, onPick){
  box.replaceChildren(...items.map(([id,label]) => {
    const b = document.createElement('button');
    b.type = 'button'; b.textContent = label;
    b.setAttribute('aria-pressed', id === current);
    b.onclick = () => { const i = [...box.children].indexOf(b); onPick(id); if (box.isConnected) box.children[i].focus(); };
    return b;
  }));
}

function render(){
  if (!series.screens.includes(screen)) screen = series.screens[0];
  buttons(el('langs'), [['he','עברית'],['en','English']], lang, id => { lang = id; render(); });
  buttons(el('series'), SERIES.map(s => [s.id, seriesName(s)]), series.id, id => { series = SERIES.find(s => s.id === id); save('series', id); render(); });
  el('screen-wrap').hidden = series.screens.length < 2;
  buttons(el('screens'), series.screens.map(k => [k, screenName(k)]), screen, id => { screen = id; save('screen', id); render(); });

  const path = p => `<ul class="path" dir="${lang === 'he' ? 'rtl' : 'ltr'}" aria-label="${L('נתיב בתפריט', 'Menu path')}">${p.map(v => `<li><span dir="auto">${menu(v)}</span></li>`).join('')}</ul>`;
  const all = stepsFor(series, screen);
  const weekly = all.filter(x => x.weekly).map(x => `<div class="weekly"><h4>${x.t}</h4><p>${x.d}</p>${path(x.p)}</div>`).join('');
  const steps = all.filter(x => !x.weekly).map(x => `<li><div><h4>${x.t}</h4><p>${x.d}</p>${x.p ? path(x.p) : ''}${
    (x.alt || []).map(([model, p]) => `<p class="model">${model}</p>${path(p)}`).join('')}</div></li>`).join('');
  const simId = screen === 'amoled' ? {new:'fenix8', fr:'fr965', instinct:'instinct', venunew:'venu4', x1:'x1'}[series.id] : null;
  /* ל־fēnix 8 יש מסכים גם באנגלית; לשאר רק בעברית */
  const sim = lang === 'he' || simId === 'fenix8' ? simId : null;
  el('result').innerHTML =
    `<h3>${seriesName(series)}, ${L('מסך ', '')}${screen === 'amoled' ? 'AMOLED' : 'MIP / Solar'}${L('', ' screen')}</h3>
     <p>${(page === 'en' && series.en || series.models)[screen]}</p>
     ${notesFor(series, screen).map(t => `<p class="note">${t}</p>`).join('')}
     <div class="picker tabs" id="parts" role="group" aria-label="${L('מתי עושים', 'When to do it')}"></div>
     ${sim ? '<div class="sim" id="sim"></div>' : ''}
     ${simId && !sim && page === 'en' ? '<p class="note">A step-by-step watch simulation is available for Hebrew watch menus: choose עברית above.</p>' : ''}
     ${part === 'weekly' ? weekly : `<ol class="steps">${steps}</ol>${onWatch(series, screen)}`}`;
  buttons(el('parts'), [['once', L('הגדרה חד־פעמית', 'One-time setup')], ['weekly', L('לפני כל שבת', 'Before every Shabbat')]], part, id => {
    part = id;
    history.replaceState(null, '', id === 'weekly' ? '#weekly' : location.pathname + location.search);
    render();
    el('parts').querySelector('[aria-pressed=true]').focus();
  });
  if (sim) window.MenuSim.mount(el('sim'), sim, page === 'en', lang, part);
  el('status').textContent = `${L('מוצגות הוראות', 'Showing instructions')}: ${seriesName(series)}, ${screen === 'amoled' ? 'AMOLED' : 'MIP'}`;
}

onLang.push(toggled => { if (toggled) lang = page; render(); });
addEventListener('hashchange', () => { if (location.hash === '#weekly' || !location.hash) { part = partFromHash(); render(); } });
/* מי שנכנס מהקישור השבועי רוצה לראות מיד את ההוראה */
if (part === 'weekly') addEventListener('load', () => setTimeout(() => el('parts').scrollIntoView({behavior:'instant'}), 150));
