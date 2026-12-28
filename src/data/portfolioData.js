export const STATS = [
  { value: 5, suffix: '', label: 'Verified Projects' },
  { value: 3, suffix: '', label: 'Core Languages' },
  { value: 1, suffix: '', label: 'IEEE INDICON 2026 Submission' },
  { value: 12, suffix: '+', label: 'Technologies Used' },
];

export const PROJECTS = [
  {
    id: '01',
    slug: 'core-java-inventory-engine',
    title: 'Core Java Inventory Engine',
    category: 'Backend & Concurrency',
    description:
      'Custom bounded JDBC connection pool, optimistic CAS locking, idempotency keys, reverse time-travel audit replay with checked arithmetic. 12 unit + 5 MySQL integration tests; 64-thread benchmark: 188,221 CAS attempts, 2,996 successes, 0 rollbacks.',
    tags: ['Core Java 17', 'Raw JDBC', 'MySQL'],
    metrics: ['188,221 CAS attempts', '2,996 successes', '0 rollbacks', '12 unit + 5 MySQL IT'],
    github: 'https://github.com/sandeep2421-hub/core-java-inventory-engine',
    images: [
      '/assets/thumbnails/core-java-inventory-engine-cover.jpg',
      '/assets/thumbnails/core-java-inventory-engine-2.svg',
      '/assets/thumbnails/core-java-inventory-engine-3.svg',
    ],
  },
  {
    id: '02',
    slug: 'mini-amazon',
    title: 'Distributed E-Commerce Microservices Platform',
    category: 'Distributed Systems',
    description:
      'Isolated Order and Inventory microservices with Orchestration-Based Saga Pattern compensating rollbacks (refund, release stock, restore cart; 366 ms median). 500+ concurrent checkout requests, 0 double-bookings.',
    tags: ['Python', 'FastAPI', 'MySQL', 'Docker'],
    metrics: ['500+ concurrent checkouts', '0 double-bookings', '366 ms median rollback'],
    github: 'https://github.com/sandeep2421-hub/mini-amazon',
    images: [
      '/assets/thumbnails/mini-amazon-cover.jpg',
      '/assets/thumbnails/mini-amazon-2.svg',
      '/assets/thumbnails/mini-amazon-3.svg',
    ],
  },
  {
    id: '03',
    slug: 'mini-redis-core-java',
    title: 'High-Performance In-Memory Key-Value Store',
    category: 'Systems & Concurrency',
    description:
      'TCP server from scratch with 16-thread ExecutorService pool, O(1) LRU cache (HashMap + sentinel DoublyLinkedList), ReentrantReadWriteLock, TTL sweeper, web dashboard. 7 JUnit tests; 0 errors across 16 concurrent clients.',
    tags: ['Core Java 17', 'Sockets', 'Multithreading', 'ReentrantReadWriteLock'],
    metrics: ['59,036 TCP reads/sec', '71,262 mixed ops/sec', '13,577,573 direct reads/sec', '7 JUnit tests'],
    github: 'https://github.com/sandeep2421-hub/mini-redis-core-java',
    images: [
      '/assets/thumbnails/mini-redis-core-java-cover.jpg',
      '/assets/thumbnails/mini-redis-core-java-2.svg',
      '/assets/thumbnails/mini-redis-core-java-3.svg',
    ],
  },
  {
    id: '04',
    slug: 'mini-drive',
    title: 'Distributed Cloud File Storage System',
    category: 'Backend & Storage',
    description:
      '5 MB chunking up to 200 MB uploads, SHA-256 deduplication returning HTTP 409 before disk writes, StreamingResponseBody 8 KB buffer for O(1) memory, HikariCP transaction-boundary separation. 18 JUnit 5 tests.',
    tags: ['Java 17', 'Spring Boot 3', 'MySQL', 'Spring Data JPA'],
    metrics: ['5 MB chunks', '200 MB max upload', 'SHA-256 dedup (409)', '18 JUnit tests'],
    github: 'https://github.com/sandeep2421-hub/mini-drive',
    images: [
      '/assets/thumbnails/mini-drive-cover.jpg',
      '/assets/thumbnails/mini-drive-2.svg',
      '/assets/thumbnails/mini-drive-3.svg',
    ],
  },
  {
    id: '05',
    slug: 'fusionflow-ai',
    title: 'FusionFlowAI: Urban Traffic Congestion Predictor',
    category: 'Applied AI',
    description:
      'Dual XGBoost architecture (historic baseline vs weather-fused) improving R² from 0.866 to 0.962 and reducing RMSE from 5.62 to 3.00 (46.6%). Dashboard with 24-hour charts, heatmaps, admin panel. IEEE INDICON 2026 (Paper ID 2468).',
    tags: ['Python', 'XGBoost', 'FastAPI', 'Next.js', 'Recharts'],
    metrics: ['R² 0.866 → 0.962', 'RMSE 5.62 → 3.00', '46.6% improvement', 'IEEE INDICON 2026'],
    github: 'https://github.com/sandeep2421-hub/FusionFlowAI',
    images: [
      '/assets/thumbnails/fusionflow-ai-cover.jpg',
      '/assets/thumbnails/fusionflow-ai-2.svg',
      '/assets/thumbnails/fusionflow-ai-3.svg',
    ],
  },
];

