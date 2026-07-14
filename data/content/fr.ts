import {
  articleRecords,
  productCategoryRecords,
  productRecords,
  projectRecords,
  solutionRecords,
} from "../records.ts";
import type {
  ArticleContent,
  LocalizedContent,
  ProductContent,
  ProjectContent,
} from "./types.ts";

const productContent = {
  "modular-trampoline-play-zone": {
    name: "Zone de trampolines modulaires",
    category: "Saut",
    age: "À partir de 3 ans",
    venue: "Parc de trampolines et centre de loisirs actifs",
    size: "Sur mesure",
    description: "Un ensemble modulable de trampolines conçu pour les sauts dynamiques, les jeux collectifs et les défis physiques.",
  },
  "round-safety-trampoline": {
    name: "Trampoline rond sécurisé",
    category: "Saut",
    age: "À partir de 3 ans",
    venue: "Centre de loisirs couvert et espace familial",
    size: "Sur mesure",
    description: "Un trampoline rond fermé qui permet de rebondir de manière maîtrisée dans les espaces de loisirs familiaux compacts.",
  },
  "flower-jumping-platform": {
    name: "Plateforme de saut en forme de fleur",
    category: "Saut",
    age: "À partir de 3 ans",
    venue: "Centre d’activités pour enfants",
    size: "Sur mesure",
    description: "Un module de saut ludique en forme de fleur qui apporte un point d’attraction coloré aux espaces de jeux actifs.",
  },
  "trampoline-foam-pit": {
    name: "Trampoline avec fosse à mousse",
    category: "Saut",
    age: "À partir de 3 ans",
    venue: "Parc d’aventure et complexe sportif",
    size: "Sur mesure",
    description: "Une combinaison trampoline-fosse à mousse pensée pour varier les parcours de saut et assurer des réceptions en douceur.",
  },
  "adventure-climbing-frame": {
    name: "Structure d’escalade aventure",
    category: "Escalade",
    age: "À partir de 3 ans",
    venue: "Parc d’aventure et centre d’entraînement",
    size: "Sur mesure",
    description: "Une structure multi-activités réunissant échelles, filets et obstacles en hauteur pour progresser dans les jeux d’escalade.",
  },
  "rock-wall-training-station": {
    name: "Station d’entraînement sur mur d’escalade",
    category: "Escalade",
    age: "À partir de 3 ans",
    venue: "École, club et centre d’activités",
    size: "Sur mesure",
    description: "Une station équipée de prises murales et d’échelles pour développer la force, la coordination et la confiance en soi.",
  },
  "soft-climbing-platform": {
    name: "Plateforme d’escalade souple",
    category: "Escalade",
    age: "À partir de 3 ans",
    venue: "Espace petite enfance et zone de jeux souples",
    size: "Sur mesure",
    description: "Une plateforme d’escalade rembourrée qui initie les plus jeunes à la hauteur, à l’équilibre et au mouvement.",
  },
  "wooden-triangle-climber": {
    name: "Triangle d’escalade en bois",
    category: "Escalade",
    age: "À partir de 3 ans",
    venue: "École maternelle et centre d’éveil",
    size: "Sur mesure",
    description: "Un triangle d’escalade compact en bois pour explorer librement le mouvement, la motricité et le jeu encadré.",
  },
  "transparent-rolling-cylinder": {
    name: "Cylindre roulant transparent",
    category: "Parcours au sol",
    age: "À partir de 3 ans",
    venue: "Centre de loisirs couvert et espace sensoriel",
    size: "Sur mesure",
    description: "Un cylindre transparent à faire rouler ou à traverser à quatre pattes, qui favorise le repérage dans l’espace et la coordination.",
  },
  "inflatable-crawl-tunnel": {
    name: "Tunnel de motricité gonflable",
    category: "Parcours au sol",
    age: "À partir de 3 ans",
    venue: "Espace événementiel et centre de jeux souples",
    size: "Sur mesure",
    description: "Un tunnel gonflable souple pour créer des parcours à quatre pattes, des circuits d’obstacles et des activités collectives imaginatives.",
  },
  "double-safety-swing": {
    name: "Balançoire double sécurisée",
    category: "Balancement",
    age: "À partir de 3 ans",
    venue: "Aire de jeux couverte et centre familial",
    size: "Sur mesure",
    description: "Une balançoire à deux places avec sièges enveloppants, conçue pour un mouvement confortable et répétitif.",
  },
  "tire-swing": {
    name: "Balançoire en forme de pneu",
    category: "Balancement",
    age: "À partir de 3 ans",
    venue: "Parc d’aventure et centre d’activités",
    size: "Sur mesure",
    description: "Une balançoire suspendue en forme de pneu qui introduit équilibre dynamique et jeu collectif dans les aménagements compacts.",
  },
  "unicorn-rocking-rider": {
    name: "Licorne à bascule",
    category: "Balancement",
    age: "À partir de 3 ans",
    venue: "Espace petite enfance et aire de jeux en magasin",
    size: "Sur mesure",
    description: "Une sympathique licorne à bascule qui apporte un mouvement doux et stimule l’imaginaire dans les espaces pour tout-petits.",
  },
  "spiral-tube-slide": {
    name: "Toboggan tubulaire en spirale",
    category: "Glisse",
    age: "À partir de 3 ans",
    venue: "Aire de jeux couverte et parc à thème",
    size: "Sur mesure",
    description: "Un toboggan fermé en spirale qui offre une descente plus longue et plus immersive au sein des structures de jeux verticales.",
  },
  "inflatable-slide-course": {
    name: "Parcours gonflable avec toboggan",
    category: "Glisse",
    age: "À partir de 3 ans",
    venue: "Espace événementiel et parc de jeux gonflables",
    size: "Sur mesure",
    description: "Un parcours souple et gonflable avec escalier et toboggan, conçu pour des circuits rapides et une grande capacité d’accueil.",
  },
  "double-playground-slide": {
    name: "Toboggan double",
    category: "Glisse",
    age: "À partir de 3 ans",
    venue: "Centre familial et cour d’école",
    size: "Sur mesure",
    description: "Un toboggan à deux pistes qui permet de jouer côte à côte et fluidifie les déplacements dans les espaces très fréquentés.",
  },
  "soft-play-slide-set": {
    name: "Ensemble de jeu souple avec toboggan",
    category: "Glisse",
    age: "À partir de 3 ans",
    venue: "Espace petite enfance et zone de jeux souples",
    size: "Sur mesure",
    description: "Un ensemble rembourré avec marches et toboggan pour s’initier au mouvement dans un environnement de jeux souples encadré.",
  },
  "square-mesh-ball-pool": {
    name: "Piscine à balles carrée en filet",
    category: "Piscine à balles",
    age: "À partir de 3 ans",
    venue: "Centre de loisirs couvert et espace familial",
    size: "Sur mesure",
    description: "Une piscine à balles carrée aux parois en filet transparentes, qui facilite la surveillance et s’adapte à divers aménagements.",
  },
  "padded-rectangle-ball-pool": {
    name: "Piscine à balles rectangulaire rembourrée",
    category: "Piscine à balles",
    age: "À partir de 3 ans",
    venue: "Espace petite enfance et zone de jeux souples",
    size: "Sur mesure",
    description: "Une vaste piscine à balles rembourrée, conçue pour un accès confortable, le jeu collectif et un entretien facile.",
  },
  "tunnel-ball-pool": {
    name: "Piscine à balles avec tunnel",
    category: "Piscine à balles",
    age: "À partir de 3 ans",
    venue: "Aire de jeux couverte et espace commercial",
    size: "Sur mesure",
    description: "Une piscine à balles ronde avec tunnel intégré, qui associe expérience sensorielle et déplacement à quatre pattes.",
  },
  "round-pop-up-ball-pool": {
    name: "Piscine à balles ronde dépliable",
    category: "Piscine à balles",
    age: "À partir de 3 ans",
    venue: "Espace événementiel et aire de jeux compacte",
    size: "Sur mesure",
    description: "Une piscine à balles ronde et compacte, adaptée aux événements temporaires, aux petits espaces et aux aménagements modulaires.",
  },
  "classic-playground-seesaw": {
    name: "Bascule classique",
    category: "Équilibre",
    age: "À partir de 3 ans",
    venue: "École, club et centre d’activités",
    size: "Sur mesure",
    description: "Une bascule classique pour deux enfants qui développe le rythme, la coopération et l’équilibre dynamique.",
  },
  "wooden-balance-beam": {
    name: "Poutre d’équilibre en bois",
    category: "Équilibre",
    age: "À partir de 3 ans",
    venue: "École et centre d’activités pour enfants",
    size: "Sur mesure",
    description: "Une poutre basse en bois pour avancer avec précision, maîtriser son corps et gagner en assurance par le mouvement.",
  },
  "arched-balance-bridge": {
    name: "Pont d’équilibre arqué",
    category: "Équilibre",
    age: "À partir de 3 ans",
    venue: "Centre de loisirs couvert et zone d’entraînement",
    size: "Sur mesure",
    description: "Un pont arqué qui introduit des variations de hauteur tout en favorisant un déplacement stable et maîtrisé.",
  },
  "suspended-rope-bridge": {
    name: "Pont de corde suspendu",
    category: "Équilibre",
    age: "À partir de 3 ans",
    venue: "Parc d’aventure et parcours d’obstacles",
    size: "Sur mesure",
    description: "Un pont suspendu qui ajoute du mouvement sous les pas et un défi d’équilibre exigeant aux parcours de jeux.",
  },
  "zigzag-stepping-beam": {
    name: "Parcours de poutres en zigzag",
    category: "Équilibre",
    age: "À partir de 3 ans",
    venue: "École, club et espace familial",
    size: "Sur mesure",
    description: "Un cheminement en zigzag pour travailler le placement des pieds, la coordination et diversifier les parcours d’obstacles.",
  },
} satisfies Record<(typeof productRecords)[number]["slug"], ProductContent>;

