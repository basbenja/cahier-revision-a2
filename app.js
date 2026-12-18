(function () {
  'use strict';
  var TOPICS = (window.TOPICS || []).slice().sort(function (a, b) { return a.num - b.num; });
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var el = function (tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };

  /* ---------- storage (best effort) ---------- */
  var LS = 'cahierA2.v1';
  var store = { prog: {}, drafts: {}, answers: {}, exam: '2026-12-18' };
  try { var raw = localStorage.getItem(LS); if (raw) store = Object.assign(store, JSON.parse(raw)); } catch (e) {}
  function save() { try { localStorage.setItem(LS, JSON.stringify(store)); } catch (e) {} }

  /* ---------- answer normalisation ---------- */
  function norm(s) {
    return String(s).toLowerCase().replace(/[’‘`´]/g, "'").replace(/\u00a0/g, ' ')
      .replace(/\s*'\s*/g, "'").replace(/\s*,\s*/g, ' ').replace(/\s+/g, ' ').replace(/^[\s.!?,;:«»"]+|[\s.!?,;:«»"]+$/g, '').trim();
  }
  function bare(s) { return norm(s).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/œ/g, 'oe'); }
  function grade(given, answers) {
    var alts = answers.split('|');
    var n = norm(given);
    if (!n) return 'ko';
    for (var i = 0; i < alts.length; i++) if (norm(alts[i]) === n) return 'ok';
    for (i = 0; i < alts.length; i++) if (bare(alts[i]) === bare(given)) return 'acc';
    return 'ko';
  }
  function first(ans) { return ans.split('|')[0]; }

  /* ---------- one-time seed: mark exercises done on paper as completed ---------- */
  function applySeed() {
    var S = window.SEED;
    store.seeded = store.seeded || {};
    if (!S || store.seeded[S.id]) return;
    store.answers = store.answers || {};
    S.complete.forEach(function (key) {
      if (store.answers[key]) return;
      var parts = key.split(':'), t = TOPICS.filter(function (x) { return x.id === parts[0]; })[0];
      var set = t && t.sets[+parts[1]];
      if (!set || !set.items) return;
      var v = {}, n = 0;
      set.items.forEach(function (it, k) {
        if (typeof it === 'string' || it.g) {
          ((typeof it === 'string' ? it : it.g).match(/\{[^}]+\}/g) || []).forEach(function (m, j) { v[k + '.' + j] = first(m.slice(1, -1)); n++; });
        } else if (it.o) { v[k + '.0'] = it.a; n++; }
        else { v[k + '.0'] = first(it.a); n++; }
      });
      store.answers[key] = { v: v, checked: true };
      store.prog[key] = { s: n, t: n };
    });
    store.seeded[S.id] = true;
    save();
  }

  /* ---------- counting gradable items ---------- */
  function itemCount(item) {
    if (typeof item === 'string') return (item.match(/\{[^}]+\}/g) || []).length;
    if (item.g) return (item.g.match(/\{[^}]+\}/g) || []).length;
    return 1;
  }
  function setTotal(set) {
    if (set.type === 'write') return 0;
    if (set.type === 'dictee') return 1;
    return (set.items || []).reduce(function (s, it) { return s + itemCount(it); }, 0);
  }
  function topicPct(t) {
    var got = 0, tot = 0;
    t.sets.forEach(function (s, i) {
      var n = setTotal(s); if (!n) return;
      tot += n;
      var p = store.prog[t.id + ':' + i];
      if (p) got += (s.type === 'dictee' ? p.s / p.t : p.s);
    });
    return tot ? Math.round(100 * got / tot) : 0;
  }

  /* ---------- speech ---------- */
  var synth = window.speechSynthesis;
  var frVoices = [];
  function loadVoices() {
    if (!synth) return;
    var vs = synth.getVoices().filter(function (v) { return /^fr/i.test(v.lang); });
    var rank = function (v) { return (/fr[-_]BE/i.test(v.lang) ? 0 : /fr[-_]FR/i.test(v.lang) ? 1 : 2) + (/google|natural|neural|online/i.test(v.name) ? -0.5 : 0); };
    frVoices = vs.sort(function (a, b) { return rank(a) - rank(b); });
  }
  if (synth) { loadVoices(); synth.onvoiceschanged = loadVoices; }
  function speak(script, rate, done) {
    if (!synth) return;
    synth.cancel();
    var speakers = [];
    script.forEach(function (line, i) {
      var who = line[0] || '';
      if (speakers.indexOf(who) < 0) speakers.push(who);
      var k = speakers.indexOf(who);
      var u = new SpeechSynthesisUtterance(line[1].replace(/[«»]/g, ''));
      u.lang = 'fr-FR';
      if (frVoices.length) u.voice = frVoices[k % frVoices.length];
      if (frVoices.length < 2 && k % 2 === 1) u.pitch = 1.35;
      u.rate = rate;
      if (i === script.length - 1) u.onend = done;
      synth.speak(u);
    });
  }

  /* ---------- accent keyboard ---------- */
  var lastField = null;
  var keys = $('#keys');
  'é è ê ë à â ç ù û î ï ô œ É À Ç « »'.split(' ').forEach(function (ch) {
    var b = el('button', null, ch); b.type = 'button'; b.setAttribute('aria-label', 'Insert ' + ch);
    b.addEventListener('mousedown', function (e) { e.preventDefault(); });
    b.addEventListener('click', function () {
      if (!lastField) return;
      var f = lastField, s = f.selectionStart || 0, e2 = f.selectionEnd || 0;
      f.value = f.value.slice(0, s) + ch + f.value.slice(e2);
      f.selectionStart = f.selectionEnd = s + ch.length; f.focus();
      f.dispatchEvent(new Event('input', { bubbles: true }));
    });
    keys.appendChild(b);
  });
  document.addEventListener('focusin', function (e) {
    if (e.target.matches('input.g, textarea')) { lastField = e.target; keys.hidden = false; }
  });

  /* ---------- sidebar ---------- */
  function renderSide(active) {
    var side = $('#side'); side.innerHTML = '';
    var home = el('a', active === 'home' ? 'on' : '', '<span class="n">⌂</span><span>Accueil &amp; plan de 14 jours</span>');
    home.href = '#home'; side.appendChild(home);
    var g = null;
    TOPICS.forEach(function (t) {
      if (t.group !== g) { g = t.group; side.appendChild(el('div', 'grp', g)); }
      var a = el('a', active === t.id ? 'on' : '');
      a.href = '#' + t.id;
      var pct = topicPct(t);
      a.innerHTML = '<span class="n">' + String(t.num).padStart(2, '0') + '</span><span>' + t.short + '</span><span class="bar" title="' + pct + '%"><i style="width:' + pct + '%"></i></span>';
      side.appendChild(a);
    });
    side.appendChild(el('div', 'grp', 'Jeux'));
    var all = el('a', active === 'jeux' ? 'on' : '', '<span class="n">★</span><span>Tous les jeux</span>');
    all.href = '#jeux'; side.appendChild(all);
    GAMES.forEach(function (gm) {
      var a = el('a', active === gm.id ? 'on' : '', '<span class="n">▸</span><span>' + gm.short + '</span>');
      a.href = '#' + gm.id; side.appendChild(a);
    });
  }

  /* ---------- games ---------- */
  var GAMES = window.GAMES || [];
  var U = { el: el, norm: norm, bare: bare, grade: grade, first: first, store: store, save: save };
  function renderGames() {
    renderSide('jeux');
    var main = $('#main'); main.innerHTML = '';
    var p = el('div', 'page');
    p.innerHTML = '<div class="eyebrow">Jeux</div><h1>Les jeux</h1><p class="lead">Quick games to practise between topics. Every game is shuffled again each time you play.</p>';
    var list = el('div', 'game-list');
    GAMES.forEach(function (gm) {
      var a = el('a', 'game-tile', '<b>' + gm.title + '</b><span>' + gm.lead + '</span>');
      a.href = '#' + gm.id; list.appendChild(a);
    });
    p.appendChild(list); main.appendChild(p);
  }
  function renderGame(gm) {
    renderSide(gm.id);
    var main = $('#main'); main.innerHTML = '';
    var p = el('div', 'page');
    p.innerHTML = '<div class="eyebrow">Jeux</div><h1>' + gm.title + '</h1><p class="lead">' + gm.lead + '</p>';
    var root = el('div', 'game'); p.appendChild(root); main.appendChild(p);
    gm.mount(root, U);
  }

  /* ---------- countdown ---------- */
  function daysLeft() {
    var d = new Date(store.exam + 'T00:00:00'), now = new Date(); now.setHours(0, 0, 0, 0);
    return Math.round((d - now) / 864e5);
  }
  function renderCount() {
    var n = daysLeft();
    $('#count').innerHTML = n > 0 ? 'Examen dans <strong>' + n + '</strong> jour' + (n > 1 ? 's' : '') : (n === 0 ? '<strong>Examen aujourd’hui — bon courage !</strong>' : 'Examen passé');
  }

  /* ---------- home ---------- */
  var PLAN = [
    ['present', 'Présent : réguliers, irréguliers, pronominaux', 'Also: one dictée from topic 15.'],
    ['passe-compose', 'Passé composé', 'Learn the être verbs and the irregular participles by heart.'],
    ['imparfait', 'Imparfait', 'Redo the Lyon text from class without looking.'],
    ['imp-pc', 'Imparfait ou passé composé ?', 'Write the story at the end. It’s the most important writing skill.'],
    ['futur', 'Futur proche et futur simple', 'Then 1 listening document.'],
    ['pronoms', 'Pronoms COD et COI', 'Make a list of verbs + à (parler à, demander à…).'],
    ['toniques', 'Pronoms toniques, qui / que', 'Then 1 listening document.'],
    ['articles', 'Articles + Prépositions (topic 09)', 'Two short topics on the same day.'],
    ['questions', 'Questions + Mots pièges (topic 11)', 'Bon/bien, meilleur/mieux: classic exam traps.'],
    ['vocabulaire', 'Vocabulaire : heure, météo, nombres, ville', 'Practise Belgian numbers out loud.'],
    ['ecrit', 'Connecteurs & production écrite', 'Write at least 2 of the 6 tasks with a timer (20 min each).'],
    ['comp-ecrite', 'Compréhension écrite + orale (topic 15)', 'All the documents, at normal speed.'],
    ['examen', 'Examen blanc', 'In exam conditions: no notes, timer on.'],
    ['home', 'Weak points', 'Redo every topic below 70 % on the progress list. Read the PDF summary.']
  ];
  function renderHome() {
    renderSide('home');
    var main = $('#main'); main.innerHTML = '';
    var p = el('div', 'page');
    var n = daysLeft();
    p.innerHTML = '<div class="eyebrow">Français A2 · écrit et compréhension orale</div>' +
      '<h1>Cahier de <span class="hl">révision</span></h1>' +
      '<p class="lead">Everything from your class notes (13 Sept → 24 Nov), organised by topic. Each topic starts with <b>Théorie</b>, then <b>Exercices</b> that are corrected instantly. Wrong answers get a red correction; an orange one means only the accent is wrong (it still counts as correct). Listening exercises are read by your browser’s French voice.</p>';
    var grid = el('div', 'home-grid');
    var left = el('div', 'box');
    left.innerHTML = '<h2>Plan de 14 jours</h2><p class="small">About 1h30 a day. Do the theory, then every exercise set, then redo the ones under 70 %.</p>';
    var ol = el('ol', 'plan');
    var start = new Date(store.exam + 'T00:00:00'); start.setDate(start.getDate() - 14);
    var today = new Date(); today.setHours(0, 0, 0, 0);
    PLAN.forEach(function (d, i) {
      var day = new Date(start); day.setDate(start.getDate() + i);
      var li = el('li', +day === +today ? 'today' : (day < today ? 'past' : ''));
      var ds = day.toLocaleDateString('fr-BE', { weekday: 'short', day: 'numeric', month: 'short' });
      li.innerHTML = '<div class="d"><b>Jour ' + (i + 1) + '</b>' + ds + '</div><div class="t"><a href="#' + d[0] + '">' + d[1] + '</a><small>' + d[2] + '</small></div>';
      ol.appendChild(li);
    });
    left.appendChild(ol);
    var right = el('div');
    right.style.display = 'grid'; right.style.gap = '22px'; right.style.alignContent = 'start';
    var cd = el('div', 'box');
    cd.innerHTML = '<h2>Jusqu’à l’examen</h2><div class="big">' + Math.max(n, 0) + '</div><div class="small">jours</div>' +
      '<div class="row" style="margin-top:12px"><label for="examDate" class="small">Date de l’examen</label><input type="date" id="examDate" value="' + store.exam + '"></div>';
    var pr = el('div', 'box');
    pr.innerHTML = '<h2>Progression</h2><p class="small">Your best score per topic, saved in this browser only.</p>';
    var ul = el('ul', 'prog');
    TOPICS.forEach(function (t) {
      var pc = topicPct(t);
      var li = el('li', null, '<a href="#' + t.id + '">' + String(t.num).padStart(2, '0') + ' · ' + t.short + '</a><span class="pc">' + pc + ' %</span><span class="pb"><i style="width:' + pc + '%"></i></span>');
      ul.appendChild(li);
    });
    pr.appendChild(ul);
    var reset = el('button', 'btn', 'Effacer ma progression'); reset.style.marginTop = '12px';
    var armed = false;
    reset.onclick = function () {
      if (!armed) { armed = true; reset.textContent = 'Cliquer encore pour confirmer'; return; }
      store.prog = {}; store.answers = {}; save(); renderHome();
    };
    pr.appendChild(reset);
    right.appendChild(cd); right.appendChild(pr);
    grid.appendChild(left); grid.appendChild(right);
    p.appendChild(grid);
    main.appendChild(p);
    $('#examDate').addEventListener('change', function (e) { if (e.target.value) { store.exam = e.target.value; save(); renderCount(); renderHome(); } });
  }

  /* ---------- items ---------- */
  function gapNode(text, container, fields) {
    var parts = text.split(/(\{[^}]+\})/);
    parts.forEach(function (part) {
      var m = part.match(/^\{([^}]+)\}$/);
      if (!m) { container.appendChild(document.createTextNode(part)); return; }
      var ans = m[1];
      var inp = el('input', 'g'); inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false;
      inp.setAttribute('autocapitalize', 'off');
      var w = Math.max.apply(null, ans.split('|').map(function (a) { return a.length; }));
      inp.style.width = Math.min(Math.max(w + 3, 5), 40) + 'ch';
      inp.setAttribute('aria-label', 'Réponse');
      var fix = el('span', 'fix'); fix.hidden = true;
      container.appendChild(inp); container.appendChild(fix);
      fields.push({ kind: 'gap', inp: inp, fix: fix, ans: ans });
    });
  }
  function renderItem(item, idx, uid, fields) {
    var li = el('li', 'item');
    var body = el('div', 'body'); li.appendChild(body);
    var expl = null;
    if (typeof item === 'string' || item.g) {
      gapNode(typeof item === 'string' ? item : item.g, body, fields);
    } else if (item.o) {
      body.style.lineHeight = '1.5';
      body.appendChild(el('div', 'q', item.q));
      var opts = el('div', 'opts');
      var labels = [];
      item.o.forEach(function (o, k) {
        var lab = el('label');
        var r = el('input'); r.type = 'radio'; r.name = uid + '-' + idx; r.value = k;
        lab.appendChild(r); lab.appendChild(el('span', null, o));
        opts.appendChild(lab); labels.push(lab);
      });
      body.appendChild(opts);
      fields.push({ kind: 'mcq', labels: labels, a: item.a });
    } else {
      body.style.lineHeight = '1.5';
      body.appendChild(el('div', 'q', item.q));
      var inp = el('input', 'g full'); inp.type = 'text'; inp.autocomplete = 'off'; inp.spellcheck = false;
      inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('aria-label', 'Réponse');
      if (item.ph) inp.placeholder = item.ph;
      var fix = el('div', 'fix'); fix.hidden = true; fix.style.whiteSpace = 'normal';
      body.appendChild(inp); body.appendChild(fix);
      fields.push({ kind: 'gap', inp: inp, fix: fix, ans: item.a });
    }
    if (item.e) { expl = el('div', 'expl', item.e); expl.hidden = true; li.appendChild(expl); fields[fields.length - 1].expl = expl; }
    return li;
  }

  function scoreClass(s, t) { var r = s / t; return r >= 0.8 ? 'good' : r >= 0.5 ? 'mid' : 'bad'; }

  function renderSet(t, set, i) {
    var key = t.id + ':' + i;
    var box = el('section', 'set'); box.id = 'set-' + i;
    var tagName = { listen: 'écoute', read: 'lecture', dictee: 'dictée', write: 'écriture' }[set.type] || 'exercice';
    var h = el('div', 'set-h');
    h.innerHTML = '<h3>' + (i + 1) + '. ' + set.title + '</h3><span class="tag">' + tagName + '</span>';
    var best = el('span', 'best');
    function showBest() {
      var p = store.prog[key];
      best.textContent = p ? 'meilleur : ' + (set.type === 'dictee' ? Math.round(100 * p.s / p.t) + ' %' : p.s + ' / ' + p.t) : '';
    }
    showBest(); h.appendChild(best); box.appendChild(h);
    if (set.instr) box.appendChild(el('p', 'instr', set.instr));

    if (set.type === 'write') return renderWrite(t, set, i, box);

    /* listening player */
    var scriptBox = null;
    if (set.type === 'listen' || set.type === 'dictee') {
      var script = set.script || [['', set.text]];
      var pl = el('div', 'player');
      var play = el('button', 'btn main', '▶ Écouter'); play.type = 'button';
      var stop = el('button', 'btn', '■ Stop'); stop.type = 'button';
      var rate = el('select'); rate.setAttribute('aria-label', 'Vitesse');
      [['0.7', 'lent'], ['0.85', 'moyen'], ['1', 'normal']].forEach(function (r) { var o = el('option', null, 'Vitesse : ' + r[1]); o.value = r[0]; rate.appendChild(o); });
      rate.value = set.type === 'dictee' ? '0.7' : '0.85';
      var plays = el('span', 'plays', ''); var count = 0;
      var tr = el('button', 'btn', 'Afficher la transcription'); tr.type = 'button';
      play.onclick = function () {
        count++; plays.textContent = 'écouté ' + count + ' fois' + (count > 2 ? ' (à l’examen : 2 fois max.)' : '');
        speak(script, parseFloat(rate.value), function () {});
      };
      stop.onclick = function () { if (synth) synth.cancel(); };
      pl.appendChild(play); pl.appendChild(stop); pl.appendChild(rate); pl.appendChild(plays);
      if (set.type === 'listen') pl.appendChild(tr);
      if (!synth) pl.appendChild(el('span', 'warn', 'This browser can’t read aloud. Use the transcript.'));
      else setTimeout(function () { if (!frVoices.length) pl.appendChild(el('span', 'warn', 'No French voice found on this device. Chrome or Edge usually have one.')); }, 1500);
      box.appendChild(pl);
      if (set.type === 'listen') {
        scriptBox = el('div', 'doc script'); scriptBox.hidden = true;
        script.forEach(function (l) { scriptBox.appendChild(el('p', null, (l[0] ? '<span class="who">' + l[0] + ' :</span> ' : '') + l[1])); });
        tr.onclick = function () { scriptBox.hidden = !scriptBox.hidden; tr.textContent = scriptBox.hidden ? 'Afficher la transcription' : 'Masquer la transcription'; };
        box.appendChild(scriptBox);
      }
    }
    if (set.type === 'read') box.appendChild(el('div', 'doc', set.doc));
    if (set.type === 'dictee') return renderDictee(t, set, i, box, key, showBest);

    var fields = [];
    var ol = el('ol', 'items');
    var order = set.items.map(function (_, k) { return k; });
    /* saved answers: { v: { "item.sub": value }, checked: bool } */
    function saved() { store.answers = store.answers || {}; return store.answers[key] || (store.answers[key] = { v: {}, checked: false }); }
    function remember(f) {
      var sv = saved();
      if (f.kind === 'gap') sv.v[f.id] = f.inp.value;
      else f.labels.forEach(function (l, k) { if (l.querySelector('input').checked) sv.v[f.id] = k; });
      save();
    }
    function build() {
      ol.innerHTML = ''; fields.length = 0;
      order.forEach(function (k, n) {
        var start = fields.length;
        ol.appendChild(renderItem(set.items[k], n, key.replace(/\W/g, '_'), fields));
        for (var j = start; j < fields.length; j++) fields[j].id = k + '.' + (j - start);
      });
      var sv = (store.answers || {})[key];
      fields.forEach(function (f) {
        var v = sv && sv.v[f.id];
        if (f.kind === 'gap') {
          if (v != null) f.inp.value = v;
          f.inp.addEventListener('input', function () { remember(f); });
        } else {
          if (v != null && f.labels[v]) f.labels[v].querySelector('input').checked = true;
          f.labels.forEach(function (l) { l.querySelector('input').addEventListener('change', function () { remember(f); }); });
        }
      });
    }
    build();
    box.appendChild(ol);

    var act = el('div', 'actions');
    var chk = el('button', 'btn main', 'Vérifier'); chk.type = 'button';
    var show = el('button', 'btn', 'Voir les réponses'); show.type = 'button';
    var again = el('button', 'btn', 'Recommencer'); again.type = 'button';
    var shuf = el('button', 'btn', 'Mélanger'); shuf.type = 'button';
    var sc = el('span', 'score');
    act.appendChild(chk); act.appendChild(show); act.appendChild(again);
    if (!set.noShuffle && set.items.length > 3) act.appendChild(shuf);
    act.appendChild(sc);
    box.appendChild(act);

    chk.onclick = function () {
      var s = 0;
      saved().checked = true;
      fields.forEach(function (f) {
        if (f.kind === 'gap') {
          var g = grade(f.inp.value, f.ans);
          f.inp.classList.remove('ok', 'ko', 'acc'); f.inp.classList.add(g);
          f.fix.hidden = g === 'ok'; f.fix.className = 'fix' + (g === 'acc' ? ' acc' : '') + (f.fix.tagName === 'DIV' ? '' : '');
          f.fix.textContent = g === 'acc' ? 'accent → ' + first(f.ans) : first(f.ans);
          if (g === 'ok' || g === 'acc') s++;
        } else {
          var pick = -1;
          f.labels.forEach(function (l, k) { l.classList.remove('ok', 'ko'); if (l.querySelector('input').checked) pick = k; });
          f.labels[f.a].classList.add('ok');
          if (pick >= 0 && pick !== f.a) f.labels[pick].classList.add('ko');
          if (pick === f.a) s++;
        }
        if (f.expl) f.expl.hidden = false;
      });
      var tot = fields.length;
      sc.className = 'score ' + scoreClass(s, tot); sc.textContent = s + ' / ' + tot;
      var p = store.prog[key];
      if (!p || s >= p.s) { store.prog[key] = { s: s, t: tot }; save(); }
      showBest(); renderSide(t.id);
    };
    show.onclick = function () {
      fields.forEach(function (f) {
        if (f.kind === 'gap') { if (!f.inp.classList.contains('ok')) { f.fix.hidden = false; f.fix.className = 'fix'; f.fix.textContent = first(f.ans); } }
        else f.labels[f.a].classList.add('ok');
        if (f.expl) f.expl.hidden = false;
      });
      if (scriptBox) scriptBox.hidden = false;
    };
    again.onclick = function () { if (store.answers) delete store.answers[key]; save(); build(); sc.textContent = ''; };
    shuf.onclick = function () {
      for (var k = order.length - 1; k > 0; k--) { var j = Math.floor(Math.random() * (k + 1)); var tmp = order[k]; order[k] = order[j]; order[j] = tmp; }
      build(); sc.textContent = '';
      if ((store.answers || {})[key] && store.answers[key].checked) chk.onclick();
    };
    var sv0 = (store.answers || {})[key];
    if (sv0 && sv0.checked) chk.onclick();
    return box;
  }

  function tokens(s) { return norm(s).replace(/[.,!?;:«»"()]/g, ' ').replace(/'/g, "' ").split(/\s+/).filter(Boolean); }
  function renderDictee(t, set, i, box, key, showBest) {
    var ta = el('textarea'); ta.id = 'dictee-' + key; ta.placeholder = 'Écrivez ce que vous entendez…'; ta.spellcheck = false;
    store.answers = store.answers || {};
    var sv = store.answers[key];
    if (sv) ta.value = sv.text || '';
    ta.addEventListener('input', function () { store.answers[key] = { text: ta.value, checked: false }; save(); });
    box.appendChild(ta);
    var act = el('div', 'actions');
    var chk = el('button', 'btn main', 'Corriger'); chk.type = 'button';
    var sc = el('span', 'score');
    act.appendChild(chk); act.appendChild(sc); box.appendChild(act);
    var out = el('div', 'doc diff'); out.hidden = true; box.appendChild(out);
    chk.onclick = function () {
      store.answers[key] = { text: ta.value, checked: true }; save();
      var exp = tokens(set.text), got = tokens(ta.value);
      var A = exp.map(bare), B = got.map(bare);
      var n = A.length, m = B.length, L = [];
      for (var x = 0; x <= n; x++) { L[x] = new Array(m + 1).fill(0); }
      for (x = n - 1; x >= 0; x--) for (var y = m - 1; y >= 0; y--) L[x][y] = A[x] === B[y] ? L[x + 1][y + 1] + 1 : Math.max(L[x + 1][y], L[x][y + 1]);
      var html = [], ok = 0; x = 0; y = 0;
      while (x < n) {
        if (y < m && A[x] === B[y]) {
          var exact = norm(exp[x]) === norm(got[y]);
          html.push('<span class="' + (exact ? 'w-ok' : 'w-miss') + '" title="' + (exact ? '' : 'accent : vous avez écrit ' + got[y]) + '">' + exp[x] + '</span>');
          ok++;
          x++; y++;
        } else if (y < m && L[x][y + 1] >= L[x + 1][y]) { y++; }
        else { html.push('<span class="w-ko" title="manquant ou faux">' + exp[x] + '</span>'); x++; }
      }
      out.innerHTML = '<p class="meta">Correction — <span class="w-ok">vert</span> = correct, <span class="w-miss">orange</span> = accent, <span class="w-ko">rouge</span> = manquant ou faux</p><p>' + html.join(' ').replace(/' /g, "'") + '</p>';
      out.hidden = false;
      var pct = Math.round(100 * ok / n);
      sc.className = 'score ' + scoreClass(ok, n); sc.textContent = pct + ' %';
      var p = store.prog[key];
      if (!p || ok / n >= p.s / p.t) { store.prog[key] = { s: ok, t: n }; save(); }
      showBest(); renderSide(t.id);
    };
    if (sv && sv.checked) chk.onclick();
    return box;
  }

  function renderWrite(t, set, i, box) {
    var key = t.id + ':' + i;
    box.appendChild(el('div', 'doc', set.prompt));
    var ta = el('textarea'); ta.id = 'write-' + key; ta.placeholder = 'Votre texte…'; ta.value = store.drafts[key] || '';
    var wc = el('div', 'wc');
    function count() {
      var n = (ta.value.trim().match(/[^\s'’]+/g) || []).length;
      wc.textContent = n + ' mots' + (set.min ? ' · objectif : ' + set.min + ' mots minimum' : '');
      wc.style.color = set.min && n >= set.min ? 'var(--ok)' : '';
    }
    ta.addEventListener('input', function () { store.drafts[key] = ta.value; save(); count(); });
    count();
    box.appendChild(ta); box.appendChild(wc);
    if (set.check) {
      box.appendChild(el('p', 'small', '<b>Before you compare with the model, check your text:</b>'));
      var ul = el('ul', 'check');
      set.check.forEach(function (c, k) { ul.appendChild(el('li', null, '<label><input type="checkbox" id="chk-' + key.replace(/\W/g, '_') + '-' + k + '"> <span>' + c + '</span></label>')); });
      box.appendChild(ul);
    }
    var act = el('div', 'actions');
    var mb = el('button', 'btn', 'Voir un modèle'); mb.type = 'button';
    act.appendChild(mb); box.appendChild(act);
    var mod = el('div', 'model', set.model); mod.hidden = true; box.appendChild(mod);
    mb.onclick = function () { mod.hidden = !mod.hidden; mb.textContent = mod.hidden ? 'Voir un modèle' : 'Masquer le modèle'; };
    return box;
  }

  /* ---------- collapsible theory: one <details> per h2 section ---------- */
  function buildTheory(t) {
    var src = el('div', null, t.theory);
    var out = el('div', 'theory');
    var closed = (store.closed && store.closed[t.id]) || [];
    var cur = null, n = 0;
    Array.prototype.slice.call(src.childNodes).forEach(function (node) {
      if (node.nodeType === 1 && node.tagName === 'H2') {
        var idx = n++;
        cur = el('details', 'th-sec'); cur.open = closed.indexOf(idx) < 0;
        var sum = el('summary'); sum.appendChild(node); cur.appendChild(sum);
        var body = el('div', 'th-body'); cur.appendChild(body); cur._body = body;
        cur.addEventListener('toggle', function () {
          store.closed = store.closed || {};
          var list = store.closed[t.id] || [];
          list = list.filter(function (x) { return x !== idx; });
          if (!this.open) list.push(idx);
          store.closed[t.id] = list; save();
        });
        out.appendChild(cur);
      } else if (cur) cur._body.appendChild(node);
      else out.appendChild(node);
    });
    return out;
  }

  /* ---------- theme toggle ---------- */
  var themeBtn = $('#themeBtn');
  var mq = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;
  function isDark() { return store.theme ? store.theme === 'dark' : !!(mq && mq.matches); }
  function applyTheme() {
    if (store.theme) document.documentElement.setAttribute('data-theme', store.theme);
    else document.documentElement.removeAttribute('data-theme');
    themeBtn.setAttribute('aria-checked', isDark() ? 'true' : 'false');
  }
  themeBtn.onclick = function () { store.theme = isDark() ? 'light' : 'dark'; save(); applyTheme(); };
  if (mq && mq.addEventListener) mq.addEventListener('change', applyTheme);
  applyTheme();

  /* ---------- topic page ---------- */
  var tab = {};
  function renderTopic(t, which) {
    renderSide(t.id);
    which = which || tab[t.id] || 'theory';
    tab[t.id] = which;
    var main = $('#main'); main.innerHTML = '';
    var p = el('div', 'page');
    var idx = TOPICS.indexOf(t);
    p.innerHTML = '<div class="eyebrow">' + String(t.num).padStart(2, '0') + ' · ' + t.group + '</div><h1>' + t.title + '</h1>' + (t.lead ? '<p class="lead">' + t.lead + '</p>' : '');
    var tabs = el('div', 'tabs');
    var b1 = el('button', which === 'theory' ? 'on' : '', 'Théorie'); b1.type = 'button';
    var b2 = el('button', which === 'ex' ? 'on' : '', 'Exercices (' + t.sets.length + ')'); b2.type = 'button';
    b1.onclick = function () { renderTopic(t, 'theory'); window.scrollTo(0, 0); };
    b2.onclick = function () { renderTopic(t, 'ex'); window.scrollTo(0, 0); };
    tabs.appendChild(b1); tabs.appendChild(b2); p.appendChild(tabs);
    if (which === 'theory') {
      var tools = el('div', 'th-tools');
      var cAll = el('button', 'btn', 'Tout replier'); cAll.type = 'button';
      var oAll = el('button', 'btn', 'Tout déplier'); oAll.type = 'button';
      tools.appendChild(cAll); tools.appendChild(oAll); p.appendChild(tools);
      var th = buildTheory(t); p.appendChild(th);
      cAll.onclick = function () { th.querySelectorAll('details').forEach(function (d) { d.open = false; }); };
      oAll.onclick = function () { th.querySelectorAll('details').forEach(function (d) { d.open = true; }); };
      var go = el('button', 'btn main go', 'Passer aux exercices →'); go.type = 'button';
      go.onclick = function () { renderTopic(t, 'ex'); window.scrollTo(0, 0); };
      p.appendChild(go);
    } else {
      if (t.timer) {
        var tm = el('div', 'actions');
        var tb = el('button', 'btn', '⏱ Démarrer le chronomètre (' + t.timer + ' min)'); tb.type = 'button';
        var tv = el('span', 'timer');
        var iv = null;
        tb.onclick = function () {
          if (iv) { clearInterval(iv); iv = null; tb.textContent = '⏱ Redémarrer'; return; }
          var end = Date.now() + t.timer * 60000; tb.textContent = '■ Arrêter';
          iv = setInterval(function () {
            var r = Math.max(0, end - Date.now()), mm = Math.floor(r / 60000), ss = Math.floor(r / 1000) % 60;
            tv.textContent = mm + ':' + String(ss).padStart(2, '0');
            tv.style.color = r < 300000 ? 'var(--ko)' : '';
            if (!r) { clearInterval(iv); iv = null; tv.textContent = 'Temps écoulé !'; }
          }, 500);
        };
        tm.appendChild(tb); tm.appendChild(tv); p.appendChild(tm);
      }
      t.sets.forEach(function (s, i) { p.appendChild(renderSet(t, s, i)); });
    }
    var nav = el('div', 'actions'); nav.style.marginTop = '36px'; nav.style.justifyContent = 'space-between';
    var prev = TOPICS[idx - 1], next = TOPICS[idx + 1];
    nav.innerHTML = (prev ? '<a class="btn" href="#' + prev.id + '">← ' + prev.short + '</a>' : '<span></span>') + (next ? '<a class="btn" href="#' + next.id + '">' + next.short + ' →</a>' : '');
    p.appendChild(nav);
    main.appendChild(p);
  }

  /* ---------- router ---------- */
  function route() {
    if (synth) synth.cancel();
    $('#side').classList.remove('open');
    var id = (location.hash || '#home').slice(1);
    var t = TOPICS.filter(function (x) { return x.id === id; })[0];
    var gm = GAMES.filter(function (x) { return x.id === id; })[0];
    if (t) renderTopic(t); else if (gm) renderGame(gm); else if (id === 'jeux') renderGames(); else renderHome();
    window.scrollTo(0, 0);
  }
  $('#menuBtn').onclick = function () { $('#side').classList.toggle('open'); };
  window.addEventListener('hashchange', route);
  applySeed();
  renderCount();
  route();
})();
