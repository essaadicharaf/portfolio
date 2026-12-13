export const profile = {
  name: 'Charaf Eddine Essaadi',
  email: 'essaadi.charaf@gmail.com',
  linkedin: 'https://www.linkedin.com/in/essaadicharafeddine',
  github: 'https://github.com/essaadicharaf',
  cv: 'cv-charaf-eddine-essaadi.pdf',
};

export const skills = [
  { group: { fr: 'Front-End', en: 'Front-End' }, items: ['React.js', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { group: { fr: 'Back-End', en: 'Back-End' }, items: ['PHP', 'Laravel', 'API REST'] },
  { group: { fr: 'Bases de données', en: 'Databases' }, items: ['SQL', 'MySQL'] },
  { group: { fr: 'Outils & workflow', en: 'Tools & workflow' }, items: ['Docker', 'Git', 'GitHub', 'Jira', 'Figma'] },
];

export const projects = [
  {
    id: 'floradesk',
    title: 'FloraDesk',
    image: 'final-floradesk.png',
    description: {
      fr: "Application web de gestion de pépinière : inventaire complet (références, quantités, valeur du stock en DH), alertes de stock critique, recherche/filtres/tris, CRUD, et météo agricole par ville avec conseil d'arrosage.",
      en: 'Nursery management web app: full inventory (references, quantities, stock value in MAD), critical-stock alerts, search/filters/sorting, CRUD, and agricultural weather by city with watering advice.',
    },
    tech: ['JavaScript ES6+', 'Fetch API', 'Open-Meteo', 'Tailwind CSS', 'LocalStorage'],
    demo: 'https://essaadicharaf.github.io/floradesk-pepiniere-meteo/',
    code: 'https://github.com/essaadicharaf/floradesk-pepiniere-meteo',
  },
  {
    id: 'le-dex',
    title: 'Le Dex et mes équipes',
    image: 'final-le-dex.png',
    description: {
      fr: 'Catalogue Digimon connecté à une API REST : recherche par nom, filtre par type (Vaccine/Data/Virus/Free), tri côté serveur, fiche détaillée, CRUD complet avec validation, équipe sauvegardée.',
      en: 'Digimon catalogue connected to a REST API: search by name, filter by type (Vaccine/Data/Virus/Free), server-side sorting, detailed sheet, full CRUD with validation, saved team.',
    },
    tech: ['JavaScript ES6+', 'API REST', 'json-server', 'Tailwind CSS', 'LocalStorage', 'SessionStorage'],
    code: 'https://github.com/essaadicharaf/Le-Dex-et-mes-equipes',
  },
  {
    id: 'empereur',
    title: 'Empereur, Citoyen, Esclave',
    image: 'final-empereur.png',
    description: {
      fr: "Jeu de cartes stratégique en 12 manches contre l'ordinateur : suspense avant révélation, égalités et changements de camp, profils joueurs en CRUD, historique des parties avec filtres et anonymisation des joueurs supprimés.",
      en: 'Strategic card game in 12 rounds against the computer: suspense before reveal, draws and camp changes, player profiles in CRUD, match history with filters and anonymisation of deleted players.',
    },
    tech: ['JavaScript ES6+', 'Tailwind CSS', 'LocalStorage'],
    code: 'https://github.com/essaadicharaf/Empereur-Citoyen-Esclave',
  },
];

export const education = [
  {
    school: 'YouCode Safi – UM6P',
    degree: { fr: 'Développeur Web Full-Stack', en: 'Full-Stack Web Developer' },
    period: '2026 – 2028',
    detail: {
      fr: 'Formation de 2 ans : première année Développeur Web Full-Stack, avec un stage de 2 mois en entreprise.',
      en: '2-year programme: first year Full-Stack Web Development, with a 2-month company internship.',
    },
  },
  {
    school: 'Fondation Abda',
    degree: { fr: 'Formation en Informatique et Gestion', en: 'Training in Computer Science and Management' },
    period: '2025 – présent',
    detail: { fr: '', en: '' },
  },
  {
    school: 'ISTA NTIC Safi',
    degree: {
      fr: 'Diplôme de Technicien Spécialisé en Développement Informatique',
      en: 'Specialized Technician Diploma in Software Development',
    },
    period: '2019 – 2021',
    detail: { fr: '', en: '' },
  },
];

export const languages = [
  { name: { fr: 'Arabe', en: 'Arabic' }, level: { fr: 'Langue maternelle', en: 'Native' } },
  { name: { fr: 'Français', en: 'French' }, level: { fr: 'Professionnel', en: 'Professional' } },
  { name: { fr: 'Anglais', en: 'English' }, level: { fr: 'Technique', en: 'Technical' } },
];

export const t = {
  fr: {
    role: 'Développeur Web Full-Stack',
    badge: 'Recherche stage · avril–juin 2027',
    heroText:
      "Étudiant à YouCode Safi – UM6P, je construis des applications web complètes, du front-end React au back-end PHP/Laravel. Je recherche un stage de 2 mois d'avril à juin 2027.",
    viewProjects: 'Voir mes projets',
    downloadCv: 'Télécharger mon CV',
    contactMe: 'Me contacter',
    nav: { about: 'À propos', skills: 'Compétences', projects: 'Projets', education: 'Formation', contact: 'Contact' },
    aboutTitle: 'À propos',
    aboutText:
      "Développeur web full-stack en formation à YouCode Safi – UM6P (formation de 2 ans, 2026–2028), avec un Diplôme de Technicien Spécialisé en Développement Informatique (ISTA NTIC Safi). Je travaille avec PHP, Laravel, React.js, JavaScript et SQL, et je cherche un stage de 2 mois en entreprise d'avril à juin 2027.",
    languagesTitle: 'Langues',
    skillsTitle: 'Compétences',
    projectsTitle: 'Projets',
    demo: 'Démo en ligne',
    code: 'Code source',
    educationTitle: 'Formation',
    contactTitle: 'Travaillons ensemble',
    contactText: 'Un stage, un projet, une question ? Écrivez-moi.',
    copyEmail: "Copier l'e-mail",
    emailCopied: 'E-mail copié ✓',
    stats: [
      { value: '3', label: 'Projets réalisés' },
      { value: '15', label: 'Technologies & outils' },
      { value: '2 ans', label: 'De formation' },
      { value: '3', label: 'Langues' },
    ],
  },
  en: {
    role: 'Full-Stack Web Developer',
    badge: 'Seeking internship · April–June 2027',
    heroText:
      'Student at YouCode Safi – UM6P, I build complete web applications, from React front-end to PHP/Laravel back-end. I am looking for a 2-month internship from April to June 2027.',
    viewProjects: 'View my projects',
    downloadCv: 'Download my CV',
    contactMe: 'Contact me',
    nav: { about: 'About', skills: 'Skills', projects: 'Projects', education: 'Education', contact: 'Contact' },
    aboutTitle: 'About',
    aboutText:
      'Full-stack web developer in training at YouCode Safi – UM6P (2-year programme, 2026–2028), with a Specialized Technician Diploma in Software Development (ISTA NTIC Safi). I work with PHP, Laravel, React.js, JavaScript and SQL, and I am looking for a 2-month company internship from April to June 2027.',
    languagesTitle: 'Languages',
    skillsTitle: 'Skills',
    projectsTitle: 'Projects',
    demo: 'Live demo',
    code: 'Source code',
    educationTitle: 'Education',
    contactTitle: "Let's work together",
    contactText: 'An internship, a project, a question? Write to me.',
    copyEmail: 'Copy email',
    emailCopied: 'Email copied ✓',
    stats: [
      { value: '3', label: 'Projects built' },
      { value: '15', label: 'Technologies & tools' },
      { value: '2 years', label: 'Of training' },
      { value: '3', label: 'Languages' },
    ],
  },
};
