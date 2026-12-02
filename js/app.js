// Matthew24dev portfolio: router, starfield, chat, code viewer, command menu.
(() => {
  const $ = s => document.querySelector(s);
  const $$ = s => [...document.querySelectorAll(s)];
  const EMAIL = 'matthewmurdock0624@gmail.com';
  const REPO = 'Matthew24dev/Matthew-Portfolio';

  // copy text and flash the button's <span> label
  const copyText = async (text, btn) => {
    const label = btn.querySelector('span'), idle = label.textContent;
    try { await navigator.clipboard.writeText(text); label.textContent = 'Copied'; }
    catch { label.textContent = 'Failed'; }
    setTimeout(() => label.textContent = idle, 1500);
  };

  /* ---------- pages: tiny hash router ---------- */
  const home = $('#home'), pages = $$('.page'), links = $$('nav a');
  const route = () => {
    const id = location.hash.slice(1);
    const page = pages.find(p => p.id === 'p-' + id);
    home.hidden = !!page;
    pages.forEach(p => p.hidden = p !== page);
    links.forEach(a => {
      if (a.getAttribute('href') === '#' + id) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
  };
  addEventListener('hashchange', route);
  route();

  /* ---------- starfield ---------- */
  const cv = $('#stars'), cx = cv.getContext('2d');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, stars = [];
  const build = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    W = innerWidth; H = innerHeight;
    cv.width = W * dpr; cv.height = H * dpr;
    cx.setTransform(dpr, 0, 0, dpr, 0, 0);
    stars = Array.from({ length: Math.round(W * H / 4800) }, () => ({
      x: Math.random() * W, y: Math.random() * H,
      r: Math.random() * 1.1 + .3,        // size
      v: Math.random() * .12 + .02,       // drift speed
      p: Math.random() * 6.28,            // twinkle phase
      t: Math.random() * .025 + .006,     // twinkle speed
      cy: Math.random() < .28             // cyan star?
    }));
  };
  const draw = () => {
    cx.clearRect(0, 0, W, H);
    for (const s of stars) {
      const a = .25 + .75 * (.5 + .5 * Math.sin(s.p));
      cx.fillStyle = s.cy ? `rgba(34,211,238,${a})` : `rgba(215,235,240,${a * .8})`;
      cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 6.283); cx.fill();
      if (!calm) {
        s.p += s.t; s.y -= s.v;
        if (s.y < -2) { s.y = H + 2; s.x = Math.random() * W; }
      }
    }
    if (!calm) requestAnimationFrame(draw);
  };
  build(); draw();
  addEventListener('resize', () => {
    if (innerWidth !== W || innerHeight > H) { build(); if (calm) draw(); }
  });

  /* ---------- client query chat ---------- */
  const chat = $('#chat'), msgs = $('#msgs'), quick = $('#quick');
  const form = $('#qform'), fab = $('#chat-fab'), send = $('#send');

  const ENDPOINT = 'https://formsubmit.co/ajax/' + EMAIL;
  const GREETING = 'Hi, this is Matthew’s client desk. Pick a topic below or send a message.';
  const REPLIES = {
    'Hire for a Project':
      'Open to backend, API, database and full-stack work. Send a short brief below (scope, preferred stack, timeline) and I’ll reply by email.',
    'Tech Stack & NDA Policy':
      'Stack: Java, Python, JavaScript/Node.js, SQL, C, C++, C#, PHP and more.\n\nClient work is under NDA. Client identities and proprietary source code are never shared publicly, but I’m happy to discuss architecture and approach in general terms.',
    'VPN / Networking':
      'I contributed development and protocol/networking work to Alpha V2Ray VPN and Lemon VPN, both previously available on the Google Play Store. Ask about it in the form below.'
  };

  const add = (text, who) => {
    const d = document.createElement('div');
    d.className = 'm ' + who;
    d.textContent = text;
    msgs.appendChild(d);
    msgs.scrollTop = msgs.scrollHeight;
  };

  const setOpen = open => {
    chat.classList.toggle('open', open);
    fab.setAttribute('aria-expanded', open);
    if (open && !msgs.children.length) add(GREETING, 'bot');
  };

  fab.onclick = () => setOpen(!chat.classList.contains('open'));
  $$('[data-open-chat]').forEach(b => b.onclick = e => { e.preventDefault(); setOpen(true); });
  $('#chat-x').onclick = () => setOpen(false);

  Object.keys(REPLIES).forEach(label => {
    const b = document.createElement('button');
    b.type = 'button';
    b.textContent = label;
    b.onclick = () => { add(label, 'me'); setTimeout(() => add(REPLIES[label], 'bot'), 350); };
    quick.appendChild(b);
  });

  form.onsubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    if (data._honey) return; // bot trap
    send.disabled = true;
    send.textContent = 'Sending…';
    try {
      const r = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ ...data, _subject: 'Portfolio inquiry from ' + data.name, _template: 'table' })
      });
      const j = await r.json();
      if (!r.ok || String(j.success) === 'false') throw new Error(j.message || r.status);
      add(data.message, 'me');
      add('Sent. I’ll reply to ' + data.email + '.', 'bot');
      form.reset();
    } catch (err) {
      add('Could not send that. Please email ' + EMAIL + ' directly.', 'bot');
    } finally {
      send.disabled = false;
      send.textContent = 'Send';
    }
  };

  /* ---------- code viewer: loads files live from the repo ---------- */
  const RAW = 'https://raw.githubusercontent.com/' + REPO + '/main/';
  const BLOB = 'https://github.com/' + REPO + '/blob/main/';
  const FILES = [
    ['Python', 'clients/python/ping.py'],
    ['Java', 'clients/java/Ping.java'],
    ['JavaScript', 'clients/node/ping.js'],
    ['PHP', 'clients/php/ping.php'],
    ['C', 'clients/c/ping.c'],
    ['C++', 'clients/cpp/ping.cpp'],
    ['C#', 'clients/csharp/Program.cs'],
    ['HTML', 'index.html'],
    ['SQL', 'clients/sql/uptime.sql']
  ];
  const MAX_LINES = 90, cache = {};
  const tabs = $('#tabs'), codeEl = $('#code'), pathEl = $('#codepath'), openEl = $('#codeopen');
  let current = 0;

  async function show(i) {
    current = i;
    const path = FILES[i][1];
    [...tabs.children].forEach((b, n) => b.setAttribute('aria-selected', n === i));
    pathEl.textContent = path;
    openEl.href = BLOB + path;
    codeEl.textContent = 'Loading…';
    try {
      if (!cache[path]) {
        const r = await fetch(RAW + path);
        if (!r.ok) throw new Error(r.status);
        cache[path] = await r.text();
      }
      if (current !== i) return;
      const lines = cache[path].split('\n');
      codeEl.textContent = lines.slice(0, MAX_LINES).join('\n') +
        (lines.length > MAX_LINES ? '\n\n… ' + (lines.length - MAX_LINES) + ' more lines on GitHub' : '');
    } catch (err) {
      if (current === i) codeEl.textContent = 'Could not load this file. Open it on GitHub instead.';
    }
  }

  FILES.forEach(([label], i) => {
    const b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('role', 'tab');
    b.textContent = label;
    b.onclick = () => show(i);
    tabs.appendChild(b);
  });
  show(0);

  $('#codecopy').onclick = e => {
    const text = cache[FILES[current][1]];
    if (text) copyText(text, e.currentTarget);
  };
  $('#copy').onclick = e => copyText(EMAIL, e.currentTarget);

  /* ---------- command menu ---------- */
  const pal = $('#pal'), palQ = $('#pal-q'), palList = $('#pal-list');
  const go = id => { location.hash = id; };
  const ACTIONS = [
    ['Home', () => go('home')],
    ['About', () => go('about')],
    ['Stack', () => go('stack')],
    ['Services', () => go('services')],
    ['Experience', () => go('work')],
    ['Code', () => go('code')],
    ['Contact', () => go('contact')],
    ['Open Client Query chat', () => setOpen(true)],
    ['Copy email', () => navigator.clipboard.writeText(EMAIL)],
    ['Open GitHub', () => window.open('https://github.com/Matthew24dev', '_blank', 'noopener')]
  ];
  let hits = [], sel = 0;

  const renderPal = () => {
    const q = palQ.value.trim().toLowerCase();
    hits = ACTIONS.filter(([name]) => name.toLowerCase().includes(q));
    sel = Math.min(sel, Math.max(hits.length - 1, 0));
    palList.innerHTML = '';
    hits.forEach(([name], i) => {
      const li = document.createElement('li');
      li.textContent = name;
      if (i === sel) li.className = 'on';
      li.onclick = () => pick(i);
      palList.appendChild(li);
    });
  };
  const closePal = () => { pal.hidden = true; };
  const openPal = () => { pal.hidden = false; palQ.value = ''; sel = 0; renderPal(); palQ.focus(); };
  const pick = i => { if (hits[i]) { closePal(); hits[i][1](); } };

  palQ.oninput = () => { sel = 0; renderPal(); };
  palQ.onkeydown = e => {
    const n = hits.length || 1;
    if (e.key === 'ArrowDown') { sel = (sel + 1) % n; renderPal(); e.preventDefault(); }
    else if (e.key === 'ArrowUp') { sel = (sel - 1 + n) % n; renderPal(); e.preventDefault(); }
    else if (e.key === 'Enter') pick(sel);
  };
  pal.onclick = e => { if (e.target === pal) closePal(); };
  $$('[data-open-pal]').forEach(b => b.onclick = openPal);

  document.addEventListener('keydown', e => {
    const typing = /INPUT|TEXTAREA/.test(document.activeElement.tagName);
    if ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing)) {
      e.preventDefault();
      openPal();
    }
    if (e.key === 'Escape') { closePal(); setOpen(false); }
  });

  /* ---------- live status from this server's /healthz ---------- */
  const t0 = performance.now();
  fetch('/healthz', { cache: 'no-store' })
    .then(r => {
      if (!r.ok) throw new Error(r.status);
      const d = document.createElement('div');
      d.className = 'up';
      d.textContent = '● server online · ' + Math.round(performance.now() - t0) + 'ms';
      $('footer').appendChild(d);
    })
    .catch(() => {});

  $('#yr').textContent = new Date().getFullYear();
})();