window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: "toniques", num: 7, group: "Grammaire · les mots", short: "Pronoms toniques, qui / que",
  title: "Les pronoms toniques et les relatifs qui / que",
  lead: "After any preposition except à (+ verb like parler à), use moi, toi, lui, elle, nous, vous, eux, elles. And to join two sentences: qui or que.",
  theory: `
<h2>1. Les pronoms toniques</h2>
<div class="tw"><table>
<tr><th>Sujet</th><th>je</th><th>tu</th><th>il</th><th>elle</th><th>nous</th><th>vous</th><th>ils</th><th>elles</th></tr>
<tr><td><b>Tonique</b></td><td>moi</td><td>toi</td><td>lui</td><td>elle</td><td>nous</td><td>vous</td><td><mark>eux</mark></td><td>elles</td></tr>
</table></div>

<h3>Quand les utiliser ?</h3>
<div class="rule"><b>1. Après une préposition</b> (pour, avec, de, chez, sans, sur, en, entre, à côté de, près de, devant, derrière…)
<ul class="ex">
<li class="fr">Je travaille avec mes collègues → Je travaille avec <mark>eux</mark>.</li>
<li class="fr">Je parle de <mark>moi</mark>. · J'ai confiance en <mark>toi</mark>. · Je rêve de <mark>lui</mark> / d'<mark>elle</mark>.</li>
<li class="fr">Je vais chez <mark>nous</mark>. · Je travaille pour <mark>vous</mark>. · Je vais au parc avec <mark>eux</mark> / avec <mark>elles</mark>.</li>
<li class="fr">Il voyage à Bruxelles pour me voir, je discute avec <mark>lui</mark>.</li>
</ul></div>
<div class="rule"><b>2. Pour insister</b> (emphasis) <span class="fr"><mark>Moi</mark>, je préfère le thé. · <mark>Lui</mark>, il ne parle pas anglais.</span></div>
<div class="rule"><b>3. Après c'est / ce sont</b> <span class="fr">C'est <mark>moi</mark> ! · C'est <mark>toi</mark> qui as payé ? · Ce sont <mark>eux</mark>.</span></div>
<div class="rule"><b>4. Réponses courtes et comparaisons</b> <span class="fr">J'adore le chocolat. — <mark>Moi aussi</mark> ! · Je n'aime pas le café. — <mark>Moi non plus</mark>. · Et <mark>toi</mark> ? · Il est plus grand que <mark>moi</mark>.</span></div>

<div class="trap"><b>Piège : lui (COI) ou à lui (tonique) ?</b>
Most verbs + à + person use <b>lui / leur</b> before the verb: <span class="fr">Je lui parle.</span><br>
But a few verbs keep <b>à + tonique</b> after the verb: <span class="fr">penser à, s'intéresser à, faire attention à, être à</span> (to belong to).
<ul class="ex"><li class="fr">Je pense à Marie → Je pense <mark>à elle</mark>. (not « je lui pense »)</li><li class="fr">Ce livre est à moi. = It's mine.</li></ul></div>

<h2>2. Les pronoms relatifs : qui et que</h2>
<p>They join two sentences and avoid repetition.</p>
<div class="tw"><table>
<tr><th></th><th>QUI</th><th>QUE (QU')</th></tr>
<tr><td>Role</td><td>replaces the <b>subject</b> of the 2nd verb</td><td>replaces the <b>object</b> (COD) of the 2nd verb</td></tr>
<tr><td>Followed by</td><td>a <b>verb</b> (or ne + verb)</td><td>a <b>subject</b> + verb</td></tr>
<tr><td>Before a vowel</td><td>never changes: <span class="fr">qui habite</span></td><td>becomes <b>qu'</b>: <span class="fr">qu'il</span>, <span class="fr">qu'elle</span></td></tr>
<tr><td>Exemple</td><td class="fr">Mes élèves ont acheté une belle mitraillette → Ce sont mes élèves <mark>qui</mark> ont acheté une belle mitraillette.</td><td class="fr">J'aime ma famille → Ce sont les personnes <mark>que</mark> j'aime.</td></tr>
</table></div>
<ul class="ex">
<li class="fr">Je parle avec une fille <mark>qui</mark> habite avec moi.</li>
<li class="fr">J'ai fini le livre <mark>que</mark> j'ai reçu la semaine dernière.</li>
<li class="fr">Je regarde un film <mark>qui</mark> s'appelle « Backrooms ».</li>
<li class="fr">Un chat <mark>que</mark> je ne connais pas a été dans mon lit.</li>
<li class="fr">Celui <mark>qui</mark> ne risque pas, ne gagne pas.</li>
</ul>
<div class="tip"><b>Quick test</b>Look at the word right after the gap. A verb → <b>qui</b>. A subject (je, tu, il, Marie, mes amis…) → <b>que</b>.</div>
<div class="rule"><b>Bonus : où</b>For a place or a time: <span class="fr">Le quartier <mark>où</mark> j'habite est calme. · Le jour <mark>où</mark> je suis arrivé, il pleuvait.</span></div>
`,
  sets: [
    {
      title: "Complétez avec un pronom tonique", instr: "moi, toi, lui, elle, nous, vous, eux, elles.",
      items: [
        "Je travaille avec mes collègues → Je travaille avec {eux}.",
        "Je vais au parc avec Sara et Clara → avec {elles}.",
        "Tu viens chez {moi} ce soir ? (je)",
        "Ce cadeau est pour {toi} ! (tu)",
        "Il voyage à Bruxelles pour me voir, je discute avec {lui}.",
        "Je rêve de ma copine → Je rêve d'{elle}.",
        "{Moi}, je préfère le thé. (je)",
        "J'adore la pizza. — {Moi} aussi !",
        "C'est {toi} qui as payé les boissons ? (tu)",
        "Nous rentrons chez {nous}.",
        "Ce sont {eux} qui ont gagné. (ils)",
        "Je pense souvent à mes grands-parents → Je pense souvent à {eux}.",
        "Vous partez sans {nous} ? (nous)",
        "Il est plus grand que {moi}. (je)"
      ]
    },
    {
      title: "Lui (COI) ou à lui / à elle (tonique) ?", instr: "Choisissez.",
      items: [
        { q: "Je téléphone à Paul. → Je ___ téléphone.", o: ["lui", "à lui"], a: 0 },
        { q: "Je pense à Paul. → Je pense ___.", o: ["lui", "à lui"], a: 1 },
        { q: "Je parle à ma sœur. → Je ___ parle.", o: ["lui", "à elle"], a: 0 },
        { q: "Je fais attention à mon petit frère. → Je fais attention ___.", o: ["lui", "à lui"], a: 1 },
        { q: "Je sors avec Inès. → Je sors avec ___.", o: ["lui", "elle"], a: 1 },
        { q: "Je travaille pour mes parents. → Je travaille pour ___.", o: ["leur", "eux"], a: 1 },
        { q: "J'écris à mes parents. → Je ___ écris.", o: ["leur", "eux"], a: 0 },
        { q: "Ce vélo est ___. (= it's mine)", o: ["à moi", "me"], a: 0 }
      ]
    },
    {
      title: "Remplacez par un pronom", instr: "COD, COI or tonique? Write the whole sentence.",
      items: [
        { q: "Je vais au cinéma avec Hugo.", a: "Je vais au cinéma avec lui." },
        { q: "Je vois Hugo.", a: "Je le vois." },
        { q: "Je parle à Hugo.", a: "Je lui parle." },
        { q: "Nous dînons chez nos amis.", a: "Nous dînons chez eux." },
        { q: "J'ai confiance en ma meilleure amie.", a: "J'ai confiance en elle." },
        { q: "Elle parle de ses enfants.", a: "Elle parle d'eux." },
        { q: "Il habite à côté de Clara.", a: "Il habite à côté d'elle." },
        { q: "Je pense à mes amies.", a: "Je pense à elles." }
      ]
    },
    {
      title: "Qui ou que ?", instr: "Choisissez le bon relatif.",
      items: [
        { q: "Je parle avec une fille ___ habite avec moi.", o: ["qui", "que", "qu'"], a: 0 },
        { q: "C'est le livre ___ j'ai reçu.", o: ["qui", "que", "qu'"], a: 1 },
        { q: "Ce sont les personnes ___ j'aime.", o: ["qui", "que", "qu'"], a: 1 },
        { q: "Ce sont mes élèves ___ ont acheté une mitraillette.", o: ["qui", "que", "qu'"], a: 0 },
        { q: "Je regarde un film ___ s'appelle « Backrooms ».", o: ["qui", "que", "qu'"], a: 0 },
        { q: "C'est le restaurant ___ il préfère.", o: ["qui", "que", "qu'"], a: 2, e: "que + il → qu'il." },
        { q: "Un chat ___ je ne connais pas a dormi dans mon lit.", o: ["qui", "que", "qu'"], a: 1 },
        { q: "J'ai un ami ___ parle cinq langues.", o: ["qui", "que", "qu'"], a: 0 },
        { q: "La ville ___ elle visite est très belle.", o: ["qui", "que", "qu'"], a: 2 },
        { q: "Celui ___ ne risque pas, ne gagne pas.", o: ["qui", "que", "qu'"], a: 0, e: "qui + ne + verb." },
        { q: "Le bus ___ je prends est toujours plein.", o: ["qui", "que", "qu'"], a: 1 },
        { q: "Le bus ___ passe devant chez moi est le 71.", o: ["qui", "que", "qu'"], a: 0 },
        { q: "La femme ___ vendait des châtaignes ne parlait pas anglais.", o: ["qui", "que", "qu'"], a: 0 },
        { q: "Le quartier ___ j'habite est calme.", o: ["qui", "que", "où"], a: 2, e: "Place → où." }
      ]
    },
    {
      title: "Reliez les phrases", instr: "Join the two sentences with qui or que. Write the whole sentence.",
      items: [
        { q: "J'ai un cousin. Il habite à Toulouse.", a: "J'ai un cousin qui habite à Toulouse." },
        { q: "C'est un film. J'adore ce film.", a: "C'est un film que j'adore." },
        { q: "Je connais une boulangerie. Elle vend des sacs Too Good To Go.", a: "Je connais une boulangerie qui vend des sacs Too Good To Go." },
        { q: "Voici le livre. Tu m'as offert ce livre.", a: "Voici le livre que tu m'as offert." },
        { q: "J'ai vu une fille. Elle avait des skis dans le métro.", a: "J'ai vu une fille qui avait des skis dans le métro." },
        { q: "Bruxelles est une ville. Elle aime beaucoup cette ville.", a: "Bruxelles est une ville qu'elle aime beaucoup." },
        { q: "Le professeur parle lentement. Il est sympa.", a: "Le professeur qui parle lentement est sympa." },
        { q: "La mitraillette était délicieuse. J'ai mangé la mitraillette.", a: "La mitraillette que j'ai mangée était délicieuse.|La mitraillette que j'ai mangé était délicieuse." }
      ]
    },
    {
      title: "Texte : mon colocataire", instr: "Complétez avec qui, que, qu' ou un pronom tonique.", noShuffle: true,
      items: [
        "J'habite avec un garçon {qui} s'appelle Pierre.",
        "C'est un étudiant {que} j'ai rencontré à l'université.",
        "{Lui}, il est français, et {moi}, je suis argentin.",
        "Le soir, je cuisine pour {lui} et il fait la vaisselle.",
        "Le plat {qu'}il préfère, c'est l'empanada.",
        "Le week-end, ses parents viennent et nous mangeons avec {eux}.",
        "C'est une famille {qui} parle très vite, mais je comprends un peu !"
      ]
    }
  ]
});
