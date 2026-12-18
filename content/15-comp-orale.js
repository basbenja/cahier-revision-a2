window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: "comp-orale", num: 15, group: "Compréhension", short: "Compréhension orale",
  title: "Compréhension orale",
  lead: "Voice messages, announcements and short dialogues, read aloud by your browser's French voice. At the exam you usually hear each document twice, so try to answer after two listens before looking at the transcript.",
  theory: `
<h2>1. La méthode (DELF A2)</h2>
<ol>
<li><b>Before listening</b>: read the questions. They tell you what to listen for (a time, a price, a place, a reason).</li>
<li><b>First listen</b>: get the general idea. Who is speaking? Where? Why? (a message, an announcement, a conversation)</li>
<li><b>Second listen</b>: catch the details: numbers, days, names.</li>
<li>Don't panic at unknown words. Questions focus on <b>key information</b>.</li>
<li>For multiple choice, the wrong options often use words that <b>are</b> in the recording but in a different context. Listen for the whole idea.</li>
</ol>

<h2>2. Les pièges du français oral</h2>
<div class="tw"><table>
<tr><th>Ce que vous entendez</th><th>Ce que c'est</th></tr>
<tr><td class="fr">« J'sais pas »</td><td class="fr">Je ne sais pas (the <b>ne</b> disappears in speech!)</td></tr>
<tr><td class="fr">« Y a du monde »</td><td class="fr">Il y a du monde</td></tr>
<tr><td class="fr">« T'es où ? »</td><td class="fr">Tu es où ?</td></tr>
<tr><td class="fr">« On y va ? »</td><td class="fr">Nous y allons ? (on = nous)</td></tr>
<tr><td class="fr">« Les‿amis » [lézami]</td><td>liaison: the final s is pronounced as z before a vowel</td></tr>
<tr><td class="fr">je parle / ils parlent</td><td>sound the same. Use the subject or context</td></tr>
<tr><td class="fr">j'ai mangé / je mangeais</td><td>[é] vs [è]: passé composé vs imparfait</td></tr>
<tr><td class="fr">deux / douze · six / dix · trois / treize</td><td>listen carefully to numbers!</td></tr>
<tr><td class="fr">soixante-dix / septante</td><td>70: you can hear both in Brussels</td></tr>
</table></div>

<h2>3. Types de documents fréquents</h2>
<ul>
<li><b>Le message vocal / répondeur</b>: who is calling, why, what you have to do, when to call back. <span class="fr">« C'est Solange, je t'appelle pour confirmer le dîner samedi soir… »</span></li>
<li><b>L'annonce</b> (gare, supermarché, aéroport, radio): times, platform numbers, prices, discounts. <span class="fr">« Tout est à moins dix pour cent au rayon poissonnerie. »</span></li>
<li><b>Le dialogue</b> (shop, restaurant, information desk, friends): what they decide, where they meet.</li>
<li><b>La météo / les infos</b> à la radio: the weather, the temperature, an event.</li>
</ul>
<div class="tip"><b>Practise every day</b>Do one document a day at the « normal » speed. Then turn on the transcript and read it out loud. Use the dictées to train your spelling of verb endings.</div>
`,
  sets: [
    {
      type: "listen", title: "Document 1 · Le message de Solange", instr: "Vous écoutez un message sur votre répondeur.",
      script: [["Solange", "Bonjour, c'est Solange. Je t'appelle pour confirmer le dîner samedi soir à la maison. Vous pouvez venir vers vingt heures. Est-ce que vous pouvez apporter deux baguettes ? Ah, et si Marco veut venir aussi, pas de problème ! Rappelle-moi avant vendredi, s'il te plaît. Mon numéro, c'est le zéro quatre soixante-dix-sept, vingt-trois, quarante-cinq, dix-huit. Bisous !"]],
      items: [
        { q: "Le dîner a lieu…", o: ["vendredi soir", "samedi soir", "dimanche midi"], a: 1 },
        { q: "Où a lieu le dîner ?", o: ["au restaurant", "chez Solange", "chez Marco"], a: 1 },
        "On doit arriver vers {20h|20 h|20:00|20 heures|8h|vingt heures}.",
        { q: "Qu'est-ce qu'il faut apporter ?", o: ["du vin", "deux baguettes", "un dessert"], a: 1 },
        { q: "Marco…", o: ["ne peut pas venir", "peut venir aussi", "organise le dîner"], a: 1 },
        { q: "Il faut rappeler Solange…", o: ["avant vendredi", "samedi matin", "ce soir"], a: 0 },
        "Le numéro de Solange : {0477 23 45 18|0477234518|0477/23 45 18}"
      ]
    },
    {
      type: "listen", title: "Document 2 · Au supermarché", instr: "Vous êtes au supermarché et vous entendez cette annonce.",
      script: [["Annonce", "Chers clients, bonjour et bienvenue dans votre magasin Delhaize. Aujourd'hui seulement, tout est à moins dix pour cent au rayon poissonnerie. Au rayon fruits et légumes, pour deux kilos de pommes achetés, le troisième est offert. Nous vous rappelons que le magasin ferme exceptionnellement à dix-huit heures ce soir. Les caisses automatiques se trouvent au fond du magasin, à côté de la boulangerie. Merci et bonnes courses !"]],
      items: [
        { q: "Où y a-t-il une réduction de 10 % ?", o: ["au rayon boulangerie", "au rayon poissonnerie", "sur tout le magasin"], a: 1 },
        { q: "La réduction est valable…", o: ["toute la semaine", "aujourd'hui seulement", "jusqu'à dimanche"], a: 1 },
        { q: "Pour les pommes, l'offre est :", o: ["2 kilos achetés, le 3e gratuit", "−50 % sur le 2e kilo", "1 kilo offert"], a: 0 },
        "Ce soir, le magasin ferme à {18h|18 h|18:00|18 heures}.",
        { q: "Où sont les caisses automatiques ?", o: ["à l'entrée", "au fond, à côté de la boulangerie", "près de la poissonnerie"], a: 1 }
      ]
    },
    {
      type: "listen", title: "Document 3 · À la gare", instr: "Vous êtes à la gare du Midi.",
      script: [["Annonce", "Votre attention, s'il vous plaît. Le train InterCity à destination de Liège-Guillemins, départ prévu à quatorze heures douze, partira avec un retard d'environ vingt minutes. Ce train partira de la voie numéro sept, et non de la voie numéro cinq. Nous vous prions de nous excuser pour ce retard. Pour les voyageurs vers Gand, le train de quatorze heures trente est supprimé. Prenez le train suivant, à quinze heures."]],
      items: [
        { q: "Le train va à…", o: ["Gand", "Liège", "Louvain"], a: 1 },
        "L'heure de départ prévue était {14h12|14 h 12|14:12}.",
        { q: "Le retard est de…", o: ["10 minutes", "12 minutes", "20 minutes"], a: 2 },
        "Le train part de la voie numéro {7|sept}.",
        { q: "Le train de 14 h 30 pour Gand…", o: ["est en retard", "est supprimé", "part de la voie 5"], a: 1 },
        "Les voyageurs pour Gand doivent prendre le train de {15h|15 h|15:00|15 heures}."
      ]
    },
    {
      type: "listen", title: "Document 4 · À la boulangerie", instr: "Écoutez le dialogue.",
      script: [["Boulangère", "Bonjour monsieur, qu'est-ce que je vous sers ?"], ["Client", "Bonjour madame. Je voudrais une baguette et deux croissants, s'il vous plaît."], ["Boulangère", "Désolée, il n'y a plus de croissants. J'ai des pains au chocolat, si vous voulez."], ["Client", "D'accord, alors deux pains au chocolat. Et vous avez des sacs Too Good To Go aujourd'hui ?"], ["Boulangère", "Oui, mais seulement à partir de dix-huit heures. Il faut réserver sur l'application."], ["Client", "Très bien. Ça fait combien ?"], ["Boulangère", "Ça fait quatre euros vingt. Vous payez par carte ?"], ["Client", "Non, en espèces. Voilà cinq euros."], ["Boulangère", "Merci, et voilà quatre-vingts centimes. Bonne journée !"]],
      items: [
        { q: "Qu'est-ce que le client achète finalement ?", o: ["une baguette et deux croissants", "une baguette et deux pains au chocolat", "deux baguettes"], a: 1 },
        { q: "Pourquoi il ne prend pas de croissants ?", o: ["Il n'y en a plus.", "Ils sont trop chers.", "Il n'aime pas ça."], a: 0 },
        "Les sacs Too Good To Go sont disponibles à partir de {18h|18 h|18:00|18 heures}.",
        { q: "Pour avoir un sac, il faut…", o: ["venir tôt le matin", "réserver sur l'application", "téléphoner"], a: 1 },
        "Le client paie {4,20|4,20 €|4.20} euros.",
        { q: "Comment le client paie ?", o: ["par carte", "en espèces", "avec son téléphone"], a: 1 }
      ]
    },
    {
      type: "listen", title: "Document 5 · Deux amis organisent le week-end", instr: "Écoutez la conversation entre Léa et Hugo.",
      script: [["Léa", "Salut Hugo ! Tu fais quoi ce week-end ?"], ["Hugo", "Je sais pas encore. Samedi matin, je joue au foot, mais après je suis libre."], ["Léa", "Ça te dit d'aller au musée Magritte samedi après-midi ? C'est gratuit pour les étudiants le premier mercredi du mois, mais le samedi, c'est huit euros."], ["Hugo", "Huit euros, ça va. Mais je préfère dimanche, parce que samedi soir, je vais à un concert et je vais être fatigué."], ["Léa", "Dimanche, le musée est fermé ? Non, attends… il est ouvert de dix heures à dix-sept heures."], ["Hugo", "Parfait. On se retrouve à quatorze heures devant le musée ?"], ["Léa", "Plutôt à la gare Centrale, c'est plus simple. À quatorze heures, d'accord."], ["Hugo", "Super, à dimanche !"]],
      items: [
        { q: "Samedi matin, Hugo…", o: ["va au musée", "joue au football", "dort"], a: 1 },
        "Le prix du musée le samedi : {8|8 €|huit} euros.",
        { q: "Pourquoi Hugo préfère dimanche ?", o: ["Il travaille samedi.", "Il va à un concert samedi soir.", "Le musée est gratuit dimanche."], a: 1 },
        { q: "Le dimanche, le musée est ouvert…", o: ["de 10 h à 17 h", "de 10 h à 18 h", "Il est fermé."], a: 0 },
        { q: "Où se retrouvent-ils ?", o: ["devant le musée", "à la gare Centrale", "chez Léa"], a: 1 },
        "Ils se retrouvent à {14h|14 h|14:00|14 heures}."
      ]
    },
    {
      type: "listen", title: "Document 6 · La météo à la radio", instr: "Vous écoutez la météo à la radio.",
      script: [["Radio", "Et voici la météo pour ce week-end en Belgique. Samedi, le temps sera nuageux le matin avec du brouillard sur la côte. L'après-midi, il y aura du soleil à Bruxelles, et les températures seront entre cinq et huit degrés. Dimanche, attention : il pleuvra toute la journée et il y aura beaucoup de vent, surtout à Ostende. Il fera plus froid, avec seulement deux degrés le matin. Dans les Ardennes, il neigera peut-être dimanche soir. Prenez vos parapluies !"]],
      items: [
        { q: "Samedi matin, sur la côte, il y a…", o: ["du soleil", "du brouillard", "de la neige"], a: 1 },
        { q: "Samedi après-midi à Bruxelles…", o: ["il pleut", "il fait beau", "il neige"], a: 1 },
        "Samedi, les températures sont entre {5|cinq} et {8|huit} degrés.",
        { q: "Dimanche, il va…", o: ["pleuvoir toute la journée", "faire beau l'après-midi", "neiger à Bruxelles"], a: 0 },
        "Dimanche matin, il fait {2|deux} degrés.",
        { q: "Où va-t-il peut-être neiger ?", o: ["à Ostende", "dans les Ardennes", "à Bruxelles"], a: 1 }
      ]
    },
    {
      type: "listen", title: "Document 7 · Message du cabinet médical", instr: "Vous écoutez un message sur votre téléphone.",
      script: [["Secrétaire", "Bonjour, ici le cabinet du docteur Lambert. Ce message est pour monsieur Alex Martin. Votre rendez-vous de jeudi à dix heures trente est annulé, car le docteur est en formation. Nous vous proposons un nouveau rendez-vous le vendredi onze décembre à seize heures quinze. Si cette heure ne vous convient pas, appelez-nous entre neuf heures et midi au zéro deux, six cent quarante-trois, vingt-deux, dix. N'oubliez pas d'apporter votre carte d'identité. Merci, au revoir."]],
      items: [
        { q: "Qui appelle ?", o: ["le docteur Lambert", "la secrétaire d'un médecin", "la pharmacie"], a: 1 },
        { q: "Pourquoi le rendez-vous est annulé ?", o: ["Le docteur est malade.", "Le docteur est en formation.", "Le cabinet est fermé."], a: 1 },
        "Le nouveau rendez-vous est le vendredi {11|onze} décembre à {16h15|16 h 15|16:15}.",
        { q: "On peut appeler le cabinet…", o: ["l'après-midi", "entre 9 h et midi", "toute la journée"], a: 1 },
        { q: "Il faut apporter…", o: ["sa carte d'identité", "une ordonnance", "de l'argent"], a: 0 }
      ]
    },
    {
      type: "listen", title: "Document 8 · Raconter son week-end", instr: "Écoutez Lucas qui raconte son week-end à Sara. Attention aux temps du passé.",
      script: [["Sara", "Salut Lucas ! Ça va ton pied ?"], ["Lucas", "Ça va mieux, merci. Mais quel week-end ! Samedi, je suis allé à Bruges avec ma copine. Il faisait très beau et il y avait beaucoup de touristes."], ["Sara", "Ah, c'est bien ! Vous avez fait quoi ?"], ["Lucas", "D'abord, on a fait un tour en bateau sur les canaux. Ensuite, on a mangé des gaufres. Et puis, pendant qu'on marchait près du beffroi, un vélo est arrivé très vite et je suis tombé !"], ["Sara", "Oh non ! Tu es allé à l'hôpital ?"], ["Lucas", "Oui, on est allés aux urgences. Heureusement, ce n'était pas grave. On est rentrés à Bruxelles le soir, et dimanche, je suis resté au lit toute la journée."]],
      items: [
        { q: "Avec qui Lucas est allé à Bruges ?", o: ["avec Sara", "avec sa copine", "avec ses parents"], a: 1 },
        { q: "Quel temps faisait-il ?", o: ["Il pleuvait.", "Il faisait beau.", "Il faisait froid."], a: 1 },
        { q: "Qu'est-ce qu'ils ont fait en premier ?", o: ["un tour en bateau", "manger des gaufres", "visiter le beffroi"], a: 0 },
        { q: "Que s'est-il passé ?", o: ["Il est tombé à cause d'un vélo.", "Il a perdu son portefeuille.", "Il s'est perdu dans la ville."], a: 0 },
        { q: "Ils sont allés à l'hôpital.", o: ["Vrai", "Faux"], a: 0 },
        { q: "Dimanche, Lucas…", o: ["est retourné à Bruges", "est resté au lit", "est allé travailler"], a: 1 }
      ]
    },
    {
      type: "dictee", title: "Dictée 1 · Le présent",
      instr: "Écoutez et écrivez le texte. Vous pouvez écouter plusieurs fois. Ponctuation non comptée.",
      text: "Le samedi, je me lève tard. Je prends un café et nous allons au marché avec mes amis. Nous achetons des légumes et du fromage. L'après-midi, ils jouent au football dans le parc."
    },
    {
      type: "dictee", title: "Dictée 2 · Le passé composé",
      instr: "Attention aux accords avec être.",
      text: "Hier, ma sœur est arrivée à Bruxelles. Nous sommes allées au restaurant et nous avons mangé des moules. Ensuite, nous avons visité la Grand-Place. Elle est rentrée à l'hôtel à minuit."
    },
    {
      type: "dictee", title: "Dictée 3 · L'imparfait et le passé composé",
      instr: "Écoutez bien la différence entre é (passé composé) et ais / ait (imparfait).",
      text: "Quand j'étais petit, j'habitais à la campagne. Un jour, il faisait très chaud et nous jouions dans le jardin. Tout à coup, mon frère est tombé dans la piscine. Mon père a couru et il l'a aidé."
    }
  ]
});
