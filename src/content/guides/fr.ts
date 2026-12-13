import type { Guide } from './types'

export const fr: Guide[] = [
  {
    slug: 'see-who-unfollowed-you-on-instagram',
    title: 'Comment voir qui ne vous suit pas en retour sur Instagram',
    description:
      'Instagram n’indique pas qui s’est désabonné de vous. Listez gratuitement ceux qui ne vous suivent pas en retour, sans donner votre mot de passe.',
    published: '2026-11-13',
    updated: '2026-11-30',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Instagram ne vous prévient pas quand quelqu’un se désabonne, et il n’existe aucune liste intégrée des personnes qui ne vous suivent pas en retour. La seule façon de le savoir est de comparer deux listes : les comptes que vous suivez et les comptes qui vous suivent.',
          'Pour un petit compte, vous pouvez le faire à la main, mais au-delà de quelques centaines d’abonnements cela devient irréaliste. Ce guide présente une méthode gratuite pour le faire automatiquement, sans installer d’application ni confier votre mot de passe à qui que ce soit.',
        ],
      },
      {
        heading: 'Ce qu’il vous faut',
        bullets: [
          'Un ordinateur avec un navigateur de bureau comme Chrome, Edge, Firefox ou Safari.',
          'Être connecté à instagram.com dans ce navigateur.',
          'Environ cinq minutes. L’analyse des gros comptes prend plus de temps.',
        ],
      },
      {
        heading: 'Étape par étape',
        steps: [
          'Ouvrez la page Instagram d’Unfollowers Checker et appuyez sur « Copier le code ».',
          'Allez sur instagram.com dans le même navigateur et assurez-vous d’être connecté.',
          'Ouvrez la console développeur : F12 ou Ctrl+Maj+J sous Windows et Linux, Cmd+Option+J sur Mac. Cliquez sur l’onglet Console.',
          'Collez le script et appuyez sur Entrée. Un panneau apparaît dans un coin de la page.',
          'Appuyez sur « Analyser maintenant ». Le panneau charge vos abonnés, puis compare chaque compte que vous suivez avec cette liste, et affiche tous ceux qui ne vous suivent pas en retour.',
          'Si vous le souhaitez, sélectionnez des comptes et désabonnez-vous. Le panneau espace les requêtes et vérifie chaque désabonnement auprès d’Instagram.',
        ],
      },
      {
        heading:
          'Pourquoi un script dans la console plutôt qu’une application ?',
        paragraphs: [
          'Instagram n’a pas d’API publique pour les listes d’abonnés. Les applications qui promettent ce service demandent généralement votre nom d’utilisateur et votre mot de passe, puis se connectent depuis leurs propres serveurs, ce qui met votre compte en danger.',
          'Un script exécuté sur instagram.com utilise la session avec laquelle vous êtes déjà connecté. Votre mot de passe ne quitte jamais votre navigateur, et rien n’est envoyé à un serveur tiers. Le script est open source : vous pouvez lire exactement ce qu’il fait avant de l’exécuter.',
        ],
      },
      {
        heading: 'Le script sur GitHub',
        paragraphs: [
          'Le script est open source et se trouve sur GitHub, à l’adresse github.com/emreerdendev/Unfollowers-Checker, dans public/instagram-unfollower.js. Pas besoin de compte GitHub, de Node.js ni de Python, et rien à cloner : la page Instagram copie la version actuelle pour vous.',
          'Il détermine qui ne vous suit pas en retour à cet instant. Il ne peut pas dire quand quelqu’un s’est désabonné.',
        ],
      },
      {
        heading: 'Conseils',
        bullets: [
          'Si l’analyse s’arrête en cours de route, rouvrez le panneau : la progression est enregistrée après chaque page, vous pouvez donc reprendre au lieu de tout recommencer.',
          'Gardez les délais par défaut. Ils sont volontairement lents pour ressembler à une utilisation normale.',
          'Ne vous désabonnez pas de centaines de comptes d’un coup. Étalez les grands nettoyages sur quelques jours.',
        ],
      },
    ],
  },
  {
    slug: 'are-instagram-unfollower-apps-safe',
    title: 'Les applis de désabonnés Instagram sont-elles sûres ?',
    description:
      'Beaucoup d’applis de désabonnés demandent votre mot de passe Instagram. Comment reconnaître un outil risqué et limiter le risque de blocage.',
    published: '2026-11-13',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Une recherche « qui s’est désabonné de moi sur Instagram » fait apparaître des dizaines d’applications. Certaines sont inoffensives ; d’autres font courir un vrai risque à votre compte. La différence tient généralement à une seule chose : ce que l’outil vous demande de lui confier.',
        ],
      },
      {
        heading: 'Signaux d’alerte',
        bullets: [
          'Il demande votre mot de passe Instagram. Un tiers qui se connecte à votre place peut être signalé comme suspect, et vous ne contrôlez pas ce qu’il fait de la session.',
          'Il n’affiche qu’une partie de la liste et exige un abonnement pour « débloquer » le reste.',
          'Il promet de montrer qui a consulté votre profil ou vos stories. Instagram ne rend pas ces données accessibles : cette promesse est fausse.',
          'On ne sait pas clairement qui l’édite, ce qu’il conserve ni où vont vos données.',
        ],
      },
      {
        heading: 'Des approches plus sûres',
        bullets: [
          'Les outils qui s’exécutent dans votre propre session de navigateur sur instagram.com, afin que votre mot de passe ne quitte jamais votre appareil.',
          'Les outils qui fonctionnent à partir de l’export de données officiel d’Instagram, que vous téléchargez vous-même.',
          'Les outils open source, dont tout le monde peut lire le code et vérifier ce qu’il fait.',
        ],
      },
      {
        heading: 'Éviter un blocage d’action',
        paragraphs: [
          'Même un outil qui ne voit jamais votre mot de passe peut déclencher les limites d’Instagram s’il agit trop vite. Instagram peut alors bloquer temporairement des actions comme s’abonner et se désabonner.',
        ],
        bullets: [
          'Désabonnez-vous par petits lots, avec des pauses entre chaque compte.',
          'Arrêtez-vous si Instagram affiche un avertissement, et attendez un jour ou deux avant de continuer.',
          'N’utilisez pas plusieurs outils d’automatisation en même temps.',
        ],
      },
      {
        heading: 'Comment Unfollowers Checker s’y prend',
        paragraphs: [
          'Unfollowers Checker s’exécute sous forme de script dans votre propre session de navigateur, ne demande jamais votre mot de passe et n’envoie rien à ses propres serveurs. Il ajoute des délais aléatoires et des temps de pause, s’interrompt automatiquement quand Instagram demande de ralentir, et vérifie chaque désabonnement. Toute activité automatisée comporte un certain risque : utilisez-le avec prudence.',
        ],
      },
    ],
  },
  {
    slug: 'bluesky-who-doesnt-follow-you-back',
    title: 'Comment trouver qui ne vous suit pas en retour sur Bluesky',
    description:
      'Listez gratuitement les comptes Bluesky qui ne vous suivent pas en retour, puis désabonnez-vous en masse avec la connexion officielle de Bluesky.',
    published: '2026-11-13',
    updated: '2026-12-13',
    platform: 'bluesky',
    sections: [
      {
        paragraphs: [
          'Bluesky affiche votre nombre d’abonnés et d’abonnements, mais pas qui manque dans l’une ou l’autre liste. Comme les listes d’abonnements sont publiques sur Bluesky, vous pouvez les comparer sans vous connecter.',
        ],
      },
      {
        heading: 'Étape par étape',
        steps: [
          'Ouvrez la page Bluesky d’Unfollowers Checker.',
          'Saisissez votre identifiant, par exemple nom.bsky.social ou votre domaine personnalisé. Vous pouvez aussi coller le lien de votre profil bsky.app.',
          'Appuyez sur Vérifier. Vous verrez tous les comptes que vous suivez et qui ne vous suivent pas en retour.',
          'Pour vous désabonner, appuyez sur « Se connecter avec Bluesky ». La connexion passe par l’OAuth officiel de Bluesky : vous ne saisissez jamais de mot de passe ni de mot de passe d’application.',
          'Sélectionnez les comptes voulus et appuyez sur « Ne plus suivre la sélection ».',
        ],
      },
      {
        heading: 'Peut-on voir qui s’est désabonné de vous sur Bluesky ?',
        paragraphs: [
          'Pas directement : Bluesky vous prévient quand quelqu’un s’abonne à vous, mais pas quand quelqu’un se désabonne. Comparer vos deux listes montre tous les comptes que vous suivez et qui ne vous suivent pas actuellement, y compris ceux qui se sont désabonnés.',
        ],
      },
      {
        heading: 'Bon à savoir',
        bullets: [
          'Vous pouvez vérifier n’importe quel identifiant public, pas seulement le vôtre. Le désabonnement ne concerne jamais que votre propre compte.',
          'Rien n’est stocké : les listes sont récupérées, comparées et renvoyées pour cette seule requête.',
          'Les très gros comptes sont comparés jusqu’à une certaine limite ; leurs résultats peuvent donc être partiels.',
          'Sur Bluesky, les abonnements sont publics et ne peuvent pas être masqués : tout le monde peut voir qui vous suivez et qui vous suit.',
        ],
      },
    ],
  },
  {
    slug: 'download-your-x-twitter-archive',
    title: 'Comment télécharger l’archive de vos données X (Twitter)',
    description:
      'Étape par étape : demandez votre archive X, trouvez-y following.js et follower.js, et voyez qui ne vous suit pas en retour, sans API X.',
    published: '2026-11-13',
    platform: 'twitter',
    sections: [
      {
        paragraphs: [
          'X ne propose plus de moyen gratuit pour que des outils lisent les listes d’abonnés, mais vous pouvez toujours obtenir vos propres listes : X permet à chaque compte de télécharger une archive de ses données. Deux fichiers de cette archive, following.js et follower.js, suffisent pour trouver qui ne vous suit pas en retour.',
        ],
      },
      {
        heading: 'Demander l’archive',
        steps: [
          'Sur X, ouvrez Plus (ou le menu de votre profil) et allez dans Paramètres et confidentialité.',
          'Choisissez Votre compte, puis Télécharger une archive de vos données.',
          'Confirmez votre mot de passe. X peut aussi envoyer un code de vérification à votre adresse e-mail ou à votre téléphone.',
          'Appuyez sur Demander l’archive.',
        ],
      },
      {
        heading: 'Patienter',
        paragraphs: [
          'X prépare l’archive en arrière-plan. Cela prend généralement environ un jour, parfois plus pour les gros comptes. Vous recevrez un e-mail et une notification dans l’application quand elle sera prête, et le téléchargement reste disponible pendant quelques jours.',
        ],
      },
      {
        heading: 'Trouver les deux fichiers',
        steps: [
          'Téléchargez l’archive (un fichier .zip) et décompressez-la.',
          'Ouvrez le dossier data qu’elle contient.',
          'Trouvez following.js et follower.js. Les gros comptes peuvent avoir des parties supplémentaires, comme following-part1.js : gardez-les aussi.',
        ],
      },
      {
        heading: 'Les comparer',
        paragraphs: [
          'Ouvrez la page X d’Unfollowers Checker et déposez-y les deux fichiers (et les éventuels fichiers part). La comparaison se fait entièrement dans votre navigateur : les fichiers ne sont jamais téléversés. Chaque résultat renvoie au profil sur X, où vous pouvez vous désabonner.',
        ],
      },
      {
        heading: 'Bon à savoir',
        bullets: [
          'L’archive ne contient que des ID de compte, pas des noms d’utilisateur : les résultats affichent donc des ID. Un clic ouvre le bon profil.',
          'L’archive est un instantané. Pour vérifier à nouveau plus tard, demandez-en une nouvelle.',
          'Le reste de l’archive (posts, messages, paramètres) n’est pas lu : seuls les deux fichiers d’abonnements sont utilisés.',
        ],
      },
    ],
  },
  {
    slug: 'github-who-doesnt-follow-you-back',
    title: 'Comment voir qui ne vous suit pas en retour sur GitHub',
    description:
      'GitHub n’indique pas qui ne vous suit pas en retour. Listez-les gratuitement pour n’importe quel compte et désabonnez-vous en masse depuis le vôtre.',
    published: '2026-11-13',
    platform: 'github',
    sections: [
      {
        paragraphs: [
          'GitHub affiche combien de personnes vous suivent et combien vous en suivez, mais pas qui manque dans l’une ou l’autre liste. Comme les listes d’abonnements sont publiques sur GitHub, elles peuvent être comparées sans connexion.',
        ],
      },
      {
        heading: 'Étape par étape',
        steps: [
          'Ouvrez la page GitHub d’Unfollowers Checker.',
          'Saisissez un nom d’utilisateur GitHub, le vôtre ou celui de quelqu’un d’autre. Un lien de profil fonctionne aussi.',
          'Appuyez sur Vérifier. Vous verrez tous les comptes que cet utilisateur suit et qui ne le suivent pas en retour.',
          'Pour nettoyer votre propre liste, appuyez sur Se connecter en haut de la page. La connexion passe par l’OAuth officiel de GitHub ; le jeton d’accès reste sur le serveur.',
          'Sélectionnez les comptes voulus et appuyez sur Ne plus suivre la sélection.',
        ],
      },
      {
        heading: 'Bon à savoir',
        bullets: [
          'Consulter un compte public ne nécessite aucune connexion. Le désabonnement ne concerne jamais que votre propre compte, et vous demande d’abord une confirmation.',
          'Rien n’est stocké : les listes sont récupérées, comparées et renvoyées pour cette seule requête.',
          'Les très gros comptes sont comparés jusqu’à une certaine limite ; leurs résultats peuvent donc être partiels, ce que la page vous signale.',
        ],
      },
    ],
  },
  {
    slug: 'instagram-action-blocked',
    title: 'Action bloquée sur Instagram : combien de temps ?',
    description:
      'Combien de temps dure en général un blocage d’action Instagram, pourquoi il arrive, peut-on le lever plus vite et comment l’éviter en vous désabonnant.',
    published: '2026-11-13',
    updated: '2026-12-07',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'La plupart des blocages d’action sur Instagram sont levés en quelques heures à quelques jours. Arrêtez l’action bloquée, attendez au moins un jour et n’insistez pas : cela tend à prolonger le blocage.',
          '« Action bloquée » (ou « Réessayez plus tard ») est une restriction temporaire qu’Instagram impose à un compte qui en fait trop, trop vite. Elle touche généralement des actions comme s’abonner, se désabonner, aimer ou commenter, tandis que le reste de l’application continue de fonctionner.',
        ],
      },
      {
        heading: 'Pourquoi cela arrive',
        bullets: [
          'Beaucoup d’abonnements ou de désabonnements en peu de temps, ce qui semble automatisé.',
          'Répéter une action juste après qu’Instagram l’a refusée.',
          'Des applications tierces qui se connectent à votre place ou agissent en votre nom.',
          'Un compte nouveau ou récemment modifié, qu’Instagram surveille de plus près.',
        ],
      },
      {
        heading: 'Les messages que vous pouvez voir',
        bullets: [
          '« Action bloquée » ou « Réessayez plus tard » : Instagram a suspendu un type d’action, comme s’abonner ou aimer, pendant un temps. Tout le reste fonctionne normalement.',
          '« Nous limitons certaines activités pour protéger notre communauté » : le même type de limite temporaire, affiché quand l’activité semblait automatisée ou indésirable.',
          'Un avis indiquant que votre compte est suspendu ou désactivé est autre chose : ce n’est pas un blocage d’action, et attendre ne le lèvera pas. Suivez alors les étapes indiquées dans cet avis.',
        ],
      },
      {
        heading: 'Combien de temps cela dure',
        paragraphs: [
          'Instagram ne publie ni limites ni durées exactes. La plupart des blocages sont levés en quelques heures à quelques jours.',
          'Si le même compte est de nouveau bloqué peu après, le blocage suivant peut durer plus longtemps. Réessayer pendant le blocage tend aussi à prolonger l’attente.',
        ],
      },
      {
        heading: 'Peut-on le lever plus vite ?',
        paragraphs: [
          'Pas vraiment : aucun réglage ni bouton ne le supprime. Réinstaller l’application, vous déconnecter puis vous reconnecter ou changer de réseau ne le réinitialise pas non plus, car la limite porte sur votre compte, pas sur votre téléphone.',
          'Ce qui aide, c’est de ne pas donner à Instagram de nouvelle raison de le maintenir : arrêtez l’action bloquée, supprimez les applications que vous n’utilisez pas et utilisez le compte normalement (faire défiler, publier, répondre aux messages) pendant un ou deux jours avant de vous abonner ou de vous désabonner à nouveau.',
        ],
      },
      {
        heading: 'Que faire',
        steps: [
          'Arrêtez l’action qui a été bloquée, et ne continuez pas à la réessayer.',
          'Patientez : laissez passer au moins un jour avant de réessayer.',
          'Ouvrez Paramètres et activité → Statut du compte pour voir si Instagram a limité autre chose sur votre compte.',
          'Consultez Paramètres → Applications et sites web, et supprimez toute application que vous ne reconnaissez pas ou n’utilisez plus.',
          'Si vous pensez que quelqu’un d’autre a utilisé votre compte, changez votre mot de passe et activez l’authentification à deux facteurs.',
          'Si le message indique qu’il s’agit d’une erreur, vous pouvez le signaler à Instagram depuis la fenêtre affichée.',
        ],
      },
      {
        heading: 'Si cela dure plus de quelques jours',
        paragraphs: [
          'Cherchez une raison dans le Statut du compte et vérifiez qu’aucun appareil inconnu n’est connecté : Espace Comptes → Mot de passe et sécurité → Où vous êtes connecté(e).',
          'Si rien ne l’explique, signalez-le via Paramètres et activité → Aide → Signaler un problème, et gardez l’action bloquée en pause jusqu’à la levée du blocage.',
        ],
      },
      {
        heading: 'Se désabonner sans être bloqué',
        bullets: [
          'Désabonnez-vous par petits lots, avec des pauses entre chaque compte.',
          'Étalez un grand nettoyage sur plusieurs jours.',
          'Évitez les outils qui demandent votre mot de passe.',
        ],
      },
      {
        heading: 'Comment Unfollowers Checker s’y prend',
        paragraphs: [
          'Le panneau Instagram d’Unfollowers Checker s’exécute dans votre propre session de navigateur, ajoute des délais aléatoires et des temps de pause, et s’interrompt automatiquement quand Instagram demande de ralentir. Toute activité automatisée comporte un certain risque : gardez les délais par défaut.',
        ],
      },
    ],
  },
  {
    slug: 'gitlab-who-doesnt-follow-you-back',
    title: 'Comment voir qui ne vous suit pas en retour sur GitLab',
    description:
      'GitLab liste vos abonnés et vos abonnements sans les comparer. Voici comment voir gratuitement qui ne vous suit pas en retour sur gitlab.com.',
    published: '2026-12-02',
    platform: 'gitlab',
    sections: [
      {
        paragraphs: [
          'Un profil GitLab a un onglet « Followers » et un onglet « Following », mais rien n’indique qui figure dans l’un et manque dans l’autre. L’API de GitLab ne fournit ces listes qu’aux utilisateurs connectés : vous vous connectez donc avec GitLab et vérifiez votre propre compte.',
        ],
      },
      {
        heading: 'Étape par étape',
        steps: [
          'Ouvrez la page GitLab d’Unfollowers Checker.',
          'Appuyez sur « Se connecter avec GitLab ». La connexion passe par l’OAuth officiel de GitLab : vous ne saisissez jamais votre mot de passe sur ce site.',
          'Autorisez l’accès sur gitlab.com. Votre liste se charge : tous les comptes que vous suivez et qui ne vous suivent pas en retour.',
          'Sélectionnez les comptes voulus et appuyez sur « Ne plus suivre la sélection ». Une confirmation vous est demandée avant tout changement.',
        ],
      },
      {
        heading: 'Ce que vous autorisez en vous connectant',
        paragraphs: [
          'Le désabonnement exige l’autorisation « api » de GitLab. Elle est large, mais GitLab n’en propose pas de plus restreinte pour cela. Unfollowers Checker s’en sert uniquement pour lire vos deux listes et vous désabonner des comptes que vous sélectionnez.',
          'Vous pouvez retirer cet accès à tout moment : dans vos paramètres utilisateur GitLab, ouvrez « Applications » et révoquez Unfollowers Checker sous « Authorized applications » (Revoke).',
        ],
      },
      {
        heading: 'Se désabonner à la main',
        paragraphs: [
          'Pour un ou deux comptes, aucun outil n’est nécessaire : ouvrez le profil GitLab de la personne, ou survolez son nom, et appuyez sur « Unfollow ».',
        ],
      },
      {
        heading: 'Bon à savoir',
        bullets: [
          'Cela fonctionne avec les comptes gitlab.com, y compris gratuits. GitLab auto-hébergé n’est pas encore pris en charge.',
          'GitLab limite le nombre de personnes qu’un compte peut suivre : faire le tri libère donc aussi de la place pour de nouveaux abonnements.',
          'Désactiver « Enable follow users » dans vos préférences GitLab n’est pas un moyen de masquer votre liste : GitLab supprime alors tous vos abonnés et abonnements actuels.',
          'Rien n’est stocké : les listes sont récupérées, comparées et renvoyées pour cette seule requête.',
        ],
      },
    ],
  },
  {
    slug: 'mastodon-who-doesnt-follow-you-back',
    title: 'Comment voir qui ne vous suit pas en retour sur Mastodon',
    description:
      'Mastodon affiche les abonnements mutuels, mais pas qui ne vous suit pas en retour. Voici comment les lister gratuitement sur toute instance.',
    published: '2026-12-02',
    platform: 'mastodon',
    sections: [
      {
        paragraphs: [
          'Mastodon propose dans ses préférences une page « Abonnements et abonné·e·s ». Elle peut afficher vos abonnés, vos abonnements ou les comptes mutuels, mais n’a pas de filtre pour ceux qui ne vous suivent pas en retour. Si vos listes sont publiques, elles peuvent être comparées sans connexion.',
        ],
      },
      {
        heading: 'Étape par étape',
        steps: [
          'Ouvrez la page Mastodon d’Unfollowers Checker.',
          'Saisissez votre identifiant complet au format user@instance, par exemple nom@mastodon.social. L’instance compte, car le même nom d’utilisateur peut exister sur de nombreux serveurs.',
          'Appuyez sur Vérifier. Vous verrez tous les comptes que vous suivez et qui ne vous suivent pas en retour.',
          'Pour vous désabonner, appuyez sur « Se connecter avec Mastodon ». La connexion passe par l’OAuth officiel de Mastodon et fonctionne actuellement pour les comptes mastodon.social.',
          'Sélectionnez les comptes voulus et appuyez sur « Ne plus suivre la sélection ».',
        ],
      },
      {
        heading: 'Si vous êtes sur une autre instance',
        paragraphs: [
          'Vous pouvez tout de même vérifier votre compte : seule la connexion est limitée à mastodon.social. Pour vous désabonner, ouvrez « Abonnements et abonné·e·s » dans les préférences de votre instance, cochez les comptes de la liste et choisissez « Ne plus suivre les comptes sélectionnés ».',
        ],
      },
      {
        heading: 'Si vos listes sont masquées',
        paragraphs: [
          'Mastodon permet de masquer vos abonnements et vos abonnés sur votre profil. Dans ce cas, elles ne peuvent pas être comparées, et la page vous le signale au lieu d’afficher un résultat. Affichez-les sur votre profil, lancez la vérification, puis masquez-les à nouveau si vous le souhaitez.',
        ],
      },
      {
        heading: 'Bon à savoir',
        bullets: [
          'Vous pouvez vérifier tout compte dont les listes sont publiques, pas seulement le vôtre. Le désabonnement ne concerne jamais que votre propre compte.',
          'Certains serveurs refusent les requêtes anonymes. La page affiche alors une erreur au lieu d’une liste.',
          'Les très gros comptes sont comparés jusqu’à une certaine limite ; leurs résultats peuvent donc être partiels.',
          'Rien n’est stocké : les listes sont récupérées, comparées et renvoyées pour cette seule requête.',
        ],
      },
    ],
  },
  {
    slug: 'unfollower-apps-scripts-or-by-hand',
    title: 'Appli, script ou à la main : comment voir vos désabonnés ?',
    description:
      'Quatre façons de voir qui ne vous suit pas en retour : à la main, l’export de données, un script de navigateur ou une appli. Ce que chacune demande et risque.',
    published: '2026-12-13',
    platform: 'instagram',
    sections: [
      {
        paragraphs: [
          'Il existe quatre façons de savoir qui ne vous suit pas en retour : vérifier à la main, télécharger vos données depuis la plateforme, lancer un script dans votre navigateur, ou utiliser une appli ou un site. Elles diffèrent par ce qu’elles vous demandent de fournir, par la fraîcheur du résultat et par le risque qu’elles comportent.',
          'Aucune méthode n’est la meilleure partout. Le bon choix dépend de la plateforme, de la taille de votre compte et de la confiance que vous accordez à l’outil. Voici une comparaison honnête, y compris les cas où un outil ne vaut pas la peine.',
        ],
      },
      {
        heading: 'Vérifier à la main',
        paragraphs: [
          'Ouvrez la liste des comptes que vous suivez et, pour chacun, regardez s’il figure aussi dans votre liste d’abonnés. La plupart des plateformes permettent de chercher dans la liste d’abonnés, ce qui accélère les choses.',
        ],
        bullets: [
          'Avantage : aucun outil, rien à installer, aucun risque pour votre compte.',
          'Inconvénient : lent, et les erreurs deviennent faciles au-delà d’une centaine de comptes.',
          'Idéal pour : les petits comptes, ou pour vérifier quelques personnes précises.',
        ],
      },
      {
        heading: 'L’export de données de la plateforme',
        paragraphs: [
          'Instagram (Espace Comptes → Vos informations et autorisations → Télécharger vos informations) et X (Paramètres et confidentialité → Votre compte → Télécharger une archive de vos données) vous permettent de télécharger une copie de vos données, y compris les comptes que vous suivez et ceux qui vous suivent. Vous comparez ensuite les deux listes vous-même ou avec un outil qui lit ces fichiers.',
        ],
        bullets: [
          'Avantage : c’est officiel, et personne ne se connecte à votre place.',
          'Inconvénient : il faut attendre l’export (environ une journée sur X en général), et le résultat est une photo à un instant donné.',
          'Idéal pour : X, où c’est la seule méthode gratuite, et pour qui préfère ne pas exécuter de code.',
        ],
      },
      {
        heading: 'Un script dans votre navigateur',
        paragraphs: [
          'Un script s’exécute sur le site de la plateforme elle-même, dans la session où vous êtes déjà connecté. Il lit vos listes comme le site le fait et les compare sur votre appareil.',
        ],
        bullets: [
          'Avantage : votre mot de passe n’est jamais partagé, et la liste est à jour.',
          'Inconvénient : il faut un navigateur sur ordinateur, et aller trop vite peut déclencher des limites ou un blocage temporaire des actions.',
          'N’exécutez qu’un script dont vous pouvez lire le code source. Le code collé dans la console a un accès complet à votre compte : c’est précisément pour cela que des escrocs demandent aux gens d’en coller.',
          'Idéal pour : Instagram, qui n’a pas d’API publique pour les listes d’abonnés.',
        ],
      },
      {
        heading: 'Applis et sites web',
        paragraphs: [
          'Ici, la question est de savoir comment l’outil obtient vos listes. Sur GitHub, Bluesky et la plupart des comptes Mastodon, les listes d’abonnés sont publiques : un outil n’a besoin que d’un nom d’utilisateur et les lit via l’API officielle de la plateforme. Sur GitLab, les listes ne sont pas publiques, donc un outil doit passer par le bouton officiel « Se connecter avec GitLab ». Dans les deux cas, vous ne saisissez jamais de mot de passe dans l’outil.',
          'Instagram et X n’ont pas d’API gratuite pour les listes d’abonnés. Une appli qui les promet quand même demande en général votre mot de passe et se connecte depuis ses propres serveurs, ce qui peut faire signaler votre compte.',
        ],
        bullets: [
          'Elle demande votre mot de passe Instagram ou X.',
          'Elle montre une partie de la liste et fait payer pour « débloquer » le reste.',
          'Elle promet de montrer qui a consulté votre profil. Aucune plateforme ne partage cette information.',
          'Elle ne dit pas qui la fabrique, ce qu’elle stocke ni où vont vos données.',
        ],
      },
      {
        heading: 'Quelle méthode pour quelle plateforme',
        bullets: [
          'Instagram : à la main pour les petits comptes, l’export de données si attendre ne vous dérange pas, ou un script open source pour une liste à jour. Évitez les applis qui veulent votre mot de passe.',
          'X (Twitter) : l’archive de vos données. L’API gratuite de X ne lit pas les listes d’abonnés, c’est donc la seule source gratuite.',
          'GitHub, Bluesky et Mastodon : un outil qui utilise l’API publique. Un nom d’utilisateur suffit.',
          'GitLab : un outil qui utilise la connexion officielle GitLab, puisque les listes ne sont pas publiques.',
        ],
      },
      {
        heading: 'Cinq questions à poser à tout outil',
        steps: [
          'Me demande-t-il mon mot de passe ? Si oui, cherchez ailleurs.',
          'Puis-je lire son code source ?',
          'Conserve-t-il mes listes, et où ?',
          'Qui le fabrique, et comment le contacter ?',
          'Promet-il une information que la plateforme ne partage pas, comme les visiteurs du profil ?',
        ],
      },
      {
        heading: 'La place d’Unfollowers Checker',
        paragraphs: [
          'Unfollowers Checker utilise la méthode adaptée à chaque plateforme : l’API publique sur GitHub, Bluesky et Mastodon, la connexion officielle sur GitLab, votre archive de données sur X et un script de console open source sur Instagram. Il ne demande jamais de mot de passe et ne conserve rien sur ses serveurs.',
          'Il montre qui ne vous suit pas en retour en ce moment ; il ne peut pas dire quand quelqu’un s’est désabonné. Et si vous ne suivez que quelques dizaines de comptes, vérifier à la main fonctionne tout aussi bien.',
        ],
      },
    ],
  },
]
