window.QUIZ = {
  fragen: [
    { id: 'wendepunkt', filter: true, text: 'Was hat sich in Ihrem Leben zuletzt verändert?', antworten: [
      { t: 'Meine Kinder brauchen mich weniger', p: 3 },
      { t: 'Meine Beziehung oder Familie hat sich verändert', p: 3 },
      { t: 'Im Beruf ist etwas zu Ende gegangen oder geht gerade zu Ende', p: 3 },
      { t: 'Außen wenig, aber innen passt es nicht mehr', p: 2 },
      { t: 'Eigentlich nichts, es läuft alles', p: 0 } ] },
    { id: 'bestimmung', text: 'Wissen Sie, wofür Sie im Leben da sein wollen?', antworten: [
      { t: 'Ja, das weiß ich genau' },
      { t: 'Ich habe eine grobe Richtung', u: 1 },
      { t: 'Ich habe ein Gefühl dafür, aber nichts Konkretes', k: 1 },
      { t: 'Nein, ich habe keine Ahnung', k: 2 } ] },
    { id: 'hindernis', text: 'Was war bisher Ihr größtes Hindernis?', antworten: [
      { t: 'Mir fehlt die Richtung. Ich weiß nicht, wohin ich gehen soll', k: 3 },
      { t: 'Ich habe Träume, aber auch Angst oder Zweifel, sie umzusetzen', v: 3 },
      { t: 'Ich weiß, was ich will, halte aber nicht durch oder verliere den Fokus', u: 3 } ] },
    { id: 'richtung', text: 'Wie deutlich sehen Sie die Richtung, die Ihr Leben nehmen soll?', antworten: [
      { t: 'Ich sehe meinen Weg vor mir, er fühlt sich richtig an' },
      { t: 'Ich kenne die Richtung, verliere aber schnell den Fokus', u: 2 },
      { t: 'Ich drehe mich im Kreis. Da ist etwas, aber ich bekomme es nicht zu fassen', k: 2 },
      { t: 'Ich weiß nur, dass es so nicht mein Weg ist', k: 2 } ] },
    { id: 'traeume', text: 'Wie präsent sind Ihre größten Wünsche in Ihrem Leben?', antworten: [
      { t: 'Ich kenne sie und lebe sie Schritt für Schritt' },
      { t: 'Ich kenne sie, komme aber nicht in die Umsetzung', u: 2 },
      { t: 'Ich würde sie gern benennen, aber es bleibt vage', k: 2 },
      { t: 'Ich halte sie zurück. Was, wenn sie zu groß sind?', v: 2 } ] },
    { id: 'bremse', text: 'Was bremst Sie am meisten, wenn Sie ins Handeln kommen wollen?', antworten: [
      { t: 'Ich bin mir selbst oft nicht sicher genug', v: 2 },
      { t: 'Ich weiß nicht, wo ich anfangen soll', k: 2 },
      { t: 'Ich schiebe es auf oder lenke mich ab', u: 2 },
      { t: 'Nichts, ich bin schon am Umsetzen' } ] },
    { id: 'zeitpunkt', filter: true, text: 'Wann möchten Sie etwas verändern?', antworten: [
      { t: 'Ich bin schon dabei', p: 3 },
      { t: 'In den nächsten drei Monaten', p: 3 },
      { t: 'Im Laufe des Jahres', p: 1 },
      { t: 'Ich möchte mich erst einmal umsehen', p: 0 } ] },
    { id: 'alltag', text: 'Wie viel Platz hat das, was Sie wirklich wollen, in Ihrem Alltag?', antworten: [
      { t: 'Viel, es gibt meinem Alltag Sinn' },
      { t: 'Ich weiß, was ich will, tue aber oft etwas anderes', u: 2 },
      { t: 'Kaum welchen, der Alltag bestimmt alles', u: 1, k: 1 },
      { t: 'Ich traue mir nicht zu, es umzusetzen', v: 2 } ] },
    { id: 'selbstvertrauen', text: 'Wie sehr vertrauen Sie sich gerade selbst?', antworten: [
      { t: 'Ich fühle mich sicher und mutig' },
      { t: 'Es schwankt. Mal glaube ich an mich, mal nicht', v: 1 },
      { t: 'Ich halte mich zurück, weil ich scheitern könnte', v: 2 },
      { t: 'Anderen traue ich oft mehr zu als mir', v: 2 } ] },
    { id: 'herausforderung', text: 'Was passiert, wenn das Leben Sie herausfordert?', antworten: [
      { t: 'Ich wachse daran' },
      { t: 'Ich zweifle, ob ich es schaffe', v: 2 },
      { t: 'Ich weiche aus, es wird mir schnell zu viel', u: 1, v: 1 },
      { t: 'Ich frage mich, ob das überhaupt mein Weg ist', k: 2 } ] },
    { id: 'investition', filter: true, text: 'Haben Sie schon einmal in sich selbst investiert, etwa in ein Coaching oder eine Weiterbildung?', antworten: [
      { t: 'Ja, mehrmals', p: 3 },
      { t: 'Ja, einmal', p: 2 },
      { t: 'Noch nicht, ich kann es mir aber vorstellen', p: 2 },
      { t: 'Nein, ich mache das lieber allein', p: 0 } ] },
    { id: 'zukunft', text: 'Stellen Sie sich vor, Sie leben so, wie Sie wollen. Was steht heute noch dazwischen?', antworten: [
      { t: 'Eigentlich nur die Zeit, ich bin schon unterwegs' },
      { t: 'Die Klarheit, wie mein Weg genau aussieht', k: 2 },
      { t: 'Das Vertrauen, für mich und meinen Weg einzustehen', v: 2 },
      { t: 'Die Disziplin, regelmäßig dranzubleiben', u: 2 } ] }
  ],

  auswerten: function (gewaehlt) {
    var s = { k: 0, v: 0, u: 0 }, p = 0, f = this.fragen;
    f.forEach(function (frage, i) {
      var a = frage.antworten[gewaehlt[i]];
      if (!a) return;
      s.k += a.k || 0; s.v += a.v || 0; s.u += a.u || 0; p += a.p || 0;
    });
    var summe = s.k + s.v + s.u, typ = 'unterwegs';
    if (summe >= 3) {
      var direkt = ['k', 'v', 'u'][gewaehlt[2]];
      typ = ['k', 'v', 'u'].sort(function (a, b) {
        return s[b] - s[a] || (b === direkt) - (a === direkt);
      })[0];
    }
    return {
      typ: typ,
      anteile: summe ? { k: s.k / summe, v: s.v / summe, u: s.u / summe } : { k: 0, v: 0, u: 0 },
      punkte: p,
      prioritaet: p >= 7 ? 'A' : p >= 4 ? 'B' : 'C'
    };
  },

  ergebnisse: {
    k: { name: 'Klarheit', titel: 'Ihre größte Hürde ist gerade die <em>Klarheit</em>',
      text: ['Sie merken, dass etwas nicht mehr passt. Wie es stattdessen aussehen soll, ist noch unscharf.',
             'Solange dieses Bild fehlt, wirkt jede Möglichkeit gleich gut und gleich riskant. Deshalb drehen sich die Gedanken im Kreis, obwohl Sie genug Ideen haben.'],
      wenig: 'Noch mehr Ideen sammeln oder Stellenanzeigen durchsehen. Das beantwortet die Frage „Wie?“, bevor Sie wissen, was Sie wollen.',
      stimme: { zitat: 'Ich bin sehr emotional und ideenreich, aber auch sehr begeisterungsfähig, aber das flacht dann auch manchmal schnell wieder ab.', wer: 'Tina, in meinem Podcast', link: 'https://youtu.be/7QogxptCmJ8', was: 'Folge ansehen: 1000 Ideen, aber keine klare Richtung (25 Minuten)' } },
    v: { name: 'Vertrauen', titel: 'Ihre größte Hürde ist gerade das <em>Vertrauen in sich selbst</em>',
      text: ['Ihre Richtung ahnen Sie längst. Was fehlt, ist die Sicherheit, dass Sie den Schritt auch tragen können.',
             'Also prüfen Sie weiter, statt loszugehen. Von außen sieht das vernünftig aus, innen kostet es Kraft.'],
      wenig: 'Noch mehr Informationen sammeln. Zweifel an sich selbst verschwinden selten durch Nachdenken.',
      stimme: { zitat: 'Ich werde stolpern, aber ich werde es tun.', wer: 'Tina, in meinem Podcast', link: 'https://youtu.be/7QogxptCmJ8', was: 'Folge ansehen: Wie Tina nach der Kündigung losging (25 Minuten)' } },
    u: { name: 'Umsetzung', titel: 'Ihre größte Hürde ist gerade die <em>Umsetzung</em>',
      text: ['Sie wissen ziemlich genau, was Sie wollen. Im Alltag gewinnt trotzdem das Dringende, und Ihr Vorhaben rutscht nach hinten.',
             'Das liegt selten an fehlendem Willen. Oft ist der nächste Schritt zu groß oder nicht mit dem verbunden, was Ihnen wichtig ist.'],
      wenig: 'Ein strengerer Zeitplan. Er hält meist nur bis zur nächsten vollen Woche.',
      stimme: { zitat: 'Heute würde ich eher warum fragen.', wer: 'Markus Reichel, in meinem Podcast', link: 'https://youtu.be/x1RR79Hud7E', was: 'Folge ansehen: Veränderung braucht Zeit (27 Minuten)' } },
    unterwegs: { name: 'Unterwegs', titel: 'Sie sind <em>schon auf Ihrem Weg</em>',
      text: ['Ihre Antworten zeigen keine Hürde, die Sie gerade deutlich bremst. Sie kennen Ihre Richtung und handeln danach.',
             'In unserem Gespräch finden wir den Punkt, an dem Sie noch schneller vorankommen.'],
      wenig: 'Alles noch einmal in Frage stellen. Was trägt, dürfen Sie so lassen.',
      stimme: { zitat: 'Heute würde ich eher warum fragen.', wer: 'Markus Reichel, in meinem Podcast', link: 'https://youtu.be/x1RR79Hud7E', was: 'Folge ansehen: Veränderung braucht Zeit (27 Minuten)' } }
  }
};