const solutionContent = {
  "soft-foam-toddler-zone": {
    name: "Zone petite enfance en mousse souple",
    category: "Solution de parc pour tout-petits",
    age: "À partir de 3 ans",
    venue: "Crèche et espace petite enfance",
    size: "Moyenne",
    description: "Un environnement entièrement rembourré pour tout-petits, réunissant escalade douce, glisse, expériences sensorielles et piscine à balles.",
  },
  "inflatable-obstacle-course": {
    name: "Parcours d’obstacles gonflable",
    category: "Solution de parc gonflable",
    age: "À partir de 3 ans",
    venue: "Espace de fêtes et d’événements",
    size: "Grande",
    description: "Un parcours d’aventure gonflable avec tunnels, murs d’escalade, obstacles suspendus et circuits dynamiques.",
  },
  "gym-sports-training-area": {
    name: "Espace d’entraînement sportif",
    category: "Solution de parc sportif",
    age: "À partir de 3 ans",
    venue: "Salle de sport et complexe sportif",
    size: "Grande",
    description: "Un aménagement d’entraînement complet qui combine trampolines, escalade, agilité et activités de ballon.",
  },
  "indoor-ball-pit-playground": {
    name: "Aire de jeux couverte avec piscine à balles",
    category: "Solution de parc couvert",
    age: "À partir de 3 ans",
    venue: "Centre de loisirs couvert",
    size: "Grande",
    description: "Une aire de jeux couverte à plusieurs niveaux avec toboggans, piscines à balles, modules d’escalade et parcours interconnectés.",
  },
  "water-inflatable-play-park": {
    name: "Parc aquatique gonflable",
    category: "Solution de parc aquatique",
    age: "À partir de 3 ans",
    venue: "Parc aquatique et complexe de vacances",
    size: "Grande",
    description: "Une solution de jeux aquatiques qui réunit piscines gonflables, toboggans, modules de saut et éléments interactifs.",
  },
  "wooden-outdoor-adventure-fort": {
    name: "Fort d’aventure extérieur en bois",
    category: "Solution de parc extérieur",
    age: "À partir de 3 ans",
    venue: "Parc extérieur et complexe de vacances",
    size: "Grande",
    description: "Une solution d’aventure en plein air avec tours, toboggans, défis de corde et jeux d’escalade inspirés de la nature.",
  },
} satisfies Record<(typeof solutionRecords)[number]["slug"], ProductContent>;

