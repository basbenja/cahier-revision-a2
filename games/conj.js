// Games: conjugate a whole verb (6 persons) — irregular présent and passé composé.
(function () {
  var K = window.GameKit;
  var PERSONS = ['je', 'tu', 'il / elle', 'nous', 'vous', 'ils / elles'];

  /* ---------- présent: [infinitive, english, [je, tu, il, nous, vous, ils], group] ---------- */
  var PRESENT = [
    ["être", "to be", ["suis", "es", "est", "sommes", "êtes", "sont"], "ess"],
    ["avoir", "to have", ["ai", "as", "a", "avons", "avez", "ont"], "ess"],
    ["aller", "to go", ["vais", "vas", "va", "allons", "allez", "vont"], "ess"],
    ["faire", "to do, to make", ["fais", "fais", "fait", "faisons", "faites", "font"], "ess"],
    ["pouvoir", "can, to be able to", ["peux", "peux", "peut", "pouvons", "pouvez", "peuvent"], "ess"],
    ["vouloir", "to want", ["veux", "veux", "veut", "voulons", "voulez", "veulent"], "ess"],
    ["devoir", "must, to have to", ["dois", "dois", "doit", "devons", "devez", "doivent"], "ess"],
    ["venir", "to come", ["viens", "viens", "vient", "venons", "venez", "viennent"], "ess"],
    ["prendre", "to take", ["prends", "prends", "prend", "prenons", "prenez", "prennent"], "ess"],
    ["savoir", "to know (a fact)", ["sais", "sais", "sait", "savons", "savez", "savent"], "ess"],
    ["revenir", "to come back", ["reviens", "reviens", "revient", "revenons", "revenez", "reviennent"], "oth"],
    ["devenir", "to become", ["deviens", "deviens", "devient", "devenons", "devenez", "deviennent"], "oth"],
    ["apprendre", "to learn", ["apprends", "apprends", "apprend", "apprenons", "apprenez", "apprennent"], "oth"],
    ["comprendre", "to understand", ["comprends", "comprends", "comprend", "comprenons", "comprenez", "comprennent"], "oth"],
    ["boire", "to drink", ["bois", "bois", "boit", "buvons", "buvez", "boivent"], "oth"],
    ["lire", "to read", ["lis", "lis", "lit", "lisons", "lisez", "lisent"], "oth"],
    ["écrire", "to write", ["écris", "écris", "écrit", "écrivons", "écrivez", "écrivent"], "oth"],
    ["dire", "to say", ["dis", "dis", "dit", "disons", "dites", "disent"], "oth"],
    ["connaître", "to know (a person, a place)", ["connais", "connais", "connaît|connait", "connaissons", "connaissez", "connaissent"], "oth"],
    ["voir", "to see", ["vois", "vois", "voit", "voyons", "voyez", "voient"], "oth"],
    ["sortir", "to go out", ["sors", "sors", "sort", "sortons", "sortez", "sortent"], "oth"],
    ["partir", "to leave", ["pars", "pars", "part", "partons", "partez", "partent"], "oth"],
    ["dormir", "to sleep", ["dors", "dors", "dort", "dormons", "dormez", "dorment"], "oth"],
    ["courir", "to run", ["cours", "cours", "court", "courons", "courez", "courent"], "oth"],
    ["mettre", "to put", ["mets", "mets", "met", "mettons", "mettez", "mettent"], "oth"],
    ["recevoir", "to receive", ["reçois", "reçois", "reçoit", "recevons", "recevez", "reçoivent"], "oth"],
    ["ouvrir", "to open", ["ouvre", "ouvres", "ouvre", "ouvrons", "ouvrez", "ouvrent"], "oth"],
    ["s'asseoir", "to sit down", ["m'assieds|m'assois", "t'assieds|t'assois", "s'assied|s'assoit", "nous asseyons|nous assoyons", "vous asseyez|vous assoyez", "s'asseyent|s'assoient"], "oth"],
    ["acheter", "to buy", ["achète", "achètes", "achète", "achetons", "achetez", "achètent"], "orth"],
    ["se lever", "to get up", ["me lève", "te lèves", "se lève", "nous levons", "vous levez", "se lèvent"], "orth"],
    ["s'appeler", "to be called", ["m'appelle", "t'appelles", "s'appelle", "nous appelons", "vous appelez", "s'appellent"], "orth"],
    ["préférer", "to prefer", ["préfère", "préfères", "préfère", "préférons", "préférez", "préfèrent"], "orth"],
    ["manger", "to eat", ["mange", "manges", "mange", "mangeons", "mangez", "mangent"], "orth"],
    ["commencer", "to begin", ["commence", "commences", "commence", "commençons", "commencez", "commencent"], "orth"],
    ["essayer", "to try", ["essaie|essaye", "essaies|essayes", "essaie|essaye", "essayons", "essayez", "essaient|essayent"], "orth"],
    ["payer", "to pay", ["paie|paye", "paies|payes", "paie|paye", "payons", "payez", "paient|payent"], "orth"]
  ];
  var PRESENT_GROUPS = { ess: "Les essentiels", oth: "Autres irréguliers", orth: "Verbes en -er avec changement d'orthographe" };

  /* ---------- passé composé: [infinitive, english, participle, auxiliary, group] ---------- */
  var PC = [
    ["avoir", "to have", "eu", "avoir", "irr"], ["être", "to be", "été", "avoir", "irr"], ["faire", "to do, to make", "fait", "avoir", "irr"],
    ["prendre", "to take", "pris", "avoir", "irr"], ["apprendre", "to learn", "appris", "avoir", "irr"], ["comprendre", "to understand", "compris", "avoir", "irr"],
    ["mettre", "to put", "mis", "avoir", "irr"], ["boire", "to drink", "bu", "avoir", "irr"], ["voir", "to see", "vu", "avoir", "irr"],
    ["lire", "to read", "lu", "avoir", "irr"], ["pouvoir", "can", "pu", "avoir", "irr"], ["vouloir", "to want", "voulu", "avoir", "irr"],
    ["devoir", "must", "dû", "avoir", "irr"], ["savoir", "to know (a fact)", "su", "avoir", "irr"], ["connaître", "to know (a person)", "connu", "avoir", "irr"],
    ["courir", "to run", "couru", "avoir", "irr"], ["recevoir", "to receive", "reçu", "avoir", "irr"], ["écrire", "to write", "écrit", "avoir", "irr"],
    ["dire", "to say", "dit", "avoir", "irr"], ["ouvrir", "to open", "ouvert", "avoir", "irr"], ["offrir", "to offer", "offert", "avoir", "irr"],
    ["perdre", "to lose", "perdu", "avoir", "irr"], ["attendre", "to wait", "attendu", "avoir", "irr"], ["dormir", "to sleep", "dormi", "avoir", "irr"],
    ["aller", "to go", "allé", "être", "etre"], ["venir", "to come", "venu", "être", "etre"], ["revenir", "to come back", "revenu", "être", "etre"],
    ["devenir", "to become", "devenu", "être", "etre"], ["partir", "to leave", "parti", "être", "etre"], ["sortir", "to go out", "sorti", "être", "etre"],
    ["arriver", "to arrive", "arrivé", "être", "etre"], ["rester", "to stay", "resté", "être", "etre"], ["tomber", "to fall", "tombé", "être", "etre"],
    ["rentrer", "to go home", "rentré", "être", "etre"], ["retourner", "to go back", "retourné", "être", "etre"], ["entrer", "to go in", "entré", "être", "etre"],
    ["naître", "to be born", "né", "être", "etre"], ["mourir", "to die", "mort", "être", "etre"], ["descendre", "to go down", "descendu", "être", "etre"],
    ["se lever", "to get up", "levé", "pron", "pron"], ["se réveiller", "to wake up", "réveillé", "pron", "pron"], ["s'asseoir", "to sit down", "assis", "pron", "pron"],
    ["se coucher", "to go to bed", "couché", "pron", "pron"], ["se souvenir", "to remember", "souvenu", "pron", "pron"], ["se promener", "to go for a walk", "promené", "pron", "pron"],
    ["se sentir", "to feel", "senti", "pron", "pron"]
  ];
  var PC_GROUPS = { irr: "Participes irréguliers (avec avoir)", etre: "Verbes avec être", pron: "Verbes pronominaux" };
  var AUX = {
    "avoir": ["ai", "as", "a", "avons", "avez", "ont"],
    "être": ["suis", "es", "est", "sommes", "êtes", "sont"],
    "pron": ["me suis", "t'es", "s'est", "nous sommes", "vous êtes", "se sont"]
  };

  // Turn a passé composé entry into the same shape as a présent entry: 6 answer strings + display forms.
  // A card is a verb plus a list of fields to fill: { label, kind: 'text' | 'choice', ans, shown, opts, miss }.
  function pcCard(v) {
    var pp = v[2], aux = v[3] === 'avoir' ? 'avoir' : 'être';
    var plM = /s$/.test(pp) ? pp : pp + 's';
    var ppAns = aux === 'être' ? [pp, pp + 'e', plM, pp + 'es'].join('|') : pp;
    return { inf: v[0], en: v[1] + (v[3] === 'pron' ? ' · verbe pronominal' : ''), group: v[4], fields: [
      { label: 'Auxiliaire', kind: 'choice', opts: ['avoir', 'être'], ans: aux, shown: aux, miss: aux },
      { label: 'Participe passé', kind: 'text', ans: ppAns, shown: pp, miss: pp }
    ] };
  }
  function presentCard(v) {
    var c = { inf: v[0], en: v[1], group: v[3] };
    c.fields = v[2].map(function (f, k) {
      var shown = f.split('|')[0], lab = label({ inf: v[0], forms: v[2] }, k);
      return { label: lab, kind: 'text', ans: f, shown: shown, miss: lab.replace(/ \/ elles?$/, '') + (lab === "j'" ? '' : ' ') + shown };
    });
    return c;
  }
  function label(card, k, tense) {
    if (k !== 0) return PERSONS[k];
    var firstForm = card.forms[0].split('|')[0];
    var pron = /^s['e ]/.test(card.inf) || card.inf.indexOf("s'") === 0 || /^se /.test(card.inf);
    if (pron) return 'je';
    return /^[aeiouéèêhâ]/i.test(firstForm) ? "j'" : 'je';
  }
  var SUBJ = /^(je |j'|tu |il |elle |on |nous |vous |ils |elles )/;

  // Grade one form. The subject pronoun may be typed or left out.
  function gradeForm(U, given, ans) {
    var r = U.grade(given, ans);
    if (r === 'ok') return r;
    var g = U.norm(given);
    if (SUBJ.test(g)) {
      var r2 = U.grade(g.replace(SUBJ, ''), ans);
      if (r2 === 'ok' || (r2 === 'acc' && r === 'ko')) return r2;
    }
    return r;
  }

  function makeGame(cfg) {
    function mount(root, U) {
      var el = U.el;
      var cards = cfg.data.map(cfg.toCard);
      var prefKey = cfg.id + 'Prefs', histKey = cfg.id + 'History';
      var prefs = (U.store.games && U.store.games[prefKey]) || { group: 'all', count: '10' };

      function setup() {
        root.innerHTML = '';
        var box = el('div', 'g-setup');
        var gl = el('label', null, 'Verbes');
        var sel = el('select'); sel.id = cfg.id + 'Group';
        sel.appendChild(new Option('Tous les verbes (' + cards.length + ')', 'all'));
        Object.keys(cfg.groups).forEach(function (g) {
          var n = cards.filter(function (c) { return c.group === g; }).length;
          sel.appendChild(new Option(cfg.groups[g] + ' (' + n + ')', g));
        });
        sel.value = prefs.group; gl.appendChild(sel);
        var cl = el('label', null, 'Nombre de cartes');
        var cnt = el('select'); cnt.id = cfg.id + 'Count';
        [['5', '5'], ['10', '10'], ['20', '20'], ['all', 'Toutes']].forEach(function (o) { cnt.appendChild(new Option(o[1], o[0])); });
        cnt.value = prefs.count; cl.appendChild(cnt);
        var go = el('button', 'btn main', 'Commencer'); go.type = 'button';
        box.appendChild(gl); box.appendChild(cl); box.appendChild(go);
        root.appendChild(box);
        root.appendChild(el('p', 'small', cfg.help));
        root.appendChild(K.renderHistory(U, histKey, { labelHead: 'Verbes', cardsLabel: 'verbes joués', missUnit: 'verbe', onClear: setup }));
        go.onclick = function () {
          prefs = { group: sel.value, count: cnt.value };
          U.store.games = U.store.games || {}; U.store.games[prefKey] = prefs; U.save();
          start();
        };
      }
      function deckFor(p) {
        var pool = K.shuffle(cards.filter(function (c) { return p.group === 'all' || c.group === p.group; }));
        return p.count === 'all' ? pool : pool.slice(0, +p.count);
      }
      function groupName(g) { return g === 'all' ? 'Tous les verbes' : g === 'review' ? 'Revoir mes erreurs' : cfg.groups[g]; }
      function start() { play(deckFor(prefs), prefs.group); }

      function play(deck, group) {
        var i = 0, formsOk = 0, formsTotal = 0, perfect = 0, answered = 0, missed = [], missedCards = [], state = 'ask', inputs = [], fixes = [];
        root.innerHTML = '';
        var bar = el('div', 'g-bar'), pos = el('span'), pts = el('span');
        bar.appendChild(pos); bar.appendChild(pts);
        var prog = el('div', 'g-prog', '<i></i>');
        var card = el('div', 'g-card');
        var tag = el('span', 'g-cat', cfg.tense);
        var word = el('div', 'g-word');
        var hint = el('div', 'g-hint');
        var grid = el('div', 'cj-grid');
        var res = el('div', 'g-res');
        var act = el('div', 'actions');
        var chk = el('button', 'btn main', 'Vérifier'); chk.type = 'button';
        var sol = el('button', 'btn', 'Voir la solution'); sol.type = 'button';
        var nxt = el('button', 'btn main', 'Suivant →'); nxt.type = 'button';
        var quit = el('button', 'btn', 'Arrêter'); quit.type = 'button';
        [chk, sol, nxt, quit].forEach(function (b) { act.appendChild(b); });
        [tag, word, hint, grid, res, act].forEach(function (n) { card.appendChild(n); });
        root.appendChild(bar); root.appendChild(prog); root.appendChild(card);

        function show() {
          var c = deck[i]; state = 'ask';
          pos.textContent = 'Verbe ' + (i + 1) + ' / ' + deck.length;
          pts.textContent = perfect + ' parfait' + (perfect > 1 ? 's' : '');
          prog.firstChild.style.width = (100 * i / deck.length) + '%';
          word.textContent = c.inf;
          hint.textContent = c.en + (cfg.auxHint && c.aux ? ' · auxiliaire : ' + (c.aux === 'avoir' ? 'avoir' : 'être') : '');
          grid.innerHTML = ''; inputs = []; fixes = [];
          var texts = [];
          c.fields.forEach(function (f, k) {
            var row = el('div', 'cj-row'), fid = cfg.id + '-f' + k;
            var lab = el('label', 'cj-p', f.label); lab.htmlFor = fid;
            var ctl;
            if (f.kind === 'choice') {
              ctl = el('div', 'cj-choice'); ctl.id = fid; ctl.setAttribute('role', 'radiogroup');
              ctl.value = '';
              f.opts.forEach(function (o) {
                var b = el('button', 'cj-opt', o); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', 'false');
                b.onclick = function () {
                  if (state !== 'ask') return;
                  ctl.value = o;
                  ctl.querySelectorAll('.cj-opt').forEach(function (x) { x.setAttribute('aria-checked', x === b ? 'true' : 'false'); });
                  var nextText = texts.filter(function (t) { return t.k > k; })[0];
                  if (nextText) nextText.inp.focus();
                };
                ctl.appendChild(b);
              });
            } else {
              ctl = el('input', 'g'); ctl.type = 'text'; ctl.id = fid;
              ctl.autocomplete = 'off'; ctl.spellcheck = false; ctl.setAttribute('autocapitalize', 'off');
              ctl.addEventListener('keydown', function (e) {
                if (e.key !== 'Enter') return;
                e.preventDefault(); e.stopPropagation();
                if (state !== 'ask') { nxt.onclick(); return; }
                var nextText = texts.filter(function (t) { return t.k > k; })[0];
                if (nextText) nextText.inp.focus(); else chk.onclick();
              });
              texts.push({ k: k, inp: ctl });
            }
            var fix = el('span', 'fix'); fix.hidden = true;
            row.appendChild(lab); row.appendChild(ctl); row.appendChild(fix);
            grid.appendChild(row); inputs.push(ctl); fixes.push(fix);
          });
          res.className = 'g-res'; res.textContent = '';
          chk.hidden = false; sol.hidden = false; nxt.hidden = true;
          (c.fields[0].kind === 'choice' ? inputs[0].querySelector('.cj-opt') : inputs[0]).focus();
        }
        function finish(ok, wrong) {
          var n = deck[i].fields.length;
          answered++; formsOk += ok; formsTotal += n;
          if (ok === n) perfect++;
          if (wrong.length) { missed.push([deck[i].inf, wrong.join(' · ')]); missedCards.push(deck[i]); }
          state = 'done'; chk.hidden = true; sol.hidden = true; nxt.hidden = false;
          inputs.forEach(function (x) { if (x.tagName === 'INPUT') x.readOnly = true; });
          pts.textContent = perfect + ' parfait' + (perfect > 1 ? 's' : '');
          nxt.focus();
        }
        function markChoice(ctl, f, picked) {
          ctl.querySelectorAll('.cj-opt').forEach(function (b) {
            b.classList.remove('ok', 'ko');
            if (b.textContent === f.ans) b.classList.add('ok');
            else if (b.textContent === picked) b.classList.add('ko');
          });
        }
        chk.onclick = function () {
          if (state !== 'ask') return;
          var c = deck[i], ok = 0, wrong = [], n = c.fields.length;
          c.fields.forEach(function (f, k) {
            if (f.kind === 'choice') {
              var picked = inputs[k].value;
              markChoice(inputs[k], f, picked);
              if (picked === f.ans) { ok++; fixes[k].hidden = true; }
              else { fixes[k].hidden = false; fixes[k].className = 'fix'; fixes[k].textContent = f.shown; wrong.push(f.miss); }
              return;
            }
            var r = gradeForm(U, inputs[k].value, f.ans);
            inputs[k].className = 'g ' + r;
            if (r === 'ok') { ok++; fixes[k].hidden = true; }
            else if (r === 'acc') { ok++; fixes[k].hidden = false; fixes[k].className = 'fix acc'; fixes[k].textContent = 'accent → ' + f.shown; }
            else { fixes[k].hidden = false; fixes[k].className = 'fix'; fixes[k].textContent = f.shown; wrong.push(f.miss); }
          });
          res.className = 'g-res ' + (ok === n ? 'ok' : ok >= n * 2 / 3 ? 'acc' : 'ko');
          res.textContent = ok === n ? 'Parfait !' : ok + ' / ' + n;
          finish(ok, wrong);
        };
        sol.onclick = function () {
          if (state !== 'ask') return;
          var c = deck[i], wrong = [];
          c.fields.forEach(function (f, k) {
            if (f.kind === 'choice') markChoice(inputs[k], f, null);
            else { inputs[k].value = f.shown; inputs[k].className = 'g'; }
            fixes[k].hidden = true;
            wrong.push(f.miss);
          });
          res.className = 'g-res sol'; res.textContent = 'Solution';
          finish(0, wrong);
        };
        nxt.onclick = function () { i++; if (i < deck.length) show(); else end(); };
        quit.onclick = function () { end(); };

        function end() {
          if (answered) {
            K.record(U, histKey, { date: new Date().toISOString(), label: groupName(group), score: formsOk, total: formsTotal, unit: cfg.unit,
              cards: answered, stopped: answered < deck.length, missed: missed });
          }
          root.innerHTML = '';
          var e = el('div', 'g-card g-end');
          e.appendChild(el('div', 'g-cat', 'Résultat'));
          e.appendChild(el('div', 'big', formsOk + ' / ' + formsTotal));
          e.appendChild(el('p', 'small', answered ? (perfect + ' verbe' + (perfect > 1 ? 's' : '') + ' parfait' + (perfect > 1 ? 's' : '') + ' sur ' + answered) : 'No verbs answered.'));
          if (missed.length) {
            e.appendChild(el('p', 'small', '<b>To review</b>'));
            var ul = el('ul', 'g-miss');
            missed.forEach(function (m) { ul.appendChild(el('li', null, '<span>' + m[0] + '</span><span>' + m[1] + '</span>')); });
            e.appendChild(ul);
          }
          var a = el('div', 'actions');
          var again = el('button', 'btn main', 'Rejouer (nouveau mélange)'); again.type = 'button';
          var redo = el('button', 'btn', 'Revoir mes erreurs'); redo.type = 'button';
          var change = el('button', 'btn', 'Changer de verbes · historique'); change.type = 'button';
          a.appendChild(again); if (missedCards.length) a.appendChild(redo); a.appendChild(change);
          e.appendChild(a); root.appendChild(e);
          again.onclick = start;
          redo.onclick = function () { play(K.shuffle(missedCards), 'review'); };
          change.onclick = setup;
        }
        show();
      }
      setup();
    }
    return { id: cfg.gameId, short: cfg.short, title: cfg.title, lead: cfg.lead, mount: mount };
  }

  window.GAMES = window.GAMES || [];
  window.GAMES.push(makeGame({
    id: 'conjPresent', gameId: 'jeu-present', short: 'Conjugaison : présent', tense: 'Présent',
    title: 'Conjugaison : les verbes irréguliers au présent',
    lead: 'Each card is a verb. Write all six forms in the present. Cards are shuffled every time you play.',
    help: 'You can type the form only (« suis ») or with the subject (« je suis »). Press Enter to go to the next box; Enter on the last box checks the card. For pronominal verbs, include the reflexive pronoun (« me lève »).',
    data: PRESENT, toCard: presentCard, groups: PRESENT_GROUPS, unit: 'formes'
  }));
  window.GAMES.push(makeGame({
    id: 'conjPC', gameId: 'jeu-passe-compose', short: 'Passé composé : auxiliaire + participe', tense: 'Passé composé', auxHint: false,
    title: 'Passé composé : auxiliaire et participe',
    lead: 'Each card is a verb. Choose its auxiliary (avoir or être) and write the past participle. Cards are shuffled every time you play.',
    help: 'Click avoir or être, then type the participle and press Enter. Write the participle in its basic form (« allé »); the feminine and plural forms are accepted too. Pronominal verbs always take être.',
    data: PC, toCard: pcCard, groups: PC_GROUPS, unit: 'réponses'
  }));
})();
