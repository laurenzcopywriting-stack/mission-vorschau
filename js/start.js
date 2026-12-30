(function () {
  var kopf = document.querySelector('.kopf');
  function fest() { kopf.classList.toggle('fest', window.scrollY > window.innerHeight * .6); }
  addEventListener('scroll', fest, { passive: true }); fest();

  var n = QUIZ.fragen.length, ring = RING.segmente(document.getElementById('ring-start'), n);
  ring.setzen(1, 0);
  var liste = document.getElementById('erste-frage'); liste.textContent = '';
  QUIZ.fragen[0].antworten.forEach(function (a, i) {
    var l = document.createElement('a'); l.className = 'antwort'; l.href = 'quiz.html?a=' + i + location.search.replace(/^\?/, '&'); l.textContent = a.t;
    l.addEventListener('mouseenter', function () { ring.setzen(1, 1); });
    l.addEventListener('mouseleave', function () { ring.setzen(1, 0); });
    liste.appendChild(l);
  });
  if (location.search) document.querySelectorAll('a.knopf[href="quiz.html"]').forEach(function (a) { a.href = 'quiz.html' + location.search; });

  var h = RING.anteile(document.getElementById('ring-huerden'), [1 / 3, 1 / 3, 1 / 3], 0);

  document.querySelectorAll('[data-maske]').forEach(function (t) {
    t.setAttribute('aria-label', t.textContent.trim());
    [].slice.call(t.childNodes).forEach(function (k) {
      var stil = k.nodeType === 1, f = document.createDocumentFragment();
      k.textContent.split(/(\s+)/).forEach(function (w) {
        if (!w) return;
        if (/^\s+$/.test(w)) { f.appendChild(document.createTextNode(' ')); return; }
        var m = document.createElement(stil ? 'em' : 'span'), s = document.createElement('span');
        m.className = 'maske'; m.setAttribute('aria-hidden', 'true'); s.className = 'wort'; s.textContent = w; m.appendChild(s); f.appendChild(m);
      });
      t.replaceChild(f, k);
    });
  });

  if (!window.gsap || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  gsap.registerPlugin(ScrollTrigger);

  document.querySelectorAll('[data-maske]').forEach(function (t) {
    gsap.fromTo(t.querySelectorAll('.wort'), { yPercent: 115 }, { yPercent: 0, duration: 1, ease: 'expo.out', stagger: .05, scrollTrigger: { trigger: t, start: 'top 88%', once: true } });
  });

  var gross = matchMedia('(min-width:861px)').matches;
  var SZENEN = [
    { ziel: '.hero-bild img', strecke: '.hero', von: { yPercent: 0 }, bis: { yPercent: 5 }, start: 'top top', gegen: '.hero-text' },
    { ziel: '.hero-text', strecke: '.hero', von: { y: 0 }, bis: { y: -70 }, start: 'top top', gegen: '.hero-bild img', nurGross: true },
    { ziel: '#ring-start', strecke: '.start-frage', von: { y: 60 }, bis: { y: -60 }, gegen: '.antworten', nurGross: true },
    { ziel: '.paar figure:first-child', strecke: '.paar', von: { y: 34 }, bis: { y: -34 }, gegen: '.paar figure:last-child', nurGross: true },
    { ziel: '.paar figure:last-child', strecke: '.paar', von: { y: -24 }, bis: { y: 24 }, gegen: '.paar figure:first-child', nurGross: true },
    { ziel: '.wandel article:nth-of-type(1) .heute', strecke: '.wandel article:nth-of-type(1)', von: { y: 46 }, bis: { y: -26 }, gegen: '.wandel .vorher', nurGross: true },
    { ziel: '.wandel article:nth-of-type(2) .heute', strecke: '.wandel article:nth-of-type(2)', von: { y: 46 }, bis: { y: -26 }, gegen: '.wandel .vorher', nurGross: true },
    { ziel: '.joachim .foto img', strecke: '.joachim', von: { yPercent: -9 }, bis: { yPercent: 0 }, gegen: '.joachim .text' },
    { ziel: '.versuche li:nth-child(1) i', strecke: '.versuche li:nth-child(1)', von: { scaleX: 0 }, bis: { scaleX: 1 }, start: 'top 72%', ende: 'top 42%', gegen: '.versuche li:nth-child(1) p' },
    { ziel: '.versuche li:nth-child(2) i', strecke: '.versuche li:nth-child(2)', von: { scaleX: 0 }, bis: { scaleX: 1 }, start: 'top 72%', ende: 'top 42%', gegen: '.versuche li:nth-child(2) p' },
    { ziel: '.versuche li:nth-child(3) i', strecke: '.versuche li:nth-child(3)', von: { scaleX: 0 }, bis: { scaleX: 1 }, start: 'top 72%', ende: 'top 42%', gegen: '.versuche li:nth-child(3) p' },
    { ziel: '.versuche li:nth-child(4) i', strecke: '.versuche li:nth-child(4)', von: { scaleX: 0 }, bis: { scaleX: 1 }, start: 'top 72%', ende: 'top 42%', gegen: '.versuche li:nth-child(4) p' },
    { ziel: '.plus', strecke: '.wissen', von: { y: 50 }, bis: { y: -30 }, gegen: '.wissen ul', nurGross: true },
    { ziel: '.schluss .bild img', strecke: '.schluss', von: { yPercent: -5 }, bis: { yPercent: 5 }, gegen: '.schluss h2' }
  ];
  SZENEN.forEach(function (s) {
    if (s.nurGross && !gross) return;
    var z = document.querySelector(s.ziel);
    if (!z) { console.warn('Szene ohne Ziel:', s.ziel); return; }
    if (z.style.transform) { console.warn('Szene übersprungen, Ziel hat schon eine Transform:', s.ziel); return; }
    gsap.fromTo(z, s.von, Object.assign({ ease: 'none', scrollTrigger: { trigger: s.strecke, start: s.start || 'top bottom', end: s.ende || 'bottom top', scrub: .6 } }, s.bis));
  });

  if (gross) {
    var boegen = h.svg.querySelectorAll('.bogen'), stand = { g: 60 };
    gsap.to(stand, { g: 300, ease: 'none', onUpdate: function () {
      h.zeiger.setAttribute('transform', 'rotate(' + stand.g + ' 200 200)');
      var i = Math.min(2, Math.floor(stand.g / 120));
      boegen.forEach(function (b, k) { b.classList.toggle('an', k === i); });
    }, scrollTrigger: { trigger: '.huerden-liste', start: 'top 45%', end: 'bottom 70%', scrub: .5 } });
  }
  addEventListener('load', function () { ScrollTrigger.refresh(); });
})();
