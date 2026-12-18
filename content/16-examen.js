window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: "examen", num: 16, group: "Examen", short: "Examen blanc", timer: 120,
  title: "Examen blanc",
  lead: "A complete mock exam in exam conditions: listening, reading, grammar and writing. No notes, no dictionary, timer on. Listen to each document at most twice.",
  theory: `
<h2>Déroulement</h2>
<div class="tw"><table>
<tr><th>Partie</th><th>Contenu</th><th>Temps conseillé</th></tr>
<tr><td>1. Compréhension orale</td><td>3 documents (message, annonce, dialogue). 2 listens max each.</td><td>25 min</td></tr>
<tr><td>2. Compréhension écrite</td><td>2 documents</td><td>30 min</td></tr>
<tr><td>3. Grammaire et vocabulaire</td><td>30 questions mixing all the topics</td><td>20 min</td></tr>
<tr><td>4. Production écrite</td><td>2 texts of 60–80 words</td><td>45 min</td></tr>
</table></div>

<h2>Le jour J : conseils</h2>
<ul>
<li>Read <b>all the instructions</b> before starting. Underline what is asked (number of words, register, points to cover).</li>
<li>Listening: read the questions during the pause <b>before</b> the recording.</li>
<li>Reading: answer the easy questions first, then come back.</li>
<li>Writing: make a quick plan (2 min), write, then <b>keep 5 minutes</b> to reread with the checklist: verb endings, agreement, accents, articles.</li>
<li>Never leave a question blank in a multiple-choice exercise.</li>
<li>Count your words roughly: one line of handwriting is about 10 words.</li>
</ul>
<div class="tip"><b>After the mock exam</b>Note every mistake. Go back to the matching topic and redo its exercises. Then redo this exam on day 14.</div>
`,
  sets: [
    {
      type: "listen", title: "Partie 1 · Document A : message d'un ami", instr: "Vous écoutez un message vocal. (2 écoutes maximum)",
      script: [["Paolo", "Salut, c'est Paolo ! Écoute, je t'appelle parce que le match de foot de dimanche est annulé, le terrain est fermé à cause de la pluie. Du coup, je propose d'aller voir le match du Barça au bar irlandais, place du Luxembourg. Le match commence à vingt et une heures, mais il faut arriver vers vingt heures trente parce qu'il y a toujours beaucoup de monde. Hugo vient aussi. Envoie-moi un message si tu es d'accord. Ciao !"]],
      items: [
        { q: "Pourquoi le match de dimanche est annulé ?", o: ["Il y a une grève.", "Le terrain est fermé à cause de la pluie.", "Il n'y a pas assez de joueurs."], a: 1 },
        { q: "Paolo propose…", o: ["de jouer samedi", "de regarder un match dans un bar", "d'aller au stade"], a: 1 },
        "Le match commence à {21h|21 h|21:00|21 heures}.",
        { q: "Pourquoi faut-il arriver en avance ?", o: ["Il y a beaucoup de monde.", "Il faut réserver.", "Le bar ferme tôt."], a: 0 },
        { q: "Comment répondre à Paolo ?", o: ["Le rappeler.", "Lui envoyer un message.", "Aller chez lui."], a: 1 }
      ]
    },
    {
      type: "listen", title: "Partie 1 · Document B : annonce à l'aéroport", instr: "Vous êtes à l'aéroport de Zaventem.",
      script: [["Annonce", "Mesdames et messieurs, les passagers du vol SN trois cent cinquante-cinq à destination de Barcelone sont priés de se présenter à la porte B vingt-deux. L'embarquement commencera à dix heures quarante. Nous rappelons que chaque passager peut prendre un seul bagage à main de huit kilos maximum. Les liquides doivent être dans un sac transparent. Merci de préparer votre carte d'embarquement et votre pièce d'identité."]],
      items: [
        { q: "Le vol va à…", o: ["Bologne", "Barcelone", "Belfast"], a: 1 },
        "Les passagers doivent aller à la porte B{22|vingt-deux}.",
        "L'embarquement commence à {10h40|10 h 40|10:40}.",
        "Le bagage à main peut peser {8|huit} kilos maximum.",
        { q: "Qu'est-ce qu'il faut préparer ?", o: ["le passeport et le billet de train", "la carte d'embarquement et une pièce d'identité", "un sac transparent et de l'argent"], a: 1 }
      ]
    },
    {
      type: "listen", title: "Partie 1 · Document C : au guichet STIB", instr: "Écoutez le dialogue au guichet des transports.",
      script: [["Employée", "Bonjour, je peux vous aider ?"], ["Étudiante", "Bonjour. Je voudrais faire ma carte de transport, s'il vous plaît. Je suis étudiante."], ["Employée", "Très bien. Vous avez moins de vingt-cinq ans ?"], ["Étudiante", "Oui, j'ai vingt-deux ans."], ["Employée", "Alors l'abonnement annuel coûte douze euros. Il me faut votre carte d'identité et une photo."], ["Étudiante", "J'ai ma carte d'identité, mais j'ai oublié la photo !"], ["Employée", "Ce n'est pas grave, on peut prendre la photo ici. Voilà. Votre carte est prête. Vous pouvez la recharger sur internet ou dans les machines des stations de métro."], ["Étudiante", "Merci beaucoup ! Vous parlez anglais ?"], ["Employée", "Un peu… mais votre français est très bien !"]],
      items: [
        { q: "L'étudiante veut…", o: ["acheter un ticket", "faire sa carte de transport", "recharger sa carte"], a: 1 },
        "Elle a {22|vingt-deux} ans.",
        "L'abonnement annuel coûte {12|douze|12 €} euros.",
        { q: "Qu'est-ce qu'elle a oublié ?", o: ["sa carte d'identité", "une photo", "son argent"], a: 1 },
        { q: "Où peut-on recharger la carte ?", o: ["seulement au guichet", "sur internet ou dans les machines du métro", "dans les trams"], a: 1 }
      ]
    },
    {
      type: "read", title: "Partie 2 · Document A : un e-mail de votre colocataire",
      doc: "<p class='meta'>De : Pierre · Objet : Organisation de l'appartement</p><p>Salut !</p><p>Je t'écris parce que je pars chez mes parents à Lyon demain matin et je reviens seulement le 3 janvier. Voici quelques petites choses à faire pendant mon absence :</p><p>– Le lundi soir, il faut sortir les poubelles (les sacs blancs) devant la porte, parce qu'ils passent le mardi matin. Les sacs bleus (plastique), c'est seulement un mardi sur deux.</p><p>– Est-ce que tu peux arroser mes plantes deux fois par semaine ? Elles sont dans ma chambre, la clé est sous le tapis.</p><p>– Le propriétaire va passer le 22 décembre à 10 h pour réparer la machine à laver. Si tu n'es pas là, ce n'est pas grave, il a une clé.</p><p>– J'ai laissé 20 € sur la table de la cuisine pour acheter du papier toilette et du liquide vaisselle.</p><p>Merci beaucoup et joyeux Noël !<br>Pierre</p>",
      items: [
        { q: "Pierre part…", o: ["en vacances à la mer", "chez ses parents", "pour son travail"], a: 1 },
        "Il revient le {3|trois} janvier.",
        { q: "Quand faut-il sortir les sacs blancs ?", o: ["le lundi soir", "le mardi matin", "un mardi sur deux"], a: 0 },
        { q: "Où est la clé de la chambre de Pierre ?", o: ["sur la table", "sous le tapis", "chez le propriétaire"], a: 1 },
        { q: "Pourquoi le propriétaire vient le 22 décembre ?", o: ["pour réparer la machine à laver", "pour chercher le loyer", "pour arroser les plantes"], a: 0 },
        { q: "Si vous n'êtes pas là le 22, le propriétaire ne peut pas entrer.", o: ["Vrai", "Faux"], a: 1 },
        { q: "L'argent sur la table sert à acheter…", o: ["des plantes", "du papier toilette et du liquide vaisselle", "un cadeau de Noël"], a: 1 }
      ]
    },
    {
      type: "read", title: "Partie 2 · Document B : un programme",
      doc: "<p class='meta'>Maison des Cultures de Saint-Gilles · Programme de décembre</p><p><b>Atelier de cuisine du monde</b> — Mercredi 9 décembre, 18 h. Cette fois : la cuisine indienne avec Priya. 12 €, inscription obligatoire (places limitées à 15 personnes).</p><p><b>Table de conversation français-néerlandais</b> — Tous les jeudis, 19 h – 21 h. Gratuit, sans inscription. Tous niveaux.</p><p><b>Concert de jazz</b> — Samedi 12 décembre, 20 h 30. Prix : 10 €, 6 € pour les étudiants. Boissons au bar.</p><p><b>Exposition « Bruxelles, ville de BD »</b> — Du 1er au 31 décembre, du mardi au dimanche, 10 h – 18 h. Entrée libre.</p><p>Inscriptions : à l'accueil ou par e-mail à info@mdc-stgilles.be</p>",
      items: [
        { q: "Vous voulez pratiquer le néerlandais gratuitement. Vous allez…", o: ["à l'atelier de cuisine", "à la table de conversation", "au concert"], a: 1 },
        { q: "Pour l'atelier de cuisine, il faut s'inscrire.", o: ["Vrai", "Faux"], a: 0 },
        "L'atelier de cuisine coûte {12|12 €|douze} euros.",
        "Pour un étudiant, le concert coûte {6|6 €|six} euros.",
        { q: "On peut voir l'exposition le lundi.", o: ["Vrai", "Faux"], a: 1 },
        { q: "L'exposition est…", o: ["payante", "gratuite", "réservée aux étudiants"], a: 1, e: "entrée libre = free admission." },
        { q: "Combien de personnes maximum à l'atelier ?", o: ["10", "12", "15"], a: 2 }
      ]
    },
    {
      title: "Partie 3 · Grammaire et vocabulaire", instr: "Complétez. (Tous les thèmes du cahier.)",
      items: [
        "Nous {buvons} (boire) un café tous les matins.",
        "Vous {faites} (faire) quoi ce soir ?",
        "Je {me lève} (se lever) à sept heures en semaine.",
        "Hier, nous {sommes allés} (aller) au cinéma. (un groupe d'hommes)",
        "Elle {a pris} (prendre) le tram ce matin.",
        "Quand j'{étais} (être) petit, j'{habitais} (habiter) à Rome.",
        "Je {dormais} (dormir) quand le téléphone {a sonné} (sonner).",
        "Demain, je {vais visiter} (visiter, futur proche) le musée.",
        "L'année prochaine, nous {irons} (aller, futur simple) au Japon.",
        "Tu vois Paul ? — Oui, je {le} vois.",
        "Tu téléphones à tes parents ? — Oui, je {leur} téléphone.",
        "Je vais au cinéma avec Marie. → avec {elle}.",
        "C'est le livre {que} j'ai acheté.",
        "J'ai un ami {qui} parle cinq langues.",
        "Je bois {de l'} eau et je mange {du} pain.",
        "Je n'ai pas {de} voiture.",
        "J'habite {en} Belgique, mais je viens {du} Brésil.",
        "Je vais à l'université {à} pied ou {en} tram.",
        "J'habite à Bruxelles {depuis} trois mois.",
        "{Quelle} heure est-il ?",
        "Ma sœur parle {mieux} que moi.",
        "Ce restaurant est {meilleur} que l'autre.",
        "Je travaille toute la {journée}.",
        "Il pleuvait, {alors} nous sommes restés à la maison.",
        "{Malgré} le froid, on est sortis."
      ]
    },
    {
      type: "write", title: "Partie 4 · Tâche 1 (expérience)",
      prompt: "<p><b>Sujet :</b> Vous avez assisté à une fête ou un événement (anniversaire, concert, match, festival) le mois dernier. Vous racontez cette soirée à un ami dans un e-mail : où, avec qui, ce qui s'est passé, et ce que vous avez pensé. <i>(60 à 80 mots)</i></p>",
      min: 60,
      check: ["Greeting and closing (friend)", "Imparfait for the scene + passé composé for events", "At least 4 connectors", "An opinion", "60–80 words"],
      model: "<p>Salut Marta !<br>Le mois dernier, je suis allé à un concert de Stromae au Palais 12 avec ma colocataire. Il y avait beaucoup de monde et l'ambiance était incroyable. D'abord, nous avons bu une bière, ensuite le concert a commencé à 21 heures. Tout le monde chantait et dansait ! Pendant la dernière chanson, Stromae est descendu dans le public. Nous sommes rentrés très tard en taxi parce qu'il n'y avait plus de métro. C'était une soirée inoubliable !<br>Bises,<br>Alex</p>"
    },
    {
      type: "write", title: "Partie 4 · Tâche 2 (message)",
      prompt: "<p><b>Sujet :</b> Vous avez lu le programme de la Maison des Cultures (Partie 2, document B). Écrivez un e-mail à l'accueil pour vous inscrire à l'atelier de cuisine indienne. Présentez-vous, demandez s'il reste des places, ce qu'il faut apporter, et comment payer. <i>(60 à 80 mots)</i></p>",
      min: 60,
      check: ["Formal register (Madame, Monsieur / vous / Cordialement)", "I introduced myself", "All 3 questions: places left? what to bring? how to pay?", "Questions with est-ce que or inversion", "60–80 words"],
      model: "<p>Madame, Monsieur,<br>Je m'appelle Alex, je suis étudiant étranger et j'habite à Saint-Gilles depuis septembre. J'ai lu votre programme de décembre et je voudrais m'inscrire à l'atelier de cuisine indienne du mercredi 9 décembre. Est-ce qu'il reste des places ? Faut-il apporter quelque chose, par exemple un tablier ou une boîte ? Enfin, comment est-ce que je peux payer : sur place ou par virement ?<br>Je vous remercie d'avance pour votre réponse.<br>Cordialement,<br>Alex</p>"
    }
  ]
});