export const ABOUT_TECHNOLOGIES = [
  'Java 17',
  'Spring Boot',
  'Raw JDBC',
  'Python',
  'FastAPI',
  'MySQL',
  'Docker',
];

export const ABOUT_FOCUS_AREAS = [
  'Backend Engineering',
  'Distributed Systems',
  'Concurrency',
  'Applied AI',
];

export const SERVICES = [
  {
    num: '01',
    title: 'Backend APIs & Services',
    badge: 'Core',
    summary: 'Reliable REST services with Java 17, Spring Boot 3, FastAPI, and MySQL.',
  },
  {
    num: '02',
    title: 'Distributed Systems & Sagas',
    badge: null,
    summary: 'Microservice orchestration, compensating rollbacks, and idempotent workflows.',
  },
  {
    num: '03',
    title: 'Concurrency & Performance',
    badge: null,
    summary: 'Optimistic CAS locking, thread pools, read-write locks, and low-level TCP servers.',
  },
  {
    num: '04',
    title: 'Data-Intensive Backends',
    badge: null,
    summary: 'Chunked streaming storage, deduplication, audit replay, and ML inference APIs.',
  },
];

export const TECHNICAL_SKILLS = [
  {
    title: 'Core Java 17',
    stack: 'OOP · Multithreading · Collections',
    level: 'Advanced',
  },
  {
    title: 'Spring Boot 3',
    stack: 'Spring Data JPA · Raw JDBC · MySQL',
    level: 'Proficient',
  },
  {
    title: 'Python & ML',
    stack: 'FastAPI · XGBoost · Pandas',
    level: 'Proficient',
  },
  {
    title: 'Distributed Systems',
    stack: 'Saga Pattern · Optimistic Locking · Idempotency',
    level: 'Proficient',
  },
  {
    title: 'Concurrency',
    stack: 'ReentrantReadWriteLock · ExecutorService · Sockets',
    level: 'Proficient',
  },
  {
    title: 'DevOps & Tooling',
    stack: 'Docker · Docker Compose · Git · Linux',
    level: 'Proficient',
  },
];

export const TECH_STACK = [
  { name: 'Java 17', color: '#f89820', glow: 'rgba(248, 152, 32, 0.35)' },
  { name: 'Spring Boot', color: '#6db33f', glow: 'rgba(109, 179, 63, 0.35)' },
  { name: 'Raw JDBC', color: '#ef4444', glow: 'rgba(239, 68, 68, 0.35)' },
  { name: 'Python', color: '#4b8bbe', glow: 'rgba(75, 139, 190, 0.35)' },
  { name: 'FastAPI', color: '#05a38f', glow: 'rgba(5, 163, 143, 0.35)' },
  { name: 'MySQL', color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.35)' },
  { name: 'Docker', color: '#2496ed', glow: 'rgba(36, 150, 237, 0.35)' },
  { name: 'Git', color: '#f05032', glow: 'rgba(240, 80, 50, 0.35)' },
  { name: 'Linux', color: '#facc15', glow: 'rgba(250, 204, 21, 0.35)' },
  { name: 'XGBoost', color: '#ff6b6b', glow: 'rgba(255, 107, 107, 0.35)' },
  { name: 'Next.js', color: '#ffffff', glow: 'rgba(255, 255, 255, 0.25)' },
  { name: 'Recharts', color: '#22d3ee', glow: 'rgba(34, 211, 238, 0.35)' },
];

export const CONTACT_INFO = {
  name: 'Kota Sandeep Kumar',
  role: 'Backend & Distributed Systems Engineer',
  location: 'Vellore, Tamil Nadu, India',
  phone: '+91 6281754852',
  email: 'kotasandeepkumar2006@gmail.com',
  whatsappUrl:
    'https://wa.me/916281754852?text=Hi%20Sandeep%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect.',
  telUrl: 'tel:+916281754852',
  githubUrl: 'https://github.com/sandeep2421-hub',
  linkedinUrl: 'https://linkedin.com/in/kota-sandeep-kumar-a13b8a379',
  portfolioUrl: 'https://kota-sandeep-kumar-portfolio.vercel.app/',
  resumeUrl: '/resume.pdf',
  resumeFilename: 'Kota_Sandeep_Kumar_Resume.pdf',
};
