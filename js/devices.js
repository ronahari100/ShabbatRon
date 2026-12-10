/* חיפוש ברשימת הדגמים. השמות זהים בשתי השפות */
{
  const input = el('dev-q'), grid = el('dev-grid'), none = el('dev-none'), status = el('dev-status');
  /* בלי סימנים מעל האותיות, רווחים ומקפים: "fenix8" מוצא את "fēnix 8" */
  const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  /* שמות סדרות שמקלידים בעברית */
  const HEB = [[/פ[ני]+קס/g,'fenix'],[/אפיקס/g,'epix'],[/פורר?א?נר/g,'forerunner'],[/אינסטינ?ק?ט/g,'instinct'],[/ו+י*ו+א?קטיב/g,'vivoactive'],[/ו+א?נו/g,'venu'],
    [/אנדורו/g,'enduro'],[/מא?רק/g,'marq'],[/טקטיקס/g,'tactix'],[/קוו?א?טיקס/g,'quatix'],[/אפרוא?[ץצ]['׳]?/g,'approach'],[/דיסנט/g,'descent']];
  const query = raw => norm(HEB.reduce((s, [he, en]) => s.replace(he, en), raw));
  const cards = [...grid.querySelectorAll('.dev-card')].map(card => ({
    card,
    rows: [...card.querySelectorAll('ul')].map(ul => ({ul, items: [...ul.children].map(li => ({li, key: norm(li.textContent)}))})),
    count: card.querySelector('small')
  }));
  /* כשנכנסים לדף הסדרות סגורות, כדי שהרשימה תהיה קצרה */
  const reset = () => cards.forEach(c => { c.card.open = false; });
  reset();

  function filter(){
    const q = query(input.value);
    /* נכתב משהו בעברית שאינו שם של סדרה: לא להציג את כל הרשימה */
    const unknown = !q && /[\u0590-\u05ff]/.test(input.value);
    let shown = 0;
    cards.forEach(c => {
      let inCard = 0;
      c.rows.forEach(r => {
        let inRow = 0;
        r.items.forEach(i => { const ok = !unknown && (!q || i.key.includes(q)); i.li.hidden = !ok; inRow += ok; });
        r.ul.hidden = !inRow;
        inCard += inRow;
      });
      c.card.hidden = !inCard;
      if (q) c.card.open = inCard > 0;
      c.count.textContent = inCard;
      shown += inCard;
    });
    none.hidden = shown > 0;
    if (!q) reset();
    status.textContent = q && shown ? (shown === 1 ? L('נמצא דגם אחד', '1 model found') : L(`נמצאו ${shown} דגמים`, `${shown} models found`)) : '';
  }
  input.addEventListener('input', filter);
  onLang.push(() => { input.placeholder = L('fēnix 8, Venu 3, Forerunner 265…', 'fēnix 8, Venu 3, Forerunner 265…'); filter(); });
}
