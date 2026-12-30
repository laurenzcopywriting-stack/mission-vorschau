window.RING = (function () {
  var NS = 'http://www.w3.org/2000/svg', R = 150, C = 200;
  function el(n, a) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); return e; }
  function punkt(g, r) { var w = (g - 90) * Math.PI / 180; return (C + r * Math.cos(w)).toFixed(2) + ' ' + (C + r * Math.sin(w)).toFixed(2); }
  function bogen(von, bis) { return 'M' + punkt(von, R) + 'A' + R + ' ' + R + ' 0 ' + (bis - von > 180 ? 1 : 0) + ' 1 ' + punkt(bis, R); }
  function grund(ziel) {
    var svg = el('svg', { viewBox: '0 0 400 400', 'class': 'ring', 'aria-hidden': 'true', focusable: 'false' });
    var z = el('g', { 'class': 'zeiger-gruppe' });
    z.appendChild(el('path', { 'class': 'zeiger', d: 'M200 32 L183 6 Q200 -4 217 6 Z' }));
    ziel.appendChild(svg);
    return { svg: svg, zeiger: z };
  }
  function drehen(z, grad) { z.setAttribute('transform', 'rotate(' + grad + ' 200 200)'); }
  return {
    segmente: function (ziel, n) {
      var r = grund(ziel), teile = [], schritt = 360 / n;
      for (var i = 0; i < n; i++) { var b = el('path', { 'class': 'bogen', d: bogen(i * schritt + 2.5, (i + 1) * schritt - 2.5) }); r.svg.appendChild(b); teile.push(b); }
      r.svg.appendChild(r.zeiger);
      var t = el('text', { x: 200, y: 222, 'class': 'ring-mitte', 'font-size': 92 }), u = el('text', { x: 200, y: 258, 'class': 'ring-unter', 'font-size': 22 });
      r.svg.appendChild(t); r.svg.appendChild(u);
      return { setzen: function (nr, fertig) {
        teile.forEach(function (b, i) { b.classList.toggle('an', i < fertig); });
        drehen(r.zeiger, (Math.min(nr, n) - .5) * schritt);
        t.textContent = nr <= n ? nr : '✓'; u.textContent = nr <= n ? 'von ' + n : 'geschafft';
      } };
    },
    anteile: function (ziel, werte, aktiv, mitte) {
      var r = grund(ziel), pos = 0, winkel = {};
      werte.forEach(function (w, i) {
        var g = w * 360; if (g < 1) return;
        var luft = g > 12 ? 3 : 0;
        r.svg.appendChild(el('path', { 'class': 'bogen' + (i === aktiv ? ' an' : ''), d: bogen(pos + luft, Math.min(pos + g - luft, pos + 359.5)) }));
        winkel[i] = pos + g / 2; pos += g;
      });
      if (!pos) r.svg.appendChild(el('path', { 'class': 'bogen an', d: bogen(0, 359.5) }));
      r.svg.appendChild(r.zeiger);
      drehen(r.zeiger, winkel[aktiv] || 45);
      if (mitte) { var t = el('text', { x: 200, y: 212, 'class': 'ring-mitte', 'font-size': 40 }); t.textContent = mitte; r.svg.appendChild(t); }
      return { zeiger: r.zeiger, svg: r.svg, winkel: winkel };
    }
  };
})();
