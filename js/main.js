/* ============================================================
   Larchfall — main.js
   No dependencies. Everything degrades to a static page.
   ============================================================ */
(function () {
  'use strict';

  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header ---------- */
  var hdr = $('#hdr');
  function onScrollHeader() {
    if (!hdr) return;
    hdr.classList.toggle('is-stuck', window.scrollY > 80);
  }

  /* ---------- mobile menu ---------- */
  var burger = $('#burger');
  var mmenu = $('#mobilemenu');
  function setMenu(open) {
    document.body.classList.toggle('menu-open', open);
    if (burger) {
      burger.setAttribute('aria-expanded', open ? 'true' : 'false');
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    if (mmenu) mmenu.setAttribute('aria-hidden', open ? 'false' : 'true');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      var first = mmenu && mmenu.querySelector('a');
      if (first) setTimeout(function () { first.focus(); }, 260);
    }
  }
  if (burger) {
    burger.addEventListener('click', function () {
      setMenu(!document.body.classList.contains('menu-open'));
    });
  }
  if (mmenu) {
    $$('a', mmenu).forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('menu-open')) setMenu(false);
  });

  /* ---------- reveal on scroll ---------- */
  var revealEls = $$('.reveal, .reveal-lines');
  if ('IntersectionObserver' in window && !reduced) {
    var ro = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); ro.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealEls.forEach(function (el) { ro.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- count up numbers ---------- */
  function fmt(n, dec, sep) {
    var s = dec ? n.toFixed(dec) : String(Math.round(n));
    if (sep) {
      var parts = s.split('.');
      parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      s = parts.join('.');
    }
    return s;
  }
  var counters = $$('.count');
  function runCount(el) {
    var to = parseFloat(el.dataset.to || '0');
    var dec = parseInt(el.dataset.dec || '0', 10);
    var sep = el.dataset.sep === '1';
    if (reduced) { el.textContent = fmt(to, dec, sep); return; }
    var t0 = null, dur = 1500;
    function step(t) {
      if (t0 === null) t0 = t;
      var p = Math.min(1, (t - t0) / dur);
      var e = 1 - Math.pow(1 - p, 4);
      el.textContent = fmt(to * e, dec, sep);
      if (p < 1) requestAnimationFrame(step);
      else el.textContent = fmt(to, dec, sep);
    }
    requestAnimationFrame(step);
  }
  if (counters.length) {
    if ('IntersectionObserver' in window) {
      var co = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { runCount(en.target); co.unobserve(en.target); }
        });
      }, { threshold: 0.5 });
      counters.forEach(function (el) { co.observe(el); });
    } else {
      counters.forEach(runCount);
    }
  }

  /* ---------- progress rings ---------- */
  var rings = $$('.ring');
  var CIRC = 2 * Math.PI * 52;
  rings.forEach(function (r) {
    var fg = $('.ring-fg', r);
    if (!fg) return;
    fg.style.strokeDasharray = CIRC.toFixed(1);
    fg.style.strokeDashoffset = CIRC.toFixed(1);
    r.dataset.target = (CIRC * (1 - parseFloat(r.dataset.pct || '0') / 100)).toFixed(1);
  });
  if (rings.length && 'IntersectionObserver' in window) {
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var fg = $('.ring-fg', en.target);
        if (fg) fg.style.strokeDashoffset = en.target.dataset.target;
        rio.unobserve(en.target);
      });
    }, { threshold: 0.4 });
    rings.forEach(function (r) { rio.observe(r); });
  } else {
    rings.forEach(function (r) { var fg = $('.ring-fg', r); if (fg) fg.style.strokeDashoffset = r.dataset.target; });
  }

  /* ---------- media: the real generated files ----------
     Every image and clip under site/media/ is a real file now.
     Images sit on their CSS gradient placeholder and fade in
     over it once loaded; a missing file simply leaves the
     placeholder in place, so the page never breaks. */
  $$('.media img').forEach(function (img) {
    var box = img.closest('.media');
    if (!box) return;
    function ready() { box.classList.add('is-ready'); }
    if (img.complete && img.naturalWidth > 0) ready();
    else img.addEventListener('load', ready, { once: true });
  });

  /* ---------- hero video ---------- */
  var heroVideo = $('#herovideo');
  if (heroVideo) {
    heroVideo.addEventListener('canplay', function () { heroVideo.classList.add('is-ready'); }, { once: true });
    var hp = heroVideo.play();
    if (hp && hp.catch) hp.catch(function () { });
  }

  /* ---------- lightbox film ---------- */
  var lb = $('#lightbox');
  var film = $('#filmvideo');
  var filmFailed = false;
  if (film) {
    var note = $('#lbnote');
    if (note) note.classList.add('is-hidden');
    film.addEventListener('error', function () {
      filmFailed = true;
      film.hidden = true;
      var ph = $('#lbph');
      if (ph) ph.hidden = false;
      var n0 = $('#lbnote');
      if (n0) n0.classList.add('is-hidden');
    }, { once: true });
  }

  var lastFocus = null;
  function openLB() {
    if (!lb) return;
    lastFocus = document.activeElement;
    lb.hidden = false;
    void lb.offsetWidth;
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    if (film && !filmFailed) { var p = film.play(); if (p && p.catch) p.catch(function () { }); }
    var c = $('#lbclose');
    if (c) c.focus();
  }
  function closeLB() {
    if (!lb || lb.hidden) return;
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
    if (film) film.pause();
    setTimeout(function () { lb.hidden = true; }, reduced ? 0 : 420);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  var filmBtn = $('#filmbtn');
  if (filmBtn) filmBtn.addEventListener('click', openLB);
  if (lb) {
    $('#lbclose').addEventListener('click', closeLB);
    lb.addEventListener('click', function (e) { if (e.target === lb) closeLB(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeLB(); });
  }

  /* ---------- horizontal rails (experiences, summer panorama) ---------- */
  function initScroller(el, withArrows) {
    if (!el) return;
    var cards = $$('[data-card]', el);
    var btns = withArrows ? $$('.rail-btn') : [];
    function cardStep() {
      if (!cards.length) return 320;
      var a = cards[0].getBoundingClientRect();
      var b = cards[1] ? cards[1].getBoundingClientRect() : a;
      return (b.left - a.left) || a.width + 20;
    }
    function syncArrows() {
      var max = el.scrollWidth - el.clientWidth - 2;
      btns.forEach(function (b) {
        var dir = parseInt(b.dataset.dir, 10);
        var off = dir < 0 ? el.scrollLeft <= 2 : el.scrollLeft >= max;
        b.classList.toggle('is-off', off);
      });
    }
    btns.forEach(function (b) {
      b.addEventListener('click', function () {
        el.scrollBy({ left: parseInt(b.dataset.dir, 10) * cardStep(), behavior: reduced ? 'auto' : 'smooth' });
      });
    });
    el.addEventListener('scroll', syncArrows, { passive: true });
    window.addEventListener('resize', syncArrows);
    syncArrows();

    var down = false, startX = 0, startLeft = 0, moved = 0;
    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      down = true; moved = 0;
      startX = e.clientX; startLeft = el.scrollLeft;
      el.classList.add('is-dragging');
    });
    el.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - startX;
      moved = Math.max(moved, Math.abs(dx));
      el.scrollLeft = startLeft - dx;
    });
    function endDrag() { down = false; el.classList.remove('is-dragging'); }
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
    el.addEventListener('pointerleave', endDrag);
    el.addEventListener('click', function (e) {
      if (moved > 8) { e.preventDefault(); e.stopPropagation(); }
    }, true);
    el.addEventListener('wheel', function (e) {
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      var max = el.scrollWidth - el.clientWidth - 1;
      if ((e.deltaY < 0 && el.scrollLeft <= 1) || (e.deltaY > 0 && el.scrollLeft >= max)) return;
      e.preventDefault();
      el.scrollLeft += e.deltaY;
    }, { passive: false });
    el.addEventListener('dragstart', function (e) { e.preventDefault(); });
  }
  initScroller($('#rail'), true);
  initScroller($('#strip'), false);

  /* ---------- pass price toggle ---------- */
  var seg = $('#pass-seg');
  if (seg) {
    var segBtns = $$('.segment', seg);
    var note = $('#pass-note');
    var labels = { adult: 'Adult', youth: 'Youth', child: 'Child' };
    function pick(btn) {
      segBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-checked', on ? 'true' : 'false');
        b.tabIndex = on ? 0 : -1;
      });
      var age = btn.dataset.age;
      $$('.pass-card .amount').forEach(function (a) {
        var v = a.dataset[age];
        if (v) a.textContent = v;
      });
      if (note) note.textContent = labels[age] + ' prices shown. Book 7 days ahead for 10 % off.';
    }
    segBtns.forEach(function (b, i) {
      b.addEventListener('click', function () { pick(b); });
      b.addEventListener('keydown', function (e) {
        var d = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : (e.key === 'ArrowLeft' || e.key === 'ArrowUp' ? -1 : 0);
        if (!d) return;
        e.preventDefault();
        var next = segBtns[(i + d + segBtns.length) % segBtns.length];
        next.focus(); pick(next);
      });
    });
  }

  /* ---------- newsletter ---------- */
  var form = $('#newsform');
  if (form) {
    var input = $('#email', form);
    var msg = $('#newsmsg');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var v = (input.value || '').trim();
      var ok = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
      if (!ok) {
        msg.textContent = 'Please enter an email address like name@example.com.';
        msg.classList.remove('is-ok');
        input.focus();
        return;
      }
      msg.textContent = 'Thank you — the snow report will reach you on Thursday. (Demo: nothing is sent.)';
      msg.classList.add('is-ok');
      form.classList.add('is-done');
      input.setAttribute('aria-invalid', 'false');
    });
    input.addEventListener('input', function () {
      if (msg && !form.classList.contains('is-done')) { msg.textContent = ''; msg.classList.remove('is-ok'); }
    });
  }

  /* ---------- nav current section ---------- */
  var navLinks = $$('.nav-list a[href^="#"]');
  if (navLinks.length && 'IntersectionObserver' in window) {
    var map = {};
    navLinks.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var no = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        var a = map[en.target.id];
        if (!a) return;
        if (en.isIntersecting) {
          navLinks.forEach(function (l) { l.classList.remove('is-current'); });
          a.classList.add('is-current');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) no.observe(s);
    });
  }

  /* ---------- parallax ---------- */
  var px = $$('[data-parallax]');
  if (px.length && !reduced) {
    var ticking = false;
    var move = function () {
      ticking = false;
      var vh = window.innerHeight;
      px.forEach(function (el) {
        var r = el.getBoundingClientRect();
        if (r.bottom < -300 || r.top > vh + 300) return;
        var p = (r.top + r.height / 2 - vh / 2) / vh;
        var amt = parseFloat(el.dataset.parallax) || 40;
        el.style.transform = 'translate3d(0,' + (-p * amt).toFixed(1) + 'px,0)';
      });
    };
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; requestAnimationFrame(move); }
    }, { passive: true });
    move();
  }

  /* ---------- scroll listener ---------- */
  var rafScroll = false;
  window.addEventListener('scroll', function () {
    if (rafScroll) return;
    rafScroll = true;
    requestAnimationFrame(function () { rafScroll = false; onScrollHeader(); });
  }, { passive: true });
  onScrollHeader();
  /* ---------- trail map ---------- */
  var tm = $('.trailmap');
  if (tm) {
    var SVGNS = 'http://www.w3.org/2000/svg';

    /* forest: deterministic scatter of larch glyphs */
    var trees = $('#tm-trees');
    if (trees) {
      var seed = 20240117;
      var rnd = function () { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
      var frag = document.createDocumentFragment();
      var add = function (x, y, s, gold) {
        var u = document.createElementNS(SVGNS, 'use');
        u.setAttribute('href', gold ? '#larchgold' : '#larch');
        u.setAttribute('x', x.toFixed(1));
        u.setAttribute('y', y.toFixed(1));
        u.setAttribute('width', (12 * s).toFixed(1));
        u.setAttribute('height', (20 * s).toFixed(1));
        u.setAttribute('opacity', (0.5 + rnd() * 0.45).toFixed(2));
        frag.appendChild(u);
      };
      for (var x = 14; x < 1192; x += 15) {
        var top = 664 - 44 * Math.sin(Math.PI * x / 1200);
        var n = 2 + Math.floor(rnd() * 2);
        for (var i = 0; i < n; i++) {
          var tx = x + rnd() * 14 - 4;
          var ty = top + 6 + rnd() * (772 - top);
          add(tx, ty, 0.62 + rnd() * 0.5, rnd() > 0.86);
        }
      }
      for (var k = 0; k < 46; k++) {
        var sx = 60 + rnd() * 1080;
        var sy = 452 + rnd() * 150;
        add(sx, sy, 0.4 + rnd() * 0.3, rnd() > 0.75);
      }
      trees.appendChild(frag);
    }

    var runs = $$('.run', tm);
    var lifts = $$('.lift', tm);
    var rcName = $('#rc-name'), rcMeta = $('#rc-meta'), rcText = $('#rc-text'), rcDot = $('#rc-dot');
    var colours = { green: '#2E9E5B', blue: '#2F6FD6', red: '#D64545', black: '#111111' };
    var defaults = {
      name: 'Pick a run',
      meta: 'Green · blue · red · black',
      text: 'Hover, tap or tab through the mountain to read each run. Eight marked runs, three lifts, one quiet valley.',
      dot: '#2E5D8A'
    };
    var liftInfo = {
      goldline: { name: 'Goldline gondola', meta: 'Village → Larch Plateau · 2,210 m', text: 'Ten-seat cabins, seven minutes, and the whole valley turning gold underneath you.' },
      ridge: { name: 'The Ridge Six', meta: 'Larch Plateau → Tamsin Ridge · 2,780 m', text: 'A heated six-seat chairlift along the ridge line, the best seat on the mountain.' },
      tram: { name: 'Summit Tram', meta: 'Tamsin Ridge → Larchfall Summit · 3,120 m', text: 'A cable car for 120 people that steps you out above the clouds, at 3,120 metres.' }
    };

    function setCard(o, colour) {
      rcName.textContent = o.name;
      rcMeta.textContent = o.meta;
      rcText.textContent = o.text;
      rcDot.style.background = colour || '#2E5D8A';
    }
    function clearActive() {
      runs.forEach(function (r) { r.classList.remove('is-on'); });
      lifts.forEach(function (l) { l.classList.remove('is-on'); });
      tm.classList.remove('has-active');
      setCard(defaults);
    }
    function activate(el, info, colour) {
      runs.forEach(function (r) { r.classList.toggle('is-on', r === el); });
      lifts.forEach(function (l) { l.classList.toggle('is-on', l === el); });
      tm.classList.add('has-active');
      setCard(info, colour);
    }
    runs.forEach(function (g) {
      var cat = g.dataset.cat;
      var info = { name: g.dataset.name, meta: g.dataset.meta, text: g.dataset.text };
      var show = function () { activate(g, info, colours[cat === 'black' && g.classList.contains('r-off') ? 'black' : cat]); };
      g.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') show(); });
      g.addEventListener('focus', show);
      g.addEventListener('click', show);
      g.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); show(); }
      });
    });
    lifts.forEach(function (g) {
      var info = liftInfo[g.dataset.lift];
      var show = function () { activate(g, info, '#C8962E'); };
      g.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') show(); });
      g.addEventListener('focus', show);
      g.addEventListener('click', show);
      g.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); show(); }
      });
    });
    var runsG = $('.runs', tm);
    if (runsG) {
      runsG.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') clearActive(); });
    }
    var liftsG = $('.lifts', tm);
    if (liftsG) {
      liftsG.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') clearActive(); });
    }

    /* filters */
    var chips = $$('.chip');
    chips.forEach(function (chip) {
      chip.addEventListener('click', function () {
        var f = chip.dataset.filter;
        chips.forEach(function (c) {
          var on = c === chip;
          c.classList.toggle('is-on', on);
          c.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        clearActive();
        tm.classList.toggle('filtering', f !== 'all');
        runs.forEach(function (r) {
          r.classList.toggle('is-shown', f === 'all' || r.dataset.cat === f);
        });
        lifts.forEach(function (l) {
          l.classList.toggle('is-shown', f === 'all' || f === 'lifts');
        });
        if (f !== 'all') {
          setCard({
            name: f === 'lifts' ? 'Three lifts' : f.charAt(0).toUpperCase() + f.slice(1) + ' runs',
            meta: f === 'lifts' ? 'Goldline · Ridge Six · Summit Tram' : 'Filtered view',
            text: f === 'lifts'
              ? 'The Goldline gondola, the heated Ridge Six and the Summit Tram carry the whole mountain, village to summit.'
              : 'Showing the ' + f + ' runs only. Switch back to All to see the whole valley.'
          }, f === 'lifts' ? '#C8962E' : colours[f]);
        }
      });
    });
  }
})();