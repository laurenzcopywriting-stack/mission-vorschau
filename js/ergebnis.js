(function () {
  var VIDEOS = { k: '', v: '', u: '', unterwegs: '' };
  var KALENDER = 'https://link.makeabetterworld.de/widget/bookings/joachim_buff_30min';
  var e = null, p = new URLSearchParams(location.search).get('typ');
  try { e = JSON.parse(sessionStorage.getItem('quiz-ergebnis')); } catch (x) {}
  if (p && QUIZ.ergebnisse[p]) e = { typ: p, anteile: { k: p === 'k' ? .55 : .2, v: p === 'v' ? .55 : .25, u: p === 'u' ? .55 : .2 }, zeit: 'Nachmittag' };
  if (!e || !QUIZ.ergebnisse[e.typ]) { location.replace('index.html'); return; }
  var r = QUIZ.ergebnisse[e.typ], $ = function (id) { return document.getElementById(id); }, arten = ['k', 'v', 'u'];
  $('anrede').textContent = e.vorname ? e.vorname + ', das ist Ihre Auswertung' : 'Ihre Auswertung';
  $('titel').innerHTML = r.titel;
  r.text.forEach(function (t) { var x = document.createElement('p'); x.textContent = t; $('text').appendChild(x); });
  $('wenig').textContent = r.wenig; $('zitat').textContent = '„' + r.stimme.zitat + '“'; $('wer').textContent = r.stimme.wer;
  $('folge').href = r.stimme.link; $('folge').textContent = r.stimme.was;
  $('wann').textContent = 'Kein Termin passt? Dann rufe ich Sie innerhalb eines Werktags an, wie gewünscht am ' + (e.zeit === 'früher Abend' ? 'frühen Abend' : e.zeit) + '.';
  $('termin-knopf').href = KALENDER;
  $('termin-knopf').addEventListener('click', function (ev) {
    if (ev.metaKey || ev.ctrlKey || ev.shiftKey) return;
    ev.preventDefault();
    var k = $('kalender');
    if (k.hidden) {
      var f = document.createElement('iframe');
      f.src = KALENDER; f.title = 'Kalender von Joachim Buff'; k.appendChild(f); k.hidden = false;
    }
    k.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    k.focus({ preventScroll: true });
  });
  var summe = arten.reduce(function (s, a) { return s + e.anteile[a]; }, 0);
  if (e.typ === 'unterwegs' || !summe) { RING.anteile($('ring'), [1], 0, 'Unterwegs'); $('legende').remove(); }
  else {
    RING.anteile($('ring'), arten.map(function (a) { return e.anteile[a] / summe; }), arten.indexOf(e.typ), r.name);
    arten.forEach(function (a) { var l = document.createElement('li'), b = document.createElement('b'); b.textContent = Math.round(e.anteile[a] / summe * 100) + ' %'; l.appendChild(b); l.appendChild(document.createTextNode(QUIZ.ergebnisse[a].name)); if (a === e.typ) l.className = 'dran'; $('legende').appendChild(l); });
  }
  if (VIDEOS[e.typ]) { var v = document.createElement('video'); v.controls = true; v.preload = 'metadata'; v.playsInline = true; v.src = VIDEOS[e.typ]; $('video').appendChild(v); $('video').hidden = false; }
})();
