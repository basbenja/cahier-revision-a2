// Game: English word → write it in French. Cards are reshuffled every time a round starts.
(function () {
  // [english, french (alternatives with |), theme, gender for l' nouns]
  var WORDS = [
    // Nourriture et courses
    ["bread", "le pain", "Nourriture"], ["a baguette", "une baguette", "Nourriture"], ["meat", "la viande", "Nourriture"],
    ["chicken", "le poulet", "Nourriture"], ["fish", "le poisson", "Nourriture"], ["vegetables", "les légumes", "Nourriture"],
    ["fruit (plural)", "les fruits", "Nourriture"], ["potatoes", "les pommes de terre|les patates", "Nourriture"],
    ["sweet potatoes", "les patates douces", "Nourriture"], ["cheese", "le fromage", "Nourriture"], ["milk", "le lait", "Nourriture"],
    ["eggs", "les œufs|les oeufs", "Nourriture"], ["water", "l'eau", "Nourriture", "f"], ["wine", "le vin", "Nourriture"],
    ["beer", "la bière", "Nourriture"], ["coffee", "le café", "Nourriture"], ["tea", "le thé", "Nourriture"],
    ["sugar", "le sucre", "Nourriture"], ["mustard", "la moutarde", "Nourriture"], ["a can of tuna", "une conserve de thon|une boîte de thon", "Nourriture"],
    ["ready meals", "les plats préparés", "Nourriture"], ["the meal", "le repas", "Nourriture"], ["breakfast", "le petit-déjeuner|le petit déjeuner", "Nourriture"],
    ["lunch", "le déjeuner|le dîner", "Nourriture"], ["dinner", "le dîner|le souper", "Nourriture"], ["a drink", "une boisson", "Nourriture"],
    ["a bottle", "une bouteille", "Nourriture"], ["a glass", "un verre", "Nourriture"], ["pastries", "les pâtisseries", "Nourriture"],
    ["a waffle", "une gaufre", "Nourriture"], ["chips / fries", "les frites", "Nourriture"], ["ice cream", "la glace", "Nourriture"],
    ["the bakery", "la boulangerie", "Nourriture"], ["the supermarket", "le supermarché", "Nourriture"], ["the market", "le marché", "Nourriture"],
    ["the checkout", "la caisse", "Nourriture"], ["the cashier (woman)", "la caissière", "Nourriture"], ["the aisle / department", "le rayon", "Nourriture"],
    ["a discount", "une réduction|une promotion|une promo", "Nourriture"], ["cash", "les espèces|l'argent liquide", "Nourriture"], ["a bag", "un sac", "Nourriture"],
    // Ville et transports
    ["the city / town", "la ville", "Ville"], ["the street", "la rue", "Ville"], ["the square", "la place", "Ville"],
    ["the neighbourhood", "le quartier", "Ville"], ["the city centre", "le centre-ville|le centre ville", "Ville"], ["the church", "l'église", "Ville", "f"],
    ["the museum", "le musée", "Ville"], ["the library", "la bibliothèque", "Ville"], ["the bookshop", "la librairie", "Ville"],
    ["the park", "le parc", "Ville"], ["the stadium", "le stade", "Ville"], ["the swimming pool", "la piscine", "Ville"],
    ["the gym", "la salle de sport", "Ville"], ["the hospital", "l'hôpital", "Ville", "m"], ["the pharmacy", "la pharmacie", "Ville"],
    ["the train station", "la gare", "Ville"], ["the airport", "l'aéroport", "Ville", "m"], ["the platform", "le quai", "Ville"],
    ["the bus stop", "l'arrêt de bus|l'arrêt", "Ville", "m"], ["the tram", "le tram", "Ville"], ["the underground", "le métro", "Ville"],
    ["the bike", "le vélo", "Ville"], ["the car", "la voiture", "Ville"], ["the plane", "l'avion", "Ville", "m"],
    ["a ticket", "un billet|un ticket", "Ville"], ["the travel card", "la carte de transport", "Ville"], ["the monthly pass", "le pass mensuel|l'abonnement mensuel", "Ville"],
    ["on foot", "à pied", "Ville"], ["by bike", "à vélo", "Ville"], ["by car", "en voiture", "Ville"], ["by train", "en train", "Ville"],
    ["straight ahead", "tout droit", "Ville"], ["on the left", "à gauche", "Ville"], ["on the right", "à droite", "Ville"],
    ["next to", "à côté de", "Ville"], ["opposite", "en face de", "Ville"], ["near", "près de", "Ville"], ["far from", "loin de", "Ville"],
    ["in front of", "devant", "Ville"], ["behind", "derrière", "Ville"], ["between", "entre", "Ville"], ["under", "sous", "Ville"], ["on", "sur", "Ville"],
    // Maison et routine
    ["the house", "la maison", "Maison"], ["the flat", "l'appartement", "Maison", "m"], ["the bedroom", "la chambre", "Maison"],
    ["the kitchen", "la cuisine", "Maison"], ["the window", "la fenêtre", "Maison"], ["the door", "la porte", "Maison"],
    ["the bed", "le lit", "Maison"], ["the chair", "la chaise", "Maison"], ["the table", "la table", "Maison"],
    ["the washing machine", "la machine à laver", "Maison"], ["the key", "la clé|la clef", "Maison"], ["the doorbell", "la sonnette", "Maison"],
    ["the neighbours", "les voisins", "Maison"], ["the flatmate", "le colocataire|la colocataire|le coloc|la coloc", "Maison"], ["the shower", "la douche", "Maison"],
    ["to wake up", "se réveiller", "Maison"], ["to get up", "se lever", "Maison"], ["to have a shower", "se doucher|prendre une douche", "Maison"],
    ["to get ready", "se préparer", "Maison"], ["to go to bed", "se coucher", "Maison"], ["to sleep in", "faire la grasse matinée", "Maison"],
    ["to do the shopping", "faire les courses", "Maison"], ["to do the housework", "faire le ménage", "Maison"], ["to tidy up", "ranger", "Maison"],
    ["to clean", "nettoyer", "Maison"], ["to cook", "cuisiner|faire la cuisine", "Maison"], ["to do the dishes", "faire la vaisselle", "Maison"],
    // Temps et météo
    ["the weather", "le temps|la météo", "Météo"], ["the sun", "le soleil", "Météo"], ["the rain", "la pluie", "Météo"],
    ["the wind", "le vent", "Météo"], ["the clouds", "les nuages", "Météo"], ["the fog", "le brouillard", "Météo"],
    ["the snow", "la neige", "Météo"], ["the floods", "les inondations", "Météo"], ["an umbrella", "un parapluie", "Météo"],
    ["it's raining", "il pleut", "Météo"], ["it's snowing", "il neige", "Météo"], ["it's cold", "il fait froid", "Météo"],
    ["it's hot", "il fait chaud", "Météo"], ["the weather is nice", "il fait beau", "Météo"], ["it's cloudy", "c'est nuageux|il y a des nuages", "Météo"],
    ["it's sunny", "il y a du soleil|c'est ensoleillé|il fait soleil", "Météo"], ["it's windy", "il y a du vent", "Météo"], ["it's cool (chilly)", "il fait frais", "Météo"],
    ["spring", "le printemps", "Météo"], ["summer", "l'été", "Météo", "m"], ["autumn", "l'automne", "Météo", "m"], ["winter", "l'hiver", "Météo", "m"],
    // Le temps qui passe
    ["Monday", "lundi", "Calendrier"], ["Tuesday", "mardi", "Calendrier"], ["Wednesday", "mercredi", "Calendrier"],
    ["Thursday", "jeudi", "Calendrier"], ["Friday", "vendredi", "Calendrier"], ["Saturday", "samedi", "Calendrier"], ["Sunday", "dimanche", "Calendrier"],
    ["January", "janvier", "Calendrier"], ["February", "février", "Calendrier"], ["March", "mars", "Calendrier"], ["April", "avril", "Calendrier"],
    ["May", "mai", "Calendrier"], ["June", "juin", "Calendrier"], ["July", "juillet", "Calendrier"], ["August", "août", "Calendrier"],
    ["September", "septembre", "Calendrier"], ["October", "octobre", "Calendrier"], ["November", "novembre", "Calendrier"], ["December", "décembre", "Calendrier"],
    ["yesterday", "hier", "Calendrier"], ["today", "aujourd'hui", "Calendrier"], ["tomorrow", "demain", "Calendrier"],
    ["the day after tomorrow", "après-demain", "Calendrier"], ["the weekend", "le week-end|le weekend", "Calendrier"], ["last week", "la semaine dernière", "Calendrier"],
    ["next week", "la semaine prochaine", "Calendrier"], ["the morning", "le matin", "Calendrier"], ["the evening", "le soir", "Calendrier"],
    ["the whole day (duration)", "la journée|toute la journée", "Calendrier"], ["the year (duration)", "l'année", "Calendrier", "f"], ["noon", "midi", "Calendrier"],
    ["midnight", "minuit", "Calendrier"], ["early", "tôt", "Calendrier"], ["late", "tard", "Calendrier"], ["soon", "bientôt", "Calendrier"],
    ["often", "souvent", "Calendrier"], ["always", "toujours", "Calendrier"], ["never", "jamais|ne … jamais", "Calendrier"], ["sometimes", "parfois|quelquefois", "Calendrier"],
    // Personnes
    ["people", "les gens", "Personnes"], ["the family", "la famille", "Personnes"], ["the parents", "les parents", "Personnes"],
    ["the brother", "le frère", "Personnes"], ["the sister", "la sœur|la soeur", "Personnes"], ["the son", "le fils", "Personnes"],
    ["the daughter", "la fille", "Personnes"], ["the children", "les enfants", "Personnes"], ["the cousin (man)", "le cousin", "Personnes"],
    ["a friend (man)", "un ami|un copain", "Personnes"], ["a friend (woman)", "une amie|une copine", "Personnes"], ["a girlfriend", "une copine|une petite amie", "Personnes"],
    ["a boyfriend", "un copain|un petit ami", "Personnes"], ["the teacher", "le professeur|la professeure|le prof|la prof", "Personnes"], ["the student (man)", "l'étudiant", "Personnes", "m"],
    ["the pupils", "les élèves", "Personnes"], ["the colleagues", "les collègues", "Personnes"], ["the baker (woman)", "la boulangère", "Personnes"],
    ["the seller (man)", "le vendeur", "Personnes"], ["the waiter", "le serveur", "Personnes"], ["the doctor", "le médecin|le docteur", "Personnes"],
    // Sentiments et santé
    ["tired", "fatigué|fatiguée", "Sentiments"], ["happy", "content|contente|heureux|heureuse", "Sentiments"], ["sad", "triste", "Sentiments"],
    ["stressed", "stressé|stressée", "Sentiments"], ["angry", "en colère|fâché|fâchée", "Sentiments"], ["embarrassed", "embarrassé|embarrassée|gêné|gênée", "Sentiments"],
    ["ill / sick", "malade", "Sentiments"], ["nice (person)", "sympa|sympathique|gentil|gentille", "Sentiments"], ["funny", "drôle", "Sentiments"],
    ["to be hungry", "avoir faim", "Sentiments"], ["to be thirsty", "avoir soif", "Sentiments"], ["to be afraid", "avoir peur", "Sentiments"],
    ["to have a headache", "avoir mal à la tête", "Sentiments"], ["to feel better", "se sentir mieux", "Sentiments"], ["to miss (someone)", "manquer", "Sentiments"],
    ["I miss you", "tu me manques", "Sentiments"], ["an appointment", "un rendez-vous", "Sentiments"],
    // Loisirs
    ["to go for a walk", "se promener|faire une promenade", "Loisirs"], ["to run", "courir", "Loisirs"], ["to play football", "jouer au football|jouer au foot", "Loisirs"],
    ["to watch a film", "regarder un film", "Loisirs"], ["to go out", "sortir", "Loisirs"], ["to travel", "voyager", "Loisirs"],
    ["to party", "faire la fête", "Loisirs"], ["the match", "le match", "Loisirs"], ["the show", "le spectacle", "Loisirs"],
    ["an exhibition", "une exposition", "Loisirs"], ["the painter", "le peintre", "Loisirs"], ["the painting", "la peinture|le tableau", "Loisirs"],
    ["free time", "le temps libre", "Loisirs"], ["the holidays", "les vacances", "Loisirs"], ["the beach", "la plage", "Loisirs"],
    ["the sea", "la mer", "Loisirs"], ["the forest", "la forêt", "Loisirs"], ["a party (evening)", "une soirée|une fête", "Loisirs"],
    // Verbes utiles
    ["to eat", "manger", "Verbes"], ["to drink", "boire", "Verbes"], ["to speak", "parler", "Verbes"], ["to read", "lire", "Verbes"],
    ["to write", "écrire", "Verbes"], ["to see", "voir", "Verbes"], ["to know (a person, a place)", "connaître|connaitre", "Verbes"],
    ["to know (a fact)", "savoir", "Verbes"], ["to want", "vouloir", "Verbes"], ["to be able to / can", "pouvoir", "Verbes"],
    ["to have to / must", "devoir", "Verbes"], ["to come", "venir", "Verbes"], ["to come back", "revenir", "Verbes"],
    ["to go home", "rentrer", "Verbes"], ["to take", "prendre", "Verbes"], ["to learn", "apprendre", "Verbes"],
    ["to understand", "comprendre", "Verbes"], ["to buy", "acheter", "Verbes"], ["to pay", "payer", "Verbes"],
    ["to try", "essayer", "Verbes"], ["to taste", "goûter", "Verbes"], ["to choose", "choisir", "Verbes"], ["to finish", "finir|terminer", "Verbes"],
    ["to wait (for)", "attendre", "Verbes"], ["to look for", "chercher", "Verbes"], ["to find", "trouver", "Verbes"],
    ["to lose", "perdre", "Verbes"], ["to ask", "demander", "Verbes"], ["to answer", "répondre", "Verbes"], ["to call (phone)", "appeler|téléphoner", "Verbes"],
    ["to stay", "rester", "Verbes"], ["to leave", "partir", "Verbes"], ["to arrive", "arriver", "Verbes"], ["to fall", "tomber", "Verbes"],
    ["to move house", "déménager", "Verbes"], ["to remember", "se souvenir", "Verbes"], ["to happen", "se passer", "Verbes"], ["to dream", "rêver", "Verbes"],
    // Mots utiles
    ["but", "mais", "Mots utiles"], ["because", "parce que|car", "Mots utiles"], ["so / therefore", "donc|alors", "Mots utiles"],
    ["also", "aussi", "Mots utiles"], ["maybe", "peut-être", "Mots utiles"], ["despite", "malgré", "Mots utiles"],
    ["moreover / what's more", "en plus|de plus", "Mots utiles"], ["before", "avant", "Mots utiles"], ["after", "après", "Mots utiles"],
    ["first (of all)", "d'abord", "Mots utiles"], ["then", "ensuite|puis", "Mots utiles"], ["finally", "finalement|enfin", "Mots utiles"],
    ["suddenly", "soudain|tout à coup", "Mots utiles"], ["instead of", "au lieu de|à la place de", "Mots utiles"], ["a lot (of)", "beaucoup|beaucoup de", "Mots utiles"],
    ["a little", "un peu", "Mots utiles"], ["too (much)", "trop", "Mots utiles"], ["together", "ensemble", "Mots utiles"],
    ["slowly", "lentement", "Mots utiles"], ["quickly", "vite|rapidement", "Mots utiles"], ["better (adverb)", "mieux", "Mots utiles"],
    ["better (adjective)", "meilleur", "Mots utiles"], ["worse", "pire", "Mots utiles"], ["everybody", "tout le monde", "Mots utiles"]
  ];
  var THEMES = ["Nourriture", "Ville", "Maison", "Météo", "Calendrier", "Personnes", "Sentiments", "Loisirs", "Verbes", "Mots utiles"];
  var THEME_LABEL = { "Nourriture": "Nourriture et courses", "Ville": "Ville et transports", "Maison": "Maison et routine", "Météo": "Temps et météo", "Calendrier": "Jours, mois, moments", "Personnes": "Personnes et famille", "Sentiments": "Sentiments et santé", "Loisirs": "Loisirs", "Verbes": "Verbes utiles", "Mots utiles": "Mots utiles et connecteurs" };
  var ART = /^(le |la |les |l'|un |une |des )/;

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function solution(w) { var s = w[1].split('|')[0]; return w[3] ? s + ' (' + w[3] + '.)' : s; }

  // Accept nouns without their article (shown as a reminder), but if an article is typed it must be the right one.
  function check(U, given, w) {
    var g = U.norm(given), hasArt = ART.test(g), best = 'ko', note = '';
    w[1].split('|').forEach(function (alt) {
      var target = hasArt ? alt : alt.replace(ART, '');
      var r = U.grade(given, target);
      if (r === 'ok' || (r === 'acc' && best === 'ko')) { best = r; note = (!hasArt && ART.test(alt) && r === 'ok') ? 'With the article: ' + solution(w) : ''; }
    });
    return { r: best, note: note };
  }

  function mount(root, U) {
    var el = U.el;
    var prefs = (U.store.games && U.store.games.vocab) || { theme: 'all', count: '20' };
    function history() { U.store.games = U.store.games || {}; return U.store.games.vocabHistory || (U.store.games.vocabHistory = []); }
    function themeName(t) { return t === 'all' ? 'Tous les thèmes' : t === 'review' ? 'Revoir mes erreurs' : THEME_LABEL[t] || t; }
    function pct(h) { return h.answered ? Math.round(100 * h.score / h.answered) : 0; }
    function renderHistory() {
      var H = history();
      var wrap = el('div', 'g-hist');
      wrap.appendChild(el('h2', null, 'Historique'));
      if (!H.length) { wrap.appendChild(el('p', 'small', 'No games yet. Your rounds will appear here with the date, the score and the words you missed.')); return wrap; }
      var avg = Math.round(H.reduce(function (a, h) { return a + pct(h); }, 0) / H.length);
      var bestH = H.reduce(function (a, h) { return pct(h) > pct(a) ? h : a; }, H[0]);
      var words = H.reduce(function (a, h) { return a + h.answered; }, 0);
      wrap.appendChild(el('div', 'g-stats',
        '<div><b>' + H.length + '</b><span>parties</span></div>' +
        '<div><b>' + words + '</b><span>cartes jouées</span></div>' +
        '<div><b>' + avg + ' %</b><span>moyenne</span></div>' +
        '<div><b>' + pct(bestH) + ' %</b><span>meilleure partie</span></div>'));
      var tw = el('div', 'tw');
      var tb = el('table', 'g-table');
      tb.innerHTML = '<tr><th>Date</th><th>Thème</th><th>Score</th><th></th><th>À revoir</th></tr>';
      H.slice().reverse().forEach(function (h) {
        var d = new Date(h.date);
        var ds = d.toLocaleDateString('fr-BE', { day: 'numeric', month: 'short' }) + ' · ' + d.toLocaleTimeString('fr-BE', { hour: '2-digit', minute: '2-digit' });
        var p = pct(h), cls = p >= 80 ? 'good' : p >= 50 ? 'mid' : 'bad';
        var miss = h.missed.length ? '<details><summary>' + h.missed.length + ' mot' + (h.missed.length > 1 ? 's' : '') + '</summary>' + h.missed.map(function (m) { return '<div>' + m[0] + ' → <b>' + m[1] + '</b></div>'; }).join('') + '</details>' : '<span class="small">—</span>';
        var tr = el('tr', null, '<td class="nowrap">' + ds + '</td><td>' + themeName(h.theme) + (h.stopped ? ' <span class="small">(arrêté)</span>' : '') + '</td><td class="nowrap">' + h.score + ' / ' + h.answered + '</td><td><span class="pill ' + cls + '">' + p + ' %</span></td><td>' + miss + '</td>');
        tb.appendChild(tr);
      });
      tw.appendChild(tb); wrap.appendChild(tw);
      var clr = el('button', 'btn', 'Effacer l’historique'); clr.type = 'button';
      var armed = false;
      clr.onclick = function () {
        if (!armed) { armed = true; clr.textContent = 'Cliquer encore pour confirmer'; return; }
        U.store.games.vocabHistory = []; U.save(); setup();
      };
      var a = el('div', 'actions'); a.appendChild(clr); wrap.appendChild(a);
      return wrap;
    }
    function setup() {
      root.innerHTML = '';
      var box = el('div', 'g-setup');
      var th = el('label', null, 'Thème');
      var sel = el('select'); sel.id = 'vocabTheme';
      sel.appendChild(new Option('Tous les thèmes (' + WORDS.length + ' mots)', 'all'));
      THEMES.forEach(function (t) { var n = WORDS.filter(function (w) { return w[2] === t; }).length; sel.appendChild(new Option(THEME_LABEL[t] + ' (' + n + ')', t)); });
      sel.value = prefs.theme; th.appendChild(sel);
      var ct = el('label', null, 'Nombre de cartes');
      var cnt = el('select'); cnt.id = 'vocabCount';
      [['10', '10'], ['20', '20'], ['40', '40'], ['all', 'Toutes']].forEach(function (o) { cnt.appendChild(new Option(o[1], o[0])); });
      cnt.value = prefs.count; ct.appendChild(cnt);
      var go = el('button', 'btn main', 'Commencer'); go.type = 'button';
      box.appendChild(th); box.appendChild(ct); box.appendChild(go);
      root.appendChild(box);
      root.appendChild(el('p', 'small', 'For nouns you can leave out the article, but the solution always shows it, so learn the gender too. Accent mistakes show in orange with the right spelling, but they count as correct.'));
      root.appendChild(renderHistory());
      go.onclick = function () {
        prefs = { theme: sel.value, count: cnt.value };
        U.store.games = U.store.games || {}; U.store.games.vocab = prefs; U.save();
        var pool = WORDS.filter(function (w) { return prefs.theme === 'all' || w[2] === prefs.theme; });
        pool = shuffle(pool);
        if (prefs.count !== 'all') pool = pool.slice(0, +prefs.count);
        play(pool, prefs.theme);
      };
    }

    function play(deck, theme) {
      var i = 0, score = 0, answered = 0, missed = [], state = 'ask';
      root.innerHTML = '';
      var bar = el('div', 'g-bar'); var pos = el('span'); var pts = el('span');
      bar.appendChild(pos); bar.appendChild(pts);
      var prog = el('div', 'g-prog', '<i></i>');
      var card = el('div', 'g-card');
      var cat = el('span', 'g-cat'); var word = el('div', 'g-word'); var hint = el('div', 'g-hint');
      var inp = el('input'); inp.type = 'text'; inp.id = 'vocabAnswer'; inp.autocomplete = 'off'; inp.spellcheck = false;
      inp.setAttribute('autocapitalize', 'off'); inp.setAttribute('aria-label', 'Your answer in French'); inp.placeholder = 'en français…';
      inp.classList.add('g');
      var res = el('div', 'g-res');
      var act = el('div', 'actions');
      var chk = el('button', 'btn main', 'Vérifier'); chk.type = 'button';
      var sol = el('button', 'btn', 'Voir la solution'); sol.type = 'button';
      var nxt = el('button', 'btn main', 'Suivant →'); nxt.type = 'button';
      var quit = el('button', 'btn', 'Arrêter'); quit.type = 'button';
      act.appendChild(chk); act.appendChild(sol); act.appendChild(nxt); act.appendChild(quit);
      [cat, word, hint, inp, res, act].forEach(function (n) { card.appendChild(n); });
      root.appendChild(bar); root.appendChild(prog); root.appendChild(card);

      function show() {
        var w = deck[i]; state = 'ask';
        pos.textContent = 'Carte ' + (i + 1) + ' / ' + deck.length;
        pts.textContent = score + ' correcte' + (score > 1 ? 's' : '');
        prog.firstChild.style.width = (100 * i / deck.length) + '%';
        cat.textContent = THEME_LABEL[w[2]];
        word.textContent = w[0];
        hint.textContent = '';
        inp.value = ''; inp.className = 'g'; inp.disabled = false;
        res.className = 'g-res'; res.textContent = '';
        chk.hidden = false; sol.hidden = false; nxt.hidden = true;
        inp.focus();
      }
      function finishCard() { answered++; state = 'done'; inp.disabled = true; chk.hidden = true; sol.hidden = true; nxt.hidden = false; nxt.focus(); }
      chk.onclick = function () {
        if (state !== 'ask' || !inp.value.trim()) { inp.focus(); return; }
        var w = deck[i], c = check(U, inp.value, w);
        inp.className = 'g ' + c.r;
        if (c.r === 'ok') { score++; res.className = 'g-res ok'; res.textContent = 'Bravo !'; hint.textContent = c.note; }
        else if (c.r === 'acc') { score++; res.className = 'g-res acc'; res.textContent = 'Correct, attention à l’accent : ' + solution(w); }
        else {
          missed.push(w);
          res.className = 'g-res ' + c.r;
          res.textContent = (c.r === 'acc' ? 'Attention aux accents : ' : 'Non : ') + solution(w);
        }
        pts.textContent = score + ' correcte' + (score > 1 ? 's' : '');
        finishCard();
      };
      sol.onclick = function () {
        if (state !== 'ask') return;
        var w = deck[i]; missed.push(w);
        res.className = 'g-res sol'; res.textContent = solution(w);
        var alts = w[1].split('|');
        if (alts.length > 1) hint.textContent = 'Also accepted: ' + alts.slice(1).join(', ');
        finishCard();
      };
      nxt.onclick = function () { i++; if (i < deck.length) show(); else end(); };
      quit.onclick = function () { end(); };
      inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') { e.preventDefault(); e.stopPropagation(); chk.onclick(); } });
      card.addEventListener('keydown', function (e) { if (e.key === 'Enter' && state === 'done' && e.target !== nxt) { e.preventDefault(); nxt.onclick(); } });

      function end() {
        var done = answered;
        if (done) {
          var H = history();
          H.push({ date: new Date().toISOString(), theme: theme, score: score, answered: done, deck: deck.length, stopped: done < deck.length,
                   missed: missed.map(function (w) { return [w[0], solution(w)]; }) });
          if (H.length > 200) H.splice(0, H.length - 200);
          U.save();
        }
        root.innerHTML = '';
        var e = el('div', 'g-card g-end');
        e.appendChild(el('div', 'g-cat', 'Résultat'));
        e.appendChild(el('div', 'big', score + ' / ' + done));
        e.appendChild(el('p', 'small', done ? (score === done ? 'Parfait !' : score / done >= 0.8 ? 'Très bien !' : score / done >= 0.5 ? 'Pas mal, continue !' : 'Courage, on recommence !') : 'No cards answered.'));
        if (missed.length) {
          e.appendChild(el('p', 'small', '<b>To review</b>'));
          var ul = el('ul', 'g-miss');
          missed.forEach(function (w) { ul.appendChild(el('li', null, '<span>' + w[0] + '</span><span>' + solution(w) + '</span>')); });
          e.appendChild(ul);
        }
        var a = el('div', 'actions');
        var again = el('button', 'btn main', 'Rejouer (nouveau mélange)'); again.type = 'button';
        var redo = el('button', 'btn', 'Revoir mes erreurs'); redo.type = 'button';
        var change = el('button', 'btn', 'Changer de thème · historique'); change.type = 'button';
        a.appendChild(again); if (missed.length) a.appendChild(redo); a.appendChild(change);
        e.appendChild(a);
        root.appendChild(e);
        again.onclick = function () {
          var pool = WORDS.filter(function (w) { return prefs.theme === 'all' || w[2] === prefs.theme; });
          pool = shuffle(pool); if (prefs.count !== 'all') pool = pool.slice(0, +prefs.count);
          play(pool, prefs.theme);
        };
        redo.onclick = function () { play(shuffle(missed), 'review'); };
        change.onclick = setup;
      }
      show();
    }
    setup();
  }

  window.GAMES = window.GAMES || [];
  window.GAMES.push({
    id: "jeu-vocab", short: "Vocabulaire EN → FR",
    title: "Vocabulaire : de l'anglais au français",
    lead: "An English word appears. Write it in French. Choose a theme and the number of cards; the deck is shuffled every time you play.",
    mount: mount
  });
})();
