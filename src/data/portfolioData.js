export const STATS = [
  { value: 5, suffix: '', label: 'Verified Projects' },
  { value: 3, suffix: '', label: 'Core Languages' },
  { value: 1, suffix: '', label: 'IEEE INDICON 2026 Submission' },
  { value: 12, suffix: '+', label: 'Technologies Used' },
];

const project = (id, slug, title, category, description, tags, metrics, github) => ({
  id, slug, title, category, description, tags, metrics, github,
  images: ['/profile.png'],
});

export const PROJECTS = [
  project('01', 'core-java-inventory-engine', 'Core Java Inventory Engine', 'Concurrency & Data Integrity',
    'A concurrency-safe inventory engine built with Core Java 17, raw JDBC, and MySQL.',
    ['Core Java 17', 'Raw JDBC', 'MySQL'],
    ['188,221 CAS attempts', '2,996 successes', '0 rollbacks', '12 unit + 5 MySQL IT tests'],
    'https://github.com/sandeep2421-hub/core-java-inventory-engine'),
  project('02', 'mini-amazon', 'Distributed E-Commerce Microservices Platform', 'Distributed Systems',
    'A distributed e-commerce platform designed to preserve checkout correctness under concurrency and rollback.',
    ['Python', 'FastAPI', 'MySQL', 'Docker'],
    ['500+ concurrent checkouts', '0 double-bookings', '366 ms median rollback'],
    'https://github.com/sandeep2421-hub/mini-amazon'),
  project('03', 'mini-redis-core-java', 'High-Performance In-Memory Key-Value Store', 'Systems & Performance',
    'A multithreaded in-memory key-value store with TCP sockets and ReentrantReadWriteLock.',
    ['Core Java 17', 'Sockets', 'Multithreading', 'ReentrantReadWriteLock'],
    ['59,036 TCP reads/sec', '71,262 mixed ops/sec', '13,577,573 direct reads/sec', '7 JUnit tests'],
    'https://github.com/sandeep2421-hub/mini-redis-core-java'),
  project('04', 'mini-drive', 'Distributed Cloud File Storage System', 'Storage & Backend',
    'A Spring Boot file storage backend with chunked uploads, SHA-256 deduplication, and relational persistence.',
    ['Java 17', 'Spring Boot 3', 'MySQL', 'Spring Data JPA'],
    ['5 MB chunks', '200 MB max upload', 'SHA-256 dedup (409)', '18 JUnit tests'],
    'https://github.com/sandeep2421-hub/mini-drive'),
  project('05', 'FusionFlowAI', 'FusionFlowAI: Urban Traffic Congestion Predictor', 'Applied AI & Research',
    'An urban traffic congestion prediction system combining XGBoost, a FastAPI backend, and a Next.js interface.',
    ['Python', 'XGBoost', 'FastAPI', 'Next.js'],
    ['R² 0.866 → 0.962', 'RMSE 5.62 → 3.00', '46.6% improvement', 'IEEE INDICON 2026 (Paper ID 2468)'],
    'https://github.com/sandeep2421-hub/FusionFlowAI'),
];

export const ABOUT_TECHNOLOGIES = ['Core Java 17', 'Spring Boot 3', 'Python', 'FastAPI', 'MySQL', 'Docker'];
export const ABOUT_FOCUS_AREAS = ['Backend Engineering', 'Distributed Systems', 'Applied AI'];

export const SERVICES = [
  { num: '01', title: 'Backend APIs & Services', badge: 'Specialty' },
  { num: '02', title: 'Distributed Systems & Sagas', badge: null },
  { num: '03', title: 'Concurrency & Performance', badge: null },
  { num: '04', title: 'Data-Intensive Backends', badge: null },
];

export const TECHNICAL_SKILLS = [
  { title: 'Core Java & Programming', stack: 'Core Java 17 · OOP · Collections', level: 'Advanced' },
  { title: 'Concurrency & Systems', stack: 'Multithreading · ReentrantReadWriteLock · ExecutorService · Sockets', level: 'Advanced' },
  { title: 'Backend Engineering', stack: 'Spring Boot 3 · Spring Data JPA · Raw JDBC · FastAPI', level: 'Proficient' },
  { title: 'Data & Distributed Systems', stack: 'MySQL · Distributed Systems · Saga Pattern · Optimistic Locking · Idempotency', level: 'Proficient' },
  { title: 'AI & Machine Learning', stack: 'Python · XGBoost', level: 'Proficient' },
  { title: 'Tools & Platforms', stack: 'Docker · Git · Linux', level: 'Proficient' },
];

export const TECH_STACK = [
  { name: 'Java', color: '#f89820', glow: 'rgba(248, 152, 32, 0.35)' },
  { name: 'Python', color: '#4b8bbe', glow: 'rgba(75, 139, 190, 0.35)' },
  { name: 'MySQL', color: '#38bdf8', glow: 'rgba(56, 189, 248, 0.35)' },
  { name: 'Spring Boot', color: '#6db33f', glow: 'rgba(109, 179, 63, 0.35)' },
  { name: 'FastAPI', color: '#05a38f', glow: 'rgba(5, 163, 143, 0.35)' },
  { name: 'Docker', color: '#2496ed', glow: 'rgba(36, 150, 237, 0.35)' },
];

export const CONTACT_INFO = {
  phone: '+91 6281754852',
  email: 'kotasandeepkumar2006@gmail.com',
  whatsappUrl: 'https://wa.me/916281754852',
  telUrl: 'tel:+916281754852',
  githubUrl: 'https://github.com/sandeep2421-hub',
  linkedinUrl: 'https://linkedin.com/in/kota-sandeep-kumar-a13b8a379',
};
