/* חיפוש ברשימת הדגמים. השמות זהים בשתי השפות */
{
  const input = el('dev-q'), grid = el('dev-grid'), none = el('dev-none'), status = el('dev-status');
  /* בלי סימנים מעל האותיות, רווחים ומקפים: "fenix8" מוצא את "fēnix 8" */
  const norm = t => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const cards = [...grid.querySelectorAll('.dev-card')].map(card => ({
    card,
    rows: [...card.querySelectorAll('ul')].map(ul => ({ul, items: [...ul.children].map(li => ({li, key: norm(li.textContent)}))})),
    count: card.querySelector('small')
  }));
  /* בטלפון הסדרות סגורות, כדי שהרשימה תהיה קצרה; במחשב פתוחות */
  const narrow = matchMedia('(max-width: 700px)');
  const reset = () => cards.forEach(c => { c.card.open = !narrow.matches; });
  reset();
  narrow.addEventListener('change', () => { if (!input.value) reset(); });

  function filter(){
    const q = norm(input.value);
    let shown = 0;
    cards.forEach(c => {
      let inCard = 0;
      c.rows.forEach(r => {
        let inRow = 0;
        r.items.forEach(i => { const ok = !q || i.key.includes(q); i.li.hidden = !ok; inRow += ok; });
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
