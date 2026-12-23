// =========================================================
//  Datos del portfolio
//  Toda la info del sitio vive acá. Cambiá estos valores
//  para actualizar tu perfil, proyectos, etc.
// =========================================================

export const profile = {
  name: 'Leandro Matías Garro',
  shortName: 'Leandro Garro',
  age: 19,
  birthday: '17/07',
  location: 'Pilar, Buenos Aires, Argentina',
  education: [
    {
      title: 'Licenciatura en Sistemas',
      institution: 'Universidad Nacional de General Sarmiento (UNGS)',
    },
    {
      title: 'Tecnicatura Universitaria en Informática',
      institution: 'Universidad Nacional de General Sarmiento (UNGS)',
    },
  ],
  role: 'Programador Backend',
  tagline: 'Transformando la lógica en soluciones logísticas',
  subtitle: 'Estudiante de Sistemas | Python & Django | Buscando mi primer desafío profesional',
  email: 'leandro.garro.dev@gmail.com',
  github: 'https://github.com/LeandroGarro',
  linkedin: 'https://www.linkedin.com/in/leandro-garro/',
  availability: 'Remoto · Part-time · Full-time',
};

export const certifications = [
  { name: 'Inglés B2', institution: 'Cambridge English', year: 'Certificado oficial' },
  { name: 'Python', institution: 'CoderHouse', year: 'Curso completado' },
  { name: 'Frontend Developer', institution: 'CoderHouse', year: 'Curso completado' },
];

export const manifesto = [
  {
    number: '01',
    title: 'Aprendizaje rápido',
    text: 'Mi mayor virtud no es lo que ya sé, sino la velocidad con la que aprendo lo que me falta. Cada concepto nuevo es un reto, no un obstáculo.',
  },
  {
    number: '02',
    title: 'Flexibilidad total',
    text: 'Remoto, part-time o full-time. Me adapto a las necesidades del equipo y del proyecto, sin que el horario sea una barrera.',
  },
  {
    number: '03',
    title: 'Inglés B2 certificado',
    text: 'Acredito el nivel B2 de Cambridge. Leo documentación, sigo tutoriales y me comunico con fluidez en entornos técnicos en inglés.',
  },
  {
    number: '04',
    title: 'ADN logístico',
    text: 'Crecí en una familia donde la logística es el idioma de casa. Conozco el negocio desde adentro y quiero construir el software que lo optimice.',
  },
];

export const typewriterPhrases = [
  'python backend.py --logística',
  'sys.init(optimización)',
  'Leandro Garro — Dev en formación',
  'import transport_engine',
  'while learning: build()',
];

export const skills = {
  backend: [
    { name: 'Python', level: 85, note: 'Avanzado' },
    { name: 'Django', level: 75, note: 'Framework principal' },
    { name: 'SQL', level: 70, note: 'Bases de datos relacionales' },
  ],
  frontend: [
    { name: 'HTML5', level: 85 },
    { name: 'CSS3', level: 75 },
    { name: 'Bootstrap', level: 70 },
    { name: 'JavaScript', level: 45, note: 'En aprendizaje' },
  ],
  tools: [
    { name: 'Git / GitHub', level: 75 },
    { name: 'Ofimática', level: 90, note: 'Excel · PowerPoint · Word (avanzado)' },
  ],
};

