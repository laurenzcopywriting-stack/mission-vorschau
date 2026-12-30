(function () {
  var WEBHOOK = '';

  var q = QUIZ.fragen, n = q.length, buehne = document.getElementById('buehne'), zurueck = document.querySelector('.zurueck');
  var halter = document.getElementById('ring'), ring = RING.segmente(halter, n), param = new URLSearchParams(location.search);
  halter.insertBefore(halter.querySelector('svg'), halter.firstChild);
  var gewaehlt = [], nr = 0, erster = true;
  try { gewaehlt = JSON.parse(sessionStorage.getItem('quiz-antworten')) || []; } catch (e) {}
  var vor = param.get('a');
  if (vor !== null && q[0].antworten[vor]) gewaehlt[0] = +vor;
  nr = Math.min(gewaehlt.length, n);
  if (/^#\d+$/.test(location.hash)) nr = Math.min(+location.hash.slice(1) - 1, gewaehlt.length, n);

  function zeigen(ohneFokus) {
    document.getElementById('stand').textContent = nr < n ? 'Frage ' + (nr + 1) + ' von ' + n : 'Alle Fragen beantwortet';
    ring.setzen(nr + 1, nr); zurueck.hidden = nr === 0; buehne.textContent = '';
    if (nr >= n) { kontakt(); } else {
      document.title = 'Frage ' + (nr + 1) + ' von ' + n + ' | Quiz von Joachim Buff';
      var h = document.createElement('h1'), l = document.createElement('div'), v = document.createElement('span');
      v.className = 'nur-vorlesen'; v.textContent = 'Frage ' + (nr + 1) + ' von ' + n + ': ';
      h.tabIndex = -1; h.appendChild(v); h.appendChild(document.createTextNode(q[nr].text)); l.className = 'antworten';
      q[nr].antworten.forEach(function (a, i) {
        var b = document.createElement('button'); b.type = 'button'; b.className = 'antwort'; b.textContent = a.t;
        b.setAttribute('aria-pressed', gewaehlt[nr] === i);
        b.addEventListener('click', function () {
          if (l.dataset.zu) return; l.dataset.zu = 1;
          l.querySelectorAll('.antwort').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
          gewaehlt[nr] = i; merken(); ring.setzen(nr + 1, nr + 1);
          setTimeout(function () { nr++; history.pushState({ nr: nr }, '', '#' + (nr + 1)); zeigen(); }, 260);
        });
        l.appendChild(b);
      });
      buehne.appendChild(h); buehne.appendChild(l);
    }
    if (!ohneFokus) { scrollTo(0, 0); var t = buehne.querySelector('h1'); if (t) t.focus({ preventScroll: true }); }
    if (!matchMedia('(prefers-reduced-motion:reduce)').matches && !erster) buehne.animate([{ opacity: 0, transform: 'translateX(24px)' }, { opacity: 1, transform: 'none' }], { duration: 320, easing: 'cubic-bezier(.16,1,.3,1)' });
    erster = false;
  }
  function merken() { try { sessionStorage.setItem('quiz-antworten', JSON.stringify(gewaehlt)); } catch (e) {} }

  zurueck.addEventListener('click', function () { if (nr > 0) { nr--; history.pushState({ nr: nr }, '', '#' + (nr + 1)); zeigen(); } });
  addEventListener('popstate', function (e) { nr = e.state ? e.state.nr : 0; zeigen(); });

  function kontakt() {
    document.title = 'Ihre Auswertung | Quiz von Joachim Buff';
    buehne.appendChild(document.getElementById('kontakt').content.cloneNode(true));
    var form = buehne.querySelector('form');
    var regeln = {
      vorname: function (f) { return f.value.trim() ? '' : 'Bitte tragen Sie Ihren Vornamen ein.'; },
      nachname: function (f) { return f.value.trim() ? '' : 'Bitte tragen Sie Ihren Nachnamen ein.'; },
      email: function (f) { return /^\S+@\S+\.\S{2,}$/.test(f.value.trim()) ? '' : 'Bitte prüfen Sie die E-Mail-Adresse, zum Beispiel name@beispiel.de.'; },
      telefon: function (f) { var z = f.value.replace(/\D/g, ''); return z.length >= 7 && z.length <= 15 ? '' : 'Bitte tragen Sie eine Nummer mit Vorwahl ein.'; },
      ok: function (f) { return f.checked ? '' : 'Ohne Ihre Einwilligung darf ich Sie nicht anrufen.'; }
    };
    function pruefen(id) { var f = form.querySelector('#' + id), t = regeln[id](f); form.querySelector('#e-' + id).textContent = t; f.setAttribute('aria-invalid', !!t); return !t; }
    Object.keys(regeln).forEach(function (id) { form.querySelector('#' + id).addEventListener('input', function () { if (this.getAttribute('aria-invalid') === 'true') pruefen(id); }); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var falsch = Object.keys(regeln).filter(function (id) { return !pruefen(id); });
      if (falsch.length) { form.querySelector('#' + falsch[0]).focus(); return; }
      var a = QUIZ.auswerten(gewaehlt), d = new FormData(form), knopf = form.querySelector('.knopf');
      sessionStorage.setItem('quiz-ergebnis', JSON.stringify({ typ: a.typ, anteile: a.anteile, vorname: d.get('vorname').trim(), zeit: d.get('zeit') }));
      if (!WEBHOOK) { console.info('Vorschau, nichts gesendet. Hürde ' + a.typ + ', Priorität ' + a.prioritaet + ' (' + a.punkte + ' Punkte)'); location.href = 'ergebnis.html'; return; }
      var daten = { vorname: d.get('vorname').trim(), nachname: d.get('nachname').trim(), email: d.get('email').trim(), telefon: d.get('telefon').trim(), anrufzeit: d.get('zeit'),
        einwilligung: 'ja', einwilligung_zeit: new Date().toISOString(), einwilligung_text: form.querySelector('label[for=ok]').textContent.trim(),
        huerde: QUIZ.ergebnisse[a.typ].name, prioritaet: a.prioritaet, filterpunkte: a.punkte, quelle: 'Meta Quiz 2027' };
      q.forEach(function (f, i) { daten['antwort_' + f.id] = f.antworten[gewaehlt[i]].t; });
      ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'fbclid'].forEach(function (k) { if (param.get(k)) daten[k] = param.get(k); });
      knopf.disabled = true; knopf.textContent = 'Wird gesendet …';
      fetch(WEBHOOK, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(daten) })
        .then(function (r) { if (!r.ok) throw 0; location.href = 'ergebnis.html'; })
        .catch(function () { knopf.disabled = false; knopf.textContent = 'Auswertung ansehen'; form.querySelector('#e-senden').textContent = 'Das hat nicht geklappt. Bitte prüfen Sie Ihre Verbindung und versuchen Sie es noch einmal.'; });
    });
  }
  history.replaceState({ nr: nr }, '', '#' + (nr + 1));
  zeigen(true);
})();
