(function () {
  var VIDEOS = { k: '', v: '', u: '', unterwegs: '' };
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
  $('wann').textContent = 'Innerhalb eines Werktags, wie gewünscht am ' + (e.zeit === 'früher Abend' ? 'frühen Abend' : e.zeit) + '.';
  var summe = arten.reduce(function (s, a) { return s + e.anteile[a]; }, 0);
  if (e.typ === 'unterwegs' || !summe) { RING.anteile($('ring'), [1], 0, 'Unterwegs'); $('legende').remove(); }
  else {
    RING.anteile($('ring'), arten.map(function (a) { return e.anteile[a] / summe; }), arten.indexOf(e.typ), r.name);
    arten.forEach(function (a) { var l = document.createElement('li'), b = document.createElement('b'); b.textContent = Math.round(e.anteile[a] / summe * 100) + ' %'; l.appendChild(b); l.appendChild(document.createTextNode(QUIZ.ergebnisse[a].name)); if (a === e.typ) l.className = 'dran'; $('legende').appendChild(l); });
  }
  if (VIDEOS[e.typ]) { var v = document.createElement('video'); v.controls = true; v.preload = 'metadata'; v.playsInline = true; v.src = VIDEOS[e.typ]; $('video').appendChild(v); $('video').hidden = false; }
})();
