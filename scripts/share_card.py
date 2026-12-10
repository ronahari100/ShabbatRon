"""תמונת השיתוף השבועית (images/og-week.jpg), עם שעון שמציג את הפרשה ואת זמני השבת בתל אביב.
רץ כל לילה ב-GitHub Actions (.github/workflows/share-card.yml), ומשנה משהו רק כשהפרשה או הזמנים מתחלפים.
הרצה ידנית: python scripts/share_card.py [--chrome <path>] [--date 2026-12-13]"""
import argparse, datetime, functools, hashlib, http.server, json, os, re, shutil, subprocess, sys, tempfile, threading, time
from zoneinfo import ZoneInfo
from PIL import Image

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PAGES = ['index.html', 'guide.html', 'devices.html']
URL = 'https://shabbatron.com/images/og-week.jpg'

ap = argparse.ArgumentParser()
ap.add_argument('--chrome', default=shutil.which('google-chrome') or shutil.which('chromium'))
ap.add_argument('--date')
ap.add_argument('--force', action='store_true', help='לצלם גם אם שום דבר לא התחלף')
args = ap.parse_args()

today = args.date or datetime.datetime.now(ZoneInfo('Asia/Jerusalem')).date().isoformat()
read = lambda f: open(os.path.join(ROOT, f), encoding='utf-8', newline='').read()

# אותו היגיון כמו ב-js/live-face.js, רק כדי לדעת אם משהו התחלף
week = json.loads(read('images/faces/live/week.json'))
day = datetime.date.fromisoformat(today)
saturday = day + datetime.timedelta((5 - day.weekday()) % 7)
event = next((e for e in week['events'] if e[0] >= today), ['', ''])
near = min(week['times'], key=lambda t: abs((datetime.date.fromisoformat(t[0]) - saturday).days))
times = near[1:] if abs((datetime.date.fromisoformat(near[0]) - saturday).days) <= 3 else []
design = read('share-card.html').replace('\r\n', '\n')
key = hashlib.sha1(json.dumps([event, times, design], ensure_ascii=False).encode()).hexdigest()[:10]

if not args.force and f'{URL}?w={key}"' in read('index.html') and os.path.exists(os.path.join(ROOT, 'images', 'og-week.jpg')):
    print('no change', today, key)
    sys.exit(0)

class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass

server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=ROOT))
threading.Thread(target=server.serve_forever, daemon=True).start()
with tempfile.TemporaryDirectory(ignore_cleanup_errors=True) as tmp:
    png = os.path.join(tmp, 'card.png')
    subprocess.run([args.chrome, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--no-first-run', f'--user-data-dir={tmp}/profile',
                    '--window-size=1200,630', '--force-device-scale-factor=1', '--virtual-time-budget=15000', f'--screenshot={png}',
                    f'http://127.0.0.1:{server.server_port}/share-card.html?d={today}'], check=True, timeout=120)
    # ב-Windows הדפדפן חוזר לפני שהקובץ נכתב
    for _ in range(120):
        if os.path.exists(png) and os.path.getsize(png):
            break
        time.sleep(.5)
    time.sleep(1)
    card = Image.open(png).convert('RGB')
    card.load()
server.shutdown()

# השעון נשאר שחור אם השכבות לא נטענו. אז לא מעלים תמונה ריקה
lit = sum(card.crop((90, 100, 520, 530)).convert('L').histogram()[91:])
if card.size != (1200, 630) or lit < 3000:
    sys.exit(f'render failed: size {card.size}, lit {lit}')
card.save(os.path.join(ROOT, 'images', 'og-week.jpg'), quality=90, optimize=True)

for page in PAGES:
    text, n = re.subn(r'(property="og:image" content=")[^"]*(")', rf'\g<1>{URL}?w={key}\g<2>', read(page))
    if n != 1:
        sys.exit(f'og:image not found in {page}')
    open(os.path.join(ROOT, page), 'w', encoding='utf-8', newline='').write(text)
print('updated', today, times, key)
