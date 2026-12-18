window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: "imp-pc", num: 4, group: "Grammaire · les temps", short: "Imparfait ou passé composé ?",
  title: "Imparfait ou passé composé ?",
  lead: "Telling a story in the past is the most common A2 writing task. You need both tenses together: the imparfait sets the scene, the passé composé moves the story forward.",
  theory: `
<h2>1. Le principe : le décor et les événements</h2>
<p>Think of a film. The <b>imparfait</b> is the background (scenery, weather, what people were doing). The <b>passé composé</b> is the action: what happens, one event after another.</p>
<div class="tw"><table>
<tr><th>Imparfait</th><th>Passé composé</th></tr>
<tr><td>description, setting: <span class="fr">il faisait beau, il y avait du monde</span></td><td>a precise event: <span class="fr">un gorille est sorti de sa cage</span></td></tr>
<tr><td>feelings, states: <span class="fr">j'étais stressé, il était rapide</span></td><td>a change, a reaction: <span class="fr">il est devenu rouge de colère</span></td></tr>
<tr><td>habits, repetition: <span class="fr">chaque fois, ils me demandaient…</span></td><td>one time only: <span class="fr">cette fois, je leur ai répondu en français</span></td></tr>
<tr><td>action in progress (was doing): <span class="fr">je dormais…</span></td><td>action that interrupts: <span class="fr">…quand la sonnette a sonné</span></td></tr>
<tr><td>no clear start or end</td><td>limited duration: <span class="fr">pendant deux heures, de 18 h à 20 h, trois jours</span></td></tr>
</table></div>

<h2>2. L'action interrompue</h2>
<div class="rule"><b>Structure</b><b>imparfait</b> (in progress) + <b>quand</b> + <b>passé composé</b> (the interruption)
<ul class="ex">
<li class="fr">Je <mark>terminais</mark> les courses quand j'<mark>ai vu</mark> qu'il pleuvait.</li>
<li class="fr">J'<mark>allais</mark> au centre-ville à vélo quand il <mark>a commencé</mark> à pleuvoir.</li>
<li class="fr">Ils <mark>sont arrivés</mark> quand je <mark>cuisinais</mark>.</li>
<li class="fr">Je <mark>faisais</mark> la fête quand l'alarme incendie <mark>a sonné</mark>.</li>
<li class="fr">Dimanche dernier, je <mark>courais</mark> dans le parc quand je <mark>suis tombé</mark>.</li>
</ul></div>

<h2>3. Same sentence, different meaning</h2>
<ul class="ex">
<li><span class="fr">Quand j'étais petit, j'<b>ai voyagé</b> en Espagne.</span> <span class="gl">One trip, once.</span></li>
<li><span class="fr">Quand j'étais petit, je <b>voyageais</b> en Espagne.</span> <span class="gl">A habit: every year, regularly.</span></li>
<li><span class="fr">Hier soir, j'<b>ai bu</b> une bière, j'<b>ai vu</b> un ami, on <b>a discuté</b> et on <b>est rentrés</b>.</span> <span class="gl">A sequence of events: first this, then that.</span></li>
<li><span class="fr">Hier soir, je <b>buvais</b> une bière avec un ami et on <b>discutait</b>…</span> <span class="gl">The scene, the background. The listener waits for something to happen.</span></li>
</ul>

<h2>4. Signal words</h2>
<div class="tw"><table>
<tr><th>→ Imparfait</th><th>→ Passé composé</th></tr>
<tr><td class="fr">d'habitude, souvent, toujours, chaque jour, tous les jours, le lundi, quand j'étais petit, avant, autrefois, à cette époque, pendant que</td><td class="fr">hier, un jour, soudain, tout à coup, à ce moment-là, d'abord, ensuite, puis, enfin, une fois, samedi dernier, pendant deux heures</td></tr>
</table></div>
<div class="tip"><b>Astuce</b><span class="fr">C'était</span> (imparfait) is used to give an opinion on a past experience: <span class="fr">C'était une journée inoubliable. · C'était super !</span> <span class="fr">Ça a été</span> also exists but c'était is safer.</div>

<h2>5. Model story (structure)</h2>
<div class="class"><b>Vu en cours : « Une bataille d'époque »</b>
<span class="fr">Dimanche dernier, nous <b>sommes allés</b> au zoo de Bruxelles. Inès <b>est venue</b> avec nous et elle nous <i>expliquait</i> tout sur les pandas quand un gorille <b>est sorti</b> de sa cage. Il <i>était</i> très rapide et il l'<b>a prise</b>. Alors, nous l'<b>avons attaqué</b>… C'<i>était</i> une journée inoubliable.</span><br>
<span class="gl">Bold = passé composé (events). Italics = imparfait (background, in progress, description).</span></div>
`,
  sets: [
    {
      title: "Choisissez le bon temps", instr: "Imparfait or passé composé?",
      items: [
        { q: "Je ___ quand la sonnette a sonné.", o: ["dormais", "ai dormi"], a: 0, e: "Action in progress, interrupted." },
        { q: "Il ___ quand je suis allé au centre-ville.", o: ["pleuvait", "a plu"], a: 0, e: "Background." },
        { q: "Soudain, un gorille ___ de sa cage.", o: ["sortait", "est sorti"], a: 1, e: "soudain → sudden event." },
        { q: "Quand j'étais petit, je ___ au foot tous les samedis.", o: ["jouais", "ai joué"], a: 0, e: "Habit." },
        { q: "Hier, j'___ un éléphant !", o: ["voyais", "ai vu"], a: 1 },
        { q: "Le serveur ___ un costume ridicule.", o: ["portait", "a porté"], a: 0, e: "Description." },
        { q: "J'___ à la bibliothèque de 18 h à 20 h.", o: ["étais", "ai été"], a: 1, e: "Limited duration (de … à …) → passé composé." },
        { q: "Il y ___ beaucoup de monde dans le bar.", o: ["avait", "a eu"], a: 0 },
        { q: "Ils sont arrivés quand je ___.", o: ["cuisinais", "ai cuisiné"], a: 0 },
        { q: "Ma copine a rigolé ___ deux heures.", o: ["pendant", "depuis"], a: 0, e: "pendant + duration with passé composé." },
        { q: "Ce jour-là, il ___ très beau.", o: ["faisait", "a fait"], a: 0 },
        { q: "D'abord, nous ___ un café, ensuite nous sommes partis.", o: ["prenions", "avons pris"], a: 1, e: "Sequence (d'abord, ensuite)." },
        { q: "Chaque fois, ils me ___ quel type de lait je bois.", o: ["demandaient", "ont demandé"], a: 0 },
        { q: "J'___ fatigué, alors je me suis couché.", o: ["étais", "ai été"], a: 0, e: "State/feeling → imparfait; reaction → passé composé." },
        { q: "Il ___ frustré parce que je ne comprenais pas.", o: ["devenait", "est devenu"], a: 1, e: "A change → passé composé." },
        { q: "Je ___ seulement goûter une châtaigne, mais elle s'en fichait.", o: ["voulais", "ai voulu"], a: 0, e: "A wish/state in the background → imparfait." }
      ]
    },
    {
      title: "Phrases avec « quand »", instr: "Conjuguez : one verb in the imparfait, one in the passé composé.",
      items: [
        "J'{étais} (être) dans ma chambre quand les voisins {ont frappé} (frapper) à la porte.",
        "Je {mangeais} (manger) quand ma mère {est revenue} (revenir) à la maison.",
        "Nous {regardions} (regarder) le match quand l'électricité {a coupé} (couper).",
        "Elle {prenait} (prendre) sa douche quand le téléphone {a sonné} (sonner).",
        "Quand je {suis arrivé} (arriver), mes amis {buvaient} (boire) déjà une bière.",
        "Tu {faisais} (faire) quoi quand je t'{ai appelé} (appeler) ?",
        "Il {courait} (courir) dans le parc quand il {est tombé} (tomber).",
        "Nous {attendions} (attendre) le tram quand nous {avons vu} (voir) notre professeur.",
        "Quand le film {a commencé} (commencer), tout le monde {parlait} (parler) encore.",
        "Je {parlais} (parler) avec Paolo quand nous {sommes entrés} (entrer) en classe."
      ]
    },
    {
      title: "Texte du cours : un dîner inoubliable", instr: "Your class exercise. Some blanks accept both tenses, and the correction shows the most natural one.", noShuffle: true,
      items: [
        "Samedi dernier, {j'ai décidé} (je / décider) d'inviter ma nouvelle copine dans un restaurant italien.",
        "{J'étais} (je / être) très stressé parce que je {voulais} (vouloir) que tout soit parfait.",
        "Quand {je suis arrivé} (je / arriver) au restaurant, le serveur {portait} (porter) un costume ridicule, un pantalon jaune et une veste violette !",
        "Il {avait} (avoir) l'air très sérieux, comme si c'était normal.",
        "Ma copine {est entrée} (entrer) et elle {a regardé} (regarder) le serveur avec de grands yeux.",
        "Elle {essayait|a essayé} (essayer) de ne pas rire, mais elle {n'arrivait pas|n'est pas arrivée} (ne pas arriver) à se contrôler.",
        "Pendant le dîner, le serveur {a apporté} (apporter) la mauvaise commande.",
        "Il {a dit} (dire) avec un grand sourire : « Vous {avez commandé} (commander) un chat ? »",
        "(C'était un plat qui {s'appelait} (s'appeler) « chat » !)",
        "Ma copine {a pensé|pensait} (penser) qu'on lui {servait} (servir) un vrai animal.",
        "Elle {a crié} (crier) et tout le monde dans le restaurant {s'est retourné} (se retourner) pour regarder.",
        "À ce moment-là, le serveur {a glissé} (glisser) sur une serviette et il {est tombé} (tomber) par terre avec le plateau.",
        "Toute la nourriture {a atterri} (atterrir) sur mes chaussures !",
        "Ma copine {a rigolé} (rigoler) pendant deux heures.",
        "On {est sortis|est sorti} (sortir) du restaurant sans manger, mais on {a mangé} (manger) une pizza sur un banc. C'était une soirée mémorable !"
      ]
    },
    {
      title: "Texte du cours : la mitraillette volante", instr: "Complétez l'histoire.", noShuffle: true,
      items: [
        "La semaine dernière, après une journée très longue, on {est allés|est allé} (aller) au Jeff's Fries pour manger des mitraillettes.",
        "On {a commandé} (commander) en premier et le vendeur {a répondu} (répondre) en français.",
        "Après, quand Pablo {a commandé} (commander), le vendeur {a changé} (changer) en anglais.",
        "À ce moment-là, Pablo {est resté} (rester) tranquille, pas de souci.",
        "Mais on {voyait} (voir) qu'il {devenait|est devenu} (devenir) rouge de colère.",
        "Donc, quand il {est allé} (aller) prendre sa nourriture, il lui {a lancé} (lancer) la mitraillette",
        "et il {a crié} (crier) : « Je parle très bien français ! »"
      ]
    },
    {
      title: "Texte : la bataille au zoo", instr: "Complétez l'histoire du cours.", noShuffle: true,
      items: [
        "Dimanche dernier, nous {sommes allés} (aller) au zoo ensemble.",
        "Inès, notre amie, {est venue} (venir) avec nous.",
        "Elle nous {expliquait} (expliquer) tout sur les pandas quand un gorille {est sorti} (sortir) de sa cage.",
        "Il {était} (être) très rapide et il l'{a prise} (prendre).",
        "Il ne {voulait} (vouloir) pas la laisser libre.",
        "Alors, nous l'{avons attaqué} (attaquer) tous les quatre.",
        "Hugo lui {prenait} (prendre) le bras droit quand Jordi lui {a donné} (donner) un coup de poing.",
        "Finalement, Paolo {a pris} (prendre) Inès dans ses bras.",
        "C'{était} (être) une journée inoubliable !"
      ]
    },
    {
      title: "Habitude ou événement unique ?", instr: "Choisissez selon le marqueur de temps.",
      items: [
        { q: "L'été dernier, nous ___ en Grèce.", o: ["allions", "sommes allés"], a: 1 },
        { q: "Chaque été, nous ___ en Grèce.", o: ["allions", "sommes allés"], a: 0 },
        { q: "Un jour, j'___ mon portefeuille dans le métro.", o: ["oubliais", "ai oublié"], a: 1 },
        { q: "D'habitude, je ___ mon portefeuille dans mon sac.", o: ["mettais", "ai mis"], a: 0 },
        { q: "Ce matin, j'___ le bus 71.", o: ["prenais", "ai pris"], a: 1 },
        { q: "Avant, je ___ toujours le bus 71.", o: ["prenais", "ai pris"], a: 0 },
        { q: "Le samedi, mon père ___ des crêpes.", o: ["faisait", "a fait"], a: 0 },
        { q: "Samedi, mon père ___ des crêpes.", o: ["faisait", "a fait"], a: 1, e: "« Samedi » without le = one specific Saturday." },
        { q: "Pendant trois ans, j'___ à Madrid.", o: ["habitais", "ai habité"], a: 1, e: "Limited, finished duration." },
        { q: "À cette époque, j'___ à Madrid et je travaillais dans un bar.", o: ["habitais", "ai habité"], a: 0 }
      ]
    },
    {
      type: "write", title: "Racontez une histoire",
      prompt: "<p><b>Sujet DELF style :</b> Vous avez vécu une situation amusante ou bizarre en parlant français à Bruxelles (au supermarché, dans le tram, au restaurant…). Racontez ce qui s'est passé : le décor (imparfait), les événements (passé composé) et ce que vous avez pensé à la fin.</p>",
      min: 70,
      check: ["The background is in the imparfait (il faisait, il y avait, j'étais)", "The events are in the passé composé (je suis entré, il a dit)", "I used at least one « quand » sentence (imparfait + quand + passé composé)", "I used story connectors: d'abord, ensuite, tout à coup, à ce moment-là, finalement", "I finished with an opinion: c'était…"],
      model: "<p>Samedi dernier, j'étais au supermarché près de chez moi. Il y avait beaucoup de monde et j'étais pressé. Je cherchais du lait d'avoine, mais je ne le trouvais pas. Alors, j'ai demandé à un vendeur en français : « Excusez-moi, où est le lait d'avoine ? » Il m'a regardé et il a répondu très vite. Je n'ai rien compris ! Je lui ai demandé de parler plus lentement. À ce moment-là, une vieille dame est arrivée et elle m'a montré le rayon avec un grand sourire. Finalement, j'ai trouvé mon lait et j'ai remercié la dame. C'était un peu stressant, mais très drôle !</p>"
    }
  ]
});
