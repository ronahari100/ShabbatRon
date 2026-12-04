/* תפריט בנייד */
{
  const nav = document.querySelector('nav'), btn = document.querySelector('.menu-btn');
  const set = open => { nav.classList.toggle('open', open); btn.setAttribute('aria-expanded', open); };
  btn.onclick = () => set(!nav.classList.contains('open'));
  nav.onclick = e => { if (e.target.closest('a')) set(false); };
  addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { set(false); btn.focus(); } });
}

/* שפת הדף. L('עברית', 'English') */
let page = new URLSearchParams(location.search).get('lang');
try { page = page || localStorage.getItem('lang'); } catch {}
page = page === 'en' ? 'en' : 'he';
const L = (he, en) => page === 'en' ? en : he;

const el = id => document.getElementById(id);
/* כל עמוד מוסיף לכאן את מה שצריך לצייר מחדש. toggled = המשתמש החליף שפה */
const onLang = [];

/* החלפת שפת הדף */
const originals = new Map();
const title = document.title;
function applyLang(toggled){
  const en = page === 'en';
  document.documentElement.lang = page;
  document.documentElement.dir = en ? 'ltr' : 'rtl';
  document.title = en ? document.body.dataset.enTitle : title;
  document.querySelectorAll('[data-en]').forEach(n => {
    if (!originals.has(n)) originals.set(n, n.innerHTML);
    n.innerHTML = en ? n.dataset.en : originals.get(n);
  });
  document.querySelectorAll('[data-en-label]').forEach(n => {
    if (!n.dataset.heLabel) n.dataset.heLabel = n.getAttribute('aria-label');
    n.setAttribute('aria-label', en ? n.dataset.enLabel : n.dataset.heLabel);
  });
  const b = document.querySelector('.lang-btn');
  b.textContent = en ? 'עברית' : 'English';
  b.lang = en ? 'he' : 'en';
  onLang.forEach(f => f(toggled));
}
const saveLang = () => { try { localStorage.setItem('lang', page); } catch {} };
document.querySelector('.lang-btn').onclick = () => {
  page = page === 'en' ? 'he' : 'en';
  saveLang();
  applyLang(true);
};
/* כדי שהשפה מהקישור תישמר גם במעבר בין העמודים */
if (new URLSearchParams(location.search).has('lang')) saveLang();