export const projects = [
  {
    title: 'Taller Mecánico — Sistema Web y Turnos',
    category: 'Web / Fullstack / Sistema de Gestión',
    description:
      'Aplicación web desarrollada en Django para un taller mecánico. Permite registrarse, iniciar sesión, gestionar un perfil con avatar, reservar turnos para revisión del vehículo (con seguimiento de atención desde el panel admin) y explorar un catálogo de productos y proveedores con buscador y CRUD exclusivo para staff.',
    tech: ['Python', 'Django', 'SQLite', 'Pillow', 'HTML / CSS'],
    highlights: ['Registro, login y perfil editable con foto de avatar',
      'Reserva de turnos con control de estado en Django Admin',
      'CRUD de productos y proveedores con buscador y permisos de staff'],
    color: 'amber',
    link: 'https://github.com/LeanGarro/Proyecto_Final', // link a mi perfil, después pongo el repo específico
  },
  {
    title: 'Sistema de Gestión — Estudio de Pilates',
    category: 'Web / Fullstack / Sistema de Gestión',
    description:
      'Aplicación web hecha para un estudio de pilates real que necesitaba dejar de depender de planillas de Excel. Centraliza en un solo lugar la gestión de alumnas, turnos y asistencia, cuponeras de recuperación, liquidación de profesores, inventario, finanzas con auditoría y un panel de inicio con gráficos',
    tech: ['Python', 'Django 5', 'SQLite / PostgreSQL', 'Bootstrap', 'Chart.js'],
    highlights: ['Agenda automática con cupos y alertas médicas',
      'Permisos por rol, auditoría y liquidaciones',
      'Instalador para Windows (Inno Setup + VBS)',],
    color: 'blue',
    link: 'https://github.com/LeanGarro/proyecto_pilates', // TODO: poner el repo específico
  },
  {
    title: 'RemitoScan — Procesador de Remitos',
    category: 'Backend / Automatización & OCR',
    description:
      'Sistema backend para el procesamiento automático de remitos logísticos. Recibe PDFs escaneados multipágina, los divide y procesa de forma asíncrona aplicando OCR para extraer datos estructurados, derivándolos a una cola de revisión humana con trazabilidad completa.',
    tech: ['Python 3.11+', 'Django 5', 'Django REST Framework', 'PostgreSQL 16', 'Celery', 'Redis', 'Tesseract OCR', 'Docker'],
    highlights: ['Procesamiento asíncrono', 'Arquitectura modular y auditable', 'Calidad y entorno listo para escalar'],
    color: 'emerald',
    link: 'https://github.com/LeanGarro/remitoscan', // TODO: poner el repo específico
  },
  {
    title: 'Landing Page de Portafolio',
    category: 'Frontend / Desarrollo Web',
    description:
      'Sitio web estático tipo landing page diseñado para presentarme como desarrollador y centralizar mis proyectos. Construido desde cero sin frameworks pesados, priorizando una estructura clara, carga rápida y navegación sencilla.',
    tech: ['HTML', 'CSS3', 'JavaScript', 'Bootstrap'],
    highlights: ['Arquitectura liviana', 'Diseño adaptable', 'Organización modular'],
    color: 'rose',
    link: 'https://github.com/LeanGarro/Portafolio-Personal-main',
  },
];

// Sectores del ADN logístico (para el SVG interactivo)
export const sectors = [
  {
    id: 'alimentos',
    label: 'Distribución\nAlimentaria',
    icon: '🚚',
    position: { x: 18, y: 22 },
    description:
      'Distribución nacional de alimentos — conozco los desafíos de la cadena de frío y los plazos ajustados.',
  },
  {
    id: 'carnes',
    label: 'Carnes y\nPerecibles',
    icon: '🥩',
    position: { x: 78, y: 22 },
    description:
      'Logística de carnes y productos perecederos — sé lo crítico que es el tracking en tiempo real.',
  },
  {
    id: 'cargas',
    label: 'Cargas\nGenerales',
    icon: '📦',
    position: { x: 18, y: 72 },
    description:
      'Transporte de cargas generales y retail — he visto cómo la falta de integración entre sistemas genera pérdidas.',
  },
  {
    id: 'farmaceutica',
    label: 'Logística\nFarmacéutica',
    icon: '💊',
    position: { x: 78, y: 72 },
    description:
      'Logística farmacéutica — tengo presente que hay productos que requieren trazabilidad absoluta y condiciones especiales.',
  },
];

export const CENTER = { x: 48, y: 47 };
