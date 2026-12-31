export type HighIntentPage = {
  slug: string;
  eyebrow: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  quote: {
    source: string;
    service: string;
    depart?: string;
    logement?: string;
    distance?: string;
    urgent?: string;
  };
  primaryCta?: string;
  phoneCta?: string;
  ctaTitle?: string;
  ctaSubtitle?: string;
  embedQuoteForm?: boolean;
  contextTitle: string;
  context: string[];
  profiles: { title: string; text: string }[];
  method: { title: string; text: string }[];
  checklistTitle: string;
  checklistIntro: string;
  checklist: string[];
  callout: { title: string; text: string };
  faqs: { q: string; a: string }[];
  related: { label: string; href: string; text: string }[];
};

export const HIGH_INTENT_PAGES: Record<string, HighIntentPage> = {
  entreprise: {
    slug: 'demenagement-entreprise-carcassonne',
    eyebrow: 'Bureaux, commerces et activités',
    title: 'Déménagement de bureaux à Carcassonne',
    metaTitle: 'Déménagement de bureaux à Carcassonne | Devis gratuit',
    metaDescription: 'Transfert de bureaux à Carcassonne : mobilier, postes de travail et cartons d’archives. Indiquez vos deux adresses et votre date de reprise pour un devis gratuit.',
    intro: 'Vous changez de locaux à Carcassonne ? Dites-nous combien de postes vous déplacez et combien de temps votre équipe peut interrompre son activité. Nous organisons le transfert du mobilier et des archives en fonction de votre heure de reprise.',
    quote: { source: 'landing-entreprise', service: 'demenagement-local', logement: 'bureau' },
    primaryCta: 'Demander un devis pour vos bureaux',
    ctaTitle: 'Préparons le transfert de vos bureaux',
    ctaSubtitle: 'Indiquez les deux adresses, le mobilier à déplacer et votre date de reprise. Nous pourrons chiffrer le transfert en tenant compte de vos contraintes.',
    contextTitle: 'L’accueil doit rouvrir en premier ?',
    context: [
      'Marquez le comptoir, les sièges et les cartons indispensables avec le même repère, par exemple « Accueil – RDC – priorité 1 ». Reportez ce code sur la porte de la nouvelle pièce. Nous pouvons ainsi prévoir de décharger cet ensemble avant les archives.',
      'Si un poste doit rester en service jusqu’au départ, indiquez son heure de déconnexion et le temps dont votre prestataire a besoin pour le remettre en route. Nous vérifions si le créneau permet un seul transfert ou s’il faut envisager deux passages.',
      'Pour les dossiers confidentiels, un numéro de carton et une pièce de destination suffisent sur l’étiquette. Ne joignez pas de photos de documents lisibles à votre demande.',
    ],
    profiles: [
      { title: 'Bureaux et cabinets', text: 'Postes de travail, sièges, rangements, cartons d’archives et petits équipements, avec un plan d’implantation pour l’arrivée.' },
      { title: 'Commerces', text: 'Mobilier, réserve et matériel non réglementé, en tenant compte des horaires de livraison, de la rue et des contraintes du local.' },
      { title: 'Associations et petites structures', text: 'Transfert complet ou par lots, avec un interlocuteur désigné pour valider l’inventaire et la réception.' },
    ],
    method: [
      { title: 'Fixer les priorités', text: 'Indiquez les dates possibles, les services qui restent ouverts et les postes qui doivent être disponibles en premier à l’arrivée.' },
      { title: 'Lister le mobilier et les cartons', text: 'Comptez les bureaux, sièges, armoires et cartons par zone. Signalez les éléments lourds ou hors gabarit et les meubles à démonter.' },
      { title: 'Vérifier les deux accès', text: 'Précisez les étages, le gabarit de l’ascenseur, le stationnement et les créneaux de chargement. Un repérage peut être utile si l’accès est incertain.' },
      { title: 'Valider le planning et le devis', text: 'Confirmez les prestations écrites, les interlocuteurs et l’ordre de livraison. Étiquetez les biens par pièce de destination pour faciliter la réception.' },
    ],
    checklistTitle: 'Informations à préparer pour le devis',
    checklistIntro: 'Une première liste suffit pour démarrer. Les informations ci-dessous nous aident à prévoir l’équipe, le véhicule et le déroulé du transfert.',
    checklist: [
      'Adresse, étage, ascenseur et contact d’accès pour chaque site',
      'Plan ou liste des bureaux, réserves et zones techniques',
      'Inventaire du mobilier avec dimensions des éléments hors gabarit',
      'Nombre estimé de cartons et d’archives',
      'Informatique à transporter et personne chargée de la déconnexion',
      'Distance entre le véhicule et l’entrée, badges et règles de chargement',
      'Dernière heure de travail sur place, heure de reprise et durée maximale d’arrêt',
    ],
    callout: {
      title: 'Un accès ou un objet difficile ?',
      text: 'Signalez dès la demande un escalier étroit, une armoire hors gabarit, un coffre ou une machine. Nous vérifions les moyens nécessaires avant de confirmer ce qui peut être pris en charge dans le devis.',
    },
    faqs: [
      { q: 'Peut-on déplacer les bureaux par étapes ou hors des heures d’ouverture ?', a: 'Un transfert par lots ou le samedi peut être étudié selon nos horaires, les disponibilités et les règles d’accès de vos locaux. Le planning retenu est confirmé dans le devis.' },
      { q: 'Qui déconnecte les ordinateurs et le réseau ?', a: 'Votre équipe informatique ou votre prestataire organise la sauvegarde, la déconnexion et la remise en service. Le devis précise quels équipements sont confiés au transport et les précautions convenues.' },
      { q: 'L’emballage ou le démontage des bureaux est-il compris ?', a: 'Pas automatiquement. Signalez ce que vos équipes préparent et ce pour quoi vous souhaitez de l’aide. L’emballage, le démontage ou le remontage ne sont inclus que s’ils figurent au devis.' },
      { q: 'Comment est calculé le prix d’un déménagement de bureaux ?', a: 'Le prix dépend du mobilier, du trajet, des accès, du nombre de personnes nécessaires, du créneau et des options retenues. Selon le projet, des photos ou un repérage peuvent être utiles avant le devis écrit.' },
    ],
    related: [
      { label: 'Comprendre les tarifs', href: '/tarifs/', text: 'Accès, trajet, manutention : les éléments pris en compte pour votre devis.' },
      { label: 'Déplacer un coffre-fort ou une armoire forte', href: '/transport-coffre-fort-carcassonne/', text: 'Une seule pièce à transférer ? Nous étudions aussi la manutention entre deux étages du même bureau.' },
      { label: 'Livraison pour les magasins à Carcassonne', href: '/prestataire-livraison-magasins-carcassonne/', text: 'Vous cherchez plutôt à faire livrer les achats de vos clients depuis votre magasin ? Découvrez le service destiné aux commerçants.' },
      { label: 'Préparer les cartons', href: '/emballage-cartons-carcassonne/', text: 'Organisation, fournitures et étiquetage par zone.' },
      { label: 'Voir nos réalisations', href: '/realisations/', text: 'Des photos de nos interventions de déménagement et de transport.' },
    ],
  },
  senior: {
    slug: 'demenagement-senior-carcassonne',
    eyebrow: 'Organisation progressive et interlocuteurs identifiés',
    title: 'Déménagement senior à Carcassonne',
    metaTitle: 'Déménagement senior Carcassonne | Organisation adaptée',
    metaDescription: 'Préparer un déménagement senior à Carcassonne : tri, inventaire, famille, résidence, accès et prestations clairement définies dans le devis.',
    intro: 'Quitter un logement occupé depuis longtemps demande souvent plus de préparation qu’un simple changement d’adresse. Le bon rythme consiste à décider tôt ce qui part, qui valide les choix et ce qui doit être réalisé par le déménageur.',
    quote: { source: 'landing-senior', service: 'demenagement-local' },
    contextTitle: 'Avancer sans imposer un rythme irréaliste',
    context: [
      'Le tri, les souvenirs, les documents et la destination de chaque meuble peuvent demander plusieurs échanges. Commencer par les pièces peu utilisées permet de conserver un quotidien stable jusqu’aux derniers jours.',
      'Lorsqu’un proche, un tuteur ou une résidence participe au projet, un interlocuteur principal doit être désigné. Il centralise les décisions, transmet les contraintes d’accès et évite des consignes contradictoires le jour du transfert.',
      'Une prestation de déménagement reste distincte des soins, de l’accompagnement médical et des démarches juridiques. Les services attendus — cartons, emballage, démontage, installation ou évacuation — doivent être décrits précisément dans le devis.',
    ],
    profiles: [
      { title: 'Changement de domicile', text: 'Préparation pièce par pièce, repérage du nouveau logement et choix des meubles compatibles avec l’espace disponible.' },
      { title: 'Entrée en résidence', text: 'Coordination avec l’établissement pour connaître le créneau, l’ascenseur, le point de livraison et les règles d’accès.' },
      { title: 'Projet suivi par la famille', text: 'Inventaire partagé et interlocuteur mandaté pour les décisions, la remise des clés et la réception des biens.' },
    ],
    method: [
      { title: 'Mesurer le nouveau logement', text: 'Relever les dimensions utiles, portes et circulations avant de décider quels meubles conserver.' },
      { title: 'Trier par destination', text: 'Séparer clairement ce qui part, reste, est donné, vendu ou confié à une filière adaptée. Rien ne doit être évacué sans validation.' },
      { title: 'Identifier les objets sensibles', text: 'Mettre à part papiers, médicaments, bijoux, clés et souvenirs irremplaçables qui ne doivent pas partir au fond du véhicule.' },
      { title: 'Préparer l’arrivée', text: 'Étiqueter les cartons par pièce et prévoir un plan simple pour installer d’abord le lit, le fauteuil et les éléments du quotidien.' },
    ],
    checklistTitle: 'Points à confirmer avant le jour J',
    checklistIntro: 'Cette liste peut être partagée entre la personne concernée, ses proches, la résidence et le professionnel.',
    checklist: [
      'Personne habilitée à valider les décisions et numéro joignable',
      'Liste des meubles avec destination dans le nouveau logement',
      'Cartons que la famille prépare et cartons éventuellement confiés au professionnel',
      'Accès, ascenseur, créneau et règles de la résidence',
      'Objets fragiles, importants ou de valeur à déclarer',
      'Clés, documents et nécessaire de première nuit conservés à part',
      'Solution confirmée pour les objets qui ne déménagent pas',
    ],
    callout: {
      title: 'Aucune évacuation sans accord clair',
      text: 'Un meuble ou un carton non destiné au nouveau logement doit être identifié et orienté vers une solution convenue. La manutention, le don, le recyclage ou la déchèterie sont des périmètres différents à préciser avant l’intervention.',
    },
    faqs: [
      { q: 'Un proche peut-il gérer le déménagement à distance ?', a: 'Oui, si son rôle est défini et si la remise des clés, les décisions d’inventaire et la réception sont organisées à l’avance. Les modalités doivent être acceptées par les parties.' },
      { q: 'Peut-on demander seulement l’emballage de certaines pièces ?', a: 'Le besoin peut être limité aux objets fragiles, à la cuisine ou à une partie du logement. La fourniture des matériaux et le temps d’emballage doivent apparaître séparément dans le devis.' },
      { q: 'Comment préparer une entrée en résidence senior ?', a: 'Demandez à la résidence le créneau autorisé, le point de stationnement, les dimensions de l’ascenseur, les protections demandées et le plan de la chambre ou de l’appartement.' },
      { q: 'Le déménageur s’occupe-t-il des démarches administratives ?', a: 'Le déménageur organise la prestation décrite au contrat. Les changements d’adresse, décisions patrimoniales, soins et démarches administratives restent à organiser séparément sauf service explicitement convenu.' },
    ],
    related: [
      { label: 'Checklist sur 4 semaines', href: '/blog/checklist-demenagement-4-semaines/', text: 'Un planning progressif jusqu’au jour J.' },
      { label: 'Emballage et cartons', href: '/emballage-cartons-carcassonne/', text: 'Choisir les contenants et protéger les objets.' },
      { label: 'Accès à Carcassonne', href: '/demenagement-carcassonne/', text: 'Où garer le camion et comment préparer le passage par quartier.' },
    ],
  },
  emballage: {
    slug: 'emballage-cartons-carcassonne',
    eyebrow: 'Cartons, protection et étiquetage',
    title: 'Emballage et cartons de déménagement à Carcassonne',
    metaTitle: 'Emballage cartons Carcassonne | Préparer son déménagement',
    metaDescription: 'Cartons et emballage à Carcassonne : estimer les besoins, protéger les objets fragiles, étiqueter et préciser la prestation dans le devis.',
    intro: 'Un emballage adapté protège les biens et accélère le chargement. Le nombre de cartons, les matériaux fournis et les objets confiés au professionnel doivent être définis avant le devis.',
    quote: { source: 'landing-emballage', service: 'demenagement-local' },
    contextTitle: 'Choisir le contenant selon le poids et la fragilité',
    context: [
      'Un grand carton rempli de livres devient difficile à manipuler et peut céder. Les petits formats conviennent aux objets denses ; les formats plus volumineux sont réservés au linge, aux coussins et aux objets légers.',
      'La protection ne consiste pas seulement à ajouter du papier bulle. Il faut empêcher le mouvement dans le carton, séparer les surfaces fragiles et renforcer les points de contact. Les meubles, matelas, écrans et tableaux demandent des protections différentes.',
      'Si l’emballage est confié au déménageur, le devis doit indiquer les pièces ou catégories concernées, qui fournit les matériaux, le niveau de déballage attendu et les éventuelles exclusions.',
    ],
    profiles: [
      { title: 'Cartons préparés par le client', text: 'Le client emballe et étiquette ; le professionnel vérifie les conditions de manutention prévues avant le chargement.' },
      { title: 'Emballage ciblé', text: 'La demande porte sur certaines catégories : vaisselle, tableaux, livres, penderie ou objets fragiles identifiés.' },
      { title: 'Préparation plus complète', text: 'Le périmètre est établi pièce par pièce, avec fournitures, emballage et éventuel déballage indiqués au devis.' },
    ],
    method: [
      { title: 'Faire l’inventaire', text: 'Compter les objets par pièce et repérer ceux qui nécessitent un carton spécifique, une caisse ou une manutention séparée.' },
      { title: 'Répartir le poids', text: 'Utiliser de petits cartons pour le lourd, combler les vides et tester chaque carton sans le soulever par les rabats.' },
      { title: 'Étiqueter sur deux faces', text: 'Indiquer la pièce, le contenu, la fragilité et un numéro d’inventaire sur le dessus et sur un côté.' },
      { title: 'Constituer un lot essentiel', text: 'Garder avec soi les documents, clés, médicaments, chargeurs et effets nécessaires pour les premières 24 à 48 heures.' },
    ],
    checklistTitle: 'Matériaux à prévoir selon les biens',
    checklistIntro: 'La liste exacte dépend de l’inventaire. Des cartons propres, secs et suffisamment résistants sont préférables à des contenants déjà affaiblis.',
    checklist: [
      'Petits cartons pour livres, vaisselle et objets denses',
      'Cartons standards pour vêtements pliés et objets courants',
      'Cartons penderie si les vêtements doivent rester suspendus',
      'Papier, croisillons ou séparateurs pour la vaisselle',
      'Protections d’angle et enveloppes adaptées pour cadres et écrans',
      'Housses ou protections propres pour matelas et textiles',
      'Ruban résistant, marqueurs et étiquettes visibles',
    ],
    callout: {
      title: 'Objets à signaler avant l’emballage',
      text: 'Les produits inflammables, bouteilles de gaz, produits chimiques, denrées périssables, médicaments, plantes, bijoux et documents importants ne se traitent pas comme des cartons ordinaires. Demandez une confirmation pour chaque catégorie incertaine.',
    },
    faqs: [
      { q: 'Combien de cartons faut-il prévoir ?', a: 'Le nombre dépend davantage du contenu que de la seule surface. Un inventaire par pièce est plus fiable qu’un coefficient général. Notre guide de calcul du volume explique comment obtenir une première estimation.' },
      { q: 'Peut-on demander uniquement une prestation d’emballage ?', a: 'La demande peut être étudiée séparément. Les pièces concernées, les matériaux, le niveau de protection et le déballage éventuel doivent être précisés pour établir un devis.' },
      { q: 'Quand commencer les cartons ?', a: 'Commencez par les objets peu utilisés deux à trois semaines avant le départ, puis gardez le quotidien et un lot essentiel pour les derniers jours.' },
      { q: 'Les cartons réutilisés sont-ils adaptés ?', a: 'Ils peuvent convenir s’ils sont propres, secs, rigides et sans déchirure. Évitez les cartons déformés pour la vaisselle, les livres et les objets de valeur.' },
    ],
    related: [
      { label: 'Calcul du volume en m³', href: '/blog/calcul-volume-demenagement-m3/', text: 'Transformer un inventaire en estimation exploitable.' },
      { label: 'Checklist du déménagement', href: '/blog/checklist-demenagement-4-semaines/', text: 'Répartir les cartons dans le temps.' },
      { label: 'Comprendre les tarifs', href: '/tarifs/', text: 'Comprendre les variables prises en compte.' },
      { label: 'Transfert d’entreprise', href: '/demenagement-entreprise-carcassonne/', text: 'Préparer bureaux, archives et accès professionnels.' },
      { label: 'Déménagement senior', href: '/demenagement-senior-carcassonne/', text: 'Organiser progressivement le tri et l’installation.' },
    ],
  },
  objetOublie: {
    slug: 'objet-oublie-transport-urgent-carcassonne',
    eyebrow: 'Demande exceptionnelle · étudiée au cas par cas',
    title: 'Objet ou document oublié : transport urgent depuis Carcassonne',
    metaTitle: 'Document ou objet oublié : transport urgent Carcassonne',
    metaDescription: 'Passeport, clés ou sac oublié à Carcassonne et attendu à Toulouse, Montpellier ou ailleurs en région : faisabilité et heure d’arrivée vérifiées avant tout engagement.',
    intro: 'Passeport resté à l’hôtel, clés oubliées ou sac à récupérer ? Appelez-nous avant de remplir une demande : nous vérifierons si la remise en main propre est possible à temps.',
    quote: { source: 'landing-objet-oublie', service: 'transport-meubles', urgent: '1' },
    primaryCta: 'Décrire la situation',
    phoneCta: 'Appeler · 06 80 87 30 47',
    ctaTitle: 'Quelque chose est resté à Carcassonne ?',
    ctaSubtitle: 'Pour une remise urgente, appelez-nous. Une demande écrite seule ne confirme pas le départ.',
    contextTitle: 'Ce que change une course contre la montre',
    context: [
      'La question n’est pas le prix mais l’heure d’arrivée. Depuis Carcassonne, comptez environ une heure de route pour Narbonne ou Béziers, une heure trente pour Toulouse-Blagnac ou Perpignan, un peu plus de deux heures pour Montpellier — en conditions normales, et davantage aux heures chargées ou lors d’un incident sur l’autoroute. À cela s’ajoutent le temps de récupérer l’objet et celui de le remettre à la bonne personne sur place. Ces durées sont annoncées avant le départ, jamais après.',
      'Le prix se calcule au kilomètre, ce qui le rend vérifiable avant même d’appeler : vous connaissez la distance, vous connaissez donc l’ordre de grandeur. Dans une situation où la première crainte est de se faire surprendre sur la facture, une formule que vous pouvez recalculer vous-même vaut mieux qu’un devis opaque.',
      'Si le compte n’y est pas, cela vous est dit tout de suite. Partir en sachant que l’arrivée sera trop tardive ne rend service à personne : mieux vaut chercher une autre solution pendant qu’il reste du temps que d’attendre un véhicule qui n’arrivera pas à l’heure.',
      'La remise en main propre suppose de savoir qui reçoit. Le nom, le téléphone et le point de rendez-vous exact sont nécessaires dès l’appel, surtout dans un aérogare où les zones changent selon le terminal et où l’accès côté embarquement n’est pas possible.',
    ],
    profiles: [
      { title: 'Hôtels, gîtes et locations', text: 'Un client est parti en laissant un document ou un objet personnel. La demande vient souvent de la réception, pour le compte d’une personne déjà en route.' },
      { title: 'Particuliers', text: 'Un proche est parti sans ses papiers, ses clés ou un traitement médical resté à la maison, et le rendez-vous ne peut pas être reporté.' },
      { title: 'Entreprises', text: 'Un dossier, un échantillon ou du matériel doit rejoindre quelqu’un qui se déplace, sans attendre le prochain passage d’un transporteur.' },
      { title: 'Au-delà de l’Aude', text: 'Toulouse, Montpellier, Perpignan, Béziers, Narbonne : la distance n’est pas un obstacle en soi, elle change le délai et le prix, pas la faisabilité.' },
    ],
    method: [
      { title: 'Appeler et décrire', text: 'Où se trouve l’objet, qui peut le remettre, où il est attendu, par qui et avant quelle heure. Ces cinq éléments suffisent à dire si c’est jouable.' },
      { title: 'Vérifier le délai', text: 'Le temps de route, l’état du trajet et les contraintes d’accès à l’arrivée sont vérifiés avant de confirmer. La réponse peut être négative.' },
      { title: 'Récupérer', text: 'L’objet est remis par la personne que vous avez désignée, à l’adresse indiquée. Un objet laissé sans interlocuteur ne peut pas être récupéré.' },
      { title: 'Remettre', text: 'Remise en main propre au destinataire annoncé. En cas d’imprévu de son côté, vous êtes prévenu immédiatement plutôt qu’après coup.' },
    ],
    checklistTitle: 'À dire dès le premier appel',
    checklistIntro: 'Ces informations permettent de répondre en quelques minutes plutôt qu’après plusieurs rappels — ce qui, dans cette situation, fait toute la différence.',
    checklist: [
      'Nature de l’objet : document, clés, téléphone, bagage, traitement médical',
      'Adresse exacte où il se trouve et nom de la personne qui le remettra',
      'Adresse de destination : aérogare et terminal, gare, hôtel, domicile',
      'Nom et téléphone de la personne qui doit le recevoir',
      'Heure limite réelle, pas l’heure du vol ou du train',
      'Volume et poids approximatifs, s’il ne s’agit pas d’un simple pli',
      'Toute contrainte connue : badge, accès réservé, horaires de réception',
    ],
    callout: {
      title: 'Un prix confirmé avant le départ',
      text: 'Indiquez les lieux de retrait et de remise, l’objet et votre heure limite. Nous vérifions le trajet, le créneau et les contraintes de remise avant de vous annoncer le prix et une heure d’arrivée réaliste.',
    },
    faqs: [
      { q: 'Jusqu’où pouvez-vous aller ?', a: 'Toute la région est envisageable : Toulouse, Montpellier, Perpignan, Béziers, Narbonne et les communes entre les deux. La distance ne rend pas la course impossible, elle en change le délai et le prix. Seule l’heure limite réelle décide de la faisabilité.' },
      { q: 'Pouvez-vous livrer à l’aéroport de Toulouse-Blagnac ?', a: 'Oui, c’est la destination la plus fréquente pour ce type de demande. Comptez environ une heure trente de route depuis Carcassonne en conditions normales, sans le temps de récupération ni celui de la remise. La remise se fait côté public : l’accès au-delà des contrôles n’est pas possible.' },
      { q: 'Et l’aéroport de Carcassonne, les gares, les hôtels ?', a: 'Oui. L’aéroport de Carcassonne-Salvaza, les gares et les hôtels du secteur sont proches et permettent des délais plus courts. Chaque point de remise est confirmé au moment de l’appel.' },
      { q: 'Un passeport ou des papiers d’identité, c’est possible ?', a: 'Oui, ce type de demande a déjà été traité. Les objets transportés sont couverts pendant le transport ; les plafonds et les exclusions figurent au contrat et vous sont indiqués avant le départ, afin que vous sachiez exactement ce qui est couvert avant de confier un document.' },
      { q: 'Y a-t-il des objets que vous ne prenez pas ?', a: 'Les espèces, les objets de valeur, les substances réglementées et tout ce dont la nature ne peut pas être vérifiée ne sont pas transportés. En cas de doute sur le contenu, la demande est refusée plutôt que traitée à l’aveugle.' },
      { q: 'Combien cela coûte-t-il ?', a: 'Le tarif dépend de la distance à parcourir, de l’heure de retrait et des conditions de remise. Le montant total, y compris tout supplément éventuel de nuit, est confirmé par téléphone avant votre accord.' },
      { q: 'Est-ce un service disponible en permanence ?', a: 'Non, et il est important de le dire. Il s’agit d’une intervention exceptionnelle, possible selon le planning du moment. Elle ne remplace pas un service de coursier régulier et ne fait l’objet d’aucun engagement de disponibilité.' },
      { q: 'Comment savoir que l’objet est bien arrivé ?', a: 'La remise se fait en main propre à la personne annoncée, et vous êtes prévenu une fois faite. Si cette personne est injoignable sur place, vous êtes contacté avant toute autre décision.' },
    ],
    related: [
      { label: 'Transport express local', href: '/transport-urgent-carcassonne/', text: 'Meuble, électroménager ou petit volume à déplacer aujourd’hui ou demain à Carcassonne.' },
      { label: 'Livraison depuis un magasin', href: '/livraison-meubles-magasins-carcassonne/', text: 'Retrait d’un achat en magasin et livraison à domicile.' },
      { label: 'Transport de meubles', href: '/services/transport-meubles/', text: 'Pièce unique ou objet volumineux à transporter ponctuellement.' },
    ],
  },
  urgent: {
    slug: 'transport-urgent-carcassonne',
    eyebrow: 'Transport express local · disponibilité à vérifier en direct',
    title: 'Transport express et urgent à Carcassonne aujourd’hui ou demain',
    metaTitle: 'Transport express Carcassonne | Urgent aujourd’hui ou demain',
    metaDescription: 'Transport express à Carcassonne pour meuble, électroménager, cartons, petit déménagement ou retrait magasin, aujourd’hui ou demain selon disponibilité.',
    intro: 'Pour connaître le prochain créneau disponible, appelez-nous. Nous convenons ensemble de l’horaire et du tarif avant le départ.',
    quote: { source: 'landing-urgent', service: 'transport-meubles', distance: 'local', urgent: '1' },
    primaryCta: 'Envoyer une demande écrite',
    phoneCta: 'Appeler · 06 80 87 30 47',
    ctaTitle: 'Besoin d’une réponse rapide ?',
    ctaSubtitle: 'Privilégiez le téléphone. Une demande écrite seule ne réserve pas de créneau.',
    contextTitle: 'Que pouvons-nous transporter en urgence ?',
    context: [
      'Nous prenons en charge de petits volumes à Carcassonne et dans les communes proches. Précisez si le meuble est démonté, les cartons fermés ou l’achat déjà réglé et prêt à retirer.',
    ],
    profiles: [
      { title: 'Un meuble ou un achat', text: 'Canapé, table, armoire, lit ou électroménager à retirer chez un particulier ou dans un magasin de Carcassonne.' },
      { title: 'Petit déménagement local', text: 'Quelques meubles et cartons entre deux adresses proches, lorsque tout est prêt et que les accès sont clairement décrits.' },
      { title: 'Besoin professionnel ponctuel', text: 'Livraison locale pour un commerce, un bureau, une location ou un client qui a besoin d’un créneau très proche.' },
    ],
    method: [],
    checklistTitle: 'Quatre précisions pour votre appel',
    checklistIntro: 'Pour un meuble encombrant, une photo du meuble et du passage le plus étroit peut nous aider à vérifier les accès.',
    checklist: [
      'Adresses de retrait et de livraison',
      'Heure de retrait possible et heure limite de livraison',
      'Objets, quantités et dimensions approximatives',
      'Étages, ascenseurs, passages étroits et stationnement aux deux adresses',
    ],
    callout: {
      title: 'Avant de confirmer',
      text: 'Nous vérifions le véhicule, l’équipe et le temps de trajet. Une charge lourde ou un escalier étroit peut nécessiter un autre équipement ou un autre créneau.',
    },
    faqs: [
      { q: 'Pouvez-vous intervenir aujourd’hui ou demain ?', a: 'Un court trajet avec un petit volume est parfois possible le jour même. Sinon, nous regardons les possibilités du lendemain. Attendez la confirmation du créneau avant de fixer un rendez-vous de remise.' },
      { q: 'Transportez-vous un seul canapé ou un seul appareil ?', a: 'Oui, une demande pour un seul meuble ou appareil peut être étudiée. Il faut préciser les dimensions, le poids connu, les étages, l’ascenseur et les passages.' },
      { q: 'Pouvez-vous retirer un achat dans un magasin ?', a: 'Oui, si l’achat est prêt, réglé, accessible au retrait et compatible avec le véhicule. Transmettez le nom du magasin, le créneau de retrait, les dimensions et l’adresse de livraison.' },
      { q: 'Combien coûte un transport urgent local ?', a: 'Le tarif dépend de la distance, du volume, des accès, du temps de manutention, du nombre de personnes et du créneau. Le montant est annoncé avant confirmation ; aucune majoration automatique n’est promise ou appliquée sans explication.' },
      { q: 'Dans quelles communes intervenez-vous en urgence ?', a: 'La priorité est donnée à Carcassonne et aux communes proches comme Trèbes, Cazilhac, Palaja, Pennautier, Villemoustaussou ou Berriac. Une autre destination peut être étudiée selon le trajet et le planning.' },
    ],
    related: [
      { label: 'Transport de meubles', href: '/services/transport-meubles/', text: 'Un ou plusieurs meubles, achat en ligne ou livraison locale.' },
      { label: 'Livraison depuis un magasin', href: '/livraison-meubles-magasins-carcassonne/', text: 'Retrait et livraison d’un achat volumineux à Carcassonne.' },
      { label: 'Petit déménagement', href: '/petit-demenagement/', text: 'Studios, quelques meubles et petits volumes.' },
      { label: 'Comprendre les tarifs', href: '/tarifs/', text: 'Comprendre les éléments qui déterminent le prix.' },
      { label: 'Objet ou document oublié', href: '/objet-oublie-transport-urgent-carcassonne/', text: 'Un papier, des clés ou un sac resté sur place et attendu ailleurs en région, dans la journée.' },
],
  },
  prestataireLivraison: {
    slug: 'prestataire-livraison-magasins-carcassonne',
    eyebrow: 'Pour les magasins et les enseignes',
    title: 'Prestataire de livraison pour magasins à Carcassonne',
    metaTitle: 'Prestataire livraison pour magasins | Carcassonne',
    metaDescription: 'Confiez les livraisons de vos clients à Carcassonne : retrait en magasin, livraison à l’étage, bon de livraison signé et facture professionnelle.',
    intro: 'Un client achète un canapé le samedi et le prochain créneau de votre transporteur est dans trois semaines. Nous prenons en charge la livraison locale à votre place : retrait en magasin ou en dépôt, livraison à l’étage chez le client, bon de livraison signé et facture à votre nom.',
    quote: { source: 'landing-prestataire-magasin', service: 'transport-meubles', distance: 'local' },
    primaryCta: 'Décrire un besoin de livraison',
    phoneCta: 'Appeler · 06 80 87 30 47',
    ctaTitle: 'Une livraison à confier cette semaine ?',
    ctaSubtitle: 'Indiquez le point de retrait, les dimensions, l’adresse du client et le créneau souhaité. Chaque livraison est confirmée individuellement avant engagement auprès de votre client.',
    contextTitle: 'Ce que le magasin délègue, et ce qu’il garde',
    context: [
      'Nous intervenons entre votre point de vente et votre client, sans nous substituer à la vente. La marchandise reste la vôtre jusqu’à la réception : nous transportons, livrons et faisons signer le bon de livraison, que vous conservez comme preuve de remise.',
      'Les marchandises transportées sont assurées pendant le transport. Les conditions exactes, les plafonds et les exclusions figurent au contrat et sont communiqués avant la première livraison : un meuble démonté, un objet déjà endommagé en réserve ou une pièce hors normes ne relèvent pas des mêmes règles qu’un colis standard.',
      'Chaque livraison est confirmée séparément, avec son créneau et son tarif. Aucun volume minimum n’est demandé et aucun engagement de durée n’est nécessaire : un magasin peut confier une livraison isolée le temps d’un pic, ou nous solliciter régulièrement.',
    ],
    profiles: [
      { title: 'Ameublement et literie', text: 'Canapés, fauteuils, tables, armoires, sommiers et matelas, en pièce montée ou en colis plat, avec repérage des accès avant le créneau.' },
      { title: 'Électroménager', text: 'Réfrigérateurs, lave-linge, fours et appareils volumineux, dont le passage par les portes, l’escalier et l’ascenseur du client est vérifié en amont.' },
      { title: 'Décoration et petit mobilier', text: 'Achats encombrants sans être lourds, regroupables sur un même trajet lorsque les adresses le permettent.' },
    ],
    method: [
      { title: 'Recevoir la demande', text: 'Vous transmettez le point de retrait, les dimensions et le poids, l’adresse du client, son téléphone et le créneau souhaité.' },
      { title: 'Vérifier la faisabilité', text: 'Nous confirmons le créneau après avoir vérifié les accès à l’arrivée : étage, ascenseur et ses dimensions, stationnement et distance de portage.' },
      { title: 'Retirer et livrer', text: 'Retrait sur présentation du bon, livraison à l’étage, mise en place à l’endroit indiqué par le client et reprise des emballages sur demande.' },
      { title: 'Clôturer', text: 'Bon de livraison signé par le client et transmis, puis facture professionnelle établie au nom du magasin.' },
    ],
    checklistTitle: 'Informations à transmettre par livraison',
    checklistIntro: 'Ces éléments suffisent à confirmer un créneau sans échange supplémentaire. Ils évitent surtout la livraison qui échoue à l’arrivée parce qu’un meuble ne passe pas.',
    checklist: [
      'Point de retrait exact : magasin, réserve ou dépôt, avec les horaires d’ouverture',
      'Référence du produit, dimensions du colis et poids approximatif',
      'Nombre de colis et état : monté, démonté ou en colis plat',
      'Nom, téléphone et adresse complète du client',
      'Étage du client, présence d’un ascenseur et ses dimensions intérieures',
      'Stationnement possible devant l’adresse ou distance de portage estimée',
      'Créneau souhaité et marge acceptable',
      'Reprise des emballages demandée ou non',
      'Toute contrainte connue : rue étroite, zone piétonne, cour, digicode',
    ],
    callout: {
      title: 'Ce qui doit être vérifié avant de promettre une date au client',
      text: 'Un canapé de trois places ne passe pas toujours dans une cage d’escalier ancienne, et un ascenseur peut être trop court pour un matelas. Mieux vaut vérifier les dimensions d’accès avant de confirmer une date au client que d’organiser une seconde tentative à ses frais ou aux vôtres.',
    },
    faqs: [
      { q: 'Les marchandises sont-elles assurées pendant le transport ?', a: 'Oui, les marchandises transportées sont couvertes pendant le transport. Les plafonds, franchises et exclusions figurent au contrat et vous sont communiqués avant la première livraison, afin que vous sachiez précisément ce qui est couvert.' },
      { q: 'Émettez-vous une facture au nom du magasin ?', a: 'Oui. La facture est établie au nom de l’établissement, par livraison ou groupée selon ce qui vous arrange pour votre comptabilité.' },
      { q: 'Comment prouve-t-on la remise au client ?', a: 'Un bon de livraison est signé par le client à la réception, puis vous est transmis. Il constitue la preuve de remise et permet de tracer d’éventuelles réserves formulées à l’arrivée.' },
      { q: 'Livrez-vous à l’étage ou seulement au pied de l’immeuble ?', a: 'La livraison se fait à l’étage et le produit est déposé à l’endroit indiqué par le client. La faisabilité dépend des dimensions du meuble et de la cage d’escalier ; c’est précisément ce qui est vérifié avant de confirmer le créneau.' },
      { q: 'Reprenez-vous les emballages ?', a: 'Oui, sur demande, les emballages peuvent être repris après la livraison. Signalez-le au moment de la commande pour que le véhicule reparte avec la place nécessaire.' },
      { q: 'Y a-t-il un volume minimum ou un engagement ?', a: 'Non. Une livraison isolée est possible, comme un recours régulier pendant une période chargée. Chaque intervention est confirmée et facturée séparément.' },
      { q: 'Et si le meuble ne passe pas à l’arrivée ?', a: 'Ce cas se traite avant, pas pendant. Les dimensions d’accès sont demandées au moment de la prise de commande. Si un doute subsiste, il vaut mieux le signaler au client avant la vente que de découvrir le problème devant chez lui.' },
    ],
    related: [
      { label: 'Livraison depuis un magasin', href: '/livraison-meubles-magasins-carcassonne/', text: 'La même prestation vue côté acheteur, lorsque le client vous demande de la contacter directement.' },
      { label: 'Transport de meubles', href: '/services/transport-meubles/', text: 'Pièce unique, objet lourd ou meuble hors normes nécessitant une étude à part.' },
      { label: 'Transport urgent', href: '/transport-urgent-carcassonne/', text: 'Besoin aujourd’hui ou demain, selon le planning et la faisabilité.' },
    ],
  },
  livraisonMagasin: {
    slug: 'livraison-meubles-magasins-carcassonne',
    eyebrow: 'Retrait magasin et livraison locale',
    title: 'Livraison de meubles et achats magasin à Carcassonne',
    metaTitle: 'Livraison meubles magasin Carcassonne | Transport local',
    metaDescription: 'Retrait et livraison locale d’un canapé, meuble ou électroménager acheté en magasin à Carcassonne. Créneau rapide selon disponibilité, accès et dimensions.',
    intro: 'Vous avez acheté un canapé, une table, un lit ou un appareil volumineux et le magasin ne peut pas livrer assez vite ? Nous pouvons étudier le retrait au point de vente et la livraison à domicile à Carcassonne et dans les communes proches.',
    quote: { source: 'landing-livraison-magasin', service: 'transport-meubles', distance: 'local' },
    primaryCta: 'Décrire l’achat à livrer',
    phoneCta: 'Appeler · 06 80 87 30 47',
    ctaTitle: 'Un achat volumineux à récupérer ?',
    ctaSubtitle: 'Appelez avec le magasin, les dimensions, le créneau de retrait et l’adresse de livraison. Un passage aujourd’hui ou demain peut être étudié selon disponibilité.',
    contextTitle: 'Une liaison simple entre le magasin et le client',
    context: [
      'Le retrait doit être préparé avant notre arrivée : achat réglé, bon de retrait disponible, personne autorisée identifiée et horaires du dépôt confirmés. Pour éviter l’attente, indiquez le point de retrait exact et le délai prévu par le magasin.',
      'Les dimensions du colis ne suffisent pas toujours. Un canapé, un réfrigérateur ou une armoire doit aussi passer par les portes, l’escalier et l’ascenseur du domicile. Les accès et le stationnement à l’arrivée sont donc vérifiés avant le créneau.',
      'Le service peut être demandé directement par l’acheteur ou par un commerce qui cherche une solution ponctuelle pour un client. Chaque livraison reste confirmée individuellement avec les coordonnées utiles, le périmètre de manutention et le tarif.',
    ],
    profiles: [
      { title: 'Acheteur particulier', text: 'Retrait d’un achat déjà réglé et livraison à domicile, avec mise en place simple à confirmer selon les accès.' },
      { title: 'Magasin ou commerçant', text: 'Solution locale ponctuelle lorsqu’un client a besoin d’une livraison plus proche que le planning habituel.' },
      { title: 'Achat entre particuliers', text: 'Retrait d’un meuble vendu en ligne ou d’occasion, après validation du rendez-vous avec le vendeur.' },
    ],
    method: [
      { title: 'Confirmer le retrait', text: 'Nom du magasin ou du vendeur, référence, personne de contact, adresse et plage horaire disponible.' },
      { title: 'Vérifier le gabarit', text: 'Dimensions, poids, emballage, position de transport imposée et éventuel besoin de manutention à deux.' },
      { title: 'Décrire la livraison', text: 'Adresse, étage, ascenseur, portes, escaliers, stationnement et pièce de destination.' },
      { title: 'Valider le service', text: 'Créneau, tarif, protection, manutention, mise en place et exclusions sont confirmés avant le retrait.' },
    ],
    checklistTitle: 'Informations à transmettre avant le retrait',
    checklistIntro: 'Une photo de l’étiquette ou du colis peut compléter les informations, sans envoyer de document bancaire ni de donnée sensible.',
    checklist: [
      'Nom et adresse exacte du magasin ou coordonnées du vendeur',
      'Référence de retrait utile, sans transmettre de donnée bancaire',
      'Dimensions, poids et nombre de colis ou de meubles',
      'Horaires du dépôt et délai d’attente éventuel',
      'Adresse complète de livraison et numéro joignable',
      'Étage, ascenseur, escaliers et largeur des portes',
      'Besoin éventuel de démontage, remontage ou mise en place',
    ],
    callout: {
      title: 'Le meuble doit être transportable et accessible',
      text: 'Nous vérifions les dimensions du véhicule et des passages avant de confirmer. Le branchement d’appareils, les travaux, le levage extérieur ou le démontage complexe ne sont jamais inclus implicitement.',
    },
    faqs: [
      { q: 'Pouvez-vous livrer un canapé acheté le jour même ?', a: 'La demande peut être étudiée immédiatement si le canapé est prêt au retrait, que ses dimensions sont connues et que le planning le permet. Le créneau est confirmé avant déplacement.' },
      { q: 'Travaillez-vous directement avec les magasins ?', a: 'Un magasin peut nous contacter pour une livraison ponctuelle, comme un client peut organiser lui-même le retrait. Les responsabilités, le contact de retrait, le destinataire et le tarif sont confirmés pour chaque mission.' },
      { q: 'Mon achat peut-il être monté à l’étage ?', a: 'Oui si le poids, les dimensions, l’escalier ou l’ascenseur et le nombre de personnes nécessaires le permettent. Ces informations doivent être vérifiées avant le devis.' },
      { q: 'Pouvez-vous démonter ou monter le meuble ?', a: 'Cette prestation n’est pas automatique. Elle peut être étudiée selon le meuble, la notice, l’état, le temps nécessaire et les outils à prévoir.' },
      { q: 'Livrez-vous hors de Carcassonne ?', a: 'Oui dans les communes proches et, selon le planning, plus loin dans l’Aude. La distance et le temps de trajet sont intégrés au tarif annoncé.' },
    ],
    related: [
      { label: 'Transport express et urgent local', href: '/transport-urgent-carcassonne/', text: 'Vérifier une disponibilité aujourd’hui ou demain.' },
      { label: 'Transport de meubles', href: '/services/transport-meubles/', text: 'Cadre général, protections et questions fréquentes.' },
      { label: 'Petit déménagement', href: '/petit-demenagement/', text: 'Pour plusieurs meubles et cartons sur une courte distance.' },
      { label: 'Vous êtes un magasin ?', href: '/prestataire-livraison-magasins-carcassonne/', text: 'Confier vos livraisons clients : bon signé, livraison à l’étage et facture au nom de l’établissement.' },
      { label: 'Objet ou document oublié', href: '/objet-oublie-transport-urgent-carcassonne/', text: 'Un papier, des clés ou un sac resté sur place et attendu ailleurs en région, dans la journée.' },
],
  },
  missionLogistique: {
    slug: 'mission-logistique-longue-distance',
    eyebrow: 'Logistique longue distance · Carcassonne et France',
    title: 'Faire récupérer et livrer vos affaires à distance',
    metaTitle: 'Retrait et livraison d’effets personnels | Carcassonne',
    metaDescription: 'Vous avez quitté Carcassonne sans vos affaires ? Décrivez les biens, les étapes et les personnes autorisées à les remettre ou à les recevoir. Devis sur mesure.',
    intro: 'Vous êtes déjà parti et vos bagages sont restés à Carcassonne ? Nous pouvons étudier un retrait auprès d’un proche, d’un garage ou d’un établissement, puis une livraison dans une autre ville. Le devis précise qui nous remet les affaires et qui les reçoit.',
    quote: { source: 'landing-mission-logistique', service: 'mission-logistique', distance: 'france' },
    primaryCta: 'Décrire la situation',
    phoneCta: 'Parler de la mission · 06 80 87 30 47',
    ctaTitle: 'Une situation inhabituelle à organiser ?',
    ctaSubtitle: 'Indiquez les villes, la date, les biens à récupérer, les interlocuteurs sur place et chaque étape pratique. La faisabilité et le périmètre sont confirmés par écrit.',
    embedQuoteForm: true,
    contextTitle: 'Qui ouvre la porte et qui reçoit les biens ?',
    context: [
      'Exemple : votre sœur détient les clés du logement, mais c’est vous qui réceptionnez les cartons. Indiquez où récupérer les clés, quels cartons prendre, à qui rendre le trousseau et à quelle heure vous serez disponible à destination.',
      'Transport Carcassonne intervient dans le cadre de ses prestations logistiques, de manutention, de livraison et de transport de biens. Le devis précise les objets confiés, les adresses, les contacts, les temps d’attente prévisibles et les éventuels frais externes qui restent à la charge du client.',
      'Cette prestation n’est ni un service médical ni une offre de transport de voyageurs. Si le déplacement d’une personne est nécessaire, le passager conclut directement un contrat séparé avec un taxi, un VTC ou, lorsque son état l’exige, un transporteur sanitaire habilité. Nous pouvons coordonner les horaires pratiques avec le professionnel choisi par le client.',
    ],
    profiles: [
      { title: 'Effets personnels et bagages', text: 'Récupération autorisée dans un logement ou un établissement, inventaire simple, chargement et livraison à l’adresse convenue.' },
      { title: 'Véhicule, clés et interlocuteurs', text: 'Remise de clés ou de documents non sensibles, rendez-vous avec un garage ou un proche et constat photographique défini avant la mission.' },
      { title: 'Itinéraire à plusieurs étapes', text: 'Une organisation Carcassonne–Toulouse, Montpellier, Paris ou autre destination, avec des arrêts et des horaires confirmés dans le devis.' },
    ],
    method: [
      { title: 'Raconter la situation', text: 'Décrire le résultat attendu, les villes, la date impérative, les personnes à contacter et les contraintes déjà connues.' },
      { title: 'Séparer chaque responsabilité', text: 'Lister ce que nous transportons, ce que nous remettons, ce que le client ou son représentant doit autoriser et les prestations exclues.' },
      { title: 'Valider les preuves utiles', text: 'Prévoir inventaire, photos non sensibles, accusé de remise ou appel de confirmation, sans conserver de données médicales ou bancaires.' },
      { title: 'Confirmer le déroulé écrit', text: 'Itinéraire, étapes, horaires, attente, frais, contacts et solution de repli apparaissent dans la proposition avant le départ.' },
    ],
    checklistTitle: 'Informations nécessaires pour étudier la mission',
    checklistIntro: 'Une chronologie simple permet de vérifier rapidement si la demande est réalisable et d’éviter qu’une étape importante soit découverte en cours de route.',
    checklist: [
      'Ville et adresse de départ, destination et éventuelles étapes intermédiaires',
      'Date souhaitée, heure limite et marge possible',
      'Liste des biens, bagages, clés ou documents matériels à récupérer',
      'Nom et téléphone de chaque interlocuteur autorisé',
      'Conditions d’accès, étage, stationnement et temps d’attente probable',
      'Situation du véhicule éventuel : emplacement, clés, garage et autorisation du propriétaire',
      'Preuve de remise souhaitée : signature, photo des biens ou confirmation téléphonique',
      'Coordonnées du taxi, VTC ou transporteur sanitaire choisi si un passager doit voyager',
    ],
    callout: {
      title: 'Transport de personne exclu de notre devis logistique',
      text: 'Nous ne facturons pas de transport médical ou de trajet passager sur cette page. Le voyage d’une personne doit être réservé et facturé séparément par un professionnel habilité. Notre mission peut être synchronisée avec son horaire de prise en charge.',
    },
    faqs: [
      { q: 'Pouvez-vous récupérer des affaires dans un établissement ou un logement ?', a: 'La demande peut être étudiée si la personne qui donne accès est clairement identifiée et si le client dispose de l’autorisation nécessaire. Les biens à récupérer doivent être listés avant l’intervention.' },
      { q: 'Pouvez-vous vous occuper d’une voiture laissée sur place ?', a: 'Nous pouvons étudier une remise de clés, un rendez-vous avec un garage, des photographies ou le transport d’objets contenus dans le véhicule. Conduire, remorquer, vendre ou faire réparer le véhicule exige l’accord écrit du propriétaire et peut nécessiter un professionnel distinct.' },
      { q: 'Pouvez-vous ramener une personne après une hospitalisation ?', a: 'Transport Carcassonne ne propose pas de transport sanitaire ni de transport de voyageurs sur cette page. La personne doit réserver directement un taxi ou VTC habilité, ou un VSL, taxi conventionné ou ambulancier lorsque son état ou une prescription l’exige. Nous pouvons coordonner notre mission logistique avec cet horaire.' },
      { q: 'Le prix est-il calculé au kilomètre ?', a: 'La distance compte, mais le prix dépend aussi du temps total, du nombre d’étapes, des attentes, des biens, des accès et des frais externes prévisibles. Seul le devis écrit confirme le montant.' },
      { q: 'Pouvez-vous intervenir partout en France ?', a: 'Une demande au départ ou à destination de Carcassonne peut être étudiée pour toute la France selon le planning, la durée, les étapes et la faisabilité.' },
    ],
    related: [
      { label: 'Déménagement longue distance', href: '/services/demenagement-longue-distance/', text: 'Pour un transfert classique de mobilier et de cartons en France.' },
      { label: 'Transport urgent', href: '/transport-urgent-carcassonne/', text: 'Pour un besoin matériel local aujourd’hui ou demain.' },
      { label: 'Objet ou document oublié', href: '/objet-oublie-transport-urgent-carcassonne/', text: 'Pour un petit objet, des clés ou un sac attendu rapidement ailleurs.' },
    ],
  },
};
