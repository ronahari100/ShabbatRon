/* ציור גוף השעון ופרצוף השעון לכל דגם בהדמיה (SVG). גוף: 400×460, מרכז המסך (200,230). */
window.WatchArt = (() => {
  const polar = (a, r) => [200 + r * Math.cos(a * Math.PI / 180), 230 + r * Math.sin(a * Math.PI / 180)].map(n => n.toFixed(1));
  /* כיתוב על המסגרת, תמיד קריא (בחצי התחתון מסובב ב-180) */
  const label = (a, r, text, size = 9) => {
    const [x, y] = polar(a, r), down = ((a % 360) + 360) % 360 < 180;
    return `<text x="${x}" y="${y}" transform="rotate(${down ? a - 90 : a + 90} ${x} ${y})" text-anchor="middle" dominant-baseline="middle" font-size="${size}" fill="#b9bcc4" font-weight="700" letter-spacing=".5">${text}</text>`;
  };
  const button = (a, r, w, h, menu) => `<g transform="rotate(${a} 200 230)"${menu ? ' class="k-menu"' : ''}>
    <rect x="${200 + r}" y="${230 - h / 2}" width="${w}" height="${h}" rx="5" fill="url(#btn)" stroke="#0b0b0d"/>
    ${[-8, 0, 8].map(d => `<path d="M${200 + r + w - 5} ${230 + d}h4" stroke="#00000070" stroke-width="2"/>`).join('')}</g>`;
  const defs = `<defs>
    <linearGradient id="case" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#55575e"/><stop offset=".35" stop-color="#24252a"/><stop offset=".7" stop-color="#3a3c42"/><stop offset="1" stop-color="#121316"/></linearGradient>
    <linearGradient id="btn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a6d75"/><stop offset=".5" stop-color="#2c2e33"/><stop offset="1" stop-color="#16171a"/></linearGradient>
    <linearGradient id="strap" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#0d0e10"/><stop offset=".5" stop-color="#2a2c31"/><stop offset="1" stop-color="#0d0e10"/></linearGradient>
    <pattern id="nylon" width="6" height="4" patternUnits="userSpaceOnUse"><rect width="6" height="4" fill="#1b1d20"/><path d="M0 1h3M3 3h3" stroke="#34373c" stroke-width="1.4"/></pattern>
  </defs>`;

  const CASES = {
    /* Forerunner 965: גוף עגול ודק, טבעת טיטניום ורצועת סיליקון */
    fr965: () => `
      <path d="M128 0H272L264 92H136Z M136 368H264L272 460H128Z" fill="url(#strap)"/>
      ${[18, 40, 420, 442].map(y => `<rect x="186" y="${y - 4}" width="28" height="8" rx="4" fill="#050506"/>`).join('')}
      <path d="M118 112L128 52H152L160 80H240L248 52H272L282 112Z M118 348L128 408H152L160 380H240L248 408H272L282 348Z" fill="url(#case)"/>
      ${button(-30, 162, 20, 50)}${button(30, 162, 18, 42)}${button(150, 162, 17, 38)}${button(180, 162, 17, 38, true)}${button(210, 162, 17, 38)}
      <circle cx="200" cy="230" r="170" fill="url(#case)" stroke="#0a0a0c" stroke-width="2"/>
      <circle cx="200" cy="230" r="162" fill="none" stroke="#83868f" stroke-width="2.5"/>
      <circle cx="200" cy="230" r="157" fill="#101114"/>
      ${Array.from({length:60}, (_, i) => { const [a, b] = polar(i * 6, 156), [c, d] = polar(i * 6, i % 5 ? 152 : 149); return `<path d="M${a} ${b}L${c} ${d}" stroke="#6d707a" stroke-width="${i % 5 ? 1 : 2}"/>`; }).join('')}
      ${label(210, 143, 'LIGHT')}${label(180, 143, 'UP·MENU', 8)}${label(150, 143, 'DOWN')}${label(-30, 143, 'START·STOP', 8)}${label(30, 143, 'BACK·LAP', 8)}
      <text x="200" y="378" text-anchor="middle" font-size="13" font-weight="900" letter-spacing="2.5" fill="#d6d8de">GARMIN</text>`,

    /* fēnix 8: גוף עבה, מסגרת עם ברגים ומגיני כפתורים */
    fenix8: () => `
      <path d="M122 0H278L268 90H132Z M132 370H268L278 460H122Z" fill="url(#strap)"/>
      ${[20, 44, 416, 440].map(y => `<rect x="184" y="${y - 4}" width="32" height="8" rx="4" fill="#050506"/>`).join('')}
      <path d="M112 108L124 50H156L166 78H234L244 50H276L288 108Z M112 352L124 410H156L166 382H234L244 410H276L288 352Z" fill="url(#case)"/>
      ${button(-30, 166, 22, 50)}${button(30, 166, 20, 44)}${button(150, 166, 19, 40)}${button(180, 166, 19, 40, true)}${button(210, 166, 19, 40)}
      <circle cx="200" cy="230" r="174" fill="url(#case)" stroke="#08080a" stroke-width="3"/>
      <circle cx="200" cy="230" r="165" fill="#2b2d32" stroke="#6f727a" stroke-width="2"/>
      <circle cx="200" cy="230" r="145" fill="#0b0c0e"/>
      ${[0, 60, 120, 240, 270].map(a => { const [x, y] = polar(a, 155); return `<circle cx="${x}" cy="${y}" r="5" fill="#15161a" stroke="#8b8e96" stroke-width="1.5"/>`; }).join('')}
      ${label(210, 155, 'LIGHT')}${label(180, 155, 'UP·MENU', 8)}${label(150, 155, 'DOWN')}${label(-30, 155, 'START', 8)}${label(30, 155, 'BACK')}
      <text x="200" y="385" text-anchor="middle" font-size="13" font-weight="900" letter-spacing="2.5" fill="#d6d8de">GARMIN</text>`,

    /* Venu 4: גוף עגול ודק, מסגרת מתכת חלקה, שני כפתורים בצד ימין */
    venu4: () => `
      <path d="M134 0H266L258 96H142Z M142 364H258L266 460H134Z" fill="url(#strap)"/>
      ${[24, 46, 414, 436].map(y => `<rect x="188" y="${y - 3}" width="24" height="6" rx="3" fill="#050506"/>`).join('')}
      ${button(-32, 150, 16, 36, true)}${button(32, 150, 16, 36)}
      <circle cx="200" cy="230" r="158" fill="url(#case)" stroke="#0a0a0c" stroke-width="2"/>
      <circle cx="200" cy="230" r="150" fill="#0c0d10" stroke="#7d8088" stroke-width="2"/>
      <circle cx="200" cy="230" r="141" fill="#000"/>`,

    /* Venu X1: גוף מרובע ודק עם פינות מעוגלות, שני כפתורים בצד ימין */
    x1: () => `
      <path d="M140 0H260L256 70H144Z M144 390H256L260 460H140Z" fill="url(#strap)"/>
      ${[20, 42, 418, 440].map(y => `<rect x="188" y="${y - 3}" width="24" height="6" rx="3" fill="#050506"/>`).join('')}
      <g class="k-menu"><rect x="342" y="150" width="14" height="40" rx="5" fill="url(#btn)" stroke="#0b0b0d"/></g>
      <rect x="342" y="270" width="14" height="40" rx="5" fill="url(#btn)" stroke="#0b0b0d"/>
      <rect x="48" y="78" width="304" height="304" rx="58" fill="url(#case)" stroke="#0a0a0c" stroke-width="2"/>
      <rect x="57" y="87" width="286" height="286" rx="50" fill="#0c0d10" stroke="#7d8088" stroke-width="2"/>
      <rect x="64" y="94" width="272" height="272" rx="44" fill="#000"/>`,

    /* Instinct AMOLED Tactical: גוף מחוזק עם ברגים, לוחית תחתונה ורצועת בד */
    instinct: () => `
      <path d="M112 0H288L280 96H120Z M120 364H280L288 460H112Z" fill="url(#nylon)"/>
      <path d="M130 0L136 92M270 0L264 92M136 368L130 460M264 368L270 460" stroke="#4a4e55" stroke-width="1.5" stroke-dasharray="6 5" fill="none"/>
      ${button(-30, 168, 22, 52)}${button(30, 168, 22, 52)}${button(150, 168, 20, 44)}${button(180, 168, 20, 44, true)}${button(210, 168, 20, 44)}
      <path d="M118 66H282L338 108L372 178V282L338 352L282 394H118L62 352L28 282V178L62 108Z" fill="url(#case)" stroke="#08090a" stroke-width="3" stroke-linejoin="round"/>
      ${[45, 135, 225, 315].map(a => { const [x, y] = polar(a, 177); return `<circle cx="${x}" cy="${y}" r="13" fill="#202227" stroke="#55585f" stroke-width="2"/><path d="M${x - 6} ${y}h12M${x} ${y - 6}v12" stroke="#0a0a0c" stroke-width="3"/>`; }).join('')}
      <circle cx="200" cy="230" r="164" fill="url(#case)" stroke="#0a0a0c" stroke-width="3"/>
      <circle cx="200" cy="230" r="154" fill="#0e0f12" stroke="#3d4046" stroke-width="2"/>
      <rect x="182" y="68" width="36" height="9" rx="3" fill="#9a9da5"/>
      ${label(210, 143, 'LIGHT')}${label(180, 143, 'UP', 9)}${label(150, 143, 'DOWN')}${label(-30, 143, 'START·STOP', 8)}${label(30, 143, 'BACK')}
      <text x="200" y="91" text-anchor="middle" font-size="12" font-weight="900" letter-spacing="2" fill="#d6d8de">GARMIN</text>
      <rect x="170" y="367" width="60" height="13" rx="2" fill="#2d2f35" stroke="#6b6e76"/>
      <text x="200" y="376.5" text-anchor="middle" font-size="8" font-weight="700" letter-spacing="1" fill="#c9ccd3">TACTICAL</text>
      <path d="M140 394H260L252 416H148Z" fill="#3a3c42" stroke="#0a0a0c"/>
      <path d="M158 398H198V411H161Z M202 398H242L239 411H202Z" fill="#c8cbd0"/>`
  };

  /* ספרות בסגנון מסך LCD */
  const SEG = {0:'abcdef', 1:'bc', 2:'abged', 3:'abgcd', 4:'fgbc', 5:'afgcd', 6:'afgedc', 7:'abc', 8:'abcdefg', 9:'abcfgd'};
  const BARS = {a:'M3 0H17L14 4H6Z', b:'M18 1V17L14 15V5Z', c:'M18 19V35L14 31V21Z', d:'M3 36H17L14 32H6Z', e:'M2 19L6 21V31L2 35Z', f:'M2 1L6 5V15L2 17Z', g:'M3 18L6 16H14L17 18L14 20H6Z'};
  const digits = (text, x, y, scale) => [...text].map((n, i) =>
    `<g transform="translate(${x + i * 25 * scale} ${y}) skewX(-6) scale(${scale})">${[...SEG[n]].map(k => `<path d="${BARS[k]}"/>`).join('')}</g>`).join('');

  const FACES = {
    instinct: () => `
      <rect y="80" width="200" height="48" fill="#06290f"/>
      <path d="M14 44H112M10 62H108M0 80H200M0 128H200M100 128V152M34 153H80L90 170M166 153H120L110 170" stroke="#3a4046" fill="none"/>
      <g font-family="Roboto,sans-serif" font-weight="700" font-size="13" fill="#8bf04a">
        <rect x="76" y="19" width="16" height="9" rx="2" fill="#e6df63"/><text x="96" y="28">75%</text>
        <text x="62" y="57" fill="#e6df63">♥</text><text x="77" y="57">64</text>
        <text x="48" y="76" fill="#e6df63">👣</text><text x="68" y="76">4820</text>
      </g>
      <circle cx="152" cy="56" r="21" fill="#116b1f" stroke="#7cf03a" stroke-width="2"/>
      <g font-family="'Noto Sans Hebrew',sans-serif" font-weight="700" font-size="11" fill="#fff" text-anchor="middle"><text x="152" y="53">דצמ</text><text x="152" y="68">3</text></g>
      <g fill="#8dff2f">${digits('1450', 22, 86, 1)}${digits('36', 128, 86, .55)}</g>
      <g font-family="Roboto,sans-serif" font-weight="700" font-size="13" fill="#fff" text-anchor="middle">
        <text x="70" y="145">⛅ 15°</text><text x="132" y="145">▲ 36</text><text x="100" y="168" font-size="12">0622 ☀ 1635</text>
      </g>`,
    /* כמו פרצוף השעון בסרטון מה־Venu 4 */
    venu4: () => `
      <defs><linearGradient id="vh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4d6d"/><stop offset="1" stop-color="#e0306a"/></linearGradient>
      <linearGradient id="vm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#ff9ac0"/></linearGradient></defs>
      <g font-family="'Roboto Condensed',Roboto,sans-serif" font-weight="700">
        <text x="100" y="40" text-anchor="middle" font-size="10" fill="#9aa0aa" letter-spacing="1.5">GARMIN</text>
        <text x="134" y="104" text-anchor="middle" font-size="66" fill="url(#vh)">10</text>
        <text x="134" y="166" text-anchor="middle" font-size="66" fill="url(#vm)">20</text>
        <text x="58" y="72" text-anchor="middle" font-size="12" fill="#fff" font-family="'Noto Sans Hebrew',sans-serif">א׳ 6</text>
        <g font-size="12" fill="#fff"><text x="36" y="102"><tspan fill="#4aa3ff">▮</tspan> 54</text><text x="36" y="128"><tspan fill="#31c46a">▲</tspan> 848</text><text x="36" y="154"><tspan fill="#ff4d6d">♥</tspan> 62</text></g>
      </g>`,

    fenix8: () => `
      <g fill="none" stroke-width="6">
        ${[['#8d4bd1', 215, 240], ['#2f7fe0', 244, 269], ['#31c46a', 273, 298], ['#f2c230', 302, 327], ['#ef5a3c', 331, 356]].map(([c, a, b]) => {
          const p = d => `${(100 + 90 * Math.cos(d * Math.PI / 180)).toFixed(1)} ${(100 + 90 * Math.sin(d * Math.PI / 180)).toFixed(1)}`;
          return `<path d="M${p(a)}A90 90 0 0 1 ${p(b)}" stroke="${c}"/>`; }).join('')}
      </g>
      <g font-family="'Roboto Condensed',Roboto,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">
        <text x="100" y="36" font-size="11" letter-spacing="1.5">FĒNIX</text>
        <text x="100" y="96" font-size="62" fill="#c9ced6">03</text>
        <text x="100" y="152" font-size="62" fill="#ff5a6e">10</text>
        <g font-size="12"><text x="38" y="88">♥ 62</text><text x="38" y="124">▲ 4</text><text x="162" y="88">75%</text><text x="162" y="124">6.2K</text><text x="100" y="178">32°</text></g>
      </g>`,
    fr965: () => `
      <g fill="none" stroke-width="5" stroke-linecap="round">
        <path d="M24 148A92 92 0 0 1 24 52" stroke="#17333a"/><path d="M24 148A92 92 0 0 1 10 90" stroke="#2fd0e8"/>
        <path d="M176 52A92 92 0 0 1 176 148" stroke="#3a2417"/><path d="M176 148A92 92 0 0 0 190 90" stroke="#ff8a2a"/>
      </g>
      <g font-family="'Noto Sans Hebrew',Roboto,sans-serif" font-weight="700" text-anchor="middle" fill="#fff">
        <text x="100" y="34" font-size="12" fill="#9aa0aa" direction="rtl">יום ה׳ 3 בדצמ׳</text>
        <g font-family="'Roboto Condensed',Roboto,sans-serif" font-size="68"><text x="100" y="100">14</text><text x="100" y="157" fill="#2fd0e8">50</text></g>
        <text x="46" y="106" font-size="12">♥ 64</text><text x="156" y="106" font-size="12">75%</text>
        <text x="100" y="180" font-size="11" fill="#9aa0aa" direction="rtl">4,820 צעדים</text>
      </g>`
  };

  return {
    body: id => `<svg viewBox="0 0 400 460" aria-hidden="true">${defs}${CASES[id]()}</svg>`,
    face: id => `<svg class="m-dial" viewBox="0 0 200 200" direction="ltr">${(FACES[id] || FACES.venu4)()}</svg>`
  };
})();
