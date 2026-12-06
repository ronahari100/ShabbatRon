/* הדמיית תפריטי ההכנה, לפי צילומים וסרטונים מהשעונים. כל מסך: כותרת, שורות והשורה המסומנת. */
window.MenuSim = (() => {
  const ONCE = 'חד־פעמי', WEEKLY = 'לפני כל שבת';
  const during = [
    {t:'תצוגה שמופ\' תמיד', sub:'מופעל', toggle:true},
    {t:'בהירות'},
    {t:'החלפה לירוק'}
  ];
  const MENU = 'לחיצה ארוכה על MENU (הכפתור האמצעי בצד שמאל)';
  const status = value => [{t:'סטטוס', sub:value, sel:true}];
  const FR965 = [
    {part:ONCE, say:`במסך השעון: ${MENU}.`, watchface:true},
    {part:ONCE, say:'גוללים לסוף הרשימה ובוחרים "מערכת".',
     rows:[{t:'ניהול החשמל', icon:'▮'}, {t:'מערכת', icon:'⚙', sel:true}]},
    {part:ONCE, say:'בוחרים "תצוגה".', rows:[{t:'שעה'}, {t:'תצוגה', sel:true}, {t:'מגע'}]},
    {part:ONCE, say:'בוחרים "בזמן פעילות".',
     rows:[{t:'גופנים גדולים', sub:'כבוי', toggle:false}, {t:'בזמן פעילות', sel:true}, {t:'שימוש כללי'}]},
    {part:ONCE, say:'מוודאים ש"תצוגה שמופ\' תמיד" מופעלת (המתג ירוק).', title:'בזמן פעילות',
     rows:during.map((r, i) => ({...r, sel:i === 0}))},
    {part:ONCE, say:'גוללים ל"מחווה" ומוודאים שהיא כבויה.',
     rows:[{t:'החלפה לירוק'}, {t:'מחווה', sub:'כבוי', toggle:false, sel:true}, {t:'זמן קצוב', sub:'8 שניות'}]},
    {part:ONCE, say:'חוזרים ל"מערכת" ובוחרים "צליל ורטט".', title:'מערכת',
     rows:[{t:'צליל ורטט', sel:true}, {t:'תצוגה'}]},
    {part:ONCE, say:'מכבים את "חוש המישוש".', title:'צליל ורטט',
     rows:[{t:'חוש המישוש', sub:'כבוי', toggle:false, sel:true}, {t:'צלילי התראה', sub:'כבוי'}]},
    {part:WEEKLY, say:`במסך השעון: ${MENU}.`, watchface:true},
    {part:WEEKLY, say:'בוחרים "בריאות ורווחה".',
     rows:[{t:'בטיחות ומעקב', icon:'✱'}, {t:'בריאות ורווחה', icon:'♥', sel:true}, {t:'מפה', icon:'◪'}]},
    {part:WEEKLY, say:'בוחרים "צמיד חיישן דופק".', title:'בריאות ורווחה',
     rows:[{t:'צמיד חיישן דופק', sel:true}, {t:'אוקסימטר דופק', sub:'לפי דרישה'}]},
    {part:WEEKLY, say:'לוחצים על "סטטוס". מופיע "אוטומטי".', title:'צמיד חיישן דופק', rows:status('אוטומטי')},
    {part:WEEKLY, say:'לוחצים פעם נוספת, עד שכתוב "כבוי".', title:'צמיד חיישן דופק', rows:status('כבוי')}
  ];

  /* Instinct AMOLED Tactical, לפי סרטון מהשעון */
  const aod = {t:'תצוגה שמופעלת תמיד', sub:'מופעל', toggle:true, green:true};
  const gear = {t:'⚙', center:true};
  const root = [
    {part:ONCE, say:`במסך השעון: ${MENU}.`, watchface:true},
    {part:ONCE, say:'בתפריט גוללים עד ⚙ ובוחרים "הגדרות".', rows:[{t:'שעונים'}, {t:'היסטוריה'}, {...gear, sel:true}]}
  ];
  const INSTINCT = [...root,
    {part:ONCE, say:'ב"הגדרות" בוחרים "מערכת".', title:'הגדרות', badge:'⚙', rows:[{t:'ניהול החשמל'}, {t:'מערכת', sel:true}]},
    {part:ONCE, say:'ב"מערכת" בוחרים "תצוגה".', title:'מערכת', badge:'⚙', rows:[{t:'שעה'}, {t:'תצוגה', sel:true}, {t:'לוויינים', sub:'בחירה אוטומטית'}]},
    {part:ONCE, say:'בוחרים "בזמן פעילות".', badge:'⚙', title:'תצוגה',
     rows:[{t:'גופנים גדולים', sub:'כבוי'}, {t:'בזמן פעילות', sel:true}, {t:'שימוש כללי'}]},
    {part:ONCE, say:'מוודאים ש"תצוגה שמופעלת תמיד" במצב "מופעל".', badge:'⚙', title:'בזמן פעילות',
     rows:[{...aod, sel:true}, {t:'בהירות'}]},
    {part:ONCE, say:'גוללים ל"מחוות פרק כף היד" ומוודאים שהיא כבויה.', badge:'⚙',
     rows:[{t:'התראות', sub:'מופעל'}, {t:'מחוות פרק כף היד', sub:'כבוי', toggle:false, sel:true}, {t:'זמן קצוב', sub:'8 שניות'}]},
    {part:ONCE, say:'חוזרים ל"מערכת", גוללים ובוחרים "סיסמה".', badge:'⚙',
     rows:[{t:'נעילה אוטומטית', sub:'כבוי'}, {t:'סיסמה', sel:true}, {t:'תבנית'}]},
    {part:ONCE, say:'בוחרים שוב "סיסמה".', badge:'⚙', title:'סיסמה',
     rows:[{t:'סיסמה', sub:'ארנק בלבד', sel:true}, {t:'שינוי סיסמה'}]},
    {part:ONCE, say:'בוחרים "ארנק בלבד".', rows:[{t:'מופעל'}, {t:'ארנק בלבד', sel:true}]},
    ...root.map(s => ({...s, part:WEEKLY})),
    {part:WEEKLY, say:'בוחרים "חיישנים ואביזרים".', badge:'⦆', rows:[{t:'מראה'}, {t:'חיישנים ואביזרים', sel:true}, {t:'מפה'}]},
    {part:WEEKLY, say:'בוחרים "צמיד חיישן דופק".', badge:'⦆', title:'חיישנים ואביזרים',
     rows:[{t:'הוסף חדש'}, {t:'צמיד חיישן דופק', sel:true}]},
    {part:WEEKLY, say:'לוחצים על "סטטוס".', badge:'⦆', title:'דופק',
     rows:[{t:'סטטוס', sub:'אוטומטי', toggle:true, green:true, sel:true}, {t:'התראות דופק חריג'}]},
    {part:WEEKLY, say:'לוחצים עד שכתוב "כבוי".', badge:'⦆', title:'דופק',
     rows:[{t:'סטטוס', sub:'כבוי', toggle:false, sel:true}, {t:'התראות דופק חריג'}]}
  ];

  /* fēnix 8: המסכים באנגלית לפי סרטון הדרכה, והשמות בעברית לפי המדריך של Garmin.
     ml = שפת התפריטים בשעון, en = שפת ההסברים בדף */
  function fenix8(ml, en){
    const n = (he, eng) => ml === 'he' ? he : eng;
    const L = (he, eng) => en ? eng : he;
    const q = name => `"<bdi>${name}</bdi>"`;
    const once = L(ONCE, 'One-time'), weekly = L(WEEKLY, 'Before every Shabbat');
    const press = L(`במסך השעון: ${MENU}.`, 'On the watch face: long press MENU (middle left button).');
    const settings = n('הגדרות השעון', 'Watch Settings'), focus = n('מצבי מיקוד', 'Focus Modes'), activity = n('פעילות', 'Activity');
    const display = n('תצוגה ובהירות', 'Display & Brightness'), system = n('מערכת', 'System'), shortcuts = n('קיצורי מקשים', 'Shortcuts');
    const bright = n('בהירות', 'Brightness'), aod = n('תצוגה שמופעלת תמיד', 'Always On Display'), gesture = n('מחוות השכמה', 'Gesture'), touchLock = n('נעילת מגע', 'Touch Lock');
    const health = n('בריאות ורווחה', 'Health & Wellness'), whr = n('צמיד חיישן דופק', 'Wrist Heart Rate'), status = n('סטטוס', 'Status');
    const off = n('כבוי', 'Off'), on = n('מופעל', 'On'), auto = n('אוטומטי', 'Auto'), none = n('ללא', 'None');
    const sound = n('צליל ורטט', 'Sound & Vibe'), sysVib = n('רטט מערכת', 'System Vibration');
    const hold = n('לחיצה ארוכה על START', 'Hold START');
    const menuList = {rows:[{t:n('היסטוריה', 'History')}, {t:settings, icon:'⚙', sel:true}]};
    const lit = (value, sel) => [{t:bright, sel:sel === 0}, {t:aod, sub:value, sel:sel === 1}];
    const keys = value => [{t:hold, sub:value, sel:true}, {t:n('לחיצה ארוכה על BACK', 'Hold BACK'), sub:n('אפליקציות אחרונות', 'Recent Apps')}];
    const hr = value => [{t:status, sub:value, sel:true}];
    return [
      {part:once, say:press, watchface:true},
      {part:once, say:L(`בוחרים ${q(settings)}.`, `Choose ${q(settings)}.`), ...menuList},
      {part:once, say:L(`גוללים ובוחרים ${q(focus)}.`, `Scroll and choose ${q(focus)}.`),
       rows:[{t:n('קישוריות', 'Connectivity'), icon:'⌚'}, {t:focus, icon:'◎', sel:true}, {t:n('פעילויות', 'Activities'), icon:'➚'}]},
      {part:once, say:L('בוחרים את מצב המיקוד של פעילות: הפריט השני ברשימה, אחרי מצב השינה.', `Choose ${q(activity)}, the second item (not "Activities").`), title:focus,
       rows:[{t:n('שינה', 'Sleep')}, {t:activity, sel:true}]},
      {part:once, say:L(`בוחרים ${q(display)}.`, `Choose ${q(display)}.`), title:activity,
       rows:[{t:n('צליל ורטט', 'Sound & Vibe')}, {t:display, sel:true}]},
      {part:once, say:L(`מוודאים ש${q(aod)} מופעלת.`, `Make sure ${q(aod)} is on.`), title:display, rows:lit(on, 1)},
      {part:once, say:L(`גוללים ל${q(gesture)} ומוודאים שהיא כבויה.`, `Scroll to ${q(gesture)} and make sure it is off.`),
       rows:[{t:n('שינוי צבע', 'Red Shift'), sub:off}, {t:gesture, sub:off, sel:true}, {t:n('זמן קצוב', 'Timeout')}]},
      {part:once, say:L(`באותו מסך גוללים ל${q(touchLock)} ומוודאים שהיא כבויה.`, `On the same screen scroll to ${q(touchLock)} and make sure it is off.`), title:display,
       rows:[{t:gesture, sub:off}, {t:touchLock, sub:off, sel:true}]},
      {part:once, say:L(`חוזרים לרשימת ${q(activity)} ובוחרים ${q(sound)}.`, `Go back to the ${q(activity)} list and choose ${q(sound)}.`), title:activity,
       rows:[{t:sound, sel:true}, {t:display}]},
      {part:once, say:L(`מכבים את ${q(sysVib)}.`, `Turn off ${q(sysVib)}.`), title:sound,
       rows:[{t:n('התראות יעד', 'Target Alerts'), sub:off}, {t:sysVib, sub:off, sel:true}]},
      {part:once, say:L(`חוזרים ל${q(settings)}, גוללים לסוף ובוחרים ${q(system)}.`, `Go back to ${q(settings)}, scroll to the end and choose ${q(system)}.`),
       rows:[{t:n('פרופיל משתמש', 'User Profile'), icon:'☺'}, {t:n('ניהול החשמל', 'Power Manager'), icon:'▮'}, {t:system, icon:'⚙', sel:true}]},
      {part:once, say:L(`בוחרים ${q(shortcuts)}.`, `Choose ${q(shortcuts)}.`), title:system,
       rows:[{t:shortcuts, sel:true}, {t:n('נא לא להפריע', 'Do Not Disturb')}]},
      {part:once, say:L(`בוחרים ${q(hold)}. כברירת מחדל מוגדרת שם פקודה קולית.`, `Choose ${q(hold)}. By default it is set to Voice Command.`),
       title:shortcuts, rows:keys(n('פקודה קולית', 'Voice Command'))},
      {part:once, say:L(`משנים ל${q(none)}. כך זה נראה אחרי השינוי.`, `Change it to ${q(none)}. This is how it looks afterwards.`), title:shortcuts, rows:keys(none)},
      {part:weekly, say:press, watchface:true},
      {part:weekly, say:L(`בוחרים ${q(settings)}.`, `Choose ${q(settings)}.`), ...menuList},
      {part:weekly, say:L(`גוללים ובוחרים ${q(health)}.`, `Scroll and choose ${q(health)}.`),
       rows:[{t:n('פעילויות', 'Activities'), icon:'➚'}, {t:health, icon:'♥', sel:true}, {t:n('מפה וניווט', 'Map & Navigation'), icon:'◪'}]},
      {part:weekly, say:L(`בוחרים ${q(whr)}.`, `Choose ${q(whr)}.`), title:health,
       rows:[{t:whr, sel:true}, {t:n('אוקסימטר דופק', 'Pulse Oximeter'), sub:n('לפי דרישה', 'On Demand')}]},
      {part:weekly, say:L(`לוחצים על ${q(status)}. מופיע ${q(auto)}.`, `Press ${q(status)}. It shows ${q(auto)}.`), title:whr, rows:hr(auto)},
      {part:weekly, say:L(`משנים ל${q(off)}.`, `Change it to ${q(off)}.`), title:whr, rows:hr(off)}
    ];
  }

  /* Venu 4 / vívoactive 6 ו־Venu X1: מסך מגע, לפי סרטונים מ־Venu 4. אותם מסכים, צורה שונה */
  function venu(ml, en, square){
    const L = (he, eng) => en ? eng : he;
    const q = name => `"<bdi>${name}</bdi>"`;
    const once = L(ONCE, 'One-time'), weekly = L(WEEKLY, 'Before every Shabbat');
    const open = L('במסך השעון לוחצים על הכפתור הימני העליון.', 'On the watch face press the top right button.');
    /* מסך הפקדים שנפתח בלחיצה על הכפתור, ואחריו גלילה עד סמל ההגדרות */
    const controls = {say:L('נפתח מסך הפקדים. גוללים למטה עד סמל ההגדרות ⚙.', 'The controls screen opens. Scroll down to the settings icon ⚙.'),
      grid:square ? ['✈','✷','☎','⏰','♫','⏻'] : ['✈','✷','☎','⏰','♫','⚑'], battery:square};
    const gearScreen = {say:L('נוגעים בסמל ההגדרות ⚙. נפתח תפריט "הגדרות".', 'Tap the settings icon ⚙. The Settings menu opens.'),
      rows:[{t:'עריכה', btn:true}, {t:'⚙', center:true, sel:true}, {t:'✷', center:true}]};
    const settingsTop = {say:L('זה תפריט "הגדרות". גוללים למטה.', 'This is the Settings menu. Scroll down.'), title:'הגדרות',
      rows:[{t:'הודעות והתראות', icon:'🔔'}, {t:'צליל ורטט', icon:'◉'}, {t:'תצוגה ובהירות', icon:'☀'}]};
    const setList = sel => sel === 'focus'
      ? {rows:[{t:'תצוגה ובהירות', icon:'☀'}, {t:'קישוריות', icon:'⌚'}, {t:'מצבי מיקוד', icon:'◎', sel:true}]}
      : {rows:[{t:'פעילויות', icon:'🏃'}, {t:'בריאות ורווחה', icon:'♥', sel:true}, {t:'מפה וניווט', icon:'◪'}]};
    const focus = {title:'מצבי מיקוד', rows:[{t:'שינה', icon:'☾'}, {t:'מיקוד הפעילות', head:true}, {t:'פעילות', icon:'🏃', sel:true}]};
    const add = sel => ({title:'הוספה', rows:[{t:'הודעות והתראות', more:true}, {t:'צליל ורטט', more:true, sel:sel === 'sound'}, {t:'תצוגה ובהירות', more:true, sel:sel === 'display'}]});
    const choice = (title, sel) => ({title, rows:[{t:'כבוי', sel:sel === 'off'}, {t:'מופעל', sel:sel === 'on'}]});
    const intro = [
      {say:open, watchface:true},
      controls,
      gearScreen,
      settingsTop,
      {say:L('גוללים ובוחרים "מצבי מיקוד".', 'Scroll and choose "מצבי מיקוד" (Focus Modes).'), ...setList('focus')},
      {say:L('תחת "מיקוד הפעילות" בוחרים "פעילות".', 'Under "מיקוד הפעילות" choose "פעילות" (Activity).'), ...focus}
    ];
    return [
      ...intro.map(x => ({part:once, ...x})),
      {part:once, say:L('גוללים לחלק "תצוגה ובהירות" ומוודאים ש"תצוגה שמופעלת תמיד" מופעלת.', 'Scroll to the "תצוגה ובהירות" (Display & Brightness) part and make sure Always On Display is on.'),
       rows:[{t:'תצוגה ובהירות', head:true}, {t:'תצוגה שמופעלת תמיד', sub:'מופעל', icon:'☀', sel:true}, {t:'התראת השכמה', sub:'מופעל', icon:'☀'}]},
      {part:once, say:L('ממשיכים לגלול ומוודאים ש"נעילת מגע" כבויה.', 'Keep scrolling and make sure "נעילת מגע" (Touch Lock) is off.'),
       rows:[{t:'התראת השכמה', sub:'מופעל', icon:'☀'}, {t:'נעילת מגע', sub:'כבוי', icon:'☀', sel:true}, {t:'הוספה', btn:true}]},
      {part:once, say:L('בתחתית הרשימה נוגעים ב"הוספה".', 'At the bottom of the list tap "הוספה" (Add).'),
       rows:[{t:'נעילת מגע', sub:'כבוי', icon:'☀'}, {t:'הוספה', btn:true, sel:true}, {t:'ברירות מחדל', btn:true}]},
      {part:once, say:L('בוחרים "תצוגה ובהירות".', 'Choose "תצוגה ובהירות" (Display & Brightness).'), ...add('display')},
      {part:once, say:L('גוללים ובוחרים "מחוות השכמה".', 'Scroll and choose "מחוות השכמה" (Wake Gesture).'), title:'תצוגה ובהירות',
       rows:[{t:'שינוי צבע', icon:'☀'}, {t:'מחוות השכמה', sel:true}, {t:'זמן קצוב'}]},
      {part:once, say:L('בוחרים "כבוי".', 'Choose "כבוי" (Off).'), ...choice('מחוות השכמה', 'off')},
      {part:once, say:L('שוב נוגעים ב"הוספה", והפעם בוחרים "צליל ורטט".', 'Tap "הוספה" (Add) again, this time choose "צליל ורטט" (Sound & Vibe).'), ...add('sound')},
      {part:once, say:L('גוללים ובוחרים "רטט מערכת".', 'Scroll and choose "רטט מערכת" (System Vibration).'), title:'צליל ורטט',
       rows:[{t:'צלילי לחצנים', icon:'◉'}, {t:'רטט מערכת', sel:true}]},
      {part:once, say:L('בוחרים "כבוי".', 'Choose "כבוי" (Off).'), ...choice('רטט מערכת', 'off')},
      {part:weekly, say:open, watchface:true},
      {part:weekly, ...controls},
      {part:weekly, ...gearScreen},
      {part:weekly, say:L('גוללים ובוחרים "בריאות ורווחה".', 'Scroll and choose "בריאות ורווחה" (Health & Wellness).'), ...setList('health')},
      {part:weekly, say:L('בוחרים "צמיד חיישן דופק".', 'Choose "צמיד חיישן דופק" (Wrist Heart Rate).'), title:'בריאות ורווחה',
       rows:[{t:'צמיד חיישן דופק', sel:true}, {t:'אוקסימטר דופק'}]},
      {part:weekly, say:L('נוגעים ב"סטטוס" עד שכתוב "כבוי".', 'Tap "סטטוס" (Status) until it reads "כבוי" (Off).'), title:'צמיד חיישן דופק',
       rows:[{t:'סטטוס', sub:'כבוי', toggle:false, sel:true}]}
    ];
  }

  const MODELS = {
    fenix8:{build:fenix8, note:'לפי התפריטים של fēnix 8.', noteEn:'Based on the fēnix 8 menus.', cls:'m-f8'},
    fr965:{screens:FR965, note:'לפי תפריטים בעברית של Forerunner 965.', noteEn:'Based on the Hebrew menus of a Forerunner 965.'},
    venu4:{build:(ml, en) => venu(ml, en, false), note:'לפי תפריטים בעברית של Venu 4.', noteEn:'Based on the Hebrew menus of a Venu 4.', cls:'m-venu', key:'key-top'},
    x1:{build:(ml, en) => venu(ml, en, true), note:'לפי תפריטים בעברית של Venu 4. ב־Venu X1 התפריטים זהים, והמסך מרובע.', noteEn:'Based on the Hebrew menus of a Venu 4. Venu X1 has the same menus on a square screen.', cls:'m-venu m-square', key:'key-top key-square'},
    instinct:{screens:INSTINCT, note:'לפי תפריטים בעברית של Instinct AMOLED Tactical.', noteEn:'Based on the Hebrew menus of an Instinct AMOLED Tactical.', cls:'m-inst'}
  };

  const row = r => `<div class="m-row${r.sel ? ' sel' : ''}${r.green ? ' green' : ''}${r.center ? ' center' : ''}${r.head ? ' head' : ''}${r.btn ? ' btn' : ''}${r.plain ? ' plain' : ''}">${r.more ? '<i class="m-more">‹</i>' : ''}${r.icon ? `<i class="m-icon">${r.icon}</i>` : ''}<span>${r.t}${r.sub ? `<small>${r.sub}</small>` : ''}</span>${
    'toggle' in r ? `<i class="m-toggle${r.toggle ? ' on' : ''}"></i>` : ''}</div>`;

  const face = (s, id) => s.watchface
    ? window.WatchArt.face(id)
    : s.grid
    ? `<div class="m-grid">${s.grid.map((g, i) => `<i class="g${i}">${g}</i>`).join('')}</div>${s.battery ? '<div class="m-batt">77% ▮ · פקדים</div>' : ''}`
    : s.brightness
    ? '<div class="m-bright"><b>+</b><span>☀</span><b>−</b></div>'
    : `${s.title ? `<div class="m-title">${s.title}</div>` : ''}${s.badge ? `<i class="m-badge">${s.badge}</i>` : ''}<div class="m-list">${s.rows.map(row).join('')}</div>`;

  /* תרגום ההסברים; מסכי השעון עצמם נשארים בעברית, כמו בצילומים */
  const EN = {
    [`במסך השעון: ${MENU}.`]:'On the watch face: long press MENU (middle left button).',
    'גוללים לסוף הרשימה ובוחרים "מערכת".':'Scroll to the end of the list and choose "מערכת" (System).',
    'בוחרים "תצוגה".':'Choose "תצוגה" (Display).',
    'בוחרים "בזמן פעילות".':'Choose "בזמן פעילות" (During Activity).',
    'מוודאים ש"תצוגה שמופ\' תמיד" מופעלת (המתג ירוק).':'Make sure Always On Display is on (green switch).',
    'חוזרים ל"מערכת" ובוחרים "צליל ורטט".':'Go back to "מערכת" (System) and choose "צליל ורטט" (Sound & Vibe).',
    'מכבים את "חוש המישוש".':'Turn off "חוש המישוש" (Haptics).',
    'גוללים ל"מחווה" ומוודאים שהיא כבויה.':'Scroll to "מחווה" (Gesture) and make sure it is off.',
    'בוחרים "בריאות ורווחה".':'Choose "בריאות ורווחה" (Health & Wellness).',
    'בוחרים "צמיד חיישן דופק".':'Choose "צמיד חיישן דופק" (Wrist Heart Rate).',
    'לוחצים על "סטטוס". מופיע "אוטומטי".':'Press "סטטוס" (Status). It shows "אוטומטי" (Auto).',
    'לוחצים פעם נוספת, עד שכתוב "כבוי".':'Press again until it reads "כבוי" (Off).',
    'בתפריט גוללים עד ⚙ ובוחרים "הגדרות".':'In the menu scroll to ⚙ and choose "הגדרות" (Settings).',
    'ב"הגדרות" בוחרים "מערכת".':'In Settings choose "מערכת" (System).',
    'ב"מערכת" בוחרים "תצוגה".':'In System choose "תצוגה" (Display).',
    'מוודאים ש"תצוגה שמופעלת תמיד" במצב "מופעל".':'Make sure Always On Display is set to "מופעל" (On).',
    'גוללים ל"מחוות פרק כף היד" ומוודאים שהיא כבויה.':'Scroll to "מחוות פרק כף היד" (Wrist Gesture) and make sure it is off.',
    'חוזרים ל"מערכת", גוללים ובוחרים "סיסמה".':'Go back to System, scroll and choose "סיסמה" (Passcode).',
    'בוחרים שוב "סיסמה".':'Choose "סיסמה" (Passcode) again.',
    'בוחרים "ארנק בלבד".':'Choose "ארנק בלבד" (Wallet Only).',
    'בוחרים "חיישנים ואביזרים".':'Choose "חיישנים ואביזרים" (Sensors & Accessories).',
    'לוחצים על "סטטוס".':'Press "סטטוס" (Status).',
    'לוחצים עד שכתוב "כבוי".':'Press until it reads "כבוי" (Off).'
  };

  /* part: 'once' או 'weekly'. המסכים של החלק החד־פעמי באים ראשונים */
  function mount(box, id, en, ml, part){
    const model = MODELS[id], all = model.build ? model.build(ml, en) : model.screens;
    const SCREENS = all.filter(s => (s.part === all[0].part) === (part !== 'weekly'));
    /* כל לשונית זוכרת את הצעד שלה */
    const pos = model.pos || (model.pos = {});
    let at = Math.min(pos[part] || 0, SCREENS.length - 1);
    const t = he => en && !model.build ? EN[he] || he : he;
    const ltr = model.build && ml !== 'he';
    box.innerHTML = `<h4>${en ? 'Simulation: how it looks on the watch' : 'הדמיה: כך זה נראה בשעון'}</h4>
      <p class="sim-note">${en ? model.noteEn : model.note}</p>
      <div class="sim-watch${model.key ? ` ${model.key}` : ''}" dir="ltr">${window.WatchArt.body(id)}<div class="m-screen ${model.cls || ''}${ltr ? ' m-ltr' : ''}" dir="${ltr ? 'ltr' : 'rtl'}" aria-hidden="true"></div><b class="m-key" aria-hidden="true">${model.key ? (en ? 'Top' : 'עליון') : 'MENU'}</b></div>
      <div class="sim-text" aria-live="polite"><p class="sim-say"></p></div>
      <div class="sim-nav"><button type="button" data-d="-1">${en ? 'Back' : 'הקודם'}</button><span></span><button type="button" data-d="1">${en ? 'Next' : 'הבא'}</button></div>`;
    const q = s => box.querySelector(s);
    const [prev, next] = box.querySelectorAll('button');
    function show(){
      const s = SCREENS[at];
      q('.m-screen').innerHTML = face(s, id);
      q('.k-menu').classList.toggle('on', !!s.watchface);
      q('.m-key').hidden = !s.watchface;
      q('.sim-say')[model.build ? 'innerHTML' : 'textContent'] = t(s.say);
      q('.sim-nav span').textContent = en ? `Step ${at + 1} of ${SCREENS.length}` : `צעד ${at + 1} מתוך ${SCREENS.length}`;
      prev.setAttribute('aria-disabled', at === 0);
      next.setAttribute('aria-disabled', at === SCREENS.length - 1);
    }
    box.querySelectorAll('button').forEach(b => b.onclick = () => {
      at = pos[part] = Math.min(SCREENS.length - 1, Math.max(0, at + +b.dataset.d));
      show();
    });
    show();
  }

  return {mount};
})();
