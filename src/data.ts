import { UserProfile, ForumPost, WeeklyChallenge, Trophy, Habit, Counselor, TaskItem, CommunityNews, ImportantAlert } from './types';

export const initialUserProfile: UserProfile = {
  name: 'Javier Morales',
  fullName: 'Javier Alejandro Morales Pérez',
  avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBa1_7ioXplV3sX2oYz2JfkldeTdLboAhU2FBBWtZK72t1rmiR5JAtTlOUDz5vmJ_SJNhEwT43lrL1o8UhJW8CVcfuaVxLF2rzHG6a0COQ2Gg_T8fg328Cn0sasbxRgnnrpHxBE9ESjBeDA-jCx5LW-8PPZmkeRXow8rV6FpmzIAd67IxP6DOvC3xDZ-5Gte9f6OOmjlfHdgn_uJiMY4ThN3id96QfXFduCxVYIzBM9ELr7fAbyREXShmzLlxdGd68MIL--A_ivZipU',
  grade: 'Grado 11',
  weight: 68,
  height: 1.75,
  birthplace: 'Bogotá, Colombia',
  birthdate: '2006-03-15',
  nextAppointment: 'Consejería (16:00)',
  habitProgress: 60,
  pendingTasks: 3,
  activeChallenges: 1,
  trophiesCount: 3,
  streakDays: 5,
  points: 125,
  rachaProtegidaCount: 0
};

export const initialPosts: ForumPost[] = [];

export const initialChallenges: WeeklyChallenge[] = [
  {
    id: 'challenge-1',
    title: 'HÁBITO DE ÉXITO',
    description: 'Publica un consejo práctico o tip de estudio en el Foro Comunitario',
    points: 50,
    progress: 'Completado',
    completed: true,
    icon: 'emoji_events',
    badge: 'Hábito de Éxito',
    type: 'educational'
  },
  {
    id: 'challenge-2',
    title: 'ENFOQUE TOTAL',
    description: 'Dedica 30 minutos de meditación o respiración diaria guiada',
    points: 30,
    progress: '0/1',
    completed: false,
    icon: 'timer',
    type: 'mindfulness'
  },
  {
    id: 'challenge-3',
    title: 'HIDRATACIÓN DIARIA',
    description: 'Asegúrate de beber al menos 2 litros de agua durante el día',
    points: 20,
    progress: '0/1',
    completed: false,
    icon: 'water_drop',
    type: 'fitness'
  }
];

export const initialTrophies: Trophy[] = [
  {
    id: 'trophy-1',
    title: 'Hábito del Éxito - Story',
    subtitle: 'Por compartir tu primer consejo de bienestar exitosamente.',
    type: 'gold',
    icon: 'trophy',
    earnedAt: '2026-05-20'
  },
  {
    id: 'trophy-2',
    title: 'Organización en 1 Reto',
    subtitle: 'Por completar todos tus compromisos de la primera semana.',
    type: 'gold',
    icon: 'trophy',
    earnedAt: '2026-05-25'
  },
  {
    id: 'trophy-3',
    title: 'Puntualidad',
    subtitle: 'Por asistir sin retrasos a tus citas de consejería agendadas.',
    type: 'gold',
    icon: 'trophy',
    earnedAt: '2026-05-28'
  },
  {
    id: 'trophy-4',
    title: 'Mente Serena',
    subtitle: 'Por mantener una racha de raches en la sección de retos mindfulness.',
    type: 'silver',
    icon: 'award',
    earnedAt: '2026-05-15'
  },
  {
    id: 'trophy-5',
    title: 'Soporte Empático',
    subtitle: 'Por reaccionar y responder positivamente a 5 publicaciones.',
    type: 'silver',
    icon: 'sentiment_satisfied',
    earnedAt: '2026-05-10'
  }
];

export const initialHabits: Habit[] = [
  {
    id: 'habit-1',
    name: 'Beber agua',
    weekStatus: [true, false, true, false, false, false, false],
    category: 'Salud'
  },
  {
    id: 'habit-2',
    name: 'Matemáticas Avanzadas Tarea 1',
    weekStatus: [true, true, false, false, false, false, false],
    category: 'Académico'
  },
  {
    id: 'habit-3',
    name: 'Ensayo Historia',
    weekStatus: [false, false, false, false, false, false, false],
    category: 'Académico'
  }
];

