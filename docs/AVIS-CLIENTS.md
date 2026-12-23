# Demander des avis clients sans filtrage

La page publique est `/avis/`. Elle est volontairement en `noindex` : elle sert après une prestation, pas à capter du trafic SEO.

## Configuration requise

1. Ouvrir le profil Google Business avec le compte administrateur.
2. Choisir l'action permettant de demander des avis et copier le lien officiel fourni par Google.
3. Coller ce lien dans `src/data/reviews.config.ts`, propriété `googleReviewUrl`.
4. Ouvrir `/avis/`, cliquer sur le bouton et vérifier sur mobile et ordinateur qu'il arrive sur la bonne fiche.
5. Une fois le lien testé, un QR code peut être généré à partir de cette URL exacte. Tester l'image imprimée avant de la joindre à un document client.

Ne pas construire le lien à partir du nom de l'entreprise et ne pas publier de QR code tant que la destination n'a pas été vérifiée.

## Mise à jour automatique de la note Google

La moyenne et le nombre total d'avis sont maintenant synchronisés avec la
fiche Google vérifiée de Transport Carcassonne :

- à chaque build, `scripts/refresh-google-rating.mjs` met à jour le snapshot
  de secours `src/data/google-rating.json` ;
- chaque jour à 05:30 UTC, la fonction Netlify `refresh-google-rating` relit la
  fiche publique et conserve la dernière valeur valide dans Netlify Blobs ;
- les pages qui affichent la note lisent `/api/google-rating` et remplacent le
  snapshot sans attendre un nouveau déploiement ;
- en cas d'erreur Google ou Netlify, le dernier snapshot validé reste affiché.

Le lecteur vérifie le CID, le chemin Maps, le FTID et l'identifiant du lieu de
la fiche `Transport Carcassonne` avant d'accepter une valeur. Il ne récupère
aucun nom, texte d'avis ou autre donnée client.

## Afficher le texte d'un nouvel avis sur le site

### Sélection de décembre 2026

Les avis d’Andy B. (visite en décembre, original anglais) et de Valerie I.
(visite en novembre, original français) proviennent des captures du propriétaire
et de la fiche Google Maps. Chaque carte indique quand elle présente la traduction
Google. Le texte intégral est accessible en dépliant la carte.

Louis C. remercie explicitement Débarras Carcassonne. Sur confirmation du
propriétaire, son avis figure dans `PARTNER_REVIEW`, dans un bloc partenaire
distinct, avec son attribution d'origine et un texte intégral dépliable. Il ne
fait pas partie de `GOOGLE_REVIEWS` et ne modifie ni la note ni le nombre d'avis
de Transport Carcassonne. Aucun lien Google de l'activité partenaire n'est
inventé. La capture alternative sans nom d'auteur n'est pas publiée.

Les avis affichés sont recopiés à la main dans `src/data/reviews.config.ts`.
Seuls la moyenne et le nombre total sont automatiques. L'API Google Places
impose une clé, une facturation et des limites de mise en cache, et ne renvoie
que quelques avis. Une entrée ajoutée au fichier suffit.

1. Ouvrir la fiche Google et lire l'avis en entier, sans le tronquer.
2. Ajouter un objet dans `GOOGLE_REVIEWS` :

```ts
{
  author: 'Prénom I.',
  rating: 5,
  month: '2026-09',
  originalLang: 'fr',
  fr: { quote: "Texte exact de l'avis, ponctuation d'origine comprise" },
  en: { quote: "Traduction anglaise affichée par Google" },
}
```

3. Renseigner `originalLang` et recopier l’original ainsi que la traduction Google
   dans les langues correspondantes, sans corriger l’orthographe ni la ponctuation.
   Pour un texte long, répartir les phrases entre `quote` et `continuation`.
   La carte repliée signale automatiquement la suite par « […] ».
4. `author` : prénom suivi de l'initiale du nom. Jamais le nom complet.
5. `month` : le mois affiché par Google, au format `YYYY-MM`. Google ne donne
   pas le jour, donc le site n'affiche que le mois et l'année.
6. `service` : facultatif, uniquement si la prestation ressort clairement de
   l'avis. Ne pas la deviner.
7. Lancer `npm run check` puis vérifier la page d'accueil.

### Note moyenne et nombre d'avis

`GOOGLE_RATING` lit le snapshot validé de `src/data/google-rating.json`. Ne pas
modifier `average` ou `count` dans `reviews.config.ts` : ils sont alimentés par
la synchronisation automatique.

### Ce que le site n'affichera jamais

Un avis rédigé par le propriétaire, un proche ou une personne qui gère la
fiche n'a pas sa place ici, même s'il est publié sur Google. C'est déjà la
règle de `LOCAL-SEO-OPERATIONS.md`, et un tel avis reste supprimable par
Google à tout moment.

## Déclenchement recommandé

- Envoyer l'invitation uniquement quand la prestation est terminée.
- Utiliser la même règle pour tous les clients, sans questionnaire préalable de satisfaction.
- Envoyer au maximum un rappel, trois à cinq jours après le premier message.
- Arrêter immédiatement les relances si le client demande à ne plus être contacté.
- Ne proposer ni remise, ni cadeau, ni contrepartie.

## Modèle SMS

> Bonjour [Prénom], merci de nous avoir confié votre [déménagement / transport] du [date]. Si vous le souhaitez, vous pouvez partager librement votre expérience, positive comme critique : https://transportcarcassonne.fr/avis/ — Transport Carcassonne

## Modèle de rappel unique

> Bonjour [Prénom], petit rappel sans obligation : votre retour sur notre prestation nous aide à progresser et peut aider d'autres clients. Vous pouvez le partager ici : https://transportcarcassonne.fr/avis/ Merci, Transport Carcassonne

## Modèle email

**Objet : Votre retour sur notre prestation**

Bonjour [Prénom],

Merci de nous avoir confié votre projet du [date]. Si vous souhaitez raconter votre expérience, tous les retours honnêtes sont bienvenus, sans contrepartie et sans note attendue.

Partager votre avis : https://transportcarcassonne.fr/avis/

Si un point nécessite une réponse directe, vous pouvez également nous écrire à contact@transportcarcassonne.fr. Ce contact ne conditionne pas la publication de votre avis.

Transport Carcassonne

## À ne pas faire

- demander « Êtes-vous satisfait ? » puis n'envoyer le lien Google qu'aux réponses positives ;
- demander explicitement cinq étoiles ;
- offrir une remise en échange d'un avis ;
- rédiger l'avis à la place du client ;
- reprendre un avis privé sur le site sans accord de publication ;
- ajouter `Review` ou `AggregateRating` dans les données structurées du site à partir d'avis contrôlés par l'entreprise.

