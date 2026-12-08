/* Postani Dev uz AI: animacije i sitnice za landing page.
   Stranica radi i bez JavaScripta; skripta samo dodaje pokret. */
(function () {
  var root = document.documentElement;
  root.classList.remove('no-js');
  root.classList.add('js');

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var hasIO = 'IntersectionObserver' in window;
  var tr = window.tr || function (s) { return s; }; // iz i18n.js

  /* =========================================================
     CIJENE PO KRUGOVIMA: UREĐUJ SAMO OVDJE
     Svakih `days` dana cijena raste za jedan korak. Svaki korak mora biti
     stvaran: kad krug istekne, stari Stripe link deaktiviraj.
     ========================================================= */
  var PROMO = {
    firstDeadline: '2026-12-23T23:59:00+01:00', // kraj 1. kruga, hrvatsko vrijeme
    days: 15,
    coffee: 2, // cijena jedne kave u €, za rečenicu "To je oko X kava"
    steps: [ // cijena i Stripe Payment Link za svaki krug; zadnji je puna cijena
      { price: 90,  link: '#kupi' },
      { price: 140, link: '#kupi' },
      { price: 190, link: '#kupi' },
      { price: 240, link: '#kupi' },
      { price: 299, link: '#kupi' }
    ]
  };

  var W = PROMO.days * 864e5, first = new Date(PROMO.firstDeadline).getTime(), last = PROMO.steps.length - 1;
  var MONTHS = ['siječnja','veljače','ožujka','travnja','svibnja','lipnja','srpnja','kolovoza','rujna','listopada','studenoga','prosinca'];
  function eur(n) { return n.toLocaleString('hr-HR') + ' €'; }
  function longDate(t) { var d = new Date(t); return d.getDate() + '. ' + MONTHS[d.getMonth()]; }
  function setAll(sel, text) { document.querySelectorAll(sel).forEach(function (el) { el.textContent = text; }); }
  // krug i: od roka (i-1) do roka i = first + i*W
  function stepAt(t) { return t <= first ? 0 : Math.min(last, Math.ceil((t - first) / W)); }

  var idx = stepAt(Date.now()), step = PROMO.steps[idx], full = PROMO.steps[last].price, deadline = first + idx * W;
  setAll('[data-price]', eur(step.price));
  document.querySelectorAll('[data-price-to]').forEach(function (el) { el.dataset.priceTo = step.price; });
  document.querySelectorAll('a[data-buy]').forEach(function (a) { a.href = step.link; });

  var ld = document.querySelector('script[type="application/ld+json"]');
  if (ld) {
    var j = JSON.parse(ld.textContent);
    j.offers.price = String(step.price);
    if (idx < last) j.offers.priceValidUntil = new Date(deadline).toISOString().slice(0, 10);
    ld.textContent = JSON.stringify(j);
  }

  if (idx === last) {
    // promocija gotova: makni sve što govori o nižoj cijeni i roku
    document.querySelectorAll('[data-promo]').forEach(function (el) { el.hidden = true; });
  } else {
    setAll('[data-deadline-text]', tr(longDate(deadline)));
    setAll('[data-save]', eur(full - step.price));
    setAll('[data-pct]', '−' + Math.round((1 - step.price / full) * 100) + ' %');
    setAll('[data-coffees]', Math.round(step.price / PROMO.coffee));

    var tick = function () {
      var ms = deadline - Date.now();
      if (ms <= 0) { location.reload(); return; } // novi krug: nova cijena i link
      var d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
      var p2 = function (n) { return String(n).padStart(2, '0'); };
      setAll('[data-countdown]', (d ? d + ' d ' : '') + p2(h) + ':' + p2(m) + ':' + p2(s));
      document.querySelectorAll('.countdown').forEach(function (el) { el.hidden = false; });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------- Brojač koji raste (1.284 posjeta, 46 rezervacija) ---------- */
  function fmt(n) { return Math.round(n).toLocaleString('hr-HR'); }

  function countUp(el, from, to, ms, suffix, done) {
    if (reduce) { el.textContent = fmt(to) + (suffix || ''); if (done) done(); return; }
    var start = null;
    function step(t) {
      if (!start) start = t;
      var p = Math.min((t - start) / ms, 1);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(from + (to - from) * e) + (suffix || '');
      if (p < 1) requestAnimationFrame(step);
      else if (done) done();
    }
    requestAnimationFrame(step);
  }

  // Hero naslov: riječi u maske; elementi (<del>, .nw) ostaju u jednom komadu
  var h1 = document.querySelector('.hero h1');
  if (h1 && !reduce) {
    var wi = 0, last = null, mask = function (node) {
      var w = document.createElement('span'), inner = document.createElement('span');
      w.className = 'w'; inner.style.setProperty('--i', wi++);
      inner.appendChild(node); w.appendChild(inner); last = inner; return w;
    };
    Array.prototype.slice.call(h1.childNodes).forEach(function (n) {
      if (n.nodeType !== 3) { var ph = document.createComment(''); n.replaceWith(ph); ph.replaceWith(mask(n)); return; }
      var frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(function (part, k) {
        if (!part) return;
        // točka odmah iza <del> ide u istu masku, da ne padne sama u novi red
        if (k === 0 && last) { last.appendChild(document.createTextNode(part)); return; }
        frag.appendChild(/^\s+$/.test(part) ? document.createTextNode(part) : mask(document.createTextNode(part)));
      });
      n.replaceWith(frag);
    });
    h1.classList.add('split');
  }

  setTimeout(function () {
    document.querySelectorAll('[data-count]').forEach(function (el) {
      countUp(el, 0, +el.dataset.count, 1600);
    });
  }, 950);

  /* ---------- Obavijesti koje "uživo" iskaču u admin panelu ---------- */
  var toast = document.querySelector('.toast');
  if (toast && !reduce) {
    var msgs = [
      'Nova rezervacija: Lea P., 16:00',
      'Nova recenzija: ★★★★★',
      'Posjetitelj s Googlea rezervirao termin',
      'Podsjetnik poslan: 3 klijenta'
    ].map(tr);
    var label = toast.querySelector('span');
    var i = 0;
    function cycle() {
      label.textContent = msgs[i % msgs.length];
      toast.classList.add('show');
      setTimeout(function () { toast.classList.remove('show'); }, 2600);
      i++;
    }
    setTimeout(function () { cycle(); setInterval(cycle, 4200); }, 2400);
  }

  /* ---------- Otkrivanje sadržaja pri skrolanju ---------- */
  var groups = [
    '.intro-video h2', '.intro-video .lesson',
    '.pain h2', '.pain-list li', '.pain-punch',
    '.beliefs h2', '.beliefs .intro', '.road-sec h2', '.road-sec .intro', '.road li',
    '.window h2', '.window p', '.cta-mid',
    '.method h2', '.method .intro', '.step', '.ba-col',
    '.outcome h2', '.outcome .lead', '.features li', '.compare',
    '.programs h2', '.prog-stats div', '.prog-tasks', '.prog', '.lessons', '.mid-offer', '.author',
    '.imagine h2', '.imagine .intro', '.intro-video .intro', '.fit-h + .intro', '.offer-sec h2', '.offer-sec .sub', '.offer', '.after-buy li',
    '.guarantee', '.fit-h',
    '.faq h2', '.faq details',
    '.close h2', '.close p', '.close .cta'
  ];
  var targets = [];

  // Naslovi: svaku riječ u masku, da izranjaju jedna za drugom.
  // Radi se tek ovdje, nakon što je i18n.js već preveo tekst.
  if (!reduce) document.querySelectorAll('main h2').forEach(function (h) {
    var n = 0, walker = document.createTreeWalker(h, NodeFilter.SHOW_TEXT), nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (t) {
      var frag = document.createDocumentFragment();
      t.textContent.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
        var w = document.createElement('span'), inner = document.createElement('span');
        w.className = 'w'; inner.textContent = part; inner.style.setProperty('--i', n++);
        w.appendChild(inner); frag.appendChild(w);
      });
      t.replaceWith(frag);
    });
    h.classList.add('split');
  });

  groups.forEach(function (sel) {
    document.querySelectorAll(sel).forEach(function (el, idx) {
      el.classList.add('reveal');
      el.style.setProperty('--d', Math.min(idx, 8) * 0.07 + 's');
      targets.push(el);
    });
  });

  if (hasIO && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    targets.forEach(function (el) { io.observe(el); });
  } else {
    targets.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Statistike programa: 120+, 20+, 60, 5 se odbroje ---------- */
  if (hasIO && !reduce) {
    var sio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var b = en.target, m = b.dataset.n.match(/^(\d+)(.*)$/);
        countUp(b, 0, +m[1], 1400, m[2]);
        sio.unobserve(b);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('.prog-stats b').forEach(function (b) {
      if (!/^\d/.test(b.textContent)) return;
      b.dataset.n = b.textContent;
      b.textContent = '0' + b.textContent.replace(/^\d+/, '');
      sio.observe(b);
    });
  }

  /* ---------- Hero panel se naginje prema mišu (desktop) ---------- */
  var app = document.querySelector('.hero .app'), hero = document.querySelector('.hero');
  if (app && hero && !reduce && window.matchMedia('(hover:hover) and (pointer:fine) and (min-width:961px)').matches) {
    app.addEventListener('animationend', function (e) {
      if (e.target !== app) return;
      app.classList.add('tilt');
      hero.addEventListener('pointermove', function (ev) {
        var r = app.getBoundingClientRect();
        var x = (ev.clientX - r.left) / r.width - 0.5, y = (ev.clientY - r.top) / r.height - 0.5;
        app.style.setProperty('--ry', (x * 10).toFixed(2) + 'deg');
        app.style.setProperty('--rx', (-y * 8).toFixed(2) + 'deg');
      });
      hero.addEventListener('pointerleave', function () {
        app.style.removeProperty('--rx'); app.style.removeProperty('--ry');
      });
    });
  }

  /* ---------- Cijena u ponudi pada s 299 € na 90 € ---------- */
  var price = document.querySelector('[data-price-from]');
  if (price) {
    var from = +price.dataset.priceFrom, to = +price.dataset.priceTo;
    var run = function () {
      countUp(price, from, to, 1300, ' €', function () { price.classList.add('done'); });
    };
    if (hasIO && !reduce) {
      price.textContent = from + ' €';
      var pio = new IntersectionObserver(function (en) {
        if (en[0].isIntersecting) { setTimeout(run, 350); pio.disconnect(); }
      }, { threshold: 0.6 });
      pio.observe(price);
    }
  }

  /* ---------- Mobilna traka: pokaži kad korisnik prođe prvi gumb ---------- */
  var sticky = document.querySelector('.sticky');
  var heroCta = document.querySelector('.hero .cta');
  var offer = document.querySelector('#ponuda .offer');
  if (sticky && heroCta && hasIO) {
    var pastHero = false, onOffer = false;
    var update = function () { sticky.classList.toggle('show', pastHero && !onOffer); };
    new IntersectionObserver(function (en) {
      pastHero = !en[0].isIntersecting && en[0].boundingClientRect.top < 0; update();
    }).observe(heroCta);
    if (offer) new IntersectionObserver(function (en) {
      onOffer = en[0].isIntersecting; update();
    }, { threshold: 0.2 }).observe(offer);
  } else if (sticky) {
    sticky.classList.add('show');
  }

  /* ---------- Prve lekcije: video se učitava tek na klik ---------- */
  document.querySelectorAll('.lesson').forEach(function (btn) {
    var v = btn.dataset.video.trim();
    if (!v) { btn.disabled = true; return; }
    var yt = v.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/) || (/^[\w-]{11}$/.test(v) ? [v, v] : null);
    btn.addEventListener('click', function () {
      var box = document.createElement('div'), player;
      box.className = btn.className + ' lesson-on';
      if (yt) {
        player = document.createElement('iframe');
        player.src = 'https://www.youtube-nocookie.com/embed/' + yt[1] + '?autoplay=1&rel=0';
        player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
        player.allowFullscreen = true;
      } else {
        player = document.createElement('video');
        player.src = v; player.controls = true; player.autoplay = true; player.playsInline = true;
      }
      player.title = btn.querySelector('b').textContent;
      box.appendChild(player);
      btn.replaceWith(box);
    });
  });

  /* ---------- FAQ: otvoreno samo jedno pitanje ---------- */
  var details = document.querySelectorAll('.faq details');
  details.forEach(function (d) {
    d.addEventListener('toggle', function () {
      if (d.open) details.forEach(function (o) { if (o !== d) o.open = false; });
    });
  });

})();
