(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasIO = 'IntersectionObserver' in window;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  
  const topbar = $('.topbar');
  const links = $$('.nav a');
  const targets = links.map((a) => $(a.getAttribute('href')));
  let ticking = false;
  const onScroll = () => {
    ticking = false;
    const y = window.scrollY;
    topbar.classList.toggle('is-stuck', y > 8);
    let current = -1;
    const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 4;
    targets.forEach((t, i) => { if (t && t.getBoundingClientRect().top <= window.innerHeight * 0.35) current = i; });
    if (atBottom) current = links.length - 1;
    links.forEach((a, i) => a.classList.toggle('is-active', i === current));
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  
  const reveals = $$('[data-reveal]');
  if (reduced || !hasIO) {
    reveals.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.filter((e) => e.isIntersecting).forEach((e, i) => {
        const el = e.target;
        el.style.transitionDelay = `${i * 90}ms`;
        el.classList.add('is-in');
        io.unobserve(el);
        setTimeout(() => { el.style.transitionDelay = ''; }, 1200 + i * 90);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  }

  
  const runCount = (el) => {
    const end = parseInt(el.dataset.countup, 10);
    if (reduced) { el.textContent = end.toLocaleString('en-US'); return; }
    const t0 = performance.now();
    const step = (t) => {
      const k = Math.min(1, (t - t0) / 1400);
      el.textContent = Math.round(end * (1 - Math.pow(1 - k, 3))).toLocaleString('en-US');
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if (hasIO) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { runCount(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.6 });
    $$('[data-countup]').forEach((el) => cio.observe(el));
  }

  
  const H = 'fill="url(#hatch)"';
  const P = 'fill="#FFFEF9"';
  const DOODLES = {
    reel: `<circle cx="30" cy="30" r="25" ${H}/><circle cx="30" cy="15" r="6" ${P}/><circle cx="44.3" cy="25.4" r="6" ${P}/><circle cx="38.8" cy="42.1" r="6" ${P}/><circle cx="21.2" cy="42.1" r="6" ${P}/><circle cx="15.7" cy="25.4" r="6" ${P}/><circle cx="30" cy="30" r="2.6"/><path d="M47 47c5 5 9 8 15 10M43 52c4 5 9 8 14 10"/>`,
    strip: `<g transform="rotate(-10 32 32)"><rect x="4" y="18" width="56" height="28" rx="2"/><path d="M4 24h56M4 40h56M18 24v16M32 24v16M46 24v16"/><rect x="19.5" y="25.5" width="11" height="13" ${H} stroke="none"/><path d="M7 21h50M7 43h50" stroke-dasharray="2 4" stroke-width="1.6"/></g>`,
    clapper: `<rect x="9" y="28" width="46" height="28" rx="3"/><path d="M16 38h22M16 46h14" stroke-width="1.8"/><g transform="rotate(-14 9 27)"><rect x="9" y="18" width="46" height="9" rx="1.5" ${H}/><path d="M18 18l-4 9M29 18l-4 9M40 18l-4 9M51 18l-4 9"/></g>`,
    camera: `<circle cx="18" cy="20" r="9" ${H}/><circle cx="37" cy="20" r="9"/><circle cx="18" cy="20" r="2"/><circle cx="37" cy="20" r="2"/><rect x="8" y="30" width="36" height="22" rx="3"/><path d="M44 37l13-7v22l-13-7z"/>`,
    book: `<path d="M32 18c-6-5-16-6-25-4v34c9-2 19-1 25 4 6-5 16-6 25-4V14c-9-2-19-1-25 4z"/><path d="M32 18v34"/><path d="M33 19c5-4 14-4 22-3v31c-8-1-16 0-22 4z" ${H} stroke="none"/><path d="M12 23c5-1 10 0 15 2M12 30c5-1 10 0 15 2M12 37c5-1 10 0 15 2" stroke-width="1.6"/>`,
    cap: `<path d="M4 26l28-12 28 12-28 12z" ${H}/><path d="M16 31v11c9 6 23 6 32 0V31"/><path d="M55 28v15"/><circle cx="55" cy="46" r="2.5"/>`,
    pencil: `<path d="M12 52l4-14 28-28 10 10-28 28z"/><path d="M16 38l10 10M39 15l10 10"/><path d="M12 52l5-1.3-3.7-3.7z" fill="currentColor"/>`,
    flowchart: `<rect x="22" y="6" width="20" height="12" rx="2" ${H}/><rect x="5" y="42" width="20" height="12" rx="2"/><rect x="39" y="42" width="20" height="12" rx="2"/><path d="M32 18v10M15 42V28h34v14"/><path d="M12 38l3 4 3-4M46 38l3 4 3-4" stroke-width="1.8"/>`,
    ticket: `<g transform="rotate(-12 32 32)"><path d="M6 20h52v7a5 5 0 0 0 0 10v7H6v-7a5 5 0 0 0 0-10z" ${H}/><path d="M20 21v22" stroke-dasharray="3 3"/><path d="M27 29h22M27 36h14" stroke-width="1.8"/></g>`,
    popcorn: `<path d="M15 30l5 26h24l5-26z"/><path d="M25 30l1.5 26M39 30l-1.5 26"/><path d="M18 30l2 9h24l2-9" ${H} stroke="none"/><path d="M13 30c-4-6 2-12 7-9 1-6 9-7 11-2 3-5 11-3 11 3 6-1 9 6 5 8"/>`,
    megaphone: `<path d="M8 26h11l27-12v36L19 38H8z"/><path d="M13 38l4 12h6l-3-12"/><path d="M53 23c4 5 4 13 0 18M57 18c7 8 7 20 0 28" stroke-width="1.8"/><path d="M19 26v12" ${H}/>`,
    play: `<rect x="7" y="11" width="50" height="42" rx="9"/><path d="M27 22v20l16-10z" ${H}/>`,
    sparkle: `<path d="M32 4c2 15 12 26 28 28-16 2-26 13-28 28-2-15-12-26-28-28 16-2 26-13 28-28z" ${H}/>`,
    bulb: `<path d="M22 38c-6-5-8-12-6-19 3-9 13-13 22-10 9 4 12 14 8 22-2 3-4 5-6 7v6H24z" ${H}/><path d="M24 50h16M26 56h12"/><path d="M32 44V32l-4-4M32 32l4-4" stroke-width="1.6"/>`,
  };
  const GLYPHS = { sum: '∑', fx: 'f(x)', lambda: 'λ', partial: '∂', pi: 'π', integral: '∫' };
  const LAYOUTS = {
    hero: [
      ['reel', 4, 6, 72, -8, 2], ['sparkle', 12, 15, 22, 0, 2], ['cap', 3.5, 22, 58, -10, 1], ['sum', 10, 31, 110, -6, 0],
      ['strip', 5, 41, 70, 6, 1], ['pencil', 11, 51, 46, 10, 0], ['clapper', 4, 60, 62, -6, 2], ['lambda', 10, 70, 100, 8, 0],
      ['popcorn', 4, 79, 54, 6, 1], ['flowchart', 9.5, 90, 56, -4, 2], ['sparkle', 3, 97, 18, 0, 1],
      ['book', 95, 5, 64, 8, 1], ['sparkle', 88.5, 11, 20, 0, 2], ['camera', 96, 19, 66, -6, 2], ['fx', 90.5, 29, 120, -4, 0],
      ['ticket', 95, 39, 58, 10, 1], ['megaphone', 90, 49, 54, -12, 2], ['partial', 96, 58, 100, 6, 0], ['play', 92.5, 68, 52, 4, 1],
      ['reel', 97, 78, 54, 12, 2], ['bulb', 90.5, 87, 50, -8, 1], ['sparkle', 96.5, 95, 20, 0, 2],
    ],
    sparse: [
      ['reel', 5, 18, 58, -10, 1], ['sparkle', 11, 34, 20, 0, 2], ['integral', 6, 62, 110, -6, 0], ['clapper', 9, 88, 52, 6, 2],
      ['book', 95, 16, 58, 8, 1], ['pi', 91, 46, 100, 6, 0], ['sparkle', 96, 66, 22, 0, 2], ['flowchart', 94, 88, 52, -4, 1],
    ],
  };
  const DEPTH = [0.35, 0.7, 1.15];
  const fields = $$('[data-doodles]').map((field) => {
    const layers = [[], [], []];
    (LAYOUTS[field.dataset.doodles] || []).forEach(([kind, x, y, s, r, d], i) => {
      const style = `left:${x}%;top:${y}%;--s:${s}px;--r:${r}deg;--d:${7 + ((i * 1.7) % 6)}s;--dl:-${((i * 0.9) % 7).toFixed(1)}s`;
      if (GLYPHS[kind]) {
        const g = GLYPHS[kind];
        layers[d].push(`<span class="dd dd-glyph" style="${style};font-size:${Math.round(s / Math.max(1, g.length * 0.42))}px">${g}</span>`);
      } else {
        layers[d].push(`<span class="dd" style="${style}"><svg viewBox="0 0 64 64">${DOODLES[kind]}</svg></span>`);
      }
    });
    field.innerHTML = layers.map((items, d) => `<div class="dd-layer" data-depth="${d}">${items.join('')}</div>`).join('');
    return { field, layers: $$('.dd-layer', field) };
  });
  if (fields.length && !reduced) {
    const pointer = { x: 0, y: 0 };
    let frame = 0;
    const paint = () => {
      frame = 0;
      fields.forEach(({ field, layers }) => {
        const r = field.getBoundingClientRect();
        if (r.bottom < -200 || r.top > innerHeight + 200) return;
        const rel = r.top / innerHeight;
        layers.forEach((layer, d) => {
          const f = DEPTH[d];
          layer.style.transform = `translate3d(${(pointer.x * 14 * f).toFixed(1)}px, ${(pointer.y * 10 * f + rel * 26 * f).toFixed(1)}px, 0)`;
        });
      });
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(paint); };
    addEventListener('pointermove', (e) => { pointer.x = e.clientX / innerWidth - 0.5; pointer.y = e.clientY / innerHeight - 0.5; schedule(); }, { passive: true });
    addEventListener('scroll', schedule, { passive: true });
    paint();
  }

  
  const cw = $('[data-credits-wave]');
  if (cw) {
    const names = $$('.frames li').map((li) => li.textContent.trim());
    const NS = 'http://www.w3.org/2000/svg';
    const W = 1080, Hh = 236, CY = 112, A = 11, LAMBDA = 620, PH = 0.7;
    const X0 = 96, X1 = 1068, HALF = 50, FR = 31;
    const y = (x) => CY + A * Math.sin((2 * Math.PI * (x - X0)) / LAMBDA + PH);
    const slope = (x) => (A * 2 * Math.PI / LAMBDA) * Math.cos((2 * Math.PI * (x - X0)) / LAMBDA + PH);
    const line = (a, b, off, step = 6) => {
      const pts = [];
      for (let x = a; x < b; x += step) pts.push([x, y(x) + off]);
      pts.push([b, y(b) + off]);
      return pts;
    };
    const d = (pts) => 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
    const band = (a, b, top, bot) => d(line(a, b, top).concat(line(a, b, bot).reverse())) + 'Z';

    const build = () => {
      const svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('viewBox', `0 0 ${W} ${Hh}`);
      svg.setAttribute('aria-hidden', 'true');
      document.body.appendChild(svg);
      const probe = document.createElementNS(NS, 'text');
      probe.setAttribute('class', 'cw-name');
      svg.appendChild(probe);
      let fs = 25;
      const measure = () => names.map((n) => { probe.setAttribute('font-size', fs); probe.textContent = n; return probe.getComputedTextLength(); });
      const F0 = 214, F1 = 1056, GAP = 10, PAD = 20;
      let ws = measure();
      while (fs > 16 && ws.reduce((a, b) => a + b, 0) + names.length * 2 * PAD + (names.length - 1) * GAP > F1 - F0) { fs -= 1; ws = measure(); }
      const extra = (F1 - F0) - ws.reduce((a, b) => a + b, 0) - (names.length - 1) * GAP;
      const per = extra / names.length;
      probe.remove();

      let x = F0;
      let frames = '', texts = '', defs = '', lines = '';
      ws.forEach((w, i) => {
        const fw = w + per, a = x, b = x + fw, c = (a + b) / 2;
        frames += `<path class="cw-frame" d="${band(a, b, -FR, FR)}"/>`;
        defs += `<path id="cwp${i}" d="${d(line(a - 40, b + 40, 8, 4))}"/>`;
        texts += `<text class="cw-name" font-size="${fs}"><textPath href="#cwp${i}" startOffset="50%" text-anchor="middle">${names[i]}</textPath></text>`;
        const ul = w * 0.36;
        lines += `<path d="${d(line(c - ul, c + ul, 19 + (i % 2), 4))}"/>`;
        x = b + GAP;
      });

      let holes = '';
      for (let hx = 222; hx < X1 - 8; hx += 21) {
        const ang = (Math.atan(slope(hx)) * 180 / Math.PI).toFixed(2);
        [-41, 41].forEach((off) => { holes += `<rect x="-4.6" y="-3.2" width="9.2" height="6.4" rx="1.7" transform="translate(${hx.toFixed(1)} ${(y(hx) + off).toFixed(1)}) rotate(${ang})"/>`; });
      }

      const ly = y(186);
      svg.innerHTML = `
        <defs>
          <linearGradient id="cwg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFEF7"/><stop offset="1" stop-color="#FFF4D4"/></linearGradient>
          <filter id="cwsh" x="-5%" y="-30%" width="110%" height="160%"><feDropShadow dx="0" dy="8" stdDeviation="7" flood-color="#3C2D00" flood-opacity=".22"/></filter>
          ${defs}
        </defs>
        <g class="cw-sparks">
          <use href="#spark" class="cw-spark" x="330" y="6" width="22" height="22"/>
          <use href="#spark" class="cw-spark" x="905" y="2" width="26" height="26" style="animation-delay:-1.4s"/>
          <use href="#spark" class="cw-spark cw-spark--grey" x="990" y="20" width="18" height="18" style="animation-delay:-2.2s"/>
          <use href="#spark" class="cw-spark" x="640" y="198" width="20" height="20" style="animation-delay:-0.7s"/>
          <use href="#spark" class="cw-spark cw-spark--grey" x="1040" y="196" width="16" height="16" style="animation-delay:-2.8s"/>
          <use href="#spark" class="cw-spark" x="150" y="205" width="22" height="22" style="animation-delay:-1.9s"/>
        </g>
        <path d="M70 168C44 196 18 178 14 206S40 236 52 222" fill="none" stroke="#1A1815" stroke-width="24" stroke-linecap="round"/>
        <path d="M70 168C44 196 18 178 14 206S40 236 52 222" fill="none" stroke="#FFFEF9" stroke-width="5" stroke-dasharray="5 6"/>
        <g class="cw-roll">
          <g filter="url(#cwsh)"><path d="${band(X0, X1, -HALF, HALF)}" fill="#1A1815" stroke="#1A1815" stroke-width="6" stroke-linejoin="round"/></g>
          <g fill="#FFFEF9">${holes}</g>
          <g fill="url(#cwg)" stroke="url(#cwg)" stroke-width="5" stroke-linejoin="round">${frames}</g>
          <g fill="none" stroke="#F2B200" stroke-width="2.6" stroke-linecap="round" opacity=".85">${lines}</g>
          ${texts}
          <g transform="translate(186 ${ly.toFixed(1)}) rotate(${(Math.atan(slope(186)) * 180 / Math.PI - 3).toFixed(2)})">
            <rect x="-17" y="-62" width="34" height="124" rx="7" fill="#2C2924" stroke="#FFD43B" stroke-width="1.5" stroke-opacity=".5"/>
            <text class="cw-label" transform="rotate(-90)" text-anchor="middle" dominant-baseline="central">DIRECTED BY</text>
          </g>
        </g>
        <g transform="translate(86 ${y(86).toFixed(1)})">
          <path d="M-58 -64l-14-26M-38 -74l-2-24M-78 -44l-22-12" fill="none" stroke="#F2B200" stroke-width="6" stroke-linecap="round"/>
          <circle r="76" fill="#1A1815"/>
          <circle r="70" fill="#2C2924"/>
          <g class="cw-spin">
            <circle r="64" fill="#3B3730"/>
            ${[0, 1, 2, 3, 4, 5].map((k) => { const t = k * Math.PI / 3 - Math.PI / 2; return `<ellipse cx="${(38 * Math.cos(t)).toFixed(1)}" cy="${(38 * Math.sin(t)).toFixed(1)}" rx="15" ry="17" transform="rotate(${k * 60} ${(38 * Math.cos(t)).toFixed(1)} ${(38 * Math.sin(t)).toFixed(1)})" fill="#FFF9E6"/>`; }).join('')}
            <circle r="13" fill="#FFD43B" stroke="#1A1815" stroke-width="3"/>
            <circle r="4.5" fill="#1A1815"/>
          </g>
        </g>`;
      svg.remove();
      cw.appendChild(svg);

      const roll = $('.cw-roll', svg);
      const clip = document.createElementNS(NS, 'clipPath');
      clip.id = 'cwclip';
      const r = document.createElementNS(NS, 'rect');
      r.setAttribute('x', '0'); r.setAttribute('y', '-20'); r.setAttribute('height', String(Hh + 40));
      r.setAttribute('width', reduced ? String(W) : '120');
      clip.appendChild(r);
      $('defs', svg).appendChild(clip);
      roll.setAttribute('clip-path', 'url(#cwclip)');
      const unroll = () => {
        if (reduced) return;
        const t0 = performance.now();
        const step = (t) => {
          const k = Math.min(1, (t - t0) / 1700);
          r.setAttribute('width', String(120 + (W - 120) * (1 - Math.pow(1 - k, 3))));
          if (k < 1) requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      };
      const host = cw.closest('.credits');
      if (host.classList.contains('is-in') || !hasIO) unroll();
      else new MutationObserver((m, o) => { if (host.classList.contains('is-in')) { o.disconnect(); unroll(); } }).observe(host, { attributes: true, attributeFilter: ['class'] });
    };
    (document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(build);
  }

  
  const tv = $('#walkthrough');
  if (tv) {
    const wrap = tv.closest('.tv-wrap');
    const frameEl = $('iframe', tv);
    const glass = $('.tv-glass', tv);
    const view = $('.tv-view', tv);
    const fullLabel = $('[data-full-label]', tv);
    const fit = () => {
      const w = glass.clientWidth, h = glass.clientHeight;
      if (!w || !h) return;
      const base = wrap.classList.contains('is-cinema') ? 1240 : 1440;
      const k = Math.min(1, w / base);
      view.style.setProperty('--tvs', k.toFixed(4));
      view.style.width = `${Math.ceil(w / k)}px`;
      view.style.height = `${Math.ceil(h / k)}px`;
    };
    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(glass);
    
    const hint = $('.tv-hint', tv), panelSound = $('.tv-panel [data-tv="sound"]', tv);
    const placeHint = () => {
      if (!hint || !panelSound) return;
      const t = tv.getBoundingClientRect(), b = panelSound.getBoundingClientRect();
      tv.style.setProperty('--hint-y', `${(b.top + b.height / 2 - t.top).toFixed(0)}px`);
    };
    if ('ResizeObserver' in window) new ResizeObserver(placeHint).observe(tv);
    addEventListener('load', placeHint);
    fit();
    
    let muted = true;                 
    const soundBtns = $$('[data-tv="sound"]', wrap);
    const syncSound = () => {
      wrap.classList.toggle('is-muted', muted);
      soundBtns.forEach((b) => {
        b.setAttribute('aria-pressed', String(!muted));
        b.title = muted ? 'Turn the sound on' : 'Turn the sound off';
        const l = $('[data-sound-label]', b);
        if (l) l.textContent = muted ? 'Sound off' : 'Sound on';
      });
    };
    const innerVideo = () => { try { return frameEl.contentDocument && frameEl.contentDocument.getElementById('finalVideo'); } catch (e) { return null; } };
    const applySound = () => {
      try { if (frameEl.contentWindow) frameEl.contentWindow.mutedByChoice = muted; } catch (e) {  }
      const v = innerVideo();
      if (!v || v.muted === muted) return;
      const wasPlaying = !v.paused;
      v.muted = muted;
      if (wasPlaying && v.paused) v.play().catch(() => { v.muted = true; v.play().catch(() => {}); });
    };
    frameEl.addEventListener('load', () => {
      applySound();
      const v = innerVideo();
      if (v) v.addEventListener('volumechange', () => { if (v.muted !== muted) { muted = v.muted; syncSound(); } });
    });
    syncSound();
    const start = (fresh) => {
      const src = frameEl.dataset.src;
      if (fresh || !frameEl.getAttribute('src')) frameEl.src = fresh ? `${src}?r=${Date.now()}` : src;
      tv.classList.add('is-live');
    };
    
    const cinema = $('.cinema', wrap);
    const SCREEN = { x: 665, y: 334, w: 270, h: 150 }; 
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let timer = 0;
    const later = (fn, ms) => { clearTimeout(timer); timer = setTimeout(fn, calm ? 0 : ms); };
    const aim = () => {
      const vw = innerWidth, vh = innerHeight, s = Math.max(vw / 1600, vh / 900);
      const x = (vw - 1600 * s) / 2 + SCREEN.x * s, y = (vh - 900 * s) / 2 + SCREEN.y * s;
      const w = SCREEN.w * s, h = SCREEN.h * s;
      const gw = glass.offsetWidth || vw, gh = glass.offsetHeight || vh;
      wrap.style.setProperty('--shot', `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(w / gw).toFixed(4)}, ${(h / gh).toFixed(4)})`);
      wrap.style.setProperty('--cx', `${(x + w / 2).toFixed(1)}px`);
      wrap.style.setProperty('--cy', `${(y + h / 2).toFixed(1)}px`);
      wrap.style.setProperty('--k', (vw / w).toFixed(3));
    };
    const enter = () => {
      if (wrap.classList.contains('is-cinema')) return;
      start(false);
      glass.style.transition = 'none';
      wrap.classList.remove('is-fading', 'is-zoomed');
      wrap.classList.add('is-cinema');
      document.body.classList.add('is-cinema');
      cinema.setAttribute('aria-hidden', 'false');
      aim();
      fit();
      void glass.offsetWidth;
      glass.style.transition = '';
      later(() => {
        wrap.classList.add('is-zoomed');
        $('.tv-leave', wrap).focus({ preventScroll: true });
      }, 900);
    };
    const leave = () => {
      if (!wrap.classList.contains('is-cinema')) return;
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      aim();
      wrap.classList.remove('is-zoomed');
      later(() => {
        wrap.classList.add('is-fading');
        later(() => {
          glass.style.transition = 'none';
          wrap.classList.remove('is-cinema', 'is-fading');
          document.body.classList.remove('is-cinema');
          cinema.setAttribute('aria-hidden', 'true');
          fit();
          void glass.offsetWidth;
          glass.style.transition = '';
        }, 450);
      }, 1150);
    };
    addEventListener('resize', () => { if (wrap.classList.contains('is-cinema')) aim(); });
    wrap.addEventListener('click', (e) => {
      const b = e.target.closest('[data-tv]');
      if (!b) return;
      const act = b.dataset.tv;
      if (act === 'start') start(false);
      else if (act === 'restart') start(true);
      else if (act === 'cinema') enter();
      else if (act === 'leave') leave();
      else if (act === 'sound') { muted = !muted; syncSound(); applySound(); }
      else if (act === 'full') {
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {});
      }
    });
    document.addEventListener('fullscreenchange', () => { if (fullLabel) fullLabel.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });
    addEventListener('keydown', (e) => { if (e.key === 'Escape' && wrap.classList.contains('is-cinema') && !document.fullscreenElement) leave(); });
  }

  
  $$('.mc-pic video').forEach((v) => {
    const from = Number(v.dataset.from) || 0;
    if (from) v.addEventListener('timeupdate', () => { if (v.currentTime < from) v.currentTime = from; });
    if (reduced || !hasIO) return;
    new IntersectionObserver(([e]) => { if (e.isIntersecting) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause(); }, { threshold: 0.3 }).observe(v);
  });

  
  const sw = $('.switcher');
  if (sw) {
    const tabs = $$('.sw-item', sw);
    const toggle = $('[data-pz]', sw);
    const onLabel = $('[data-pz-on]', sw);
    const screen = $('.sw-screen', sw);
    const embed = $('.sw-embed', sw);
    const tag = $('.sw-tag', sw);
    const desc = $('.sw-desc', sw);
    const lineEl = $('.sw-line span', sw);
    const bar = $('.sw-bar i', sw);
    let style = tabs[0].dataset.style;
    let pz = false;
    let inView = false;
    let raf = 0;
    let want = '';
    let capT = 0;
    const player = () => { try { return embed.contentWindow && embed.contentWindow.AB; } catch (err) { return null; } };
    const setLine = (text) => {
      if (text === want) return;
      want = text;
      clearTimeout(capT);
      if (reduced) { lineEl.textContent = text; return; }
      lineEl.classList.add('is-swap');
      capT = setTimeout(() => { lineEl.textContent = want; lineEl.classList.remove('is-swap'); }, 130);
    };
    const tick = () => {
      const ab = player();
      if (ab && ab.style() === style) {
        const t = ab.time(), cues = ab.cues();
        let k = -1;
        cues.forEach((c, i) => { if (t >= c.start - 0.05) k = i; });
        setLine(k >= 0 ? cues[k].text : '');
        bar.style.width = `${(t / ab.duration()) * 100}%`;
      }
      raf = requestAnimationFrame(tick);
    };
    const apply = () => {
      const ab = player();
      if (!ab) return;
      if (ab.style() !== style) ab.load(style, pz); else ab.setPz(pz);
      if (inView) ab.play(); else ab.pause();
    };
    embed.addEventListener('load', apply);
    const paint = (swap) => {
      const t = tabs.find((b) => b.dataset.style === style);
      onLabel.textContent = `on ${t.querySelector('b').textContent}`;
      desc.textContent = t.dataset.cap;
      tag.classList.toggle('is-on', pz);
      if (!embed.getAttribute('src')) { embed.src = `${embed.dataset.src.split("?")[0]}?v=3&s=${style}${pz ? '&pz=1' : ''}`; return; }
      if (swap && !reduced) {
        screen.classList.add('is-swapping');
        setTimeout(() => { apply(); screen.classList.remove('is-swapping'); }, 160);
      } else apply();
    };
    const select = (btn, focus) => {
      tabs.forEach((t) => { const on = t === btn; t.setAttribute('aria-selected', String(on)); t.tabIndex = on ? 0 : -1; });
      if (focus) btn.focus();
      style = btn.dataset.style;
      want = '';
      paint(true);
    };
    tabs.forEach((t) => t.addEventListener('click', () => select(t, false)));
    $('.sw-list', sw).addEventListener('keydown', (e) => {
      const at = tabs.indexOf(document.activeElement);
      if (at < 0) return;
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[e.key];
      let next = null;
      if (step) next = (at + step + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      select(tabs[next], true);
    });
    toggle.addEventListener('click', () => {
      pz = toggle.getAttribute('aria-checked') !== 'true';
      toggle.setAttribute('aria-checked', String(pz));
      paint(false);
    });
    const io = hasIO ? new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      if (inView && !embed.getAttribute('src')) paint(false);
      const ab = player();
      if (ab) { if (inView) ab.play(); else ab.pause(); }
      cancelAnimationFrame(raf);
      if (inView) raf = requestAnimationFrame(tick);
    }, { threshold: 0.15 }) : null;
    if (io) io.observe(sw); else { inView = true; paint(false); raf = requestAnimationFrame(tick); }
  }

  
  const demo = $('.demo');
  if (demo) {
    const dv = $('.demo-video', demo);
    const dcap = $('.demo-cap', demo);
    const items = $$('.demo-list button', demo);
    let caps = null;
    let note = '';
    const pick = async (btn) => {
      items.forEach((b) => b.setAttribute('aria-selected', String(b === btn)));
      note = btn.dataset.note || '';
      dcap.textContent = note;
      caps = null;
      dv.src = btn.dataset.src;
      const p = dv.play();
      if (p && p.catch) p.catch(() => {});
      if (btn.dataset.captions) {
        try {
          const j = await (await fetch(btn.dataset.captions)).json();
          if (btn.getAttribute('aria-selected') === 'true') caps = j.captions || null;
        } catch (err) { caps = null; }
      }
    };
    dv.addEventListener('timeupdate', () => {
      if (!caps) return;
      let line = note;
      caps.forEach((c) => { if (dv.currentTime >= c.t) line = c.text; });
      if (dcap.textContent !== line) dcap.textContent = line;
    });
    items.forEach((b) => b.addEventListener('click', () => pick(b)));
    $$('[data-demo-open]').forEach((b) => b.addEventListener('click', () => {
      if (typeof demo.showModal === 'function') demo.showModal(); else demo.setAttribute('open', '');
      const cur = items.find((i) => i.getAttribute('aria-selected') === 'true') || items[0];
      pick(cur);
    }));
    const close = () => { dv.pause(); if (demo.open) demo.close(); };
    $('[data-demo-close]', demo).addEventListener('click', close);
    demo.addEventListener('click', (e) => { if (e.target === demo) close(); });
    demo.addEventListener('close', () => dv.pause());
  }

  
  $$('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const code = btn.parentElement.querySelector('code');
      try {
        await navigator.clipboard.writeText(code.textContent);
        btn.textContent = 'Copied!';
      } catch (err) {
        btn.textContent = 'Select and copy';
      }
      setTimeout(() => { btn.textContent = 'Copy'; }, 1600);
    });
  });
})();