export const initialCounselors: Counselor[] = [
  {
    id: 'counselor-1',
    name: 'Dra. Ana López',
    role: 'Psicóloga',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200',
    specialty: 'Apoyo emocional y manejo del estrés escolar.',
    isAvailableNow: true,
    hours: '14:00 - 16:00',
    rating: 5.0
  },
  {
    id: 'counselor-2',
    name: 'Lic. Carlos Ruiz',
    role: 'Profesor de Matemáticas y Tutor',
    avatar: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200',
    specialty: 'Orientación académica y resolución de retos escolares.',
    isAvailableNow: true,
    hours: '14:00 - 16:00',
    rating: 4.8
  },
  {
    id: 'counselor-3',
    name: 'Profesor Bomilia',
    role: 'Profesor de Matemáticas',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=200',
    specialty: 'Tutor de álgebra avanzada y cálculo.',
    isAvailableNow: false,
    hours: '16:00 - 18:00',
    rating: 4.5
  },
  {
    id: 'counselor-4',
    name: 'Psicóloga Mariana Vargas',
    role: 'Terapeuta Cognitivo Conductual',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    specialty: 'Manejo de ansiedad ante exámenes e impulsividad.',
    isAvailableNow: true,
    hours: '15:00 - 17:00',
    rating: 5.0
  },
  {
    id: 'counselor-5',
    name: 'Dr. Alejandro Gómez',
    role: 'Orientador de Carrera',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    specialty: 'Planificación de vida estudiantil, orientación y elección vocacional.',
    isAvailableNow: false,
    hours: '12:00 - 15:00',
    rating: 4.9
  },
  {
    id: 'peer-1',
    name: 'Lucía Fernández',
    role: 'Compañera',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    specialty: 'Consejería de pares y técnicas de estudio recomendadas.',
    isAvailableNow: false,
    hours: '16:00 - 18:00',
    isPeer: true,
    rating: 4.9
  },
  {
    id: 'peer-2',
    name: 'Matías García',
    role: 'Compañero',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    specialty: 'Organizador estudiantil de semanas de exámenes.',
    isAvailableNow: false,
    hours: '16:00 - 18:00',
    isPeer: true,
    rating: 4.7
  },
  {
    id: 'peer-3',
    name: 'Peer Coach Samuel Mejía',
    role: 'Compañero Senior',
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=200',
    specialty: 'Estrategias de lectura activa ultra rápida y resúmenes de alto nivel.',
    isAvailableNow: true,
    hours: '14:00 - 19:00',
    isPeer: true,
    rating: 4.8
  },
  {
    id: 'peer-4',
    name: 'Peer Coach Valentina Ortiz',
    role: 'Compañera Senior',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    specialty: 'Gestión saludable del tiempo escolar, sueño correcto y hábitos sanos.',
    isAvailableNow: true,
    hours: '16:00 - 20:00',
    isPeer: true,
    rating: 5.0
  }
];

export const initialTasks: TaskItem[] = [
  {
    id: 'task-1',
    title: 'Matemáticas',
    type: 'Tarea',
    day: 'Lunes'
  },
  {
    id: 'task-2',
    title: 'Ensayo',
    type: 'Tarea',
    day: 'Lunes'
  },
  {
    id: 'task-3',
    title: 'Reunión Grupo',
    type: 'Reunión',
    day: 'Lunes'
  },
  {
    id: 'task-4',
    title: 'Matemáticas',
    type: 'Tarea',
    day: 'Martes'
  }
];

export const initialCommunityNews: CommunityNews[] = [
  {
    id: 'news-1',
    title: 'Nuevo artículo: Técnicas de Estudio',
    description: 'Descubre cómo mejorar tu comprensión lectora con el método Cornell.',
    category: 'Artículos',
    icon: 'menu_book'
  },
  {
    id: 'news-2',
    title: 'Racha de Retos Semanales - ¡5 Días!',
    description: 'Javier y otros 42 compañeros están participando activamente esta semana.',
    category: 'Retos',
    icon: 'local_fire_department'
  },
  {
    id: 'news-3',
    title: 'Comentario destacado en Experiencias',
    description: '"La puntualidad nos ayuda a reducir la ansiedad previa al examen" por Mateo.',
    category: 'Comentarios',
    icon: 'chat_bubble'
  }
];

export const initialAlerts: ImportantAlert[] = [
  {
    id: 'alert-1',
    title: 'SEMANA DE EXÁMENES FINALIZA',
    date: '15/07'
  },
  {
    id: 'alert-2',
    title: 'ENTREGA DE PROYECTO BIENESTAR',
    date: '15/07'
  },
  {
    id: 'alert-3',
    title: 'CHARLA VIRTUAL DE CONVIVENCIA',
    date: '08/07'
  },
  {
    id: 'alert-4',
    title: 'TALLER DE MANEJO DE ESTRÉS',
    date: '27/07'
  }
];
