(function () {
  'use strict';
  var SITE = window.SITE || {};
  var REDUCE = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }

  /* ---------- page-turn helper (skill tabs, project filters) ---------- */
  function pageTurn(oldEl, showNewFn, dur) {
    dur = dur || 560;
    if (!oldEl || !oldEl.animate || REDUCE) { showNewFn(); return; }
    oldEl.style.transformOrigin = 'left center';
    var out = oldEl.animate(
      [{ transform: 'rotateY(0deg)', opacity: 1 }, { transform: 'rotateY(-94deg)', opacity: 0.08 }],
      { duration: dur * 0.5, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'forwards' });
    out.onfinish = function () {
      oldEl.style.transform = ''; oldEl.style.opacity = '';
      out.cancel();
      var newEl = showNewFn();
      if (newEl && newEl.animate) {
        newEl.style.transformOrigin = 'left center';
        newEl.animate(
          [{ transform: 'rotateY(94deg)', opacity: 0.08 }, { transform: 'rotateY(0deg)', opacity: 1 }],
          { duration: dur * 0.5, easing: 'cubic-bezier(.4,0,.2,1)' });
      }
    };
  }

  /* ---------- skills tabs ---------- */
  $$('.skill-tab').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.classList.contains('active')) return;
      var oldPanel = $('.skill-panel.active');
      $$('.skill-tab').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      pageTurn(oldPanel, function () {
        $$('.skill-panel').forEach(function (p) { p.classList.remove('active'); });
        var np = document.getElementById(btn.dataset.tab);
        np.classList.add('active');
        return np;
      });
    });
  });

  /* ---------- projects ---------- */
  var CAT_ICONS = window.CAT_ICONS, CAT_LABEL = window.CAT_LABEL, PROJECTS = window.PROJECTS || [];
  var listEl = document.getElementById('projectList');

  var currentList = [];
  function plate(p) {
    return '<div class="thumb-plate">' + CAT_ICONS[p.category] + '<span>' + CAT_LABEL[p.category] + '</span></div>';
  }
  function quickLinks(p) {
    var h = '';
    if (p.demo) h += '<a class="mini-link" href="' + esc(p.demo) + '" target="_blank" rel="noopener noreferrer">Live ↗</a>';
    if (p.repo) h += '<a class="mini-link" href="' + esc(p.repo) + '" target="_blank" rel="noopener noreferrer">Code ↗</a>';
    return h;
  }
  function chips(p, n) {
    var t = p.tags || [];
    return '<div class="chips">' + t.slice(0, n).map(function (c) { return '<span class="chip">' + esc(c) + '</span>'; }).join('') +
      (t.length > n ? '<span class="chip more">+' + (t.length - n) + '</span>' : '') + '</div>';
  }
  function metricsRow() { return ''; }
  function wire(el, p) {
    el.tabIndex = 0;
    el.setAttribute('role', 'button');
    el.setAttribute('aria-label', 'Open project: ' + p.name);
    el.addEventListener('click', function (e) { if (e.target.closest('a')) return; openModal(p); });
    el.addEventListener('keydown', function (e) { if (e.target === el && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); openModal(p); } });
    var S = (window.SHOTS || {})[p.id];
    if (S && S.cover) {
      var im = new Image();
      im.alt = p.name + ' screenshot'; im.decoding = 'async';
      im.onload = function () {
        var th = $('.case-thumb', el); th.appendChild(im); th.classList.add('has-img');
        requestAnimationFrame(function () { im.classList.add('in'); });
      };
      im.src = 'assets/images/projects/' + p.id + '/' + S.cover;
    }
  }
  function label(txt) {
    var d = document.createElement('div'); d.className = 'proj-label'; d.textContent = txt; listEl.appendChild(d);
  }
  function renderProjects(filter) {
    listEl.innerHTML = '';
    var filtered = filter === 'all' ? PROJECTS : PROJECTS.filter(function (p) { return p.category === filter; });
    var feat = filtered.filter(function (p) { return p.featured; });
    var rest = filtered.filter(function (p) { return !p.featured; });
    currentList = feat.concat(rest);
    var total = currentList.length;
    function pad(n) { return String(n).padStart(2, '0'); }

    if (feat.length && rest.length) label('Featured work');
    feat.forEach(function (p, i) {
      var el = document.createElement('div');
      el.className = 'case';
      el.innerHTML =
        '<div class="case-main">' +
        '<div class="case-cat">' + CAT_ICONS[p.category] + ' ' + CAT_LABEL[p.category] + '</div>' +
        '<div class="case-head"><div class="case-title">' + esc(p.name) + '</div><div class="case-num">' + pad(i + 1) + '/' + pad(total) + '</div></div>' +
        '<div class="case-tagline">' + esc(p.tagline) + '</div>' +
        metricsRow(p, 3) + chips(p, 5) +
        '<div class="case-footer-row"><span class="case-view">Read more →</span>' + quickLinks(p) + '</div>' +
        '</div><div class="case-thumb">' + plate(p) + '</div>';
      wire(el, p); listEl.appendChild(el);
    });
    if (rest.length) {
      if (feat.length) label('More work');
      var grid = document.createElement('div'); grid.className = 'card-grid'; listEl.appendChild(grid);
      rest.forEach(function (p, i) {
        var el = document.createElement('div');
        el.className = 'card';
        el.innerHTML =
          '<div class="case-thumb">' + plate(p) + '</div>' +
          '<div class="card-body">' +
          '<div class="case-cat">' + CAT_ICONS[p.category] + ' ' + CAT_LABEL[p.category] + '<span class="case-num">' + pad(feat.length + i + 1) + '/' + pad(total) + '</span></div>' +
          '<div class="card-title">' + esc(p.name) + '</div>' +
          '<div class="card-tagline">' + esc(p.tagline) + '</div>' +
          chips(p, 4) +
          '<div class="case-footer-row"><span class="case-view">Read more →</span>' + quickLinks(p) + '</div>' +
          '</div>';
        wire(el, p); grid.appendChild(el);
      });
    }
  }

  /* ---------- screenshot carousel (arrows, dots, swipe, auto-rotate every 6s) ---------- */
  var AUTO_MS = 6000;
  var car = { box: null, slides: [], dots: [], idx: 0, timer: null, n: 0, count: null, bar: null };
  function stopAuto() { clearTimeout(car.timer); car.timer = null; }
  function startAuto() {
    stopAuto();
    if (REDUCE || car.n < 2) return;
    if (car.bar) { car.bar.classList.remove('run'); void car.bar.offsetWidth; car.bar.classList.add('run'); }
    car.timer = setTimeout(function () {
      if (document.hidden) { startAuto(); return; }
      showShot(car.idx + 1);
    }, AUTO_MS);
  }
  function showShot(i) {
    if (!car.n) return;
    i = (i + car.n) % car.n;
    car.slides.forEach(function (s, k) { s.classList.toggle('active', k === i); });
    car.dots.forEach(function (d, k) { d.classList.toggle('active', k === i); d.setAttribute('aria-current', k === i ? 'true' : 'false'); });
    car.idx = i;
    car.count.textContent = (i + 1) + ' / ' + car.n;
    startAuto();
  }
  function buildShots(p) {
    var box = document.getElementById('modalShots');
    stopAuto();
    car.box = box; car.n = 0; car.slides = []; car.dots = []; car.idx = 0;
    box.innerHTML = '';
    var S = (window.SHOTS || {})[p.id];
    if (!S || !S.shots || !S.shots.length) { box.hidden = true; return; }
    box.hidden = false;
    var vp = document.createElement('div'); vp.className = 'shots-viewport';
    S.shots.forEach(function (s, k) {
      var im = new Image();
      im.className = 'shot' + (k === 0 ? ' active' : '');
      im.alt = p.name + ' screenshot ' + (k + 1);
      im.width = s.w; im.height = s.h; im.decoding = 'async';
      if (k > 0) im.loading = 'lazy';
      im.src = 'assets/images/projects/' + p.id + '/' + s.src;
      vp.appendChild(im); car.slides.push(im);
    });
    box.appendChild(vp);
    car.n = S.shots.length;
    if (car.n > 1) {
      ['prev', 'next'].forEach(function (dir) {
        var b = document.createElement('button');
        b.type = 'button'; b.className = 'shots-arrow ' + dir;
        b.setAttribute('aria-label', dir === 'prev' ? 'Previous screenshot' : 'Next screenshot');
        b.innerHTML = dir === 'prev' ? '&lsaquo;' : '&rsaquo;';
        b.addEventListener('click', function () { showShot(car.idx + (dir === 'prev' ? -1 : 1)); });
        box.appendChild(b);
      });
      var bar = document.createElement('div'); bar.className = 'shots-bar';
      var dots = document.createElement('div'); dots.className = 'shots-dots';
      for (var k = 0; k < car.n; k++) (function (k) {
        var d = document.createElement('button');
        d.type = 'button'; d.setAttribute('aria-label', 'Screenshot ' + (k + 1));
        d.addEventListener('click', function () { showShot(k); });
        dots.appendChild(d); car.dots.push(d);
      })(k);
      car.count = document.createElement('span'); car.count.className = 'shots-count';
      bar.appendChild(dots); bar.appendChild(car.count); box.appendChild(bar);
      var timer = document.createElement('div'); timer.className = 'shots-timer';
      car.bar = document.createElement('i'); timer.appendChild(car.bar); box.appendChild(timer);
    } else {
      car.count = document.createElement('span'); car.bar = null;
    }
    showShot(0);
  }
  (function wireCarousel() {
    var box = document.getElementById('modalShots');
    if (!box) return;
    function pause() { box.classList.add('paused'); stopAuto(); }
    function resume() { box.classList.remove('paused'); startAuto(); }
    box.addEventListener('mouseenter', pause);
    box.addEventListener('mouseleave', resume);
    box.addEventListener('focusin', pause);
    box.addEventListener('focusout', resume);
    var x0 = null;
    box.addEventListener('touchstart', function (e) { x0 = e.touches[0].clientX; stopAuto(); }, { passive: true });
    box.addEventListener('touchend', function (e) {
      if (x0 !== null) {
        var dx = e.changedTouches[0].clientX - x0;
        if (Math.abs(dx) > 40) showShot(car.idx + (dx < 0 ? 1 : -1)); else startAuto();
      }
      x0 = null;
    });
    document.addEventListener('visibilitychange', function () { if (!document.hidden && overlay.classList.contains('open')) startAuto(); });
  })();

  var overlay = document.getElementById('modalOverlay');
  var lastFocus = null, openId = null;
  function openModal(p) {
    lastFocus = document.activeElement;
    var ci = currentList.indexOf(p);
    document.getElementById('modalPos').textContent = ci >= 0 ? (ci + 1) + ' / ' + currentList.length : '';
    openId = p.id;
    try { history.replaceState(null, '', '#project-' + p.id); } catch (e) {}
    overlay.scrollTop = 0;
    document.getElementById('modalCat').innerHTML = CAT_ICONS[p.category] + ' ' + CAT_LABEL[p.category];
    document.getElementById('modalTitle').textContent = p.name;
    document.getElementById('modalTagline').textContent = p.tagline;
    document.getElementById('modalDesc').textContent = p.description;

    var mEl = document.getElementById('modalMetrics');
    mEl.innerHTML = (p.metrics || []).map(function (m) {
      return '<div class="mm"><b>' + esc(m.v) + '</b><span>' + esc(m.l) + '</span></div>';
    }).join('');
    mEl.innerHTML = ''; mEl.style.display = 'none';

    buildShots(p);

    document.getElementById('modalStack').innerHTML = Object.keys(p.stack)
      .map(function (k) { return '<div class="stack-row"><div class="stack-row-label">' + esc(k) + '</div><div>' + esc(p.stack[k]) + '</div></div>'; }).join('');
    document.getElementById('modalFeatures').innerHTML = p.features.map(function (f) { return '<li>' + esc(f) + '</li>'; }).join('');

    var tk = document.getElementById('modalTakeaway');
    tk.style.display = p.takeaway ? '' : 'none';
    tk.querySelector('p').textContent = p.takeaway || '';

    var foot = document.getElementById('modalFooter');
    foot.innerHTML = '';
    function addLink(href, label, primary) {
      var a = document.createElement('a');
      a.className = 'case-link' + (primary ? ' primary' : '');
      a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer';
      a.textContent = label; foot.appendChild(a);
    }
    if (p.demo) addLink(p.demo, p.demoLabel || 'Live demo', true);
    if (p.repo) addLink(p.repo, 'View on GitHub', !p.demo);
    foot.style.display = foot.children.length ? '' : 'none';

    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
    document.getElementById('modalClose').focus();
  }
  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
    stopAuto();
    openId = null;
    try { history.replaceState(null, '', '#projects'); } catch (e) {}
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function step(d) {
    var i = currentList.findIndex(function (q) { return q.id === openId; });
    if (i < 0 || !currentList.length) return;
    openModal(currentList[(i + d + currentList.length) % currentList.length]);
  }
  document.getElementById('modalPrev').addEventListener('click', function () { step(-1); });
  document.getElementById('modalNext').addEventListener('click', function () { step(1); });
  document.getElementById('modalClose').addEventListener('click', closeModal);
  overlay.addEventListener('click', function (e) { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', function (e) {
    if (!overlay.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    else if (e.key === 'ArrowLeft') { if (car.n > 1) showShot(car.idx - 1); else step(-1); }
    else if (e.key === 'ArrowRight') { if (car.n > 1) showShot(car.idx + 1); else step(1); }
  });

  $$('.filter-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (btn.classList.contains('active')) return;
      $$('.filter-btn').forEach(function (b) { b.classList.remove('active'); });
      btn.classList.add('active');
      pageTurn(listEl, function () { renderProjects(btn.dataset.filter); return listEl; });
    });
  });
  $$('.filter-btn').forEach(function (b) {
    var n = b.dataset.filter === 'all' ? PROJECTS.length : PROJECTS.filter(function (p) { return p.category === b.dataset.filter; }).length;
    var sp = document.createElement('span'); sp.className = 'count'; sp.textContent = n; b.appendChild(sp);
  });
  var sub = document.getElementById('projSub');
  if (sub) sub.textContent = 'Selected work: ' + PROJECTS.length + ' of 15+ projects across web development, IoT and data analytics. Click any project for the full story.';
  renderProjects('all');
  if (/^#project-/.test(location.hash)) {
    var hp = PROJECTS.filter(function (q) { return '#project-' + q.id === location.hash; })[0];
    if (hp) { document.getElementById('projects').scrollIntoView(); openModal(hp); }
  }

  /* ---------- certificates viewer ---------- */
  (function () {
    var stage = $('.cert-stage');
    if (!stage) return;
    var pages = $$('.cert-page', stage);
    var indicator = document.getElementById('certIndicator');
    var idx = 0, busy = false;
    function label() { if (indicator) indicator.textContent = (idx + 1) + ' / ' + pages.length; }
    function goTo(n, dir) {
      if (busy) return;
      n = (n + pages.length) % pages.length;
      if (n === idx) return;
      var oldEl = pages[idx], newEl = pages[n];
      idx = n; label();
      if (REDUCE || !oldEl.animate) { oldEl.classList.remove('active'); newEl.classList.add('active'); return; }
      busy = true;
      var turning = dir > 0 ? oldEl : newEl;
      newEl.classList.add('active');
      oldEl.style.position = 'absolute'; oldEl.style.top = '0'; oldEl.style.left = '0'; oldEl.style.width = '100%';
      turning.style.zIndex = '3';
      var frames = dir > 0
        ? [{ transform: 'rotateY(0deg)', opacity: 1 }, { transform: 'rotateY(-100deg)', opacity: 0 }]
        : [{ transform: 'rotateY(-100deg)', opacity: 0 }, { transform: 'rotateY(0deg)', opacity: 1 }];
      var anim = turning.animate(frames, { duration: 550, easing: 'cubic-bezier(.4,0,.2,1)' });
      var done = function () { oldEl.classList.remove('active'); oldEl.style.cssText = ''; newEl.style.cssText = ''; busy = false; };
      anim.onfinish = done; anim.oncancel = done;
    }
    document.getElementById('certPrev').addEventListener('click', function () { goTo(idx - 1, -1); });
    document.getElementById('certNext').addEventListener('click', function () { goTo(idx + 1, 1); });
    label();
  })();

  /* ---------- bookshelf (hidden until BOOKS has entries) ---------- */
  (function () {
    var books = window.BOOKS || [];
    var shelf = document.getElementById('shelf');
    if (!shelf) return;
    if (!books.length) { shelf.hidden = true; return; }
    $('.books', shelf).innerHTML = books.map(function (b) {
      return '<div class="book"><b>' + esc(b.title) + '</b><span>' + esc(b.author || '') + (b.status === 'reading' ? ' · reading now' : '') + '</span></div>';
    }).join('');
  })();

  /* ---------- résumé links ---------- */
  $$('[data-resume]').forEach(function (a) {
    if (SITE.resumeUrl) {
      a.href = SITE.resumeUrl; a.target = '_blank'; a.rel = 'noopener';
      a.setAttribute('download', 'Khalid_Khilji_Resume.pdf');
    } else {
      a.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Résumé request') +
        '&body=' + encodeURIComponent('Hi Khalid,\n\nCould you please share your résumé?\n\nThanks!');
    }
  });

  /* ---------- mobile menu ---------- */
  (function () {
    var btn = document.getElementById('menuBtn'), links = $('.nav-links');
    if (!btn) return;
    btn.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    $$('a', links).forEach(function (a) { a.addEventListener('click', function () { links.classList.remove('open'); btn.setAttribute('aria-expanded', 'false'); }); });
  })();

  /* ---------- reading ribbon ---------- */
  window.addEventListener('scroll', function () {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    document.getElementById('ribbon').style.height = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  }, { passive: true });

  /* ---------- scroll reveal (light) ---------- */
  (function () {
    if (REDUCE || !('IntersectionObserver' in window)) return;
    var sel = ['.section-head', '.trait', '.ledger-row', '.skill-card', '.case', '.card', '.exp-item', '.contact-left', '.letter-form', '.cert-book'];
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    function arm(el, i) {
      el.classList.add('reveal');
      el.style.transitionDelay = (Math.min(i, 3) * 40) + 'ms';
      io.observe(el);
    }
    sel.forEach(function (s) { $$(s).forEach(arm); });
    new MutationObserver(function () {
      $$('.case:not(.reveal), .card:not(.reveal)').forEach(function (el, i) { arm(el, i); requestAnimationFrame(function () { el.classList.add('visible'); }); });
    }).observe(listEl, { childList: true, subtree: true });
  })();

  /* ---------- hero entrance (short, ~0.8s total) ---------- */
  (function () {
    var d = document.documentElement;
    if (!d.classList.contains('pre')) return;
    var running = [];
    function lift(el, delay, dur) {
      if (!el) return;
      running.push(el.animate([{ opacity: 0, transform: 'translateY(.6em)' }, { opacity: 1, transform: 'translateY(0)' }],
        { duration: dur || 420, delay: delay, easing: 'cubic-bezier(.22,.7,.25,1)', fill: 'both' }));
    }
    function rise(el, delay, dur) {
      if (!el) return;
      running.push(el.animate([{ clipPath: 'inset(100% 0 -20% 0)', transform: 'translateY(.18em)' }, { clipPath: 'inset(-18% 0 -20% 0)', transform: 'translateY(0)' }],
        { duration: dur || 560, delay: delay, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'both' }));
    }
    lift($('.eyebrow-tag'), 0, 360);
    rise($('.hero h1'), 60, 560);
    lift($('.hero .role'), 160, 400);
    lift($('.book-quote'), 230, 440);
    $$('.hero-actions > *').forEach(function (el, i) { lift(el, 320 + i * 45, 380); });
    $$('.figures .figure-num').forEach(function (el, i) { rise(el, 460 + i * 45, 480); });
    $$('.figures .figure-label').forEach(function (el, i) { lift(el, 500 + i * 45, 360); });
    Promise.all(running.map(function (a) { return a.finished.catch(function () {}); })).then(function () {
      d.classList.remove('pre');
      running.forEach(function (a) { a.cancel(); });
    });
  })();

  /* ---------- contact form ---------- */
  (function () {
    var form = document.getElementById('contactForm');
    if (!form) return;
    var status = document.getElementById('formStatus');
    var btn = form.querySelector('button[type=submit]');
    function say(msg, kind) { status.textContent = msg; status.className = 'form-status ' + (kind || ''); }
    function viaMailto(d) {
      location.href = 'mailto:' + SITE.email + '?subject=' + encodeURIComponent('Portfolio message from ' + d.name) +
        '&body=' + encodeURIComponent(d.message + '\n\n— ' + d.name + ' (' + d.email + ')');
      say('Opening your mail app… if nothing opens, write to ' + SITE.email + '.', 'ok');
    }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var d = { name: form.name.value.trim(), email: form.email.value.trim(), message: form.message.value.trim(), _gotcha: form._gotcha.value };
      if (d._gotcha) return;                                   // honeypot: bots fill this
      if (!d.name || !d.email || !d.message) { say('Please fill in all three fields.', 'err'); return; }
      if (!SITE.formEndpoint) { viaMailto(d); return; }
      btn.disabled = true; say('Sending…');
      fetch(SITE.formEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(d)
      }).then(function (r) {
        if (!r.ok) throw new Error('HTTP ' + r.status);
        form.reset(); say('Thank you — your message has been sent. I will reply soon.', 'ok');
      }).catch(function () {
        say('Could not send right now. You can email me directly: ' + SITE.email, 'err');
      }).then(function () { btn.disabled = false; });
    });
  })();
})();
