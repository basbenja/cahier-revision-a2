window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: "comp-ecrite", num: 14, group: "Compréhension", short: "Compréhension écrite",
  title: "Compréhension écrite",
  lead: "Short real-life documents (emails, ads, notices, articles) followed by questions, like the reading part of DELF A2. Read the questions first, then look for the information.",
  theory: `
<h2>1. La méthode</h2>
<ol>
<li><b>Look at the document type</b> before reading: an email? an ad? an article? The format tells you what kind of information to expect (dates, prices, opening hours…).</li>
<li><b>Read the questions first.</b> Underline the key words: <span class="fr">quand, où, combien, pourquoi, qui</span>.</li>
<li><b>Scan</b> the text for those words or their synonyms. You don't need to understand every word.</li>
<li><b>Vrai / Faux</b>: the text often uses a <b>synonym</b> or a <b>negation</b> to trick you. <span class="fr">« Le musée est fermé le lundi »</span> = <span class="fr">« On ne peut pas visiter le musée le lundi »</span> → Vrai.</li>
<li><b>Short answers</b>: copy the exact information (number, time, name). Don't write whole sentences.</li>
</ol>

<h2>2. Vocabulaire des documents</h2>
<div class="tw"><table>
<tr><th>Mot</th><th>Sens</th></tr>
<tr><td class="fr">les horaires (m.)</td><td>opening hours, timetable</td></tr>
<tr><td class="fr">ouvert / fermé · fermeture</td><td>open / closed · closing</td></tr>
<tr><td class="fr">le tarif, le prix, gratuit, payant, une réduction</td><td>price, free, not free, discount</td></tr>
<tr><td class="fr">s'inscrire, l'inscription (f.)</td><td>sign up, registration</td></tr>
<tr><td class="fr">réserver, une réservation, complet</td><td>book, booking, fully booked</td></tr>
<tr><td class="fr">annulé, reporté</td><td>cancelled, postponed</td></tr>
<tr><td class="fr">le lieu, l'adresse (f.), le rendez-vous</td><td>place, address, meeting</td></tr>
<tr><td class="fr">obligatoire / facultatif</td><td>compulsory / optional</td></tr>
<tr><td class="fr">les jours fériés</td><td>public holidays</td></tr>
<tr><td class="fr">à partir de · jusqu'à</td><td>from · until</td></tr>
<tr><td class="fr">interdit de… / il est interdit de…</td><td>forbidden to…</td></tr>
<tr><td class="fr">un(e) colocataire, une annonce, un appartement meublé</td><td>flatmate, ad, furnished flat</td></tr>
</table></div>
`,
  sets: [
    {
      type: "read", title: "Document 1 · Un e-mail d'une amie",
      doc: "<p class='meta'>De : julie.martin@mail.be · Objet : Ce week-end ?</p><p>Salut !</p><p>Comment ça va ? Moi, je suis enfin en vacances ! Mes examens sont finis depuis mardi et je suis très contente parce que j'ai eu de bonnes notes.</p><p>Ce samedi, je vais à Gand avec mon frère Lucas. On va visiter le château des Comtes le matin et faire un tour en bateau sur les canaux l'après-midi. Tu veux venir avec nous ? On part de la gare Centrale à 9 h 15 et on rentre vers 19 h. Le billet de train coûte 9,80 € avec la carte jeune.</p><p>Si tu ne peux pas samedi, on peut se voir dimanche pour un brunch chez moi. Je fais des crêpes !</p><p>Réponds-moi avant jeudi soir, parce que je dois acheter les billets.</p><p>Bisous,<br>Julie</p>",
      items: [
        { q: "Pourquoi Julie est contente ?", o: ["Elle part en vacances au soleil.", "Elle a réussi ses examens.", "Son frère vient la voir."], a: 1 },
        { q: "Depuis quand Julie est en vacances ?", o: ["depuis samedi", "depuis mardi", "depuis jeudi"], a: 1 },
        { q: "Qu'est-ce qu'ils vont faire le matin ?", o: ["un tour en bateau", "visiter un château", "un brunch"], a: 1 },
        "À quelle heure part le train ? {9h15|9 h 15|9:15|à 9h15|à 9 h 15}",
        "Combien coûte le billet ? {9,80|9,80 €|9,80€|9.80}",
        { q: "Dimanche, Julie propose…", o: ["d'aller au restaurant", "de manger chez elle", "d'aller à Gand"], a: 1 },
        { q: "Vrai ou faux ? Il faut répondre à Julie avant jeudi soir.", o: ["Vrai", "Faux"], a: 0 },
        { q: "Pourquoi faut-il répondre vite ?", o: ["Elle doit acheter les billets.", "Elle doit préparer les crêpes.", "Son frère veut savoir."], a: 0 }
      ]
    },
    {
      type: "read", title: "Document 2 · Une salle de sport",
      doc: "<p class='meta'>Annonce</p><p><b>FITCITY IXELLES — Ouverture le 1er décembre !</b></p><p>Rue du Trône 112 · Tram 81, arrêt « Trône »</p><p><b>Horaires :</b> du lundi au vendredi de 6 h 30 à 22 h · le samedi de 8 h à 20 h · fermé le dimanche et les jours fériés</p><p><b>Tarifs :</b> abonnement mensuel 35 € · étudiants (avec carte) : 25 € · séance unique : 8 €</p><p><b>Cours collectifs</b> (yoga, zumba, boxe) : gratuits pour les abonnés, réservation obligatoire sur l'application.</p><p>🎁 <b>Offre de lancement :</b> le premier mois à −50 % pour toute inscription avant le 15 décembre !</p><p>Douches et vestiaires disponibles. Pensez à apporter votre cadenas et une serviette.</p>",
      items: [
        { q: "La salle de sport est ouverte le dimanche.", o: ["Vrai", "Faux"], a: 1 },
        "Le samedi, la salle ferme à {20h|20 h|20:00|20 heures}.",
        "Pour un étudiant, l'abonnement mensuel coûte {25|25 €|25€} euros.",
        { q: "Les cours de yoga…", o: ["coûtent 8 €", "sont gratuits pour les abonnés", "ne demandent pas de réservation"], a: 1 },
        { q: "Comment réserver un cours ?", o: ["par téléphone", "à l'accueil", "sur l'application"], a: 2 },
        { q: "Si je m'inscris le 10 décembre en tant qu'étudiant, je paie le premier mois…", o: ["12,50 €", "25 €", "17,50 €"], a: 0, e: "25 € − 50 % = 12,50 €." },
        { q: "Qu'est-ce qu'il faut apporter ?", o: ["une photo d'identité", "un cadenas et une serviette", "un certificat médical"], a: 1 },
        { q: "Quel transport pour y aller ?", o: ["le métro 2", "le tram 81", "le bus 71"], a: 1 }
      ]
    },
    {
      type: "read", title: "Document 3 · Un message de l'université",
      doc: "<p class='meta'>Message à tous les étudiants du cours de français A2 (groupe 3)</p><p>Chers étudiants,</p><p>Le cours du mardi 8 décembre est <b>annulé</b> car votre professeure est malade. Il sera <b>remplacé</b> par un cours le jeudi 10 décembre, de 14 h à 16 h, dans la salle 33 (bâtiment B, 2e étage), et non dans la salle habituelle.</p><p>N'oubliez pas : l'examen final aura lieu le <b>vendredi 18 décembre à 9 h</b>. Il dure 2 heures et comprend une compréhension orale, une compréhension écrite et une production écrite. Le dictionnaire n'est pas autorisé. Arrivez 15 minutes avant le début avec votre carte d'étudiant.</p><p>Bonne révision !<br>Le secrétariat</p>",
      items: [
        { q: "Pourquoi le cours du 8 décembre est annulé ?", o: ["C'est un jour férié.", "La professeure est malade.", "La salle n'est pas disponible."], a: 1 },
        "Le cours de remplacement est le jeudi {10} décembre.",
        "Il a lieu dans la salle {33}.",
        { q: "La salle 33 est…", o: ["au rez-de-chaussée du bâtiment A", "au 2e étage du bâtiment B", "la salle habituelle"], a: 1 },
        { q: "L'examen comprend une production orale.", o: ["Vrai", "Faux"], a: 1 },
        { q: "On peut utiliser un dictionnaire pendant l'examen.", o: ["Vrai", "Faux"], a: 1 },
        "Il faut arriver à {8h45|8 h 45|8:45} pour l'examen.",
        { q: "Qu'est-ce qu'il faut apporter ?", o: ["un dictionnaire", "la carte d'étudiant", "un ordinateur"], a: 1 }
      ]
    },
    {
      type: "read", title: "Document 4 · Un article",
      doc: "<p class='meta'>Bruxelles Actu · Culture</p><p><b>Les Plaisirs d'Hiver reviennent au centre-ville</b></p><p>Comme chaque année, le marché de Noël de Bruxelles ouvre ses portes du 27 novembre au 4 janvier. Plus de 200 chalets en bois vous attendent entre la Bourse, la place Sainte-Catherine et le Marché aux Poissons.</p><p>Les visiteurs peuvent acheter des cadeaux, boire du vin chaud et goûter des spécialités belges comme les gaufres, les croustillons ou les escargots. Sur la place Sainte-Catherine, il y a une grande roue de 55 mètres et une patinoire.</p><p>Nouveauté cette année : un spectacle de lumières est projeté sur la Grand-Place tous les soirs, toutes les 30 minutes, de 17 h à 22 h. L'entrée au marché est gratuite, mais la grande roue coûte 10 € par adulte.</p><p>Attention : le 25 décembre et le 1er janvier, le marché ouvre seulement à 15 h. Les organisateurs conseillent de venir en transports en commun, car il est très difficile de se garer dans le centre.</p>",
      items: [
        { q: "Le marché de Noël dure…", o: ["un mois environ", "deux semaines", "tout l'hiver"], a: 0 },
        "Il y a plus de {200} chalets.",
        { q: "Qu'est-ce qu'on peut trouver place Sainte-Catherine ?", o: ["un spectacle de lumières", "une grande roue et une patinoire", "le marché aux poissons"], a: 1 },
        { q: "Le spectacle de lumières est une nouveauté.", o: ["Vrai", "Faux"], a: 0 },
        { q: "Où est le spectacle de lumières ?", o: ["sur la Grand-Place", "à la Bourse", "place Sainte-Catherine"], a: 0 },
        { q: "L'entrée au marché est payante.", o: ["Vrai", "Faux"], a: 1 },
        "Le 25 décembre, le marché ouvre à {15h|15 h|15:00|15 heures}.",
        { q: "Pourquoi conseille-t-on les transports en commun ?", o: ["Ils sont gratuits.", "C'est difficile de se garer.", "Il y a des grèves."], a: 1 }
      ]
    },
    {
      type: "read", title: "Document 5 · Petites annonces",
      doc: "<p class='meta'>Tableau d'annonces de la résidence</p><p><b>A.</b> Étudiant italien cherche partenaire pour échange de langue : je t'aide en italien, tu m'aides en français. Une heure par semaine, dans un café. — Marco, 0470 12 34 56</p><p><b>B.</b> À vendre : vélo de ville, très bon état, 80 €. Idéal pour aller à l'université. — Sophie, chambre 214</p><p><b>C.</b> Chambre libre dans colocation à Etterbeek à partir du 1er janvier. 450 €/mois, charges comprises. Non-fumeur. — coloc.etterbeek@mail.be</p><p><b>D.</b> Cours de cuisine belge le mercredi soir ! Apprenez à préparer les carbonnades et les gaufres. 15 € par cours, ingrédients compris. — Chef Paul, 0485 98 76 54</p><p><b>E.</b> Club de course à pied : on court ensemble au bois de la Cambre le samedi à 10 h. Gratuit, tous niveaux. — runbxl@mail.be</p>",
      items: [
        { q: "Sara veut pratiquer son français en parlant avec quelqu'un.", o: ["A", "B", "C", "D", "E"], a: 0 },
        { q: "Hugo veut faire du sport gratuitement le week-end.", o: ["A", "B", "C", "D", "E"], a: 4 },
        { q: "Lucas cherche un logement pour janvier.", o: ["A", "B", "C", "D", "E"], a: 2 },
        { q: "Clara en a marre du tram et veut un moyen de transport.", o: ["A", "B", "C", "D", "E"], a: 1 },
        { q: "Paolo veut apprendre à faire des plats belges.", o: ["A", "B", "C", "D", "E"], a: 3 },
        { q: "Annonce C : le prix comprend l'électricité et l'eau.", o: ["Vrai", "Faux"], a: 0, e: "charges comprises = bills included." },
        { q: "Annonce D : il faut acheter les ingrédients en plus.", o: ["Vrai", "Faux"], a: 1 }
      ]
    },
    {
      type: "read", title: "Document 6 · Le règlement de la bibliothèque",
      doc: "<p class='meta'>Bibliothèque communale d'Ixelles · Règlement</p><p>• La bibliothèque est ouverte du mardi au samedi, de 10 h à 18 h (jusqu'à 20 h le jeudi).</p><p>• L'inscription est gratuite pour les habitants de la commune. Pour les autres : 5 € par an. Apportez une pièce d'identité.</p><p>• Vous pouvez emprunter 5 livres et 2 DVD pendant 3 semaines maximum.</p><p>• En cas de retard, vous payez 0,20 € par jour et par document.</p><p>• Il est interdit de manger et de téléphoner dans les salles de lecture. Les boissons sont autorisées seulement dans une bouteille fermée.</p><p>• Le wifi est gratuit : demandez le code à l'accueil.</p>",
      items: [
        { q: "La bibliothèque est ouverte le lundi.", o: ["Vrai", "Faux"], a: 1 },
        "Le jeudi, elle ferme à {20h|20 h|20:00|20 heures}.",
        { q: "J'habite à Ixelles. L'inscription coûte…", o: ["0 €", "5 € par an", "0,20 €"], a: 0 },
        "On peut emprunter des livres pendant {3|trois} semaines maximum.",
        { q: "Je rends 2 livres avec 5 jours de retard. Je paie…", o: ["1 €", "2 €", "0,40 €"], a: 1, e: "0,20 € × 5 jours × 2 livres = 2 €." },
        { q: "Dans la salle de lecture, on peut…", o: ["manger un sandwich", "boire de l'eau dans une bouteille fermée", "téléphoner doucement"], a: 1 },
        { q: "Pour avoir le wifi, il faut…", o: ["payer 5 €", "demander le code à l'accueil", "apporter une pièce d'identité"], a: 1 }
      ]
    }
  ]
});
