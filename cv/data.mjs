/* ═══════════════════════════════════════════════
   Données uniques des CV : une seule source pour les 7 modèles.
   Modifier ici, puis relancer :  node cv/build-cv.mjs
   ═══════════════════════════════════════════════ */

export const person = {
  firstName: 'Saif Eddine',
  lastName: 'Bouallegui',
  title: 'Étudiant en développement mobile',
  status: 'Master professionnel en Ingénierie du Développement Mobile (en cours)',
  location: 'Gabès, Tunisie',
  phone: '+216 20 518 373',
  email: 'boualleguisaifeddine@gmail.com',
  linkedin: 'linkedin.com/in/saif-eddine-bouallegui-31769825b',
  github: 'github.com/Sayf-eddyne',
  portfolio: 'saif-eddine-portfolio.onrender.com',
  target: 'Stage ou mission freelance en développement mobile (Android, Flutter, React Native)',
};

export const profile =
  "Étudiant en Master professionnel en Ingénierie du Développement Mobile, titulaire d'une Licence en Informatique de Gestion " +
  "(spécialité Business Information Systems). Je conçois des applications Android natives (Kotlin, Jetpack Compose, MVVM) et " +
  "multiplateformes (Flutter, React Native), de l'interface jusqu'à l'API REST et la base de données, avec une attention " +
  'particulière à la sécurité et à la qualité du code.';

export const education = [
  {
    period: '2025 – 2027',
    start: 'Sept. 2025',
    end: 'en cours',
    degree: 'Master professionnel en Ingénierie du Développement Mobile',
    school: 'Institut Supérieur de Gestion de Gabès (ISG Gabès)',
    place: 'Gabès, Tunisie',
    details: 'Développement Android natif et multiplateforme, architecture logicielle, sécurité mobile, back-end et API.',
  },
  {
    period: '2022 – 2025',
    start: 'Sept. 2022',
    end: 'Juin 2025',
    degree: 'Licence en Informatique de Gestion, spécialité Business Information Systems',
    school: 'Institut Supérieur de Gestion de Gabès (ISG Gabès)',
    place: 'Gabès, Tunisie',
    details: "Systèmes d'information, bases de données, programmation Java, développement web.",
  },
];

/* Compétences par catégorie */
export const skills = [
  ['Langages', ['Kotlin', 'Java', 'Dart', 'TypeScript', 'JavaScript', 'SQL']],
  ['Mobile', ['Android SDK', 'Jetpack Compose', 'Material 3', 'Flutter', 'React Native', 'Expo', 'Expo Router']],
  ['Architecture', ['MVVM', 'Clean Architecture', 'StateFlow', 'Coroutines', 'WorkManager', 'Riverpod']],
  ['Back-end et API', ['NestJS', 'Node.js', 'API REST', 'JWT', 'Swagger', 'Prisma']],
  ['Bases de données', ['PostgreSQL', 'MySQL', 'SQLite', 'Room', 'Redis', 'Firebase']],
  ['Sécurité', ['AES-GCM', 'Android Keystore', 'SHA-256', 'Argon2', 'Gestion des rôles']],
  ['Web', ['React', 'Vite', 'Three.js', 'GSAP', 'JavaFX', 'Solidity et Web3 (fondamentaux)']],
  ['Outils et méthodes', ['Git', 'GitHub', 'Docker', 'Figma', 'Canva', 'Scrum', 'OKR']],
];

