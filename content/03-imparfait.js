window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: "imparfait", num: 3, group: "Grammaire · les temps", short: "Imparfait",
  title: "L'imparfait",
  lead: "The past tense for describing: the setting, the weather, feelings, and what you used to do.",
  theory: `
<h2>1. Formation</h2>
<div class="rule"><b>Règle</b>Take the <b>nous</b> form of the present, remove <b>-ons</b>, then add:
<b>-ais, -ais, -ait, -ions, -iez, -aient</b>.</div>
<div class="tw"><table>
<tr><th>Infinitif</th><th>nous (présent)</th><th>Radical</th><th>Imparfait</th></tr>
<tr><td>parler</td><td>nous parlons</td><td>parl-</td><td class="fr">je parlais</td></tr>
<tr><td>finir</td><td>nous finissons</td><td>finiss-</td><td class="fr">je finissais</td></tr>
<tr><td>avoir</td><td>nous avons</td><td>av-</td><td class="fr">j'avais</td></tr>
<tr><td>faire</td><td>nous faisons</td><td>fais-</td><td class="fr">je faisais</td></tr>
<tr><td>prendre</td><td>nous prenons</td><td>pren-</td><td class="fr">je prenais</td></tr>
<tr><td>boire</td><td>nous buvons</td><td>buv-</td><td class="fr">je buvais</td></tr>
<tr><td>voir</td><td>nous voyons</td><td>voy-</td><td class="fr">je voyais</td></tr>
<tr><td>aller</td><td>nous allons</td><td>all-</td><td class="fr">j'allais</td></tr>
<tr><td>vouloir</td><td>nous voulons</td><td>voul-</td><td class="fr">je voulais</td></tr>
<tr><td>pouvoir</td><td>nous pouvons</td><td>pouv-</td><td class="fr">je pouvais</td></tr>
<tr><td>venir</td><td>nous venons</td><td>ven-</td><td class="fr">je venais</td></tr>
<tr><td>connaître</td><td>nous connaissons</td><td>connaiss-</td><td class="fr">je connaissais</td></tr>
</table></div>
<div class="cards">
<div class="card"><h4>parler</h4>je parlais<br>tu parlais<br>il parlait<br>nous parlions<br>vous parliez<br>ils parlaient</div>
<div class="card"><h4>être (exception)</h4>j'<mark>ét</mark>ais<br>tu étais<br>il était<br>nous étions<br>vous étiez<br>ils étaient</div>
<div class="card"><h4>se réveiller</h4>je me réveillais<br>tu te réveillais<br>il se réveillait<br>nous nous réveillions<br>vous vous réveilliez<br>ils se réveillaient</div>
</div>
<div class="trap"><b>Pièges d'orthographe</b>
<ul><li><span class="fr">manger → je mangeais, ils mangeaient</span> (but <span class="fr">nous mangions</span>)</li>
<li><span class="fr">commencer → je commençais, ils commençaient</span> (but <span class="fr">nous commencions</span>)</li>
<li><span class="fr">étudier → nous étudiions, vous étudiiez</span> (two i's!)</li>
<li>Impersonal: <span class="fr">il pleuvait, il fallait, il y avait, c'était, il faisait beau</span></li></ul></div>
<p>The endings -ais, -ais, -ait, -aient all sound the same (« è »).</p>

<h2>2. Quand utiliser l'imparfait ?</h2>
<div class="rule"><b>1. La description (le décor)</b>The setting, people, weather, feelings, physical states, age, time.
<ul class="ex"><li class="fr">Il était très sympa, drôle.</li><li class="fr">Il y avait beaucoup de monde dans le bar.</li><li class="fr">J'étais fatigué. Il pleuvait.</li><li class="fr">Je pense qu'il avait 5 ans.</li></ul></div>
<div class="rule"><b>2. Les habitudes (habits)</b>What you did regularly, what you used to do.
<ul class="ex"><li class="fr">Quand j'étais petit, je voyageais en Espagne. <span class="gl">(every summer)</span></li><li class="fr">Chaque fois, ils me demandaient quel type de lait je bois.</li><li class="fr">Chaque matin, je me réveillais vers huit heures.</li></ul></div>
<div class="rule"><b>3. L'action en cours (was doing…)</b>An action in progress, often interrupted by a passé composé (see topic 04).
<ul class="ex"><li class="fr">Je dormais quand la sonnette a sonné.</li><li class="fr">J'étais dans ma chambre quand les voisins ont frappé à la porte.</li></ul></div>
<p>Signal words for the imparfait: <span class="fr">quand j'étais petit(e), avant, autrefois, à cette époque, d'habitude, chaque jour / chaque fois, tous les jours / tous les soirs, souvent, toujours, le lundi (= every Monday), en général</span>.</p>
<div class="class"><b>Vu en cours</b><span class="fr">être → j'étais fatigué · avoir → il y avait du monde · vouloir → mon ami voulait parler de son ex · pouvoir → je ne pouvais pas bien entendre parce qu'il y avait du bruit.</span></div>
`,
  sets: [
    {
      title: "Du présent (nous) à l'imparfait", instr: "Écrivez la forme à l'imparfait.",
      items: [
        { q: "parler → je …", a: "je parlais|parlais" },
        { q: "finir → nous …", a: "nous finissions|finissions" },
        { q: "faire → il …", a: "il faisait|faisait" },
        { q: "boire → ils …", a: "ils buvaient|buvaient" },
        { q: "être → vous …", a: "vous étiez|étiez" },
        { q: "avoir → tu …", a: "tu avais|avais" },
        { q: "prendre → elles …", a: "elles prenaient|prenaient" },
        { q: "manger → je …", a: "je mangeais|mangeais" },
        { q: "manger → nous …", a: "nous mangions|mangions" },
        { q: "commencer → il …", a: "il commençait|commençait" },
        { q: "étudier → nous …", a: "nous étudiions|étudiions" },
        { q: "voir → on …", a: "on voyait|voyait" },
        { q: "aller → j' …", a: "j'allais|allais" },
        { q: "venir → ils …", a: "ils venaient|venaient" },
        { q: "pouvoir → je …", a: "je pouvais|pouvais" },
        { q: "connaître → elle …", a: "elle connaissait|connaissait" },
        { q: "pleuvoir → il …", a: "il pleuvait|pleuvait" },
        { q: "se lever → nous …", a: "nous nous levions|nous levions" }
      ]
    },
    {
      title: "Conjuguez à l'imparfait", instr: "Description, feelings, habits.",
      items: [
        "Il {était} (être) très sympa et drôle.",
        "Il y {avait} (avoir) beaucoup de monde dans le bar.",
        "Mon ami {voulait} (vouloir) parler de son ex.",
        "Je ne {pouvais} (pouvoir) pas bien entendre.",
        "Il {pleuvait} (pleuvoir) quand je suis sorti.",
        "Quand nous {étions} (être) petits, nous {jouions} (jouer) dans le jardin.",
        "Avant, je {buvais} (boire) beaucoup de café.",
        "Le week-end, mes parents {faisaient} (faire) les courses au marché.",
        "Tu {habitais} (habiter) où quand tu {avais} (avoir) dix ans ?",
        "La femme {vendait} (vendre) des châtaignes.",
        "Je pense qu'il {avait} (avoir) 5 ans.",
        "Son enfant {jouait} (jouer) au policier.",
        "Vous {preniez} (prendre) le bus tous les jours ?",
        "Il {faisait} (faire) froid et il y {avait} (avoir) du vent.",
        "Nous {mangions} (manger) toujours à la cantine.",
        "Elle {s'appelait} (s'appeler) Claire.",
        "Je {connaissais} (connaître) tous mes voisins.",
        "Ils {venaient} (venir) de tous les pays."
      ]
    },
    {
      title: "Texte du cours : quand j'étais étudiant à Lyon", instr: "This is your class exercise. Try it without looking at your notes.", noShuffle: true,
      items: [
        "Quand j'{étais} (être) étudiant à Lyon, la vie {était} (être) très agréable.",
        "Chaque matin, je {me réveillais} (se réveiller) vers huit heures et je {prenais} (prendre) mon petit-déjeuner dans une boulangerie près de chez moi.",
        "Le boulanger {connaissait} (connaître) mon prénom et il m'{offrait} (offrir) souvent un croissant.",
        "Après le petit-déjeuner, j'{allais} (aller) à l'université à pied.",
        "Il {faisait} (faire) souvent froid en hiver, mais j'{adorais} (adorer) cette promenade.",
        "Les arbres {perdaient} (perdre) leurs feuilles et les feuilles {volaient} (voler) dans le vent.",
        "À la fac, j'{avais} (avoir) beaucoup de cours.",
        "Mon professeur {parlait} (parler) très lentement et nous {prenions} (prendre) beaucoup de notes.",
        "Mes amis {venaient} (venir) de tous les pays.",
        "On {mangeait} (manger) ensemble à la cantine et on {discutait} (discuter) de nos projets.",
        "Le soir, on {buvait} (boire) une bière et je {rentrais} (rentrer) dans ma chambre de résidence.",
        "Je {téléphonais} (téléphoner) à ma famille et je {préparais} (préparer) le dîner."
      ]
    },
    {
      title: "Avant et maintenant", instr: "Transformez au passé : « Avant, … » + imparfait. Write the whole sentence.",
      items: [
        { q: "Maintenant, j'habite à Bruxelles. (Avant / à Bologne)", a: "Avant, j'habitais à Bologne." },
        { q: "Maintenant, je prends le tram. (Avant / le vélo)", a: "Avant, je prenais le vélo." },
        { q: "Maintenant, nous parlons français. (Avant / anglais)", a: "Avant, nous parlions anglais." },
        { q: "Maintenant, il fait du sport. (Avant / ne … pas)", a: "Avant, il ne faisait pas de sport." },
        { q: "Maintenant, je me lève à 7 h. (Avant / à 10 h)", a: "Avant, je me levais à 10 h.|Avant, je me levais à 10 heures.|Avant, je me levais à dix heures." },
        { q: "Maintenant, tu es calme. (Avant / stressé)", a: "Avant, tu étais stressé." },
        { q: "Maintenant, ils boivent du thé. (Avant / du café)", a: "Avant, ils buvaient du café." },
        { q: "Maintenant, vous allez à la salle de sport. (Avant / au parc)", a: "Avant, vous alliez au parc." }
      ]
    },
    {
      title: "Quand j'étais petit(e)…", instr: "Choisissez la bonne forme.",
      items: [
        { q: "Quand j'___ petit, j'habitais à la campagne.", o: ["étais", "ai été", "été"], a: 0 },
        { q: "Tous les étés, nous ___ à la mer.", o: ["sommes allés", "allions", "allons"], a: 1, e: "Habit (tous les étés) → imparfait." },
        { q: "Ma grand-mère ___ des gâteaux délicieux.", o: ["faisait", "faisais", "fesait"], a: 0 },
        { q: "Mes frères et moi, nous ___ beaucoup.", o: ["jouions", "jouiions", "jouaient"], a: 0 },
        { q: "Vous ___ quel âge ?", o: ["aviez", "avez eu", "aviiez"], a: 0 },
        { q: "Mes parents ___ tôt le matin.", o: ["travaillaient", "travaillait", "travaillent"], a: 0 },
        { q: "Il ___ souvent en hiver.", o: ["neigeait", "neigait", "a neigé"], a: 0 },
        { q: "Nous ___ l'école à huit heures.", o: ["commencions", "commençions", "commençaient"], a: 0, e: "nous commencions: no ç before i." },
        { q: "Je ne ___ pas les légumes.", o: ["aimais", "aimait", "aimé"], a: 0 },
        { q: "Tu ___ du lait au petit-déjeuner ?", o: ["buvais", "boivais", "bois"], a: 0 }
      ]
    },
    {
      type: "write", title: "Votre enfance",
      prompt: "<p>Décrivez votre vie quand vous aviez 10 ans : où vous habitiez, votre école, vos amis, vos activités, ce que vous mangiez, ce que vous aimiez. (Imparfait only!)</p>",
      min: 60,
      check: ["All verbs are in the imparfait", "I used être (j'étais) and avoir (j'avais) correctly", "I used habit words: chaque, tous les, souvent, le samedi", "Nous forms end in -ions, ils forms in -aient", "I used connectors (et, mais, parce que, alors)"],
      model: "<p>Quand j'avais dix ans, j'habitais dans une petite ville près de Buenos Aires avec mes parents et ma sœur. Mon école était à côté de la maison, alors j'y allais à pied. J'avais beaucoup d'amis et après l'école, nous jouions au football dans la rue. Le samedi, mon père faisait un barbecue et toute la famille venait manger chez nous. J'adorais la viande, mais je détestais les légumes ! Le soir, je regardais la télé avec ma sœur et je me couchais tôt. C'était une vie simple et heureuse.</p>"
    }
  ]
});
