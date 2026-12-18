// Shared helpers for games: shuffling and the per-game history panel.
(function () {
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  // entries: { date, label, score, total, unit, stopped, missed: [[left, right]] }
  function history(U, key) { U.store.games = U.store.games || {}; return U.store.games[key] || (U.store.games[key] = []); }
  function record(U, key, entry) {
    var H = history(U, key); H.push(entry);
    if (H.length > 200) H.splice(0, H.length - 200);
    U.save();
  }
  function pct(h) { return h.total ? Math.round(100 * h.score / h.total) : 0; }

  function renderHistory(U, key, opts) {
    var el = U.el, H = history(U, key);
    var wrap = el('div', 'g-hist');
    wrap.appendChild(el('h2', null, 'Historique'));
    if (!H.length) { wrap.appendChild(el('p', 'small', 'No games yet. Your rounds will appear here with the date, the score and what to review.')); return wrap; }
    var avg = Math.round(H.reduce(function (a, h) { return a + pct(h); }, 0) / H.length);
    var best = H.reduce(function (a, h) { return Math.max(a, pct(h)); }, 0);
    var played = H.reduce(function (a, h) { return a + (h.cards || 0); }, 0);
    wrap.appendChild(el('div', 'g-stats',
      '<div><b>' + H.length + '</b><span>parties</span></div>' +
      '<div><b>' + played + '</b><span>' + opts.cardsLabel + '</span></div>' +
      '<div><b>' + avg + ' %</b><span>moyenne</span></div>' +
      '<div><b>' + best + ' %</b><span>meilleure partie</span></div>'));
    var tw = el('div', 'tw'), tb = el('table', 'g-table');
    tb.innerHTML = '<tr><th>Date</th><th>' + opts.labelHead + '</th><th>Score</th><th></th><th>À revoir</th></tr>';
    H.slice().reverse().forEach(function (h) {
      var d = new Date(h.date);
      var ds = d.toLocaleDateString('fr-BE', { day: 'numeric', month: 'short' }) + ' · ' + d.toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit' });
      var p = pct(h), cls = p >= 80 ? 'good' : p >= 50 ? 'mid' : 'bad';
      var miss = h.missed.length ? '<details><summary>' + h.missed.length + ' ' + opts.missUnit + (h.missed.length > 1 ? 's' : '') + '</summary>' +
        h.missed.map(function (m) { return '<div>' + m[0] + ' → <b>' + m[1].replace(/\bilss /g, 'ils ') + '</b></div>'; }).join('') + '</details>' : '<span class="small">—</span>';
      tb.appendChild(el('tr', null, '<td class="nowrap">' + ds + '</td><td>' + h.label + (h.stopped ? ' <span class="small">(arrêté)</span>' : '') +
        '</td><td class="nowrap">' + h.score + ' / ' + h.total + (h.unit ? ' ' + h.unit : '') + '</td><td><span class="pill ' + cls + '">' + p + ' %</span></td><td>' + miss + '</td>'));
    });
    tw.appendChild(tb); wrap.appendChild(tw);
    var clr = el('button', 'btn', 'Effacer l’historique'); clr.type = 'button';
    var armed = false;
    clr.onclick = function () {
      if (!armed) { armed = true; clr.textContent = 'Cliquer encore pour confirmer'; return; }
      U.store.games[key] = []; U.save(); opts.onClear();
    };
    var a = el('div', 'actions'); a.appendChild(clr); wrap.appendChild(a);
    return wrap;
  }

  window.GameKit = { shuffle: shuffle, record: record, renderHistory: renderHistory };
})();
