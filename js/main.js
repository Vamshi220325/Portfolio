(() => {
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const hasGsap = !!(window.gsap && window.ScrollTrigger);
  const animate = hasGsap && !reduce;
  root.classList.add(animate ? 'anim' : 'no-anim');

  /* ================= content ================= */
  const marquee = ['Go', 'React', 'Node.js', 'AWS', 'MongoDB', 'Socket.IO', 'REST APIs', 'Redux', 'Express', 'MySQL', 'Python', 'C++', 'Tailwind', 'LangChain'];
  const fill = el => { const s = marquee.map(m => `<span>${m}</span>`).join(''); el.innerHTML = s + s; };
  fill($('#mq1')); fill($('#mq2'));

  const projects = [
    { name: 'Real-Time Collaborative Whiteboard', year: 'Dec 2026', art: 'board', live: 'https://white-board-i63w.vercel.app/', code: 'https://github.com/Vamshi220325/WhiteBoard',
      text: 'Several people draw on one shared canvas at the same time, synced live.',
      points: ['Socket.IO rooms for real-time drawing sync and canvas-specific events', 'JWT auth with owner and shared-user access control', 'REST APIs + MongoDB; deployed on Vercel and Render'],
      tags: ['React', 'Node.js', 'Express', 'Socket.IO', 'MongoDB', 'JWT'] },
    { name: 'DevConnect', year: 'Jun – Aug 2025', art: 'swipe', live: 'https://devconnect-fullstack.vercel.app', code: 'https://github.com/Vamshi220325/devconnect-fullstack',
      text: 'A networking platform where developers create profiles, discover each other and connect.',
      points: ['Swipe-based discovery feed, 10 profiles per request', 'JWT access/refresh flow with 15-min tokens and silent refresh', 'Redux tuning cut response latency by 50–70 ms'],
      tags: ['React', 'Redux Toolkit', 'Node.js', 'Express', 'MongoDB'] },
    { name: 'HealthWise', year: '2026', art: 'health', live: 'https://health-wise-frontend.vercel.app', code: 'https://github.com/Vamshi220325/HealthWise_Frontend',
      text: 'Track your health and book doctor appointments in one app.',
      points: ['Health tracking with progress over time', 'Doctor appointment booking for patients', 'Secure JWT + bcrypt auth with cookie sessions'],
      tags: ['React', 'Tailwind', 'Node.js', 'Express', 'MongoDB'] },
    { name: 'Idea Sharing Platform', year: 'Oct 2025 – Jan 2026', art: 'ideas', live: '', code: 'https://github.com/Vamshi220325/Idea-Sharing-Platform',
      text: 'Crowdsourcing ideas to improve products people already use.',
      points: ['12+ REST endpoints with centralised error handling', '15+ reusable React components with Context API', 'CI/CD with GitHub Actions to Render and GitHub Pages'],
      tags: ['React', 'Context API', 'Node.js', 'Express', 'GitHub Actions'] }
  ];

  const R = '#ff2e4d', W = '#f4f1ec', G = '#2a2a31', M = '#5c5c66';
  const art = {
    board: `<defs><pattern id="dots" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.3" fill="${G}"/></pattern></defs>
      <rect width="640" height="400" fill="url(#dots)"/>
      <rect x="90" y="70" width="460" height="260" rx="18" fill="#141418" stroke="${G}" stroke-width="2"/>
      <path d="M140 250 C190 120 260 300 320 170 S430 110 500 200" fill="none" stroke="${R}" stroke-width="8" stroke-linecap="round"/>
      <path d="M150 120 h110" stroke="${W}" stroke-width="7" stroke-linecap="round"/>
      <rect x="400" y="230" width="100" height="60" rx="10" fill="none" stroke="${W}" stroke-width="6"/>
      <path d="M318 166 l18 30 l8-13 l16 0 Z" fill="${R}"/><rect x="346" y="188" width="70" height="24" rx="12" fill="${R}"/><text x="358" y="205" font-family="monospace" font-size="13" fill="#fff">Riya</text>
      <path d="M470 120 l18 30 l8-13 l16 0 Z" fill="${W}"/><rect x="498" y="142" width="74" height="24" rx="12" fill="${W}"/><text x="510" y="159" font-family="monospace" font-size="13" fill="#111">Arjun</text>`,
    swipe: `<g transform="rotate(-9 320 200)"><rect x="235" y="70" width="170" height="250" rx="22" fill="#1b1b20" stroke="${G}" stroke-width="2"/></g>
      <g transform="rotate(6 320 200)"><rect x="235" y="70" width="170" height="250" rx="22" fill="#1f1f25" stroke="${G}" stroke-width="2"/></g>
      <rect x="235" y="65" width="170" height="250" rx="22" fill="#16161a" stroke="${W}" stroke-width="2"/>
      <circle cx="320" cy="140" r="38" fill="${R}"/><circle cx="320" cy="128" r="14" fill="#16161a"/><path d="M296 162 a26 20 0 0 1 48 0" fill="#16161a"/>
      <rect x="270" y="196" width="100" height="12" rx="6" fill="${W}"/><rect x="285" y="218" width="70" height="8" rx="4" fill="${M}"/>
      <rect x="262" y="240" width="40" height="18" rx="9" fill="${G}"/><rect x="308" y="240" width="50" height="18" rx="9" fill="${G}"/><rect x="364" y="240" width="14" height="18" rx="7" fill="${G}"/>
      <circle cx="170" cy="200" r="34" fill="none" stroke="${M}" stroke-width="3"/><path d="M157 187 l26 26 M183 187 l-26 26" stroke="${W}" stroke-width="5" stroke-linecap="round"/>
      <circle cx="470" cy="200" r="34" fill="${R}"/><path d="M470 216 l-15-15 a8.5 8.5 0 0 1 15-10 a8.5 8.5 0 0 1 15 10 Z" fill="#fff"/>`,
    health: `<rect x="70" y="70" width="330" height="260" rx="18" fill="#141418" stroke="${G}" stroke-width="2"/>
      <text x="96" y="112" font-family="monospace" font-size="15" fill="${M}">heart rate · bpm</text>
      <text x="96" y="160" font-family="sans-serif" font-weight="800" font-size="42" fill="${W}">72</text>
      <polyline points="96,250 150,250 172,200 196,290 220,220 240,250 374,250" fill="none" stroke="${R}" stroke-width="6" stroke-linejoin="round" stroke-linecap="round"/>
      <rect x="420" y="70" width="150" height="260" rx="18" fill="${R}"/>
      <text x="440" y="108" font-family="monospace" font-size="14" fill="#fff">Book visit</text>
      ${[0, 1, 2, 3].map(r => [0, 1, 2].map(c => `<rect x="${440 + c * 40}" y="${130 + r * 44}" width="30" height="30" rx="8" fill="${r === 2 && c === 1 ? '#fff' : 'rgba(255,255,255,.25)'}"/>`).join('')).join('')}`,
    ideas: `<circle cx="320" cy="175" r="70" fill="${R}" opacity=".12"/><circle cx="320" cy="175" r="48" fill="${R}"/>
      <rect x="298" y="226" width="44" height="30" rx="8" fill="${W}"/>
      <path d="M305 182 l15-20 l15 20" stroke="#fff" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="70" y="90" width="170" height="76" rx="14" fill="#16161a" stroke="${G}" stroke-width="2"/><rect x="90" y="114" width="110" height="10" rx="5" fill="${W}"/><rect x="90" y="134" width="70" height="8" rx="4" fill="${M}"/>
      <rect x="400" y="230" width="170" height="76" rx="14" fill="#16161a" stroke="${G}" stroke-width="2"/><rect x="420" y="254" width="110" height="10" rx="5" fill="${W}"/><rect x="420" y="274" width="70" height="8" rx="4" fill="${M}"/>
      <rect x="430" y="80" width="120" height="50" rx="12" fill="#16161a" stroke="${R}" stroke-width="2"/><text x="450" y="111" font-family="monospace" font-size="15" fill="${R}">▲ 128</text>
      <path d="M240 128 L262 140 M400 268 L370 238 M430 106 L380 140" stroke="${M}" stroke-width="2" stroke-dasharray="5 6"/>`
  };
  const ext = '<svg viewBox="0 0 24 24"><path d="M7 17 17 7M8 7h9v9"/></svg>';
  $('#pjtrack').insertAdjacentHTML('beforeend', projects.map(p => `
    <article class="card pj glow">
      <div class="pj-art"><svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${art[p.art]}</svg>
        ${p.live ? '<span class="pj-badge"><span class="live"></span>Live</span>' : ''}</div>
      <div class="pj-body">
        <div class="pj-top"><h3>${p.name}</h3><span class="yr">${p.year}</span></div>
        <p>${p.text}</p>
        <ul>${p.points.map(x => `<li>${x}</li>`).join('')}</ul>
        <div class="chips">${p.tags.map(t => `<span>${t}</span>`).join('')}</div>
        <div class="pj-links">
          ${p.live ? `<a class="btn primary" href="${p.live}" target="_blank" rel="noopener"><span>Live demo</span>${ext}</a>` : ''}
          <a class="btn" href="${p.code}" target="_blank" rel="noopener"><span>Source code</span>${ext}</a>
        </div>
      </div>
    </article>`).join(''));

  const DI = 'https://cdn.jsdelivr.net/gh/devicons/devicon@v2.16.0/icons/';
  const skills = [
    ['Languages', [['Go', 'go/go-original-wordmark.svg'], ['C++', 'cplusplus/cplusplus-original.svg'], ['JavaScript', 'javascript/javascript-original.svg'], ['Python', 'python/python-original.svg'], ['SQL', 'azuresqldatabase/azuresqldatabase-original.svg']]],
    ['Frontend', [['React', 'react/react-original.svg'], ['Redux', 'redux/redux-original.svg'], ['HTML5', 'html5/html5-original.svg'], ['CSS3', 'css3/css3-original.svg'], ['Tailwind', 'tailwindcss/tailwindcss-original.svg'], ['Context API', 'react/react-original.svg']]],
    ['Backend', [['Node.js', 'nodejs/nodejs-original.svg'], ['Express', 'express/express-original.svg', 1], ['Socket.IO', 'socketio/socketio-original.svg', 1], ['REST APIs', '', 0, 'API'], ['JWT', '', 0, 'JWT']]],
    ['Databases & cloud', [['MongoDB', 'mongodb/mongodb-original.svg'], ['MySQL', 'mysql/mysql-original.svg'], ['AWS', 'amazonwebservices/amazonwebservices-original-wordmark.svg', 1], ['Lambda', '', 0, 'λ'], ['CloudWatch', '', 0, 'CW']]],
    ['Tools', [['Git', 'git/git-original.svg'], ['GitHub', 'github/github-original.svg', 1], ['Actions', 'githubactions/githubactions-original.svg'], ['Postman', 'postman/postman-original.svg'], ['VS Code', 'vscode/vscode-original.svg'], ['Vercel', 'vercel/vercel-original.svg', 1]]],
    ['Core CS', [['DSA', '', 0, '{ }'], ['OOP', '', 0, 'OOP'], ['DBMS', '', 0, 'DB'], ['OS', '', 0, 'OS'], ['System design', '', 0, 'SD']]]
  ];
  $('#skillgrid').innerHTML = skills.map(([g, items]) => `
    <div class="card sk glow" data-reveal><h3>${g}<span>${String(items.length).padStart(2, '0')}</span></h3>
      <div class="sk-list">${items.map(([n, ic, inv, t]) => `<div class="ico">${ic ? `<img src="${DI + ic}" alt="" loading="lazy" ${inv ? 'class="inv"' : ''}>` : `<span class="txt">${t}</span>`}${n}</div>`).join('')}</div>
    </div>`).join('');

  $('#yr').textContent = new Date().getFullYear();

  /* ================= menu / nav ================= */
  const burger = $('#burger'), links = $('#links');
  const setMenu = o => { links.classList.toggle('open', o); burger.setAttribute('aria-expanded', o); document.body.style.overflow = o ? 'hidden' : ''; };
  burger.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.addEventListener('click', e => { if (e.target.closest('a')) setMenu(false); });

  const nav = $('#nav');
  let lastY = 0;
  const onScroll = y => {
    nav.classList.toggle('scrolled', y > 40);
    nav.classList.toggle('hide', y > lastY && y > 600 && !links.classList.contains('open'));
    lastY = y;
  };
  addEventListener('scroll', () => onScroll(scrollY), { passive: true });

  // active link
  const secs = ['about', 'experience', 'projects', 'skills', 'coding', 'contact'].map(id => document.getElementById(id));
  const spy = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting) $$('.links a').forEach(a => a.classList.toggle('on', a.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-45% 0px -50% 0px' });
  secs.forEach(s => s && spy.observe(s));

  /* ================= copy email ================= */
  $('#copy').addEventListener('click', async () => {
    const t = $('#copytxt');
    try { await navigator.clipboard.writeText($('#mail').textContent.trim()); t.textContent = 'Copied ✓'; }
    catch { t.textContent = 'Select & copy above'; }
    setTimeout(() => t.textContent = 'Copy email', 2200);
  });

  /* ================= cursor + spotlight + glow ================= */
  if (fine && !reduce) {
    document.body.classList.add('has-cursor');
    const cur = $('#cur'), ring = $('#ring');
    let mx = innerWidth / 2, my = innerHeight / 2, rx = mx, ry = my;
    addEventListener('pointermove', e => {
      mx = e.clientX; my = e.clientY;
      cur.style.transform = `translate(${mx}px,${my}px)`;
      root.style.setProperty('--mx', mx + 'px'); root.style.setProperty('--my', my + 'px');
    }, { passive: true });
    (function follow() { rx += (mx - rx) * 0.16; ry += (my - ry) * 0.16; ring.style.transform = `translate(${rx}px,${ry}px)`; requestAnimationFrame(follow); })();
    document.addEventListener('pointerover', e => ring.classList.toggle('hover', !!e.target.closest('a,button,.glow,[data-tilt]')));
  }
  document.addEventListener('pointermove', e => {
    const g = e.target.closest('.glow');
    if (!g) return;
    const r = g.getBoundingClientRect();
    g.style.setProperty('--x', e.clientX - r.left + 'px'); g.style.setProperty('--y', e.clientY - r.top + 'px');
  }, { passive: true });

  /* ================= magnetic + tilt ================= */
  if (fine && !reduce) {
    $$('[data-magnetic]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect();
        el.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transition = 'transform .5s cubic-bezier(.2,.7,.2,1)'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 500); });
    });
    $$('[data-tilt]').forEach(el => {
      el.addEventListener('pointermove', e => {
        const r = el.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transition = 'transform .6s'; el.style.transform = ''; setTimeout(() => el.style.transition = '', 600); });
    });
  }

  /* ================= scramble roles ================= */
  const roles = ['Software Engineer', 'Go Backend Developer', 'Full-Stack Builder', 'LeetCode Knight', 'Problem Solver'];
  const sc = $('#scramble'), glyphs = '!<>-_\\/[]{}—=+*^?#01';
  function scrambleTo(text) {
    const from = sc.textContent, len = Math.max(from.length, text.length), q = [];
    for (let i = 0; i < len; i++) { const s = Math.floor(Math.random() * 18), e = s + Math.floor(Math.random() * 18); q.push([from[i] || '', text[i] || '', s, e]); }
    let f = 0;
    (function tick() {
      let out = '', done = 0;
      for (const [a, b, s, e] of q) {
        if (f >= e) { out += b; done++; }
        else if (f >= s) out += `<span class="d">${glyphs[Math.floor(Math.random() * glyphs.length)]}</span>`;
        else out += a;
      }
      sc.innerHTML = out; f++;
      if (done < q.length) requestAnimationFrame(tick);
    })();
  }
  if (!reduce) { let ri = 0; setInterval(() => { ri = (ri + 1) % roles.length; scrambleTo(roles[ri]); }, 2800); }

  /* ================= terminal ================= */
  const termLines = [
    ['<span class="p">vamshi@dev</span>:<span class="c">~</span>$ ', 'whoami'],
    ['', '<span class="y">Software Engineer</span> · Go · Node.js · React'],
    ['<span class="p">vamshi@dev</span>:<span class="c">~</span>$ ', 'cat experience.txt'],
    ['', 'KreditBee — SWE Intern <span class="d">(Jul–Dec 2026)</span>'],
    ['', 'Backend for 3 loan products · Go · AWS'],
    ['<span class="p">vamshi@dev</span>:<span class="c">~</span>$ ', 'echo $STATUS'],
    ['', '<span class="p">● open to work</span> — immediate joiner'],
    ['<span class="p">vamshi@dev</span>:<span class="c">~</span>$ ', '']
  ];
  const term = $('#term');
  let termDone = false;
  function runTerm() {
    if (termDone) return; termDone = true;
    if (reduce) { term.innerHTML = termLines.map(([p, t]) => p + t).join('\n') + '<span class="caret"></span>'; return; }
    let li = 0, html = '';
    (function line() {
      if (li >= termLines.length) { term.innerHTML = html + '<span class="caret"></span>'; return; }
      const [p, t] = termLines[li++];
      if (!p) { html += t + '\n'; term.innerHTML = html + '<span class="caret"></span>'; return setTimeout(line, 220); }
      let ci = 0; html += p;
      (function type() {
        term.innerHTML = html + t.slice(0, ci) + '<span class="caret"></span>';
        if (ci++ < t.length) setTimeout(type, 45 + Math.random() * 40);
        else { html += t + (li < termLines.length ? '\n' : ''); setTimeout(line, 350); }
      })();
    })();
  }
  new IntersectionObserver((es, o) => { if (es[0].isIntersecting) { runTerm(); o.disconnect(); } }, { threshold: 0.4 }).observe(term);

  /* ================= count-up ================= */
  function countUp(el) {
    const end = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
    if (reduce || !hasGsap) { el.textContent = end.toFixed(dec); return; }
    const o = { v: 0 };
    gsap.to(o, { v: end, duration: 2, ease: 'power3.out', onUpdate: () => el.textContent = o.v.toFixed(dec) });
  }
  const countIO = new IntersectionObserver((es, o) => es.forEach(e => { if (e.isIntersecting) { countUp(e.target); o.unobserve(e.target); } }), { threshold: 0.5 });
  $$('[data-count]').forEach(el => countIO.observe(el));

  /* ================= big text: split into words ================= */
  const bt = $('#bigtext');
  // keep <em> highlights while wrapping every word for the scroll reveal
  bt.innerHTML = [...bt.childNodes].map(n => {
    const hl = n.nodeType === 1, txt = n.textContent;
    return txt.split(/(\s+)/).map(w => /^\s*$/.test(w) ? w : `<span class="w${hl ? ' hl' : ''}">${w}</span>`).join('');
  }).join('');

  /* ================= hero letters ================= */
  $$('[data-split]').forEach(w => { w.innerHTML = [...w.textContent].map(c => `<span class="ch">${c}</span>`).join(''); });

  /* ================= GSAP-driven motion ================= */
  if (!animate) {
    $('#loader')?.remove();
    return;
  }

  gsap.registerPlugin(ScrollTrigger);

  // smooth scroll
  let lenis = null;
  if (window.Lenis) {
    lenis = new Lenis({ duration: 1.15, smoothWheel: true });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add(t => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
    $$('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
      const id = a.getAttribute('href'); if (id.length < 2) { e.preventDefault(); lenis.scrollTo(0); return; }
      const t = document.querySelector(id); if (t) { e.preventDefault(); lenis.scrollTo(t, { offset: -20 }); }
    }));
  }

  // loader -> intro
  document.body.classList.add('loading');
  lenis && lenis.stop();
  const ld = { v: 0 };
  const intro = gsap.timeline({ paused: true })
    .to('#loader', { yPercent: -100, duration: 1, ease: 'power4.inOut' })
    .from('.name .ch', { yPercent: 115, rotate: 8, duration: 1.1, ease: 'power4.out', stagger: 0.035 }, '-=0.45')
    .fromTo('[data-hero]', { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, ease: 'power3.out', stagger: 0.1 }, '<0.25')
    .from('#gl', { opacity: 0, duration: 2 }, '<-0.6')
    .from('.nav', { opacity: 0, duration: 0.8, ease: 'power3.out', clearProps: 'opacity' }, '<0.3');
  gsap.to(ld, {
    v: 100, duration: 1.6, ease: 'power2.inOut',
    onUpdate: () => { $('#ldc').textContent = Math.round(ld.v); $('#ldb').style.width = ld.v + '%'; },
    onComplete: () => { document.body.classList.remove('loading'); lenis && lenis.start(); intro.play(); setTimeout(() => $('#loader')?.remove(), 1200); }
  });

  // hero parallax out
  gsap.to('.hero-in', { yPercent: -18, opacity: 0.2, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });

  // generic reveals
  ScrollTrigger.batch('[data-reveal]', {
    start: 'top 88%',
    onEnter: els => gsap.to(els, { opacity: 1, y: 0, duration: 1, ease: 'power3.out', stagger: 0.08, overwrite: true })
  });

  // about big text words light up on scroll
  gsap.to('#bigtext .w', { opacity: 1, stagger: 0.05, ease: 'none', scrollTrigger: { trigger: '#bigtext', start: 'top 80%', end: 'bottom 45%', scrub: true } });

  // timeline fill
  gsap.to('#tlfill', { height: '100%', ease: 'none', scrollTrigger: { trigger: '.timeline', start: 'top 70%', end: 'bottom 60%', scrub: true } });

  // LeetCode ring (top 5% -> 95% filled) & GFG bars
  gsap.to('#lcring', { strokeDashoffset: 327 * 0.05, duration: 2, ease: 'power3.out', scrollTrigger: { trigger: '#lcring', start: 'top 85%' } });
  gsap.from('.bars i', { scaleY: 0, duration: 1, ease: 'power3.out', stagger: 0.07, scrollTrigger: { trigger: '.bars', start: 'top 90%' } });

  // marquee speed follows scroll velocity
  const tracks = $$('.mq-track');
  ScrollTrigger.create({ onUpdate: s => { const v = Math.min(Math.abs(s.getVelocity()) / 400, 4); tracks.forEach(t => t.style.animationDuration = (40 / (1 + v)) + 's'); } });

  // pinned horizontal projects on desktop
  const mm = gsap.matchMedia();
  mm.add('(min-width: 901px)', () => {
    const track = $('#pjtrack'), sec = $('.projects');
    const dist = () => track.scrollWidth - innerWidth;
    const tw = gsap.to(track, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top top', end: () => '+=' + dist(), pin: true, scrub: 1, invalidateOnRefresh: true, anticipatePin: 1 }
    });
    $$('.pj', track).forEach(c => gsap.from(c, { opacity: 0.25, scale: 0.92, ease: 'none', scrollTrigger: { trigger: c, containerAnimation: tw, start: 'left 100%', end: 'left 60%', scrub: true } }));
    return () => gsap.set(track, { x: 0 });
  });
  mm.add('(max-width: 900px)', () => {
    $$('.pj').forEach(c => gsap.from(c, { y: 60, opacity: 0, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: c, start: 'top 90%' } }));
  });

  addEventListener('load', () => ScrollTrigger.refresh());
})();
