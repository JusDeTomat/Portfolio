// ─────────────────────────────────────────────────────────────
//  Tout le contenu du portfolio est ici : modifie ce fichier
//  pour mettre à jour le site, pas besoin de toucher au reste.
// ─────────────────────────────────────────────────────────────
import type { ImageMetadata } from 'astro';
import docpme from '../assets/projects/docpme.jpg';
import langton from '../assets/projects/langton.png';
import amazeing from '../assets/projects/amazeing.png';

export const profile = {
  firstName: 'Mathis',
  lastName: 'Bichet',
  role: 'Étudiant développeur à 42 Lyon',
  location: 'Lyon, France',
  tagline:
    "J'apprends en construisant : algorithmes en C, outils en Python et, de plus en plus, des projets autour de l'IA.",
  email: 'mat.bichet73@gmail.com',
  github: 'https://github.com/JusDeTomat',
  githubHandle: 'JusDeTomat',
  // linkedin: 'https://www.linkedin.com/in/...',
};

export const about = [
  "Je suis étudiant à 42 Lyon, une école d'informatique sans cours magistraux ni professeurs : on progresse projet après projet, en cherchant par soi-même et en confrontant son code à celui des autres.",
  "Ce fonctionnement en peer learning m'a appris à lire du code qui n'est pas le mien, à expliquer mes choix et à corriger ceux des autres. J'aime particulièrement comprendre ce qui se passe sous le capot : gestion mémoire en C, concurrence, algorithmes de recherche de chemin, et aujourd'hui la façon dont un modèle de langage retrouve et cite ses sources.",
];

export const skills: { label: string; items: string[] }[] = [
  { label: 'Langages', items: ['Python', 'C', 'HTML', 'CSS'] },
  {
    label: 'Notions & outils',
    items: ['Git', 'Make', 'Pygame', 'Threads POSIX', 'Réseaux TCP/IP', 'LLM & RAG'],
  },
  { label: 'Méthodes', items: ['Peer learning', 'Code review', 'Travail en binôme'] },
];

export type Project = {
  title: string;
  summary: string;
  tags: string[];
  repo: string;
  image?: ImageMetadata;
  imageAlt?: string;
  context?: string;
};

const gh = (repo: string) => `${profile.github}/${repo}`;

/** Projets mis en avant, avec capture d'écran */
export const featured: Project[] = [
  {
    title: 'DocPME',
    summary:
      "Application de bureau qui répond aux questions des employés à partir des documents internes de l'entreprise, en citant toujours ses sources. Tout reste en local : documents, index et historique. Dossiers synchronisés, recherche plein texte, aperçu du passage cité, FR/EN.",
    tags: ['Python', 'JavaScript', 'RAG', 'Mistral / Ollama'],
    repo: gh('Sourcia'),
    image: docpme,
    imageAlt: "Interface de DocPME : une réponse avec sa source surlignée dans l'aperçu du document",
    context: 'Projet personnel',
  },
  {
    title: "Langton's Ant",
    summary:
      "Simulation interactive de la fourmi de Langton : deux règles simples, et pourtant un chaos de 10 000 étapes avant l'apparition de « l'autoroute ». Avec un éditeur pour dessiner sa propre grille de départ.",
    tags: ['Python', 'Pygame', 'Automate cellulaire'],
    repo: gh('Langtons-Ant'),
    image: langton,
    imageAlt: "La fourmi de Langton construisant l'autoroute après la phase chaotique",
    context: 'Projet personnel',
  },
  {
    title: 'A-Maze-ing',
    summary:
      'Générateur de labyrinthes configurable par fichier texte : labyrinthes parfaits ou aléatoires, export hexadécimal, affichage interactif avec résolution du chemin.',
    tags: ['Python', 'Algorithmes', 'MLX'],
    repo: gh('A-maze-ing'),
    image: amazeing,
    imageAlt: 'Labyrinthe généré avec le motif 42 au centre et le chemin solution en jaune',
    context: '42 · en binôme',
  },
];

/** Autres projets, affichés en grille */
export const projects: Project[] = [
  {
    title: 'RAG against the machine',
    summary:
      "Système RAG qui répond à des questions sur le code de vLLM : index BM25, récupération des passages pertinents, puis génération par Qwen3-0.6B en local sur CPU. Qualité mesurée en recall@k.",
    tags: ['Python', 'BM25', 'LLM'],
    repo: gh('RAG-against_the_machine'),
    context: '42',
  },
  {
    title: 'Call Me Maybe',
    summary:
      "Pipeline de function calling sur un petit LLM : le décodage est contraint token par token pour ne produire que des appels de fonction JSON valides.",
    tags: ['Python', 'Transformers', 'PyTorch'],
    repo: gh('Call-Me-Maybe'),
    context: '42',
  },
  {
    title: 'Fly-in',
    summary:
      'Routage de plusieurs drones dans un réseau contraint avec un Dijkstra modifié (coûts par zone, routage séquentiel), et visualisation 3D.',
    tags: ['Python', 'Dijkstra', 'Raylib'],
    repo: gh('Fly-in'),
    context: '42',
  },
  {
    title: 'Pac-Man',
    summary:
      'Jeu Pac-Man jouable sur des labyrinthes générés : quatre fantômes, super pac-gommes, niveaux et tableau des scores.',
    tags: ['Python', 'Pygame CE'],
    repo: gh('Pac-man'),
    context: '42 · en binôme',
  },
  {
    title: 'Codexion',
    summary:
      'Simulation de concurrence en C : chaque « codeur » est un thread qui se dispute des ressources partagées, avec ordonnanceur et détection de famine.',
    tags: ['C', 'pthreads', 'Mutex'],
    repo: gh('Codexion'),
    context: '42',
  },
  {
    title: 'push_swap',
    summary:
      'Trier une pile avec un jeu d’instructions limité en un minimum de coups. Trois algorithmes, choisis automatiquement selon le désordre de l’entrée.',
    tags: ['C', 'Algorithmes de tri'],
    repo: gh('push-swap'),
    context: '42 · en binôme',
  },
  {
    title: 'NetPractice',
    summary:
      'Dix niveaux de configuration de réseaux simulés : adressage IP, masques de sous-réseau, passerelles et routage.',
    tags: ['Réseaux', 'TCP/IP'],
    repo: gh('NetPractice'),
    context: '42',
  },
];

/** Fondamentaux en C, affichés en liste compacte */
export const basics = [
  { title: 'libft', desc: 'Ma propre bibliothèque standard C', repo: gh('libft') },
  { title: 'ft_printf', desc: 'Réimplémentation de printf', repo: gh('printf') },
  { title: 'get_next_line', desc: 'Lecture ligne par ligne d’un fd', repo: gh('get_next_line') },
];

export type Step = { title: string; place: string; date?: string; text?: string };

export const journey: Step[] = [
  {
    title: 'Cursus développeur',
    place: '42 Lyon',
    date: 'En cours',
    text: 'Pédagogie par projets et peer learning : C, Python, algorithmique, réseaux, IA.',
  },
  {
    title: 'Stage — Direction des systèmes d’information',
    place: 'Léon Grosse',
    date: '1 semaine',
    text: 'Découverte du fonctionnement d’une DSI en entreprise.',
  },
  {
    title: 'Baccalauréat',
    place: 'Obtenu',
  },
];