const projectContent = {
  "dubai-family-entertainment-center": {
    city: "Dubaï",
    country: "Émirats arabes unis",
    type: "Centre de loisirs familial haut de gamme",
  },
  "london-urban-adventure-playground": {
    city: "Londres",
    country: "Royaume-Uni",
    type: "Aire de jeux d’aventure urbaine",
  },
  "singapore-trampoline-ninja-arena": {
    city: "Singapour",
    country: "Singapour",
    type: "Arène de trampolines et parcours ninja",
  },
  "orlando-immersive-theme-park": {
    city: "Orlando",
    country: "États-Unis",
    type: "Zone immersive de parc à thème",
  },
} satisfies Record<(typeof projectRecords)[number]["id"], ProjectContent>;

const articleContent = {
  "planning-the-right-play-mix": {
    title: "Comment choisir la bonne combinaison de jeux pour votre établissement",
    category: "Planification",
    readTime: "6 min de lecture",
    excerpt: "Équilibrez les tranches d’âge, les activités physiques et les espaces imaginatifs pour exploiter au mieux chaque mètre carré.",
    heroAlt: "Aire de jeux couverte colorée à plusieurs niveaux avec toboggans, activités d’escalade et espaces de jeux ouverts",
    intro: "Une combinaison de jeux bien pensée transforme une collection d’attractions en une expérience cohérente pour les visiteurs. Elle invite chaque tranche d’âge à participer, assure une circulation fluide aux heures de pointe et met le plan d’aménagement au service des objectifs commerciaux de l’établissement.",
    sections: [
      {
        heading: "Commencez par définir les visiteurs que vous souhaitez accueillir",
        paragraphs: [
          "Une bonne combinaison de jeux repose d’abord sur un profil précis du public, et non sur une liste d’équipements. Identifiez les tranches d’âge, la durée moyenne des visites, la taille des groupes aux heures de pointe et les raisons qui inciteront les familles à choisir votre établissement. Un centre de loisirs de quartier peut avoir besoin d’une grande capacité pour les tout-petits et de lignes de vue dégagées pour les parents, tandis qu’un grand centre de loisirs familial peut proposer des parcours plus longs et plus exigeants.",
          "Distinguez les besoins des tout-petits, des enfants d’âge préscolaire, des enfants scolarisés et des adultes accompagnateurs. Chaque groupe évolue à son propre rythme et nécessite un niveau de surveillance différent. Définir ces besoins en amont empêche une attraction imposante de monopoliser l’espace au détriment de groupes de visiteurs importants.",
        ],
      },
      {
        heading: "Composez une offre d’activités équilibrée",
        paragraphs: [
          "Les meilleurs établissements alternent les niveaux d’énergie et les styles de jeu. Les activités très dynamiques créent de l’enthousiasme, les espaces imaginatifs encouragent à rejouer et les zones plus calmes permettent aux enfants de reprendre leur souffle. Grâce à cette diversité, les groupes mixtes restent plus longtemps, car chaque enfant trouve une activité adaptée à son assurance et à son humeur.",
        ],
        bullets: [
          "Jeux actifs : escalade, toboggans, trampolines et parcours d’obstacles",
          "Jeux collectifs : jeux de ballon, défis interactifs et activités de groupe",
          "Jeux d’imagination : espaces de jeu de rôle, salles thématiques et éléments sensoriels",
          "Espaces de récupération : zones pour tout-petits, coins calmes et sièges pour les parents",
        ],
      },
      {
        heading: "Planifiez conjointement la capacité et la circulation",
        paragraphs: [
          "La capacité ne se limite pas au nombre d’enfants qu’une structure peut accueillir. Les entrées, les rangements à chaussures, les salles d’anniversaire, les sanitaires, la restauration et les sièges influencent tous la fluidité des déplacements. Cartographiez l’intégralité du parcours, de l’arrivée au départ, puis testez-le selon l’affluence d’un week-end chargé plutôt que celle d’un jour de semaine moyen.",
          "Une circulation claire facilite également la surveillance. Évitez les recoins invisibles, les impasses étroites et les croisements entre les très jeunes enfants et leurs aînés qui se déplacent rapidement. Des lignes de vue dégagées autour des principaux points de décision aident le personnel à encadrer les comportements et rassurent les parents sans les obliger à suivre leurs enfants dans chaque zone.",
        ],
      },
      {
        heading: "Reliez le plan de jeux au modèle économique",
        paragraphs: [
          "Chaque grande zone doit servir un objectif commercial : attirer un public prioritaire, prolonger la durée des visites, favoriser les retours ou créer une possibilité de surclassement. Les salles d’anniversaire doivent être facilement reliées aux espaces de jeux et de service. Des défis haut de gamme peuvent offrir une progression aux visiteurs réguliers, tandis que des surfaces modulables permettent d’accueillir des programmes saisonniers sans reconstruire l’établissement.",
          "Avant d’approuver le concept, confrontez la combinaison choisie au prix d’entrée envisagé, au niveau d’effectif et au budget d’entretien. Un plan spectaculaire ne réussit que si l’exploitant peut le faire fonctionner durablement et si les visiteurs ont encore envie de revenir après leur première visite.",
        ],
      },
      {
        heading: "Un point de contrôle pratique avant la conception détaillée",
        paragraphs: [
          "Avant de passer à la conception détaillée, vérifiez que chaque tranche d’âge prioritaire bénéficie d’un parcours de jeux digne d’intérêt, que les zones très fréquentées disposent d’une capacité d’accompagnement suffisante et que le personnel peut voir et atteindre tous les espaces critiques. Ce contrôle fournit à l’équipe de conception un cahier des charges fiable et réduit les modifications coûteuses par la suite.",
        ],
      },
    ],
  },
  "easier-playground-operations": {
    title: "Cinq détails qui simplifient l’exploitation d’une aire de jeux",
    category: "Exploitation",
    readTime: "5 min de lecture",
    excerpt: "Des accès, des lignes de vue et des matériaux bien choisis peuvent simplifier le nettoyage, la gestion du personnel et l’entretien quotidien.",
    heroAlt: "Aire de jeux couverte avec piscine à balles, barrières rembourrées, toboggans et équipements sur plusieurs niveaux",
    intro: "Les performances opérationnelles se déterminent bien avant l’ouverture de l’établissement. Quelques détails de conception bien résolus peuvent raccourcir les tâches quotidiennes, améliorer la surveillance et rendre l’entretien moins perturbant pendant toute la durée de vie de l’aire de jeux.",
    sections: [
      {
        heading: "1. Prévoyez un accès direct pour le nettoyage",
        paragraphs: [
          "Le nettoyage gagne en rapidité et en fiabilité lorsque le personnel peut atteindre chaque plateforme, tunnel et élément fermé sans démonter l’attraction. Les portillons de service, panneaux amovibles et points d’accès pratiques doivent être prévus en même temps que le parcours de jeux. L’espacement des équipements doit également laisser passer le matériel utilisé pour le nettoyage quotidien et les opérations en profondeur.",
          "Accordez une attention particulière aux piscines à balles, aux angles protégés par des filets, aux sorties de toboggans et aux espaces situés sous les plateformes. Lorsque l’accès est difficile, les petites interventions sont repoussées et finissent par devenir des problèmes d’exploitation plus importants.",
        ],
      },
      {
        heading: "2. Favorisez une surveillance naturelle",
        paragraphs: [
          "De bonnes lignes de vue réduisent le nombre d’angles morts que le personnel doit contrôler et rendent la surveillance plus confortable pour les parents. Placez les activités très fréquentées de façon à ce qu’elles soient visibles depuis l’espace principal et utilisez des filets transparents ou des garde-corps ajourés lorsque les règles de sécurité le permettent. Les postes du personnel doivent donner sur les entrées, les sorties et les principaux points de transition actifs.",
          "La surveillance naturelle ne remplace pas des opérateurs formés, mais elle permet à l’équipe de repérer plus tôt les problèmes naissants et d’intervenir plus efficacement.",
        ],
      },
      {
        heading: "3. Créez des zones d’entretien clairement définies",
        paragraphs: [
          "Les commandes électriques, les composants mécaniques et le rangement des pièces détachées doivent rester accessibles au personnel autorisé sans perturber l’expérience des visiteurs. Dans la mesure du possible, séparez les parcours de service de la circulation des joueurs et prévoyez un dégagement suffisant autour des équipements soumis à des inspections régulières.",
          "Un parcours d’inspection documenté est tout aussi utile. Lorsque les contrôles suivent chaque jour la même séquence logique, les oublis sont moins probables et les changements d’équipe deviennent plus faciles à gérer.",
        ],
      },
      {
        heading: "4. Choisissez des matériaux adaptés aux conditions réelles d’utilisation",
        paragraphs: [
          "Le choix des matériaux doit tenir compte du climat, des produits de nettoyage, de la fréquentation attendue et du type de jeu. Les rembourrages très sollicités nécessitent des revêtements résistants et des coutures solides. Les sols doivent concilier amortissement des chocs, adhérence et facilité de nettoyage. Les éléments extérieurs exigent une résistance à la corrosion et aux ultraviolets adaptée au lieu d’installation.",
          "Demandez-vous à quoi ressemblera chaque finition après des nettoyages répétés, et pas seulement le jour de l’ouverture. Une palette coordonnée dotée de surfaces remplaçables dans les zones d’usure vieillit généralement mieux qu’un décor reposant sur des finitions délicates.",
        ],
      },
      {
        heading: "5. Rendez remplaçables les composants les plus sollicités",
        paragraphs: [
          "L’usure est inévitable aux entrées, sur les prises d’escalade, les éléments de frappe, les attaches de filets et les zones d’arrivée des toboggans. Des rembourrages modulaires, des fixations standardisées et des pièces de rechange clairement identifiées permettent aux exploitants de réparer un problème localisé sans fermer toute une attraction.",
          "Avant la remise du projet, procurez-vous une liste des pièces, un calendrier d’entretien et une procédure claire pour commander les remplacements. Ces documents simples préservent la disponibilité des installations et aident l’équipe d’exploitation à établir son budget sur l’ensemble du cycle de vie de l’établissement.",
        ],
      },
    ],
  },
  "from-idea-to-opening-day": {
    title: "De la première idée au jour de l’ouverture",
    category: "Guide de projet",
    readTime: "7 min de lecture",
    excerpt: "Un aperçu pratique des décisions qui font passer un projet de loisirs du concept initial à une réalisation réussie.",
    heroAlt: "Centre de loisirs familial achevé à Dubaï avec structures de jeux colorées et espaces d’activités thématiques",
    intro: "Les projets de loisirs réussis avancent grâce à une série de décisions étroitement liées. Lorsque le cahier des charges, la conception, la coordination technique et le plan de réalisation restent alignés, l’équipe peut préserver la qualité tout en maintenant un calendrier d’ouverture réaliste.",
    sections: [
      {
        heading: "Transformez l’idée commerciale en cahier des charges utile",
        paragraphs: [
          "Le cahier des charges doit relier l’expérience des visiteurs à des objectifs d’exploitation mesurables. Consignez le public cible, la superficie de l’établissement, la fourchette budgétaire, la capacité souhaitée, les attractions principales, la date d’ouverture et les exigences réglementaires locales. Ajoutez dès que possible les informations pratiques, notamment l’emplacement des poteaux, les hauteurs sous plafond, les voies d’accès et les réseaux disponibles.",
          "Un cahier des charges clair fournit aux concepteurs un cadre décisionnel et rend les premières estimations de coûts plus précises. Il doit également distinguer les éléments indispensables à l’ouverture de ceux qui pourront être ajoutés lors d’une phase ultérieure.",
        ],
      },
      {
        heading: "Développez et testez le concept",
        paragraphs: [
          "La conception initiale définit le zonage, la circulation, la valeur ludique et l’univers visuel de l’établissement. Examinez-la sous plusieurs angles : celui d’un nouveau visiteur qui cherche son chemin, d’un parent qui surveille plusieurs enfants, d’un opérateur qui intervient lors d’un incident et d’un technicien de maintenance qui doit atteindre un point de service.",
          "À ce stade, confirmez que la combinaison d’attractions correspond au public et au modèle économique. Les modifications importantes restent gérables pendant l’élaboration du concept ; elles deviennent plus lentes et plus coûteuses une fois l’ingénierie et la fabrication lancées.",
        ],
      },
      {
        heading: "Coordonnez la conception technique",
        paragraphs: [
          "La coordination détaillée permet d’intégrer les équipements de jeux au bâtiment. Les charges structurelles, la stratégie incendie, les évacuations d’urgence, l’éclairage, la ventilation, les systèmes de sprinklers, l’alimentation électrique, les revêtements de sol et le traitement acoustique doivent être étudiés comme un seul système. Le concepteur du site, le fournisseur des équipements, les bureaux d’études et l’équipe locale chargée des autorisations ont besoin de plans à jour et d’une procédure claire pour résoudre les conflits.",
          "Ne figez les dimensions critiques qu’après avoir vérifié les relevés du site et les interfaces techniques. Un processus d’approbation rigoureux protège à la fois l’intention de conception et le calendrier d’installation.",
        ],
      },
      {
        heading: "Anticipez la fabrication et la logistique",
        paragraphs: [
          "La planification de la production doit inclure l’approbation des matériaux, les contrôles qualité, le prémontage lorsque nécessaire et une séquence d’emballage documentée. La logistique mérite la même attention : mode de transport, documents douaniers, accès pour les livraisons, matériel de déchargement et stockage sécurisé sur site peuvent tous avoir une incidence sur le calendrier.",
          "L’identification des colis par zone d’installation aide l’équipe de chantier à trouver les composants dans l’ordre où elle en a besoin. Elle réduit aussi les manipulations inutiles et fiabilise les contrôles d’inventaire.",
        ],
      },
      {
        heading: "Installez, inspectez et formez",
        paragraphs: [
          "L’installation doit respecter les plans approuvés, sous une supervision qualifiée, avec un suivi de l’avancement et un examen formel des modifications apportées sur site. Avant l’ouverture, effectuez toutes les inspections requises, testez les procédures d’exploitation et résolvez chaque point critique pour la sécurité. L’exploitant doit recevoir les plans, certificats, consignes d’entretien, informations sur les pièces détachées et rapports d’inspection.",
          "La formation du personnel donne vie à l’établissement. Répétez les contrôles d’ouverture et de fermeture, les consignes aux visiteurs, la gestion des capacités, les procédures de nettoyage, l’intervention en cas d’incident et les évacuations avant d’accueillir le public.",
        ],
      },
      {
        heading: "Considérez le jour de l’ouverture comme le début des améliorations",
        paragraphs: [
          "Les premières semaines révèlent la manière dont les visiteurs utilisent réellement l’espace. Suivez les files d’attente, la durée des visites, les questions récurrentes, les problèmes d’entretien et les retours du personnel sur le terrain. De petits ajustements de la signalétique, des postes du personnel ou des horaires de séance peuvent rapidement améliorer l’expérience, tandis que les observations plus importantes doivent guider la prochaine phase de développement de l’établissement.",
        ],
      },
    ],
  },
} satisfies Record<(typeof articleRecords)[number]["slug"], ArticleContent>;

export const frenchContent = {
  productCategories: {
    jumping: "Saut",
    climbing: "Escalade",
    crawling: "Parcours au sol",
    swinging: "Balancement",
    falling: "Glisse",
    "ball-pool": "Piscine à balles",
    balance: "Équilibre",
  },
  products: productContent,
  solutions: solutionContent,
  projects: projectContent,
  articles: articleContent,
} satisfies LocalizedContent<
  (typeof productCategoryRecords)[number]["id"],
  (typeof productRecords)[number]["slug"],
  (typeof solutionRecords)[number]["slug"],
  (typeof projectRecords)[number]["id"],
  (typeof articleRecords)[number]["slug"]
>;
