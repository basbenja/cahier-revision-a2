window.TOPICS = window.TOPICS || [];
window.TOPICS.push({
  id: "questions", num: 10, group: "Grammaire · les mots", short: "Poser des questions",
  title: "Poser des questions",
  lead: "Three ways to ask the same question, from casual to formal, plus the question words (où, quand, comment, pourquoi, combien, qui, quel).",
  theory: `
<h2>1. Les trois registres</h2>
<div class="tw"><table>
<tr><th>Registre</th><th>Structure</th><th>Exemple</th></tr>
<tr><td>Familier (spoken)</td><td>intonation ↗ or question word at the end</td><td class="fr">Le spectacle est en français ? · Tu fais quoi aujourd'hui ? · Bruxelles est où ?</td></tr>
<tr><td>Standard (always correct)</td><td><mark>est-ce que</mark> + subject + verb</td><td class="fr">Est-ce que le spectacle est en français ? · Qu'est-ce que tu fais ? · Où est-ce que vous habitez ?</td></tr>
<tr><td>Soutenu (formal, written)</td><td>inversion: verb-subject</td><td class="fr">Le spectacle est-il en français ? · Que fais-tu ? · Où habitez-vous ?</td></tr>
</table></div>
<div class="tip"><b>Inversion + -t-</b>When the verb ends in a vowel and the subject is il / elle / on, add <b>-t-</b>: <span class="fr">Parle-t-il français ? · A-t-elle un frère ? · Va-t-on au cinéma ?</span></div>
<div class="trap"><b>Piège</b>In writing (emails to a teacher, formal letters), use <b>est-ce que</b> or inversion. In a message to a friend, intonation is fine.</div>

<h2>2. Les mots interrogatifs</h2>
<div class="tw"><table>
<tr><th>Mot</th><th>Sens</th><th>Exemples (vus en cours)</th></tr>
<tr><td>où</td><td>where</td><td class="fr">Où est la salle 33 ? · C'est où, Anderlecht ? · D'où tu viens ?</td></tr>
<tr><td>quand</td><td>when</td><td class="fr">Quand est le festival de musique ? · Tu viens quand me voir ?</td></tr>
<tr><td>comment</td><td>how</td><td class="fr">Comment ça va ? · Comment tu t'appelles ? · Comment tu viens ici ?</td></tr>
<tr><td>pourquoi</td><td>why (answer: parce que)</td><td class="fr">Pourquoi c'est si difficile d'apprendre le français ? — Parce que…</td></tr>
<tr><td>combien (de)</td><td>how much / how many</td><td class="fr">Ça coûte combien ? · Combien de temps ? · Depuis combien de temps tu joues au foot ?</td></tr>
<tr><td>qui</td><td>who</td><td class="fr">Qui est le meilleur joueur du monde ? · Avec qui tu sors ?</td></tr>
<tr><td>que / qu'est-ce que / quoi</td><td>what</td><td class="fr">Que fais-tu ? = Qu'est-ce que tu fais ? = Tu fais quoi ?</td></tr>
<tr><td>qu'est-ce qui</td><td>what (subject)</td><td class="fr">Qu'est-ce qui se passe ?</td></tr>
<tr><td>quel / quelle / quels / quelles</td><td>which, what + noun</td><td class="fr">Quelle heure il est ? · Quel temps il fait ? · Quels rêves avez-vous ?</td></tr>
</table></div>
<div class="rule"><b>Quel agrees with the noun</b>
<span class="fr"><mark>quel</mark> âge (m.s.) · <mark>quelle</mark> heure (f.s.) · <mark>quels</mark> films (m.pl.) · <mark>quelles</mark> langues (f.pl.)</span><br>
Also with être: <span class="fr">Quel est le meilleur endroit ? · Quelle est ta couleur préférée ?</span></div>
<div class="trap"><b>Quoi / que</b><span class="fr">quoi</span> goes at the end or after a preposition (<span class="fr">Tu fais quoi ? · De quoi vous rêvez ?</span>). <span class="fr">que</span> goes at the start, before an inversion (<span class="fr">Que pensez-vous des canaux ?</span>).</div>

<h2>3. Avec une préposition</h2>
<p>The preposition goes <b>before</b> the question word: <span class="fr"><mark>À</mark> quelle heure la bibliothèque ferme ? · <mark>Avec</mark> qui tu vas au cinéma ? · <mark>De</mark> quoi vous rêvez ? · <mark>Depuis</mark> combien de temps ? · <mark>D'</mark>où vient-il ? · <mark>Dans</mark> quel quartier on peut entendre du néerlandais ?</span></p>

<h2>4. Demander poliment</h2>
<ul class="ex">
<li class="fr">Excusez-moi, est-ce que vous pouvez parler plus lentement, s'il vous plaît ?</li>
<li class="fr">Pourriez-vous répéter, s'il vous plaît ?</li>
<li class="fr">Je voudrais savoir à quelle heure le musée ouvre.</li>
<li class="fr">Est-ce que vous parlez anglais ? / Vous parlez anglais ?</li>
</ul>
`,
  sets: [
    {
      title: "Le bon mot interrogatif", instr: "Choisissez le mot qui correspond à la réponse.",
      items: [
        { q: "___ tu habites ? — À Ixelles.", o: ["Où", "Quand", "Comment"], a: 0 },
        { q: "___ tu viens ici ? — En tram.", o: ["Pourquoi", "Comment", "Où"], a: 1 },
        { q: "___ est Diwali cette année ? — Le 8 novembre.", o: ["Quand", "Quel", "Où"], a: 0 },
        { q: "___ tu apprends le français ? — Parce que j'habite à Bruxelles.", o: ["Comment", "Pourquoi", "Quand"], a: 1 },
        { q: "___ coûte le billet ? — 2,60 euros.", o: ["Combien", "Comment", "Quel"], a: 0 },
        { q: "___ est le meilleur joueur du monde ? — Messi !", o: ["Que", "Qui", "Quoi"], a: 1 },
        { q: "___ tu fais ce soir ? — Je vais au cinéma.", o: ["Qu'est-ce que", "Qui", "Quel"], a: 0 },
        { q: "Tu fais ___ ce week-end ?", o: ["que", "quoi", "qu'est-ce que"], a: 1 },
        { q: "___ heure est-il ? — Il est midi.", o: ["Quel", "Quelle", "Quelles"], a: 1 },
        { q: "___ temps fait-il ? — Il pleut.", o: ["Quel", "Quelle", "Comment"], a: 0 },
        { q: "___ se passe ? — Il y a un accident.", o: ["Qu'est-ce qui", "Qu'est-ce que", "Qui est-ce que"], a: 0 },
        { q: "Depuis ___ de temps tu joues au football ? — Depuis toujours.", o: ["combien", "quand", "quel"], a: 0 },
        { q: "___ pensez-vous des canaux de Bruges ?", o: ["Que", "Quoi", "Qu'est-ce que"], a: 0 },
        { q: "Avec ___ tu vas au concert ? — Avec mes colocs.", o: ["qui", "quoi", "que"], a: 0 }
      ]
    },
    {
      title: "Quel, quelle, quels, quelles", instr: "Accordez.",
      items: [
        "{Quel} âge as-tu ?",
        "{Quelle} heure est-il ?",
        "{Quels} rêves avez-vous ?",
        "{Quelles} langues parles-tu ?",
        "{Quel} est le meilleur endroit que tu connais ?",
        "{Quelle} est ta couleur préférée ?",
        "Dans {quel} quartier tu habites ?",
        "{Quels} sont tes plats préférés ?",
        "À {quelle} heure ferme la bibliothèque ?",
        "{Quelles} villes as-tu visitées en Belgique ?"
      ]
    },
    {
      title: "Transformez avec « est-ce que »", instr: "Write the standard question.",
      items: [
        { q: "Tu parles anglais ?", a: "Est-ce que tu parles anglais ?" },
        { q: "Vous habitez où ?", a: "Où est-ce que vous habitez ?" },
        { q: "Tu fais quoi aujourd'hui ?", a: "Qu'est-ce que tu fais aujourd'hui ?" },
        { q: "Tu viens quand me voir ?", a: "Quand est-ce que tu viens me voir ?" },
        { q: "Il y a beaucoup de touristes ?", a: "Est-ce qu'il y a beaucoup de touristes ?" },
        { q: "Vous partez à quelle heure ?", a: "À quelle heure est-ce que vous partez ?" },
        { q: "Tu penses quoi des canaux ?", a: "Qu'est-ce que tu penses des canaux ?" },
        { q: "Elle va comment à l'université ?", a: "Comment est-ce qu'elle va à l'université ?" }
      ]
    },
    {
      title: "Transformez avec l'inversion", instr: "Write the formal question.",
      items: [
        { q: "Vous parlez français ?", a: "Parlez-vous français ?" },
        { q: "Tu fais quoi aujourd'hui ?", a: "Que fais-tu aujourd'hui ?" },
        { q: "Vous habitez où ?", a: "Où habitez-vous ?" },
        { q: "Le spectacle est en français ?", a: "Le spectacle est-il en français ?" },
        { q: "Il parle néerlandais ?", a: "Parle-t-il néerlandais ?", e: "-t- between two vowels." },
        { q: "Elle a un frère ?", a: "A-t-elle un frère ?" },
        { q: "Vous avez quels rêves ?", a: "Quels rêves avez-vous ?" },
        { q: "Tu viens d'où ?", a: "D'où viens-tu ?" }
      ]
    },
    {
      title: "Trouvez la question", instr: "Choisissez la question qui correspond à la réponse.",
      items: [
        { q: "— Je m'appelle Maxime.", o: ["Comment tu t'appelles ?", "Qui tu es ?", "Quel est ton âge ?"], a: 0 },
        { q: "— J'ai 22 ans.", o: ["Combien tu as ?", "Quel âge as-tu ?", "Quand es-tu né ?"], a: 1 },
        { q: "— Elle ferme à 20 h.", o: ["Quand ferme la bibliothèque ?", "À quelle heure ferme la bibliothèque ?", "Où ferme la bibliothèque ?"], a: 1 },
        { q: "— Il fait froid et il pleut.", o: ["Quel temps fait-il ?", "Comment il fait ?", "Qu'est-ce qu'il fait ?"], a: 0 },
        { q: "— Depuis septembre.", o: ["Quand es-tu arrivé ?", "Depuis quand habites-tu ici ?", "Pendant combien de temps ?"], a: 1 },
        { q: "— Ça dépend ! Seulement si ma copine achète le billet d'avion.", o: ["Est-ce que ça vaut la peine de déménager pour une copine ?", "Pourquoi tu déménages ?", "Qui achète le billet ?"], a: 0 },
        { q: "— Je rêve de parler français couramment.", o: ["De quoi tu rêves ?", "Qu'est-ce que tu rêves ?", "Quoi rêves-tu ?"], a: 0 },
        { q: "— Je joue au foot et je cuisine.", o: ["Qu'est-ce que vous faites pendant votre temps libre ?", "Où faites-vous du sport ?", "Quand jouez-vous ?"], a: 0 }
      ]
    },
    {
      type: "write", title: "Demander des informations",
      prompt: "<p>Vous voulez vous inscrire à un club de course à pied à Bruxelles. Écrivez un e-mail au club pour demander des informations : les horaires, le prix, le lieu, le niveau, s'il faut apporter quelque chose. Posez au moins 5 questions de formes différentes.</p>",
      min: 60,
      check: ["Formal greeting (Madame, Monsieur / Bonjour,) and closing (Cordialement)", "I used vous, not tu", "At least 5 questions with different words: quand, où, combien, est-ce que, quel", "I used est-ce que or inversion (no casual questions in a formal email)", "I introduced myself and said why I'm writing"],
      model: "<p>Madame, Monsieur,<br>Je m'appelle Alex, je suis étudiant à Bruxelles et j'aimerais m'inscrire à votre club de course à pied. Je voudrais avoir quelques informations. Quels jours et à quelle heure ont lieu les entraînements ? Où est-ce que vous vous retrouvez ? Combien coûte l'inscription pour un étudiant ? Est-ce qu'il y a des groupes pour les débutants ? Faut-il apporter un certificat médical ?<br>Je vous remercie d'avance pour votre réponse.<br>Cordialement,<br>Alex</p>"
    }
  ]
});