/* Projets — `cycle` : période réelle de réalisation */
export const projects = [
  {
    id: 'mobileguard',
    name: 'MobileGuard',
    subtitle: "Application Android d'analyse de sécurité",
    context: 'Projet de Master',
    cycle: 'master',
    stack: ['Kotlin', 'Jetpack Compose', 'Material 3', 'MVVM', 'StateFlow', 'Room', 'WorkManager', 'AES-GCM', 'Android Keystore'],
    bullets: [
      "Analyse 100 % locale des applications installées : permissions sensibles, source d'installation, obsolescence, signature SHA-256 et composants exportés.",
      "Calcul d'un score de risque explicable, avec rapport statistique, dossier d'investigation et analyse des APK en lecture seule.",
      'Chiffrement des résultats en AES-GCM avec Android Keystore ; 90 tests automatisés réussis, 0 échec.',
    ],
  },
  {
    id: 'isgconnect',
    name: 'ISG Connect',
    subtitle: 'Réseau social universitaire',
    context: 'Projet de Master · en développement',
    cycle: 'master',
    stack: ['Flutter', 'Dart', 'Riverpod', 'NestJS', 'TypeScript', 'Prisma', 'PostgreSQL', 'Redis', 'Docker'],
    bullets: [
      "Application mobile pour les étudiants de l'ISG de Gabès : profils, publications, commentaires, abonnements, signalements, modération et notifications.",
      'API REST sécurisée (authentification JWT, rôles, hachage Argon2), documentée avec Swagger et conteneurisée avec Docker.',
    ],
  },
  {
    id: 'smartexchange',
    name: 'SmartExchange',
    subtitle: "Marketplace mobile d'achat, de vente et d'échange",
    context: 'Projet de Master',
    cycle: 'master',
    stack: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'Clerk', 'Neon PostgreSQL', 'Object Storage'],
    bullets: [
      "Marketplace entre particuliers en Tunisie : annonces avec photos, carte et géolocalisation, messagerie et offres d'échange.",
      'Authentification avec Clerk, stockage des images en Object Storage, données dans PostgreSQL ; paiement par D17, Ooredoo et carte.',
    ],
  },
  {
    id: 'portfolio',
    name: 'Portfolio web 3D',
    subtitle: 'Site personnel interactif',
    context: 'Projet personnel',
    cycle: 'master',
    stack: ['React', 'Vite', 'Three.js', 'React Three Fiber', 'GSAP', 'Lenis'],
    bullets: [
      'Conception et mise en ligne d’un portfolio responsive avec scènes 3D et animations au défilement, déployé en continu (GitHub, Render).',
    ],
  },
  {
    id: 'eggs',
    name: "Gestion d'un fournisseur d'œufs",
    subtitle: 'Application Android',
    context: 'Projet académique',
    cycle: 'master',
    stack: ['Kotlin', 'Android', 'SQLite', 'Coroutines'],
    bullets: ["Application Android de gestion pour un fournisseur d'œufs, avec stockage local SQLite et Coroutines."],
  },
  {
    id: 'travel',
    name: 'Carnet de voyage',
    subtitle: 'Application Android',
    context: 'Projet académique',
    cycle: 'master',
    stack: ['Java', 'Android', 'Maps API', 'SQLite'],
    bullets: ['Carnet de voyage Android avec carte (Maps API) et stockage local SQLite.'],
  },
  {
    id: 'freelance',
    name: 'Freelance Tunisien',
    subtitle: 'Application de mise en relation',
    context: 'Projet académique',
    cycle: 'master',
    stack: ['Flutter', 'Dart', 'Firebase', 'API REST'],
    bullets: ['Application Flutter de mise en relation de freelances tunisiens, avec back-end Firebase.'],
  },
  {
    id: 'supply',
    name: "Chaîne d'approvisionnement",
    subtitle: 'Application blockchain',
    context: 'Projet de Licence',
    cycle: 'licence',
    stack: ['React', 'Solidity', 'Web3', 'Node.js'],
    bullets: ["Suivi d'une chaîne d'approvisionnement sur la blockchain : contrats Solidity et interface React."],
  },
  {
    id: 'clubs',
    name: 'Gestion des clubs universitaires',
    subtitle: 'Application de bureau',
    context: 'Projet de Licence',
    cycle: 'licence',
    stack: ['Java', 'JavaFX', 'JDBC', 'MySQL'],
    bullets: ['Application de bureau JavaFX de gestion des clubs universitaires, connectée à MySQL via JDBC.'],
  },
];

export const certifications = [
  { name: 'Scrum Fundamentals Certified (SFC)', org: 'SCRUMstudy (VMEdu)', date: 'Octobre 2026', extra: 'ID 1202618' },
  { name: 'OKR Fundamentals Certified (OKRFC)', org: 'OKRstudy (VMEdu)', date: 'Octobre 2026', extra: 'ID 1202440' },
  { name: 'Networking Basics', org: 'Cisco Networking Academy', date: 'Janvier 2025', extra: 'Score 78 %' },
  { name: 'Formation IA générative', org: 'Module de formation', date: '', extra: 'Transformers et LLM, DALL-E, Stable Diffusion, Text-to-Speech' },
];

/* Niveaux CECR fournis par Saif Eddine */
export const languages = [
  { name: 'Arabe', level: 'Langue maternelle', cefr: 'native', dots: 5 },
  { name: 'Français', level: 'Intermédiaire avancé (B2)', cefr: 'B2', dots: 4 },
  { name: 'Anglais', level: 'Élémentaire (A2)', cefr: 'A2', dots: 2 },
];

export const softSkills = ["Esprit d'analyse", 'Travail en équipe', 'Communication', 'Organisation', 'Créativité'];

/* Regroupement par domaine de compétence (CV fonctionnel et mixte) */
export const competencyAreas = [
  {
    title: 'Développement Android natif',
    items: [
      'Application de sécurité MobileGuard en Kotlin et Jetpack Compose (Material 3), architecture MVVM avec StateFlow, Room et WorkManager.',
      "Applications Android en Kotlin et en Java (gestion d'un fournisseur d'œufs, carnet de voyage avec Maps API) avec persistance SQLite.",
    ],
  },
  {
    title: 'Développement multiplateforme',
    items: [
      'Réseau social universitaire ISG Connect en Flutter avec gestion d’état Riverpod.',
      "Marketplace SmartExchange en React Native (Expo, TypeScript) : annonces, géolocalisation, messagerie, offres d'échange et paiement.",
      'Application Freelance Tunisien en Flutter avec Firebase.',
    ],
  },
  {
    title: 'Back-end, API et données',
    items: [
      'API REST NestJS en TypeScript avec Prisma, PostgreSQL et Redis, documentée avec Swagger et conteneurisée avec Docker.',
      'Modélisation et exploitation de bases PostgreSQL, MySQL et SQLite ; intégration de Firebase et de Neon PostgreSQL.',
    ],
  },
  {
    title: 'Sécurité applicative',
    items: [
      'Chiffrement AES-GCM avec Android Keystore, contrôle d’intégrité par signature SHA-256 et score de risque explicable.',
      'Authentification JWT, gestion des rôles et hachage des mots de passe avec Argon2.',
    ],
  },
  {
    title: 'Qualité, méthode et gestion de projet',
    items: [
      '90 tests automatisés réussis sur MobileGuard ; code organisé selon les principes de la Clean Architecture.',
      'Certifié Scrum Fundamentals et OKR Fundamentals ; suivi de version avec Git et GitHub.',
    ],
  },
];
