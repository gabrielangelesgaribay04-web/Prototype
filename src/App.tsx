import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Home, 
  Settings, 
  LogOut, 
  Bell, 
  Clock, 
  MessageSquare, 
  User, 
  BookOpen, 
  Leaf, 
  Activity, 
  AlertTriangle, 
  CheckCircle2, 
  Heart, 
  MoreVertical, 
  Reply, 
  ShieldCheck, 
  Flame, 
  Trophy, 
  Calendar, 
  ChevronRight, 
  Plus, 
  X, 
  Play, 
  Check, 
  Award, 
  UserPlus, 
  Smile, 
  HelpCircle, 
  Edit3, 
  MapPin, 
  Minus,
  Search,
  CheckSquare,
  Globe,
  Sparkles,
  ShoppingBag,
  Coins,
  Shield,
  ShieldAlert,
  Coffee
} from 'lucide-react';
import { 
  UserProfile, 
  ForumPost, 
  WeeklyChallenge, 
  Trophy as TrophyType, 
  Habit, 
  Counselor, 
  TaskItem, 
  ChatMessage, 
  ImportantAlert,
  DailyChallenge,
  DayChallenges
} from './types';
import { 
  initialUserProfile, 
  initialPosts, 
  initialChallenges, 
  initialTrophies, 
  initialHabits, 
  initialCounselors, 
  initialTasks, 
  initialCommunityNews, 
  initialAlerts 
} from './data';
import { researchGroundedChallenges } from './retosData';
import { EduCareTechIcon } from './components/EduCareTechIcon';

export default function App() {
  // Navigation & Core States
  const [activeTab, setActiveTab] = useState<'inicio' | 'consejeria' | 'panel_bienestar' | 'foro'>('inicio');
  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const saved = localStorage.getItem('educaretech_profile');
      return saved ? JSON.parse(saved) : initialUserProfile;
    } catch {
      return initialUserProfile;
    }
  });
  const [posts, setPosts] = useState<ForumPost[]>(initialPosts);
  const [challenges, setChallenges] = useState<WeeklyChallenge[]>(initialChallenges);
  const [selectedChallengeDay, setSelectedChallengeDay] = useState<'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo'>('Lunes');
  const [allDaysChallenges, setAllDaysChallenges] = useState<DayChallenges[]>(researchGroundedChallenges);
  const [trophies, setTrophies] = useState<TrophyType[]>(initialTrophies);
  const [habits, setHabits] = useState<Habit[]>(initialHabits);
  const [counselors, setCounselors] = useState<Counselor[]>(initialCounselors);
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [alerts, setAlerts] = useState<ImportantAlert[]>(initialAlerts);
  const [decorations, setDecorations] = useState<Array<{ id: string; emoji: string; top: string; left: string; size: string; delay: string; x?: number; y?: number }>>(() => {
    try {
      const saved = localStorage.getItem('educaretech_decorations');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [purchasedDecorators, setPurchasedDecorators] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('educaretech_purchased_decorators');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  
  // Responsividad y Vista de componentes (Ejemplos de Móvil, Tablet, Escritorio)
  const [viewportMode, setViewportMode] = useState<'full' | 'desktop' | 'tablet' | 'mobile'>('full');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sincronización de hora funcional con time.cloudflare.com
  const [currentTime, setCurrentTime] = useState('14:15:00');
  const [timeOffset, setTimeOffset] = useState<number>(0);
  const [timeSyncSource, setTimeSyncSource] = useState<'Cloudflare' | 'Local'>('Local');

  const getSyncedFormattedDate = () => {
    const now = new Date(Date.now() + timeOffset);
    const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const monthNames = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    
    const dayName = dayNames[now.getDay()];
    const dayNum = now.getDate();
    const monthName = monthNames[now.getMonth()];
    const year = now.getFullYear();
    
    return `${dayName}, ${dayNum} de ${monthName} de ${year}`;
  };

  const getSyncedServerDateString = () => {
    const now = new Date(Date.now() + timeOffset);
    const yyyy = now.getFullYear();
    const mm = String(now.getMonth() + 1).padStart(2, '0');
    const dd = String(now.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  };

  const getSyncedDayName = (): 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo' => {
    const now = new Date(Date.now() + timeOffset);
    const dayNames: ('Domingo' | 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado')[] = [
      'Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'
    ];
    const name = dayNames[now.getDay()];
    // Standardize to Lunes if there's any mismatch, but the array is full
    return name === 'Domingo' ? 'Domingo' : name;
  };

  // Edición interactiva de experiencias y consejos (Foro / Inicio)
  const [editingPostId, setEditingPostId] = useState<string | null>(null);
  const [editedPostTitle, setEditedPostTitle] = useState('');
  const [editedPostBody, setEditedPostBody] = useState('');

  // Input states
  const [newPostText, setNewPostText] = useState('');
  const [newPostTitle, setNewPostTitle] = useState('');
  const [replyingToPostId, setReplyingToPostId] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  
  // Alert interactive trigger
  const [newAlertTitle, setNewAlertTitle] = useState('');
  const [newAlertDate, setNewAlertDate] = useState('15/07');
  const [showAlertForm, setShowAlertForm] = useState(false);

  // Habits interactive trigger
  const [newHabitName, setNewHabitName] = useState('');
  const [newHabitCategory, setNewHabitCategory] = useState('Salud');
  const [showHabitForm, setShowHabitForm] = useState(false);
  const [habitTab, setHabitTab] = useState<'crear' | 'historial'>('crear');

  // Personal details editor trigger with avatar change support
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [unlockedZenInsignia, setUnlockedZenInsignia] = useState<boolean>(() => {
    try {
      return localStorage.getItem('educaretech_zen_insignia') === 'true';
    } catch {
      return false;
    }
  });
  const [editedName, setEditedName] = useState(profile.fullName);
  const [editedWeight, setEditedWeight] = useState(profile.weight);
  const [editedHeight, setEditedHeight] = useState(profile.height);
  const [editedBirthplace, setEditedBirthplace] = useState(profile.birthplace);
  const [editedBirthdate, setEditedBirthdate] = useState(profile.birthdate);
  const [editedAvatar, setEditedAvatar] = useState(profile.avatar);

  // Sync state modifications to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('educaretech_profile', JSON.stringify(profile));
    } catch (e) {
      console.error("Failed to save profile", e);
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem('educaretech_decorations', JSON.stringify(decorations));
    } catch (e) {
      console.error("Failed to save decorations", e);
    }
  }, [decorations]);

  useEffect(() => {
    try {
      localStorage.setItem('educaretech_purchased_decorators', JSON.stringify(purchasedDecorators));
    } catch (e) {
      console.error("Failed to save purchased decorators", e);
    }
  }, [purchasedDecorators]);

  useEffect(() => {
    try {
      localStorage.setItem('educaretech_zen_insignia', unlockedZenInsignia ? 'true' : 'false');
    } catch (e) {
      console.error("Failed to save zen insignia", e);
    }
  }, [unlockedZenInsignia]);

  // Wellness objectives additions
  const [newShortObjective, setNewShortObjective] = useState('Mejorar hidratación');
  const [newLongObjective, setNewLongObjective] = useState('Aprender meditación');
  const [objectivesList, setObjectivesList] = useState<{ short: string; long: string }[]>([
    { short: 'Mejorar hidratación', long: 'Aprender meditación' }
  ]);
  const [showObjectivesForm, setShowObjectivesForm] = useState(false);

  // Planning Scheduler
  const [selectedDay, setSelectedDay] = useState<'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo'>('Lunes');
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState('Tarea');
  const [showTaskForm, setShowTaskForm] = useState(false);

  // Counseling Chats state
  const [activeChatCounselor, setActiveChatCounselor] = useState<Counselor | null>(null);
  const [chatMessages, setChatMessages] = useState<{ [key: string]: ChatMessage[] }>({});
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // Interactive Quiz / Trivia game states
  const [showTrivia, setShowTrivia] = useState(false);
  const [currentTriviaIndex, setCurrentTriviaIndex] = useState(0);
  const [triviaAnswers, setTriviaAnswers] = useState<boolean[]>([]);
  const [triviaFinished, setTriviaFinished] = useState(false);
  const [triviaRewardClaimed, setTriviaRewardClaimed] = useState(false);

  // Video sugerido popovers
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  // Nuevos Estados para Ajustes de Temas y Visualización del Calendario
  const [selectedTheme, setSelectedTheme] = useState<'claro' | 'lectura' | 'ocaso' | 'bosque' | 'siena' | 'asfalto'>('claro');
  const [isCalendarModalOpen, setIsCalendarModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);

  // Estados para Vista Extensa del Calendario (Múltiples meses/años y modo semana/mes)
  const [calendarYear, setCalendarYear] = useState<number>(2026);
  const [calendarMonth, setCalendarMonth] = useState<number>(5); // 0-indexed (0=Enero, 5=Junio)
  const [calendarViewMode, setCalendarViewMode] = useState<'month' | 'week'>('month');

  // Estados para desafío semanal de 1 semana y selección del calendario de retos
  const [isWeeklyChallengeCompleted, setIsWeeklyChallengeCompleted] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem('educaretech_weekly_completed_2026-05-31-2026-06-06');
      return saved === 'true';
    } catch {
      return false;
    }
  });
  const [selectedCalendarDate, setSelectedCalendarDate] = useState<string>('2026-06-01');

  useEffect(() => {
    localStorage.setItem('educaretech_weekly_completed_2026-05-31-2026-06-06', String(isWeeklyChallengeCompleted));
  }, [isWeeklyChallengeCompleted]);

  // Nuevos Ajustes para Idioma y Formato del Reloj
  const [selectedLanguage, setSelectedLanguage] = useState<'es' | 'en' | 'fr'>('es');
  const [use24HourFormat, setUse24HourFormat] = useState<boolean>(false);
  const [showSeconds, setShowSeconds] = useState<boolean>(false);

  // Estados de Configuración Avanzada para Cuidar la Vista y Accesibilidad
  const [blueLightFilter, setBlueLightFilter] = useState<number>(0); // 0 - 60% overlay
  const [brightnessFilter, setBrightnessFilter] = useState<number>(0); // 0 - 70% dimming
  const [readingFontSize, setReadingFontSize] = useState<'pequena' | 'normal' | 'grande' | 'extra'>('normal');
  const [visualBorders, setVisualBorders] = useState<'redondeado' | 'recto' | 'extra_redondeado'>('redondeado');
  const [audioFeedback, setAudioFeedback] = useState<boolean>(true);

  // Estados para Planner con horarios y recurrencia
  const [newTaskTime, setNewTaskTime] = useState<string>('12:00');
  const [newTaskRecurrence, setNewTaskRecurrence] = useState<'none' | 'daily' | 'weekly' | 'monthly'>('none');

  // Status badges or notifications info
  const [streakMessage, setStreakMessage] = useState('¡Estás en racha de 5 días! Haz Check-In para sumar racha.');
  const [hasCheckedInToday, setHasCheckedInToday] = useState(false);
  
  // Checked days for the mini calendar
  const [checkedCalendarDays, setCheckedCalendarDays] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('educaretech_checked_dates');
      return saved ? JSON.parse(saved) : [
        '2026-05-28',
        '2026-05-29',
        '2026-05-30',
        '2026-05-31',
      ];
    } catch {
      return [
        '2026-05-28',
        '2026-05-29',
        '2026-05-30',
        '2026-05-31',
      ];
    }
  });

  const checkedDaysRef = React.useRef<string[]>(checkedCalendarDays);

  // Guardar checkedCalendarDays en localStorage y mantener Ref sincronizada
  useEffect(() => {
    try {
      localStorage.setItem('educaretech_checked_dates', JSON.stringify(checkedCalendarDays));
    } catch (e) {
      console.error(e);
    }
    checkedDaysRef.current = checkedCalendarDays;
  }, [checkedCalendarDays]);

  // Sincronizar el estado hasCheckedInToday con los días de racha
  useEffect(() => {
    const todayStr = getSyncedServerDateString();
    setHasCheckedInToday(checkedCalendarDays.includes(todayStr));
  }, [checkedCalendarDays, timeOffset]);

  // Accordion for "Estrategias para mejorar"
  const [activeStrategyIndex, setActiveStrategyIndex] = useState<number | null>(0);

  // States for counseling filtering and dynamic peer matcher
  const [selectedCounselorCategory, setSelectedCounselorCategory] = useState<'todos' | 'psicologos' | 'tutores' | 'compañeros'>('todos');
  const [peerSearchStatus, setPeerSearchStatus] = useState<'ideal' | 'buscando' | 'conectado'>('ideal');
  const [connectedPeer, setConnectedPeer] = useState<Counselor | null>(null);

  // Initialize chats
  useEffect(() => {
    const initialChats: { [key: string]: ChatMessage[] } = {};
    counselors.forEach(c => {
      initialChats[c.id] = [
        {
          id: `msg-welcome-${c.id}`,
          sender: c.name,
          text: `¡Hola Javier! Soy ${c.name} (${c.role}). ¿En qué te puedo apoyar hoy? Recuerda que este es un espacio seguro y completamente confidencial.`,
          timestamp: '14:10',
          isUser: false
        }
      ];
    });
    setChatMessages(initialChats);
  }, []);

  // Sincronizar automáticamente la hora con time.cloudflare.com desde el backend proxy
  useEffect(() => {
    const fetchSyncedTime = async () => {
      try {
        const start = Date.now();
        const res = await fetch('/api/time');
        const data = await res.json();
        if (data.success && typeof data.time === 'number') {
          const lat = (Date.now() - start) / 2;
          const localNow = Date.now();
          const offset = (data.time + lat) - localNow;
          setTimeOffset(offset);
          setTimeSyncSource(data.source === 'time.cloudflare.com' ? 'Cloudflare' : 'Local');
          console.log(`Hora oficial sincronizada con ${data.source}. Diferencia: ${offset}ms.`);
        }
      } catch (err) {
        console.warn('Falla de conexión con el proxy de hora, usando fallback local:', err);
      }
    };
    fetchSyncedTime();
    const interval = setInterval(fetchSyncedTime, 300000); // Sincroniza cada 5 minutos
    return () => clearInterval(interval);
  }, []);

  // Establecer la fecha seleccionada del calendario de retos y los valores iniciales de navegación a la fecha de hoy sincronizada con el servidor al cargar
  useEffect(() => {
    const todayStr = getSyncedServerDateString();
    setSelectedCalendarDate(todayStr);
    const now = new Date(Date.now() + timeOffset);
    setCalendarYear(now.getFullYear());
    setCalendarMonth(now.getMonth());
  }, [timeOffset]);

  // Actualizar la hora funcional cada segundo basado en el offset e incluyendo formato de 12h/24h y segundos
  useEffect(() => {
    const updateTime = () => {
      const now = new Date(Date.now() + timeOffset);
      let hVal = now.getHours();
      const m = String(now.getMinutes()).padStart(2, '0');
      const s = String(now.getSeconds()).padStart(2, '0');
      
      let ampm = '';
      if (!use24HourFormat) {
        ampm = hVal >= 12 ? ' PM' : ' AM';
        hVal = hVal % 12;
        if (hVal === 0) hVal = 12;
      }
      const h = String(hVal).padStart(2, '0');
      
      const timeStr = showSeconds ? `${h}:${m}:${s}` : `${h}:${m}`;
      setCurrentTime(`${timeStr}${ampm}`);
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [timeOffset, use24HourFormat, showSeconds]);

  // Compute habit score dynamically
  const totalSlotsChecked = habits.reduce((acc, h) => {
    return acc + h.weekStatus.filter(Boolean).length;
  }, 0);
  const totalSlots = habits.length * 7;
  const currentProgress = totalSlots > 0 ? Math.round((totalSlotsChecked / totalSlots) * 100) : 60;

  // Sync challenges list with our newly made psychological weekly challenges
  useEffect(() => {
    const activeWeeklyChallenge: WeeklyChallenge = {
      id: 'week-simulated-active',
      title: 'PLAN SEMANAL ASERTIVO 📚',
      description: 'Define un plan detallado para todas tus materias e identifica el obstáculo número uno que podrías tener esta semana de exámenes.',
      points: 50,
      progress: isWeeklyChallengeCompleted ? 'Completado' : '0/1',
      completed: isWeeklyChallengeCompleted,
      icon: 'calendar_month',
      type: 'educational'
    };
    setChallenges([activeWeeklyChallenge]);
  }, [isWeeklyChallengeCompleted]);

  // Sync state stats back of profile
  useEffect(() => {
    setProfile(prev => ({
      ...prev,
      habitProgress: currentProgress,
      pendingTasks: tasks.length,
      activeChallenges: allDaysChallenges.flatMap(d => d.dailyChallenges).filter(dc => !dc.completed).length + (isWeeklyChallengeCompleted ? 0 : 1),
      trophiesCount: trophies.length
    }));
  }, [currentProgress, tasks, allDaysChallenges, trophies, isWeeklyChallengeCompleted]);

  // Real-time streak message controller based on daily challenges finished
  useEffect(() => {
    const currentDayData = allDaysChallenges.find(d => d.dayName === selectedChallengeDay);
    if (currentDayData) {
      const completedCount = currentDayData.dailyChallenges.filter(dc => dc.completed).length;
      if (completedCount >= 3) {
        if (hasCheckedInToday) {
          setStreakMessage(`¡Racha mantenida hoy! Tienes ${profile.streakDays} días de racha activa. Has completado ${completedCount}/5 retos.`);
        } else {
          setStreakMessage(`¡Suficientes retos diarios! Has hecho ${completedCount}/5 retos. Haz Check-In para extender tu racha (+1 día).`);
        }
      } else {
        setStreakMessage(`Llevas ${completedCount}/5 retos diarios hoy (${selectedChallengeDay}). Completa al menos 3 para extender/mantener tu racha de ${profile.streakDays} días.`);
      }
    }
  }, [allDaysChallenges, selectedChallengeDay, hasCheckedInToday, profile.streakDays]);

  // Check-In handler
  const handleCheckIn = () => {
    const todayStr = getSyncedServerDateString();
    if (checkedDaysRef.current.includes(todayStr) || checkedCalendarDays.includes(todayStr) || hasCheckedInToday) {
      alert('¡Ya has acreditado tu racha de hoy!');
      return;
    }

    const currentDayData = allDaysChallenges.find(d => d.dayName === getSyncedDayName()) || allDaysChallenges[0];
    const completedDailyCount = currentDayData.dailyChallenges.filter(dc => dc.completed).length;

    if (completedDailyCount < 3) {
      alert(`⚠️ ¡No cumples la meta! Para mantener tu racha necesitas completar mínimo 3 retos diarios del día actual (Llevas ${completedDailyCount}/5). ¡Completa ${3 - completedDailyCount} retos más!`);
      return;
    }

    // Registrar racha de manera síncrona y prevenir ráfaga de clics
    checkedDaysRef.current.push(todayStr);
    setCheckedCalendarDays(prev => {
      if (!prev.includes(todayStr)) {
        return [...prev, todayStr];
      }
      return prev;
    });

    setHasCheckedInToday(true);
    setProfile(prev => ({
      ...prev,
      streakDays: prev.streakDays + 1
    }));
    
    // Auto complete the weekly challenge of the selected day
    setAllDaysChallenges(prev => prev.map(day => {
      if (day.dayName === getSyncedDayName()) {
        return {
          ...day,
          weeklyChallenge: {
            ...day.weeklyChallenge,
            completed: true,
            progress: 'Completado'
          }
        };
      }
      return day;
    }));
  };

  // Función para simular emparejamiento aleatorio con compañeros activos de la comunidad
  const startPeerMatching = () => {
    setPeerSearchStatus('buscando');
    setTimeout(() => {
      const peerOptions = counselors.filter(c => c.isPeer);
      const randomPeer = peerOptions[Math.floor(Math.random() * peerOptions.length)] || peerOptions[0];
      setConnectedPeer(randomPeer);
      setPeerSearchStatus('conectado');
    }, 2000);
  };

  // Algoritmo dinámico que genera 5 retos diarios y 1 desafío semanal conectado con bases científicas
  const generateChallengesForWeek = () => {
    const dailyPool = [
      {
        title: "Regla del 20/20/20",
        description: "Cada 20 minutos de pantalla, mira un objeto a 20 pies (6 metros) de distancia durante 20 segundos.",
        category: "Bienestar",
        psychologicalBasis: "Prevención de fatiga visual y micro-descansos de atención"
      },
      {
        title: "Estiramiento del Gato",
        description: "Realiza 5 estiramientos suaves del área cervical y hombros tras periodos largos sentado.",
        category: "Físico",
        psychologicalBasis: "Propiocepción corporal y liberación de cortisol acumulado"
      },
      {
        title: "Micro-meditación vagal",
        description: "Detén tus actividades 1 minuto, inhala profundamente en 4 tiempos y exhala en 6 tiempos.",
        category: "Enfoque",
        psychologicalBasis: "Estimulación del nervio vago y ralentización cardíaca"
      },
      {
        title: "Comer la Rana Primero",
        description: "Selecciona tu actividad académica más pesada y finalízala primero de tu agenda diaria.",
        category: "Priorización",
        psychologicalBasis: "Teoría de Brian Tracy (Eat That Frog) sobre procrastinación"
      },
      {
        title: "Visualización Reconstructiva",
        description: "Escribe o visualiza por 3 minutos tus metas logradas al terminar tu jornada.",
        category: "Mentalidad",
        psychologicalBasis: "Reestructuración cognitiva conductual asertiva"
      },
      {
        title: "Paseo de Atención Plena",
        description: "Camina 10 minutos prestando total atención a los sonidos y sensaciones del entorno.",
        category: "Higiene",
        psychologicalBasis: "Teoría de la restauración de la atención de Kaplan"
      },
      {
        title: "Autocompasión de Neff",
        description: "Si cometes un error hoy, háblate con el mismo cariño que le tendrías a tu mejor amigo.",
        category: "Mentalidad",
        psychologicalBasis: "Entrenamiento de autocompasión y reducción de exigencia destructiva"
      },
      {
        title: "Limpieza Digital Express",
        description: "Elimina 10 pestañas en tu navegador que ya no utilices para disminuir distractores.",
        category: "Organización",
        psychologicalBasis: "Reducción de carga cognitiva ambiental"
      },
      {
        title: "Reconocimiento Colaborativo",
        description: "Escribe un mensaje de apoyo sincero a un compañero valorando su esfuerzo.",
        category: "Social",
        psychologicalBasis: "Optimismo situacional y fortalecimiento del soporte social"
      },
      {
        title: "Filtro de Sonidos Nocivos",
        description: "Estudia un bloque de 30 minutos sin música cantada, utilizando ruido blanco o silencio total.",
        category: "Enfoque",
        psychologicalBasis: "Eliminación de interferencias del procesamiento lingüístico"
      },
      {
        title: "Hidratación del Intelecto",
        description: "Bebe un vaso de agua fresca por cada hora de estudio concentrado diario.",
        category: "Salud",
        psychologicalBasis: "Mejora de la velocidad de procesamiento del fluido cerebral"
      },
      {
        title: "Tres Cosas Buenas de Seligman",
        description: "Anota al final del día 3 victorias o cosas positivas que experimentaste.",
        category: "Mentalidad",
        psychologicalBasis: "Terapia de Psicología Positiva de Martin Seligman"
      }
    ];

    const weeklyPool = [
      {
        title: "SÚPER ENTRENAMIENTO DE ENFOQUE PROFUNDO",
        description: "Completa tus retos diarios enfocados al alivio del estrés académico y atención plena focalizada.",
        icon: "track_changes",
        type: "mindfulness" as const
      },
      {
        title: "RECONEXIÓN BIOLÓGICA Y ORGÁNICA",
        description: "Efectúa tus retos físicos de bienestar celular acumulando al menos 3 hábitos de salud activos.",
        icon: "nature_people",
        type: "fitness" as const
      },
      {
        title: "ORGANIZACIÓN EJECUTIVA INTELIGENTE",
        description: "Minimiza la sobrecarga cognitiva optimizando tu agenda diaria y el ruido de tu entorno digital.",
        icon: "calendar_month",
        type: "educational" as const
      },
      {
        title: "TEMPLO DE TRASCENDENCIA Y BIENESTAR MENTAL",
        description: "Practica la autocompasión asertiva, los agradecimientos objetivos y la descompresión mental.",
        icon: "self_improvement",
        type: "mindfulness" as const
      }
    ];

    const days: ('Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo')[] = [
      'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'
    ];

    const themes = [
      { theme: "Estudio Inteligente y Enfoque Directo", psycho: "Teoría de Carga de Sweller y Práctica Espaciada de Ebbinghaus" },
      { theme: "Gestión de Emociones y Regulación del Ritmo Nervioso", psycho: "TCC de Beck y Activación Parasimpática del Nervio Vago" },
      { theme: "Organización Eficiente del Entorno de Trabajo", psycho: "Efecto Zeigarnik y Eliminación de Residuo de Atención de Newport" },
      { theme: "Soporte Empático y Cohesión Estudiantil", psycho: "Teoría de la Identidad Social y Apoyo Social Percibido de Cohen & Wills" },
      { theme: "Mentalidad de Crecimiento y Psicología Positiva", psycho: "Teoría de Dweck y Modelo PERMA de Martin Seligman" },
      { theme: "Higiene Biológica e Hidratación del Cerebro", psycho: "Fisiología Cognitiva y Medicina del Estilo de Vida" },
      { theme: "Sueño Restaurador y Recuperación de Energía", psycho: "Ciclos Circadianos de Matthew Walker y Descarga de Ego de Baumeister" }
    ];

    return days.map((day, dIdx) => {
      // Barajar pool de retos diarios de forma aleatoria por cada día
      const shuffledDaily = [...dailyPool].sort(() => 0.5 - Math.random());
      const selectedDaily = shuffledDaily.slice(0, 5).map((ch, cIdx) => ({
        id: `gen-daily-${day}-${cIdx}-${Date.now()}`,
        title: ch.title,
        description: ch.description,
        completed: false,
        points: 10,
        category: ch.category,
        psychologicalBasis: ch.psychologicalBasis
      }));

      // Relacionar el reto semanal basándose en las categorías que salieron o en la secuencia
      const wChTemplate = weeklyPool[dIdx % weeklyPool.length];
      const weeklyChallenge = {
        id: `gen-week-${day}-${Date.now()}`,
        title: wChTemplate.title,
        description: `${wChTemplate.description} (Basado en tus retos diarios de ${day}: ${selectedDaily[0].category} y ${selectedDaily[1].category})`,
        points: 50,
        progress: '0/1',
        completed: false,
        icon: wChTemplate.icon,
        type: wChTemplate.type
      };

      const dayTheme = themes[dIdx % themes.length];

      return {
        dayName: day,
        theme: dayTheme.theme,
        psychologicalTheme: dayTheme.psycho,
        weeklyChallenge,
        dailyChallenges: selectedDaily
      };
    });
  };

  // Algoritmo automático que cambia los retos según el día y los genera aleatoriamente en cada jornada
  useEffect(() => {
    // Generar retos diarios dinámicos usando el algoritmo de bienestar
    const randomChallenges = generateChallengesForWeek();
    setAllDaysChallenges(randomChallenges);
  }, []);

  // Ajustar el día seleccionado automáticamente al día actual de la semana sincronizado
  useEffect(() => {
    setSelectedChallengeDay(getSyncedDayName());
  }, [timeOffset]);

  const handleToggleDailyChallenge = (dayName: string, challengeId: string) => {
    if (dayName !== getSyncedDayName()) return;
    let completedCount = 0;
    setAllDaysChallenges(prev => {
      const nextList = prev.map(day => {
        if (day.dayName === dayName) {
          const nextChallenges = day.dailyChallenges.map(dc => {
            if (dc.id === challengeId) {
              const nextVal = !dc.completed;
              setProfile(p => ({
                ...p,
                points: p.points + (nextVal ? dc.points : -dc.points)
              }));
              return { ...dc, completed: nextVal };
            }
            return dc;
          });
          completedCount = nextChallenges.filter(ch => ch.completed).length;
          return { ...day, dailyChallenges: nextChallenges };
        }
        return day;
      });

      // Si acaban de completar el 3er reto del día o más y no han hecho check-in hoy:
      const todayStr = getSyncedServerDateString();
      if (completedCount >= 3 && !checkedDaysRef.current.includes(todayStr) && !hasCheckedInToday) {
        checkedDaysRef.current.push(todayStr);
        setHasCheckedInToday(true);
        setCheckedCalendarDays(prev => {
          if (!prev.includes(todayStr)) {
            return [...prev, todayStr];
          }
          return prev;
        });
        setProfile(prevProf => ({
          ...prevProf,
          streakDays: prevProf.streakDays + 1,
          points: prevProf.points + 50 // +50 bonus points for auto-completing the weekly connected challenge
        }));
        setStreakMessage('🎉 ¡Felicidades! Completaste al menos 3 retos correspondientes al día y aseguraste tu racha de bienestar de manera inmediata.');
        
        // Auto-completar el reto semanal de este día también
        setTimeout(() => {
          setIsWeeklyChallengeCompleted(true);
        }, 10);
      }

      return nextList;
    });
  };

  // Submit Post handler
  const handlePublishPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostText.trim()) return;

    const newPostObj: ForumPost = {
      id: `post-${Date.now()}`,
      title: newPostTitle.trim() || 'Consejería y apoyo de bienestar',
      author: profile.name,
      avatar: profile.avatar,
      grade: profile.grade,
      timeAgo: 'Hace unos instantes',
      body: newPostText,
      isRegulatorApproved: true,
      likes: 0,
      hasLiked: false,
      replies: []
    };

    setPosts([newPostObj, ...posts]);
    setNewPostText('');
    setNewPostTitle('');
    
    // Auto complete "PLAN SEMANAL ASERTIVO" or the selected day's weekly challenge
    setAllDaysChallenges(prev => prev.map(day => {
      if (day.dayName === selectedChallengeDay) {
        return {
          ...day,
          weeklyChallenge: {
            ...day.weeklyChallenge,
            completed: true,
            progress: 'Completado'
          }
        };
      }
      return day;
    }));
  };

  // Upvote Post
  const handleLikePost = (postId: string) => {
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        const hasLiked = !p.hasLiked;
        return {
          ...p,
          hasLiked,
          likes: p.likes + (hasLiked ? 1 : -1)
        };
      }
      return p;
    }));
  };

  // Publish reply
  const handlePublishReply = (postId: string) => {
    if (!replyText.trim()) return;

    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          replies: [
            ...p.replies,
            {
              id: `comment-${Date.now()}`,
              author: profile.name,
              avatar: profile.avatar,
              body: replyText,
              timeAgo: 'Apenas ahora'
            }
          ]
        };
      }
      return p;
    }));

    setReplyText('');
    setReplyingToPostId(null);
  };

  // Handlers para editar experiencias / consejos
  const handleStartEditPost = (postId: string, title: string, body: string) => {
    setEditingPostId(postId);
    setEditedPostTitle(title);
    setEditedPostBody(body);
  };

  const handleSaveEditPost = (postId: string) => {
    if (!editedPostBody.trim()) return;
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return {
          ...p,
          title: editedPostTitle.trim() || p.title,
          body: editedPostBody.trim()
        };
      }
      return p;
    }));
    setEditingPostId(null);
  };

  // Guardar cambios del perfil incluyendo cambio de Avatar / Foto
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const oldName = profile.name;
    const oldFullName = profile.fullName;

    setProfile(prev => ({
      ...prev,
      name: editedName,
      fullName: editedName,
      weight: Number(editedWeight),
      height: Number(editedHeight),
      birthplace: editedBirthplace,
      birthdate: editedBirthdate,
      avatar: editedAvatar
    }));
    
    // Sincronizar el nuevo nombre y foto de perfil con todas las publicaciones y sus comentarios creados por Javier
    setPosts(prev => prev.map(p => {
      const isPostByJavier = 
        p.author === oldName || 
        p.author === oldFullName || 
        p.author === 'Javier' || 
        p.author === 'Javier Morales' ||
        p.author === 'Javier Alejandro Morales Pérez';

      const updatedAuthor = isPostByJavier ? editedName : p.author;
      const updatedAvatar = isPostByJavier ? editedAvatar : p.avatar;

      const updatedReplies = p.replies.map(rep => {
        const isReplyByJavier = 
          rep.author === oldName || 
          rep.author === oldFullName || 
          rep.author === 'Javier' || 
          rep.author === 'Javier Morales' ||
          rep.author === 'Javier Alejandro Morales Pérez';

        return isReplyByJavier ? {
          ...rep,
          author: editedName,
          avatar: editedAvatar
        } : rep;
      });

      return {
        ...p,
        author: updatedAuthor,
        avatar: updatedAvatar,
        replies: updatedReplies
      };
    }));

    // Sincronizar mensajes de chat del usuario en todas las conversaciones
    setChatMessages(prev => {
      const updated = { ...prev };
      Object.keys(updated).forEach(key => {
        updated[key] = updated[key].map(msg => {
          if (msg.isUser) {
            return {
              ...msg,
              sender: editedName
            };
          }
          return msg;
        });
      });
      return updated;
    });
    
    setIsEditingProfile(false);
  };

  // Create Custom Habit
  const handleCreateHabit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newHabitName.trim()) return;

    const newHabitObj: Habit = {
      id: `habit-${Date.now()}`,
      name: newHabitName.trim(),
      weekStatus: [false, false, false, false, false, false, false],
      category: newHabitCategory
    };

    setHabits([...habits, newHabitObj]);
    setNewHabitName('');
    setShowHabitForm(false);
  };

  // Toggle habit day
  const handleToggleHabitDay = (habitId: string, dayIndex: number) => {
    setHabits(prev => prev.map(h => {
      if (h.id === habitId) {
        const nextStatus = [...h.weekStatus];
        const nextVal = !nextStatus[dayIndex];
        nextStatus[dayIndex] = nextVal;

        // Award or deduct 5 points
        setProfile(p => ({
          ...p,
          points: p.points + (nextVal ? 5 : -5)
        }));

        return {
          ...h,
          weekStatus: nextStatus
        };
      }
      return h;
    }));
  };

  // Create Wellness objectives
  const handleAddObjective = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShortObjective.trim() || !newLongObjective.trim()) return;
    setObjectivesList([
      ...objectivesList,
      { short: newShortObjective.trim(), long: newLongObjective.trim() }
    ]);
    setNewShortObjective('');
    setNewLongObjective('');
    setShowObjectivesForm(false);
  };

  // Create Task Scheduler
  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskTitle.trim()) return;

    const newTaskObj: TaskItem = {
      id: `task-${Date.now()}`,
      title: newTaskTitle.trim(),
      type: newTaskCategory,
      day: selectedDay,
      time: newTaskTime || undefined,
      recurrence: newTaskRecurrence || 'none'
    };

    setTasks([...tasks, newTaskObj]);
    setNewTaskTitle('');
    setNewTaskTime('12:00');
    setNewTaskRecurrence('none');
    setShowTaskForm(false);
  };

  const handleRemoveTask = (taskId: string) => {
    // If we remove an active task that was completed, we can keep the points
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const handleToggleTaskCompleted = (taskId: string) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const nextVal = !t.completed;
        setProfile(p => ({
          ...p,
          points: p.points + (nextVal ? 10 : -10)
        }));
        return { ...t, completed: nextVal };
      }
      return t;
    }));
  };

  // Important warnings interactive creation
  const handleAddAlert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAlertTitle.trim()) return;

    const newAlert: ImportantAlert = {
      id: `alert-${Date.now()}`,
      title: newAlertTitle.trim().toUpperCase(),
      date: newAlertDate
    };

    setAlerts([...alerts, newAlert]);
    setNewAlertTitle('');
    setShowAlertForm(false);
  };

  const handleRemoveAlert = (alertId: string) => {
    setAlerts(prev => prev.filter(a => a.id !== alertId));
  };

  // Counselor interaction chat replying
  const handleSendMessage = () => {
    if (!inputMessage.trim() || !activeChatCounselor) return;

    const counselorId = activeChatCounselor.id;
    const userMessage: ChatMessage = {
      id: `msg-user-${Date.now()}`,
      sender: profile.name,
      text: inputMessage,
      timestamp: currentTime,
      isUser: true
    };

    // Update current conversations
    setChatMessages(prev => ({
      ...prev,
      [counselorId]: [...(prev[counselorId] || []), userMessage]
    }));

    setInputMessage('');
    setIsTyping(true);

    // Simulate answering
    setTimeout(() => {
      let replyText = 'Entiendo perfectamente tu inquietud, Javier. Estamos aquí para estructurar un plan de acción viable juntos. ¿Te gustaría proponer un pequeño ajuste en tu calendario académico?';
      
      const textLower = userMessage.text.toLowerCase();
      if (textLower.includes('examen') || textLower.includes('estres') || textLower.includes('estrés')) {
        replyText = `El estrés ante los exámenes es increíblemente común, Javier. Lo principal es entender que tu salud mental es lo más importante. Intenta dividir el material de estudio en cápsulas de 20 minutos con descansos de 5 minutos. ¿Te parece si agendamos una guía de mindfulness para mañana?`;
      } else if (textLower.includes('organizar') || textLower.includes('tiempo') || textLower.includes('calendario') || textLower.includes('horas')) {
        replyText = `¡Excelente iniciativa! La organización del tiempo es una habilidad fantástica. Te recomiendo marcar bloques fijos para el estudio asertivo y proteger tus horas de sueño, que deben ser al menos 8 horas. No dudes en usar el planificador de pendientes semanal de nuestro panel.`;
      } else if (textLower.includes('dormir') || textLower.includes('sueño') || textLower.includes('cansado')) {
        replyText = `El descanso nocturno influye directamente en tu humor y enfoque cognitivo. Apagar pantallas 30 minutos antes de acostarte y tomar una infusión tibia ayuda muchísimo. Evita repasar temas complejos justo antes de dormir. ¡La salud del sueño es un gran hábito!`;
      } else if (textLower.includes('gracias') || textLower.includes('bueno') || textLower.includes('ok')) {
        replyText = `¡Un gusto apoyarte! No olvides mantenerte hidratado, alimentarte nutritivamente y compartir tus consejos en el Foro Comunitario. ¿Hay algún otro tema que quisieras estructurar hoy?`;
      }

      const counselorMessage: ChatMessage = {
        id: `msg-counselor-${Date.now()}`,
        sender: activeChatCounselor.name,
        text: replyText,
        timestamp: currentTime,
        isUser: false
      };

      setChatMessages(prev => ({
        ...prev,
        [counselorId]: [...(prev[counselorId] || []), counselorMessage]
      }));
      setIsTyping(false);
    }, 1500);
  };

  // Quick prompt triggers for quick simulation chatting
  const handleQuickPromptClick = (text: string) => {
    setInputMessage(text);
    setTimeout(() => {
      // Small trigger as if they pressed enter
    }, 100);
  };

  // Trivia questions pool definitions (all available questions)
  const allTriviaQuestionsPool = [
    {
      q: '¿Cuántas horas de sueño promedio necesita un estudiante de secundaria para un rendimiento óptimo?',
      options: ['5 a 6 horas', '8 a 10 horas', '12 o más horas'],
      correct: 1,
      explanation: 'Un adolescente necesita al menos 8 a 10 horas de sueño regular para consolidar el aprendizaje y regular el estrés académico.'
    },
    {
      q: '¿Cuál de las siguientes es la mejor técnica para evitar el bloqueo mental durante el estudio?',
      options: ['Estudiar 6 horas seguidas sin parárse', 'Hacer pausas activas de 5 minutos cada 25 minutos con técnica Pomodoro', 'Tomar bebidas energizantes fuertes'],
      correct: 1,
      explanation: 'Las pausas activas ayudan a oxigenar el cerebro de manera asertiva y mejoran el retorno del enfoque de manera exponencial.'
    },
    {
      q: 'Si un compañero expresa sentirse sobrepasado en el foro o redes, ¿cuál es la mejor respuesta asertiva?',
      options: ['Ignorar o sugerirle que se esfuerce más', 'Ofrecer un consejo asertivo, empático e invitarlo a conversar con consejería escolar', 'Decirle que todos tienen los mismos problemas'],
      correct: 1,
      explanation: 'Un entorno asertivo y de moderación activa se basa en la solidaridad, la comunicación empática y la canalización profesional.'
    },
    {
      q: '¿Cuál es el beneficio primordial de mantenerse bien hidratado durante el estudio?',
      options: ['Prevenir el dolor de cabeza y mejorar la concentración asertiva', 'Mejorar la visión nocturna', 'Completar tareas un 500% más rápido'],
      correct: 0,
      explanation: 'La hidratación constante reduce la fatiga mental y evita dolores de cabeza tensionales que sabotean el estudio.'
    },
    {
      q: '¿Qué tipo de luz es más recomendable para estudiar durante las horas de la noche?',
      options: ['Luz azul intensa directo a los ojos', 'Luz cálida y difusa para no alterar el ritmo circadiano', 'Pantalla al máximo de brillo sin luz ambiental'],
      correct: 1,
      explanation: 'La luz cálida reduce la fatiga ocular y favorece la producción de melatonina para descansar mejor.'
    },
    {
      q: '¿Cuál es el principal beneficio del ejercicio físico regular en el rendimiento estudiantil?',
      options: ['Tener más tiempo libre', 'Aumentar la memoria y liberar endorfinas reductoras de estrés', 'Exentar todos los exámenes automáticamente'],
      correct: 1,
      explanation: 'El ejercicio promueve la neurogénesis en el hipotálamo, potenciando la retención de datos a largo plazo.'
    },
    {
      q: '¿Qué hábito alimenticio promueve mayor estabilidad del azúcar en sangre y energía sostenida para estudiar?',
      options: ['Consumir dulces y pasteles en cada pausa', 'Consumir refrigerios ricos en fibra y proteína (ej. nueces, almendras, yogur)', 'Saltarse el desayuno por completo'],
      correct: 1,
      explanation: 'Los carbohidratos complejos y la proteína liberan glucosa de forma gradual, previniendo caídas súbitas de energía.'
    },
    {
      q: 'Al planificar la semana, ¿cuál es una estrategia recomendada para evitar la procrastinación?',
      options: ['Dejar todas las tareas para el domingo por la noche', 'Desglosar proyectos grandes en micropendientes pequeños de 15 minutos', 'Hacer primero lo que menos te guste apurado'],
      correct: 1,
      explanation: 'Dividir las metas reduce la resistencia mental inicial y facilita comenzar la tarea.'
    }
  ];

  const [activeTriviaQuestions, setActiveTriviaQuestions] = useState<any[]>(allTriviaQuestionsPool.slice(0, 4));

  const handleOpenTrivia = () => {
    // Shuffle the pool and select 4 random questions
    const shuffled = [...allTriviaQuestionsPool].sort(() => 0.5 - Math.random());
    setActiveTriviaQuestions(shuffled.slice(0, 4));
    setCurrentTriviaIndex(0);
    setTriviaAnswers([]);
    setTriviaFinished(false);
    setTriviaRewardClaimed(false);
    setShowTrivia(true);
  };

  const handleSelectTriviaAnswer = (optionIdx: number) => {
    const isCorrect = optionIdx === activeTriviaQuestions[currentTriviaIndex].correct;
    const nextAnswers = [...triviaAnswers, isCorrect];
    setTriviaAnswers(nextAnswers);

    if (currentTriviaIndex + 1 < activeTriviaQuestions.length) {
      setCurrentTriviaIndex(currentTriviaIndex + 1);
    } else {
      setTriviaFinished(true);
    }
  };

  const handleClaimTriviaReward = () => {
    if (triviaRewardClaimed) return;
    setTriviaRewardClaimed(true);
    
    // Calculate correct answers
    const correctCount = triviaAnswers.filter(Boolean).length;
    const pointsAwarded = correctCount * 15; // 15 points per correct answer

    // Add dynamic award to Javier list
    const newTrophy: TrophyType = {
      id: `trophy-trivia-${Date.now()}`,
      title: 'Maestro del Bienestar',
      subtitle: `Completaste la trivia de hábitos con ${correctCount} respuestas correctas de ${activeTriviaQuestions.length}.`,
      type: 'gold',
      icon: 'award',
      earnedAt: 'Apenas hoy'
    };

    setTrophies([newTrophy, ...trophies]);
    setProfile(prev => ({
      ...prev,
      trophiesCount: prev.trophiesCount + 1,
      points: prev.points + pointsAwarded
    }));
    
    // Auto complete "ENFOQUE TOTAL" challenge
    const tempChallenges = [...challenges];
    const mindfulnessIdx = tempChallenges.findIndex(c => c.type === 'mindfulness');
    if (mindfulnessIdx !== -1) {
      tempChallenges[mindfulnessIdx].completed = true;
      tempChallenges[mindfulnessIdx].progress = 'Completado';
      setChallenges(tempChallenges);
    }
  };

  const handleResetTrivia = () => {
    setCurrentTriviaIndex(0);
    setTriviaAnswers([]);
    setTriviaFinished(false);
    setTriviaRewardClaimed(false);
    setShowTrivia(false);
  };

  // State and purchasing actions for the new Gamified Reward Store
  const [purchaseFeedback, setPurchaseFeedback] = useState<string | null>(null);

  const buyStoreItem = (itemKey: 'streak_protector' | 'zen_insignia' | 'decorador_academico' | 'decorador_cosmico' | 'decorador_floreciente') => {
    let cost = 0;
    if (itemKey === 'streak_protector') cost = 500;
    else if (itemKey === 'zen_insignia') cost = 750;
    else if (itemKey === 'decorador_academico') cost = 250;
    else if (itemKey === 'decorador_cosmico') cost = 300;
    else if (itemKey === 'decorador_floreciente') cost = 200;

    if (profile.points < cost) {
      setPurchaseFeedback(`⚠️ No tienes suficientes puntos para comprar este artículo (${cost} pts requeridos). ¡Completa más retos, tareas o trivias!`);
      setTimeout(() => setPurchaseFeedback(null), 4000);
      return;
    }

    setProfile(p => {
      let updatedRachaProtegida = p.rachaProtegidaCount;
      if (itemKey === 'streak_protector') {
        updatedRachaProtegida += 1;
      }
      return {
        ...p,
        points: p.points - cost,
        rachaProtegidaCount: updatedRachaProtegida
      };
    });

    if (itemKey === 'streak_protector') {
      setPurchaseFeedback(`🛡️ ¡Protector de racha comprado! Tu racha está un 100% protegida contra olvidos con éxito.`);
    } else if (itemKey === 'zen_insignia') {
      setUnlockedZenInsignia(true);
      setPurchaseFeedback(`✨ ¡Insignia "Estudiante Zen" desbloqueada! Se mostrará una medalla brillante junto a tu avatar.`);
    } else {
      // It is one of the decorators
      let emojisPool: string[] = [];
      let themeLabel = '';
      if (itemKey === 'decorador_academico') {
        emojisPool = ['🎓', '📚', '✏️', '💡', '🧠', '🔥', '🏆'];
        themeLabel = 'Académico 📚';
      } else if (itemKey === 'decorador_cosmico') {
        emojisPool = ['⭐', '✨', '🌙', '💫', '🪐', '☄️', '🌟'];
        themeLabel = 'Cósmico ✨';
      } else if (itemKey === 'decorador_floreciente') {
        emojisPool = ['🍀', '🌸', '🌱', '🌻', '🌼', '🍂', '🍃'];
        themeLabel = 'Floreciente 🌸';
      }

      // Predefined 7 safe positioning zones on left & right gutters for desktop, responsive and drag-ready
      const zones = [
        { left: '3.5%', top: '15%' },
        { left: '4.5%', top: '35%' },
        { left: '3.0%', top: '55%' },
        { left: '5.0%', top: '75%' },
        { left: '92.5%', top: '22%' },
        { left: '91.5%', top: '52%' },
        { left: '93.0%', top: '82%' }
      ];

      const generated: Array<{ id: string; emoji: string; top: string; left: string; size: string; delay: string; x: number; y: number }> = zones.map((zone, idx) => {
        // Safe randomized jitters inside gutter margins
        const jitterLeft = parseFloat(zone.left) + (Math.random() * 3 - 1.5);
        const jitterTop = parseFloat(zone.top) + (Math.random() * 8 - 4);
        const emoji = emojisPool[idx % emojisPool.length];
        const sizes = ['text-2xl', 'text-3xl', 'text-4xl'];
        const size = sizes[Math.floor(Math.random() * sizes.length)];
        const delay = `${(Math.random() * 1.5).toFixed(1)}s`;
        
        return {
          id: `sticker-${itemKey}-${Date.now()}-${idx}-${Math.floor(Math.random() * 100000)}`,
          emoji,
          top: `${jitterTop.toFixed(1)}%`,
          left: `${jitterLeft.toFixed(1)}%`,
          size,
          delay,
          x: 0,
          y: 0
        };
      });

      setDecorations(prev => [...prev, ...generated]);
      setPurchasedDecorators(prev => prev.includes(itemKey) ? prev : [...prev, itemKey]);
      setPurchaseFeedback(`🎨 ¡Decorador ${themeLabel} activado! Se agregaron 7 hermosos stickers arrastrables a tu pantalla.`);
    }

    setTimeout(() => setPurchaseFeedback(null), 5000);
  };

  const spawnSingleSticker = (emoji: string, categoryKey: string) => {
    const isLeft = Math.random() > 0.5;
    const jitterLeft = isLeft 
      ? (Math.random() * 14 + 3) // 3% to 17%
      : (Math.random() * 14 + 83); // 83% to 97%
    const jitterTop = Math.random() * 65 + 15; // 15% to 80%
    const sizes = ['text-2xl', 'text-3xl', 'text-4xl'];
    const size = sizes[Math.floor(Math.random() * sizes.length)];
    const delay = `${(Math.random() * 1.5).toFixed(1)}s`;

    const newDec = {
      id: `sticker-${categoryKey}-${Date.now()}-${Math.floor(Math.random() * 100000)}`,
      emoji,
      top: `${jitterTop.toFixed(1)}%`,
      left: `${jitterLeft.toFixed(1)}%`,
      size,
      delay,
      x: 0,
      y: 0
    };

    setDecorations(prev => [...prev, newDec]);
    setPurchaseFeedback(`✨ ¡Se ha colocado el sticker ${emoji} en la pantalla! Arrástralo a donde gustes.`);
    setTimeout(() => setPurchaseFeedback(null), 3000);
  };

  const recoverStickers = () => {
    if (purchasedDecorators.length === 0) {
      setPurchaseFeedback("🛍️ No has adquirido ningún decorador de stickers todavía. ¡Cómpralos en la tienda!");
      setTimeout(() => setPurchaseFeedback(null), 4000);
      return;
    }

    const zones = [
      { left: '3.5%', top: '15%' },
      { left: '4.5%', top: '35%' },
      { left: '3.0%', top: '55%' },
      { left: '5.0%', top: '75%' },
      { left: '92.5%', top: '22%' },
      { left: '91.5%', top: '52%' },
      { left: '93.0%', top: '82%' }
    ];

    let newlyGenerated: Array<{ id: string; emoji: string; top: string; left: string; size: string; delay: string; x: number; y: number }> = [];
    
    purchasedDecorators.forEach((itemKey, themeIdx) => {
      let emojisPool: string[] = [];
      if (itemKey === 'decorador_academico') {
        emojisPool = ['🎓', '📚', '✏️', '💡', '🧠', '🔥', '🏆'];
      } else if (itemKey === 'decorador_cosmico') {
        emojisPool = ['⭐', '✨', '🌙', '💫', '🪐', '☄️', '🌟'];
      } else if (itemKey === 'decorador_floreciente') {
        emojisPool = ['🍀', '🌸', '🌱', '🌻', '🌼', '🍂', '🍃'];
      }

      const categoryGenerated = zones.map((zone, idx) => {
        const jitterLeft = parseFloat(zone.left) + (Math.random() * 3 - 1.5) + (themeIdx * 0.4);
        const jitterTop = parseFloat(zone.top) + (Math.random() * 8 - 4);
        const emoji = emojisPool[idx % emojisPool.length];
        const size = ['text-2xl', 'text-3xl', 'text-4xl'][Math.floor(Math.random() * 3)];
        const delay = `${(Math.random() * 1.2).toFixed(1)}s`;
        
        return {
          id: `sticker-${itemKey}-${Date.now()}-${themeIdx}-${idx}-${Math.floor(Math.random() * 100000)}`,
          emoji,
          top: `${jitterTop.toFixed(1)}%`,
          left: `${jitterLeft.toFixed(1)}%`,
          size,
          delay,
          x: 0,
          y: 0
        };
      });
      newlyGenerated = [...newlyGenerated, ...categoryGenerated];
    });

    setDecorations(newlyGenerated);
    setPurchaseFeedback(`🔮 ¡Se han recuperado tus stickers adquiridos (${newlyGenerated.length} stickers) en los bordes! Puedes arrastrarlos o quitarlos.`);
    setTimeout(() => setPurchaseFeedback(null), 4000);
  };

  // Configuración de temas de interfaz con variables CSS y clases adaptativas
  const themeStyles = {
    claro: {
      bodyBg: 'bg-[#faf7f2]',
      textMain: 'text-[#1c231f]',
      textMuted: 'text-[#5d6b62]',
      cardBg: 'bg-white',
      cardBorder: 'border-[#d4e4db]',
      headerBg: 'bg-white/95 border-b border-[#d4e4db]',
      sidebarBg: 'bg-[#153426]',
    },
    lectura: {
      bodyBg: 'bg-[#fcf8f2]',
      textMain: 'text-[#4a3b2c]',
      textMuted: 'text-[#7e6b5a]',
      cardBg: 'bg-[#fdfbf7]',
      cardBorder: 'border-[#ecdcb9]/80',
      headerBg: 'bg-[#fdfbf7]/95 border-b border-[#ebdcb9]/80',
      sidebarBg: 'bg-[#403020]',
    },
    ocaso: {
      bodyBg: 'bg-[#fdf5ed]',
      textMain: 'text-[#5d2f11]',
      textMuted: 'text-[#9c6a46]',
      cardBg: 'bg-[#fffcf9]',
      cardBorder: 'border-[#f3d9c2]/80',
      headerBg: 'bg-[#fffcf9]/95 border-b border-[#f3d9c2]/80',
      sidebarBg: 'bg-[#3b1704]',
    },
    bosque: {
      bodyBg: 'bg-[#f1f7f4]',
      textMain: 'text-[#142e23]',
      textMuted: 'text-[#537365]',
      cardBg: 'bg-white',
      cardBorder: 'border-[#cfe2d8]',
      headerBg: 'bg-white/95 border-b border-[#cfe2d8]',
      sidebarBg: 'bg-[#0a231c]',
    },
    siena: {
      bodyBg: 'bg-[#f6f2ec]',
      textMain: 'text-[#3e2715]',
      textMuted: 'text-[#7a5c43]',
      cardBg: 'bg-[#fdfbf9]',
      cardBorder: 'border-[#ebdcc5]',
      headerBg: 'bg-[#fdfbf9]/95 border-b border-[#ebdcc5]',
      sidebarBg: 'bg-[#2b1b10]',
    },
    asfalto: {
      bodyBg: 'bg-[#ecf1f4]',
      textMain: 'text-[#1c2c36]',
      textMuted: 'text-[#566a77]',
      cardBg: 'bg-white',
      cardBorder: 'border-[#cedfe6]',
      headerBg: 'bg-white/95 border-b border-[#cedfe6]',
      sidebarBg: 'bg-[#18232c]',
    }
  };

  const activeTheme = themeStyles[selectedTheme] || themeStyles.claro;

  const getPeerWidgetStyles = () => {
    switch (selectedTheme) {
      case 'claro': // Naturaleza Viva (Moss evergreen and warm clay earthy sunset)
        return {
          container: 'bg-gradient-to-br from-[#125835] via-[#246b46] to-[#bc6c25] border-transparent text-white shadow-lg',
          badgeBg: 'bg-white/10 text-white border-white/5',
          badgeText: '!text-[#e9c46a]',
          globeColor: '!text-[#e9c46a]',
          titleText: '!text-white',
          descText: '!text-[#f5ebd9]/90',
          rightBoxBg: 'bg-black/15 border-white/10',
          buttonBg: 'bg-[#e9c46a] hover:bg-yellow-500 text-slate-950 font-extrabold',
          avatarSpanBg: 'text-white border-white'
        };
      case 'lectura': // Sepia Warm Editorial (Spiced woody bark shades)
        return {
          container: 'bg-gradient-to-br from-[#4e3c2c] via-[#5f4c3a] to-[#7c6651] border-transparent text-white shadow-lg',
          badgeBg: 'bg-white/10 text-white border-white/5',
          badgeText: '!text-[#f6eedc]',
          globeColor: '!text-[#ecdcb9]',
          titleText: '!text-white',
          descText: '!text-[#f6eedc]/85',
          rightBoxBg: 'bg-black/15 border-white/10',
          buttonBg: 'bg-[#f5eedf] text-[#3e2715] hover:bg-[#ecdcb9] font-extrabold',
          avatarSpanBg: 'text-white border-white'
        };
      case 'ocaso': // Ocaso (Amber evening sun golden hues)
        return {
          container: 'bg-gradient-to-br from-[#852309] via-[#9e3a14] to-[#bc6c25] border-transparent text-white shadow-lg',
          badgeBg: 'bg-white/10 text-white border-white/5',
          badgeText: '!text-[#fdf0e2]',
          globeColor: '!text-[#fdf0e2]',
          titleText: '!text-white',
          descText: '!text-[#fffcf9]/85',
          rightBoxBg: 'bg-black/15 border-white/10',
          buttonBg: 'bg-[#fefae0] text-[#7c2d12] hover:bg-yellow-105 font-extrabold',
          avatarSpanBg: 'text-white border-white'
        };
      case 'bosque': // Mystic Green Forest Canopy
        return {
          container: 'bg-gradient-to-br from-[#061d15] via-[#0b2b1f] to-[#154636] border-transparent text-white shadow-lg',
          badgeBg: 'bg-white/10 text-white border-white/5',
          badgeText: '!text-[#cfe2d8]',
          globeColor: '!text-[#cfe2d8]',
          titleText: '!text-white',
          descText: '!text-[#eaf1ed]/85',
          rightBoxBg: 'bg-black/15 border-white/10',
          buttonBg: 'bg-[#cfe2d8] text-[#061d15] hover:bg-[#a9cdb9] font-extrabold',
          avatarSpanBg: 'text-white border-white'
        };
      case 'siena': // Earthy siena terracotta sand
        return {
          container: 'bg-gradient-to-br from-[#6b3112] via-[#7e411b] to-[#a14a1a] border-transparent text-white shadow-lg',
          badgeBg: 'bg-white/10 text-white border-white/5',
          badgeText: '!text-[#ebdcc5]',
          globeColor: '!text-[#ebdcc5]',
          titleText: '!text-white',
          descText: '!text-[#fdfbf9]/85',
          rightBoxBg: 'bg-black/15 border-white/10',
          buttonBg: 'bg-[#ebdcc5] text-[#3e2715] hover:bg-[#dfc4a1] font-extrabold',
          avatarSpanBg: 'text-white border-white'
        };
      case 'asfalto': // Metallic deep teal-gray slate
        return {
          container: 'bg-gradient-to-br from-[#12232e] via-[#1a374d] to-[#046a60] border-transparent text-white shadow-lg',
          badgeBg: 'bg-white/10 text-white border-white/5',
          badgeText: '!text-[#cedfe6]',
          globeColor: '!text-[#cedfe6]',
          titleText: '!text-white',
          descText: '!text-[#e5edf1]/85',
          rightBoxBg: 'bg-black/15 border-white/10',
          buttonBg: 'bg-[#cedfe6] text-[#12232e] hover:bg-[#b5d1db] font-extrabold',
          avatarSpanBg: 'text-white border-white'
        };
      default:
        return {
          container: 'bg-gradient-to-br from-[#1a4e50] via-[#356668] to-[#315872] border-transparent text-white shadow-lg',
          badgeBg: 'bg-white/10 text-white border-white/5',
          badgeText: '!text-[#b9ecee]',
          globeColor: '!text-[#b9ecee]',
          titleText: '!text-white',
          descText: '!text-[#b9ecee]/85',
          rightBoxBg: 'bg-white/5 border-white/10',
          buttonBg: 'bg-white text-[#1a4e50] hover:bg-[#b9ecee] font-extrabold',
          avatarSpanBg: 'text-white border-white'
        };
    }
  };

  const getThemeVars = () => {
    switch (selectedTheme) {
      case 'lectura':
        return {
          '--color-primary': '#8c5a3c',
          '--color-primary-hover': '#7a4d31',
          '--color-primary-container': '#f3ebd8',
          '--color-secondary': '#775231',
          '--color-secondary-container': '#fbf6eb',
          '--color-well-bg': '#f5ede0',
          '--color-gold': '#b58e2a',
          '--color-active-icon': '#fdfbf7',
          '--color-active-border': '#b58e2a'
        } as React.CSSProperties;
      case 'ocaso':
        return {
          '--color-primary': '#c2410c',
          '--color-primary-hover': '#9a3412',
          '--color-primary-container': '#ffedd5',
          '--color-secondary': '#ea580c',
          '--color-secondary-container': '#fff1f2',
          '--color-well-bg': '#fef3c7',
          '--color-gold': '#d97706',
          '--color-active-icon': '#fffcf9',
          '--color-active-border': '#ea580c'
        } as React.CSSProperties;
      case 'bosque':
        return {
          '--color-primary': '#15803d',
          '--color-primary-hover': '#166534',
          '--color-primary-container': '#dcfce7',
          '--color-secondary': '#1e3a1e',
          '--color-secondary-container': '#e8f5e9',
          '--color-well-bg': '#dbebd0',
          '--color-gold': '#a16207',
          '--color-active-icon': '#f0fdf4',
          '--color-active-border': '#22c55e'
        } as React.CSSProperties;
      case 'siena':
        return {
          '--color-primary': '#a14a1a',
          '--color-primary-hover': '#863b12',
          '--color-primary-container': '#fcefe8',
          '--color-secondary': '#8a4014',
          '--color-secondary-container': '#faebd7',
          '--color-well-bg': '#f4ebd9',
          '--color-gold': '#d97706',
          '--color-active-icon': '#fdfbf9',
          '--color-active-border': '#a14a1a'
        } as React.CSSProperties;
      case 'asfalto':
        return {
          '--color-primary': '#0d9488',
          '--color-primary-hover': '#0f766e',
          '--color-primary-container': '#ccfbfe',
          '--color-secondary': '#1e293b',
          '--color-secondary-container': '#ccfbfe',
          '--color-well-bg': '#d8e5ec',
          '--color-gold': '#a16207',
          '--color-active-icon': '#ecf1f4',
          '--color-active-border': '#0d9488'
        } as React.CSSProperties;
      case 'claro':
      default:
        return {
          '--color-primary': '#156d44',
          '--color-primary-hover': '#0e4e2f',
          '--color-primary-container': '#d2ebb3',
          '--color-secondary': '#bc6c25',
          '--color-secondary-container': '#fefae0',
          '--color-well-bg': '#fdf6ec',
          '--color-gold': '#e9c46a',
          '--color-active-icon': '#fefae0',
          '--color-active-border': '#e9c46a'
        } as React.CSSProperties;
    }
  };

  const translations = {
    es: {
      portal: "Edu",
      bienestar: "CareTech",
      welcome: "BIENVENIDO A EDUCARETECH, JAVIER",
      counseling: "CONSEJERÍA ESCOLAR",
      personal_panel: "PANEL BIENESTAR PERSONAL",
      forum: "FORO COMUNITARIO",
      subtitle_inicio: "Un lugar de serenidad, hábitos asertivos y acompañamiento escolar.",
      subtitle_consejeria: "Consulta con psicólogos especializados o conversa de manera segura con consejeros escolares.",
      subtitle_panel: "Monitorea tus datos médicos, objetivos a corto plazo, hábitos y tus planes escolares.",
      subtitle_forum: "Conecta, aconseja de manera empática y participa de forma constructiva en tu comunidad.",
      nav_inicio: "Inicio",
      nav_consejeria: "Consejería",
      nav_panel_bienestar: "Panel Bienestar",
      nav_foro: "Foro",
      nav_settings: "Configuración",
      nav_logout: "Cerrar sesión",
      settings_title: "Configuración",
      theme_selector: "Tema de la Interfaz",
      theme_desc: "Elige la paleta cromática ideal para optimizar tu serenidad y enfoque de estudio.",
      lang_selector: "Idioma de la interfaz",
      lang_desc: "Configura el idioma de navegación principal del portal.",
      time_settings: "Configuración de Hora",
      time_desc: "Personaliza la visualización del reloj digital en la cabecera.",
      format_12h: "Formato 12 horas (AM/PM)",
      format_24h: "Formato 24 horas",
      show_seconds: "Mostrar segundos",
      hide_seconds: "Ocultar segundos",
      save_settings: "Cerrar y Guardar",
      streak_label: "Racha Actual",
      streak_view_calendar: "Ver Calendario 📅",
      days_active: "Días Activo",
      session_info: "Los ajustes de idioma y hora se guardan en la sesión actual de EduCareTech.",
    },
    en: {
      portal: "Edu",
      bienestar: "CareTech",
      welcome: "WELCOME TO EDUCARETECH, JAVIER",
      counseling: "SCHOOL COUNSELING",
      personal_panel: "PERSONAL WELLNESS DASHBOARD",
      forum: "COMMUNITY FORUM",
      subtitle_inicio: "A place of serenity, positive habits, and school guidance.",
      subtitle_consejeria: "Consult with specialized psychologists or chat securely with school counselors.",
      subtitle_panel: "Monitor your medical data, short-term goals, habits, and school plans.",
      subtitle_forum: "Connect, advice empathetically, and participate constructively in your community.",
      nav_inicio: "Home",
      nav_consejeria: "Counseling",
      nav_panel_bienestar: "Wellness Panel",
      nav_foro: "Forum",
      nav_settings: "UI Settings",
      nav_logout: "Log out",
      settings_title: "Interface Configuration",
      theme_selector: "Interface Theme",
      theme_desc: "Choose the ideal color palette to optimize your serenity and study focus.",
      lang_selector: "Interface Language",
      lang_desc: "Configure the main language of the portal.",
      time_settings: "Clock Configuration",
      time_desc: "Customize the digital clock display in the header.",
      format_12h: "12-hour Format (AM/PM)",
      format_24h: "24-hour Format",
      show_seconds: "Show seconds",
      hide_seconds: "Hide seconds",
      save_settings: "Close & Save",
      streak_label: "Current Streak",
      streak_view_calendar: "View Calendar 📅",
      days_active: "Days Active",
      session_info: "Language and clock settings are saved in the current EduCareTech session.",
    },
    fr: {
      portal: "Edu",
      bienestar: "CareTech",
      welcome: "BIENVENUE SUR EDUCARETECH, JAVIER",
      counseling: "CONSEIL SCOLAIRE",
      personal_panel: "TABLEAU DE BORD DE BIEN-ÊTRE PERSONNEL",
      forum: "FORUM COMMUNAUTAIRE",
      subtitle_inicio: "Un lieu de sérénité, d'habitudes constructives et d'écoute scolaire.",
      subtitle_consejeria: "Consultez des psychologues spécialisés ou discutez en toute sécurité avec des conseillers scolaires.",
      subtitle_panel: "Suivez vos données médicales, vos objectifs à court terme, vos habitudes et vos plans scolaires.",
      subtitle_forum: "Connectez-vous, conseillez avec empathie et participez de manière constructive à votre communauté.",
      nav_inicio: "Accueil",
      nav_consejeria: "Conseil",
      nav_panel_bienestar: "Tableau Bien-être",
      nav_foro: "Forum",
      nav_settings: "Paramètres de l'interface",
      nav_logout: "Se déconnecter",
      settings_title: "Configuration de l'interface",
      theme_selector: "Thème de l'interface",
      theme_desc: "Choisissez la palette de couleurs idéale pour optimiser votre sérénité et votre concentration.",
      lang_selector: "Langue de l'interface",
      lang_desc: "Configurez la langue de navigation principale du portail.",
      time_settings: "Configuration de l'heure",
      time_desc: "Personnalisez l'affichage de l'horloge numérique dans l'en-tête.",
      format_12h: "Format 12 heures (AM/PM)",
      format_24h: "Format 24 heures",
      show_seconds: "Afficher les secondes",
      hide_seconds: "Masquer les secondes",
      save_settings: "Fermer & Enregistrer",
      streak_label: "Série Actuelle",
      streak_view_calendar: "Voir le Calendrier 📅",
      days_active: "jours actifs",
      session_info: "Les paramètres de langue et d'horloge sont enregistrés pour la session EduCareTech en cours.",
    }
  };

  const t = translations[selectedLanguage] || translations.es;

  return (
    <div style={getThemeVars()} className={`min-h-screen flex flex-col text-on-surface antialiased ${activeTheme.bodyBg} pb-6 transition-colors duration-250`}>
      
      {/* 7 Decoraciones de Bienestar de la tienda */}
      {decorations.map((dec) => (
        <motion.div
          key={dec.id}
          drag
          dragMomentum={false}
          dragElastic={0.1}
          whileHover={{ scale: 1.3, cursor: 'grab' }}
          whileDrag={{ scale: 1.45, cursor: 'grabbing', zIndex: 100 }}
          className={`fixed z-40 select-none ${dec.size}`}
          style={{ 
            top: dec.top, 
            left: dec.left,
            x: dec.x || 0,
            y: dec.y || 0
          }}
          onDragEnd={(event, info) => {
            setDecorations(prev => {
              return prev.map(item => {
                if (item.id === dec.id) {
                  const currentX = item.x || 0;
                  const currentY = item.y || 0;
                  return { 
                    ...item, 
                    x: currentX + info.offset.x, 
                    y: currentY + info.offset.y 
                  };
                }
                return item;
              });
            });
          }}
          initial={{ opacity: 0, scale: 0.2 }}
          animate={{ opacity: 0.9, scale: 1 }}
          transition={{ duration: 0.4 }}
          title="¡Arrástrame para reubicarme! ✨ (Doble clic para eliminar pacíficamente)"
          onDoubleClick={() => {
            setDecorations(prev => prev.filter(item => item.id !== dec.id));
          }}
        >
          {dec.emoji}
        </motion.div>
      ))}

      {/* Real-time Eyesight Protection Overlays */}
      {blueLightFilter > 0 && (
        <div 
          className="fixed inset-0 pointer-events-none z-[9999] mix-blend-multiply transition-all duration-200" 
          style={{ backgroundColor: `rgba(249, 115, 22, ${blueLightFilter / 100})` }}
        />
      )}
      {brightnessFilter > 0 && (
        <div 
          className="fixed inset-0 pointer-events-none z-[9999] bg-black transition-all duration-200" 
          style={{ opacity: brightnessFilter / 100 }}
        />
      )}

      {/* Dynamic font sizing and border styling overrides */}
      <style>{`
        ${readingFontSize === 'pequena' ? 'body, #root, #root *, .fixed, .fixed *, nav, nav *, header, header *, main, main *, p, span, button, input, select, textarea, h1, h2, h3, h4, h5, h6, a, label { font-size: 0.9em !important; }' : ''}
        ${readingFontSize === 'grande' ? 'body, #root, #root *, .fixed, .fixed *, nav, nav *, header, header *, main, main *, p, span, button, input, select, textarea, h1, h2, h3, h4, h5, h6, a, label { font-size: 1.1rem !important; } .font-hanken { font-size: 1.05rem !important; }' : ''}
        ${readingFontSize === 'extra' ? 'body, #root, #root *, .fixed, .fixed *, nav, nav *, header, header *, main, main *, p, span, button, input, select, textarea, h1, h2, h3, h4, h5, h6, a, label { font-size: 1.25rem !important; } .font-hanken { font-size: 1.15rem !important; }' : ''}
        
        ${visualBorders === 'recto' ? '.glass-card, .rounded-xl, .rounded-lg, .rounded-2xl, .rounded-3xl, .rounded-md, button, input, select, textarea, nav, select, img, [class*="rounded-"] { border-radius: 0px !important; }' : ''}
        ${visualBorders === 'extra_redondeado' ? '.glass-card, .rounded-xl, .rounded-2xl, .rounded-3xl, nav, select, img, [class*="rounded-2xl"], [class*="rounded-3xl"] { border-radius: 24px !important; } .rounded-lg, .rounded-md, button, input, textarea, [class*="rounded-lg"], [class*="rounded-md"] { border-radius: 14px !important; }' : ''}

        /* Dynamic Theme Palette overrides for standard elements */
        .theme-lectura .glass-card, .theme-lectura .bg-white, .theme-lectura .bg-none { background-color: #fdfbf7 !important; color: #4a3b2c !important; border-color: #ecdcb9 !important; }
        .theme-lectura .bg-slate-50, .theme-lectura .bg-slate-100/50, .theme-lectura .bg-slate-50/50, .theme-lectura .bg-[#f3f4f5]/30, .theme-lectura .bg-[#f8f9fa], .theme-lectura .bg-slate-100 { background-color: #f6eedc !important; }
        .theme-lectura .border-slate-200, .theme-lectura .border-slate-100, .theme-lectura .border-[#edeeef], .theme-lectura .border-[#c2c7cd]/40 { border-color: #ecdcb9 !important; }
        .theme-lectura .text-slate-800, .theme-lectura h3, .theme-lectura h4, .theme-lectura p:not(.text-slate-400), .theme-lectura .text-slate-700 { color: #4a3b2c !important; }
        .theme-lectura .text-slate-550, .theme-lectura .text-slate-500, .theme-lectura .text-slate-600, .theme-lectura .text-slate-400 { color: #7e6b5a !important; }
        .theme-lectura input, .theme-lectura textarea, .theme-lectura select { background-color: #fcfaf5 !important; color: #4a3b2c !important; border-color: #ecdcb9 !important; }

        .theme-ocaso .glass-card, .theme-ocaso .bg-white, .theme-ocaso .bg-none { background-color: #fffcf9 !important; color: #5d2f11 !important; border-color: #f3d9c2 !important; }
        .theme-ocaso .bg-slate-50, .theme-ocaso .bg-slate-100/50, .theme-ocaso .bg-slate-50/50, .theme-ocaso .bg-[#f3f4f5]/30, .theme-ocaso .bg-[#f8f9fa], .theme-ocaso .bg-slate-100 { background-color: #fdf0e2 !important; }
        .theme-ocaso .border-slate-200, .theme-ocaso .border-slate-100, .theme-ocaso .border-[#edeeef], .theme-ocaso .border-[#c2c7cd]/40 { border-color: #f3d9c2 !important; }
        .theme-ocaso .text-slate-800, .theme-ocaso h3, .theme-ocaso h4, .theme-ocaso p:not(.text-slate-400), .theme-ocaso .text-slate-700 { color: #5d2f11 !important; }
        .theme-ocaso .text-slate-550, .theme-ocaso .text-slate-500, .theme-ocaso .text-slate-600, .theme-ocaso .text-slate-400 { color: #9c6a46 !important; }
        .theme-ocaso input, .theme-ocaso textarea, .theme-ocaso select { background-color: #fffaf5 !important; color: #5d2f11 !important; border-color: #f3d9c2 !important; }

        .theme-bosque .glass-card, .theme-bosque .bg-white, .theme-bosque .bg-none { background-color: #ffffff !important; color: #142e23 !important; border-color: #cfe2d8 !important; }
        .theme-bosque .bg-slate-50, .theme-bosque .bg-slate-100/50, .theme-bosque .bg-slate-50/50, .theme-bosque .bg-[#f3f4f5]/30, .theme-bosque .bg-[#f8f9fa], .theme-bosque .bg-slate-100 { background-color: #eaf1ed !important; }
        .theme-bosque .border-slate-200, .theme-bosque .border-slate-100, .theme-bosque .border-[#edeeef], .theme-bosque .border-[#c2c7cd]/40 { border-color: #cfe2d8 !important; }
        .theme-bosque .text-slate-800, .theme-bosque h3, .theme-bosque h4, .theme-bosque p:not(.text-slate-400), .theme-bosque .text-slate-700 { color: #142e23 !important; }
        .theme-bosque .text-slate-550, .theme-bosque .text-slate-500, .theme-bosque .text-slate-600, .theme-bosque .text-slate-400 { color: #537365 !important; }
        .theme-bosque input, .theme-bosque textarea, .theme-bosque select { background-color: #f7faf8 !important; color: #142e23 !important; border-color: #cfe2d8 !important; }

        .theme-siena .glass-card, .theme-siena .bg-white, .theme-siena .bg-none { background-color: #fdfbf9 !important; color: #3e2715 !important; border-color: #ebdcc5 !important; }
        .theme-siena .bg-slate-50, .theme-siena .bg-slate-100/50, .theme-siena .bg-slate-50/50, .theme-siena .bg-[#f3f4f5]/30, .theme-siena .bg-[#f8f9fa], .theme-siena .bg-slate-100 { background-color: #f5eedf !important; }
        .theme-siena .border-slate-200, .theme-siena .border-slate-100, .theme-siena .border-[#edeeef], .theme-siena .border-[#c2c7cd]/40 { border-color: #ebdcc5 !important; }
        .theme-siena .text-slate-800, .theme-siena h3, .theme-siena h4, .theme-siena p:not(.text-slate-400), .theme-siena .text-slate-700 { color: #3e2715 !important; }
        .theme-siena .text-slate-550, .theme-siena .text-slate-500, .theme-siena .text-slate-600, .theme-siena .text-slate-400 { color: #7a5c43 !important; }
        .theme-siena input, .theme-siena textarea, .theme-siena select { background-color: #fdfaf5 !important; color: #3e2715 !important; border-color: #ebdcc5 !important; }

        .theme-asfalto .glass-card, .theme-asfalto .bg-white, .theme-asfalto .bg-none { background-color: #ffffff !important; color: #1c2c36 !important; border-color: #cedfe6 !important; }
        .theme-asfalto .bg-slate-50, .theme-asfalto .bg-slate-100/50, .theme-asfalto .bg-slate-50/50, .theme-asfalto .bg-[#f3f4f5]/30, .theme-asfalto .bg-[#f8f9fa], .theme-asfalto .bg-slate-100 { background-color: #e5edf1 !important; }
        .theme-asfalto .border-slate-200, .theme-asfalto .border-slate-100, .theme-asfalto .border-[#edeeef], .theme-asfalto .border-[#c2c7cd]/40 { border-color: #cedfe6 !important; }
        .theme-asfalto .text-slate-800, .theme-asfalto h3, .theme-asfalto h4, .theme-asfalto p:not(.text-slate-400), .theme-asfalto .text-slate-700 { color: #1c2c36 !important; }
        .theme-asfalto .text-slate-550, .theme-asfalto .text-slate-500, .theme-asfalto .text-slate-600, .theme-asfalto .text-slate-400 { color: #566a77 !important; }
        .theme-asfalto input, .theme-asfalto textarea, .theme-asfalto select { background-color: #f7fafc !important; color: #1c2c36 !important; border-color: #cedfe6 !important; }
      `}</style>

       {/* Remainder dark carbon style overrides block */}
       {false && (
         <style>{`
           /* Cohesive glass cards and backgrounds */
           .theme-oscuro .glass-card {
             background: rgba(24, 29, 34, 0.95) !important;
             border-color: rgba(255, 255, 255, 0.1) !important;
             box-shadow: 0 4px 25px rgba(0, 0, 0, 0.55) !important;
           }
           
           /* Typography high-contrast overrides: Primary text */
           .theme-oscuro .text-slate-800, 
           .theme-oscuro .text-slate-705,
           .theme-oscuro .text-slate-700, 
           .theme-oscuro .text-slate-900,
           .theme-oscuro .text-slate-950,
           .theme-oscuro .text-gray-800,
           .theme-oscuro .text-gray-900,
           .theme-oscuro .text-zinc-800,
           .theme-oscuro .text-zinc-850,
           .theme-oscuro .text-zinc-900,
           .theme-oscuro .text-neutral-800,
           .theme-oscuro .text-neutral-900,
           .theme-oscuro .text-stone-800,
           .theme-oscuro .text-stone-900,
           .theme-oscuro .text-slate-805,
           .theme-oscuro .text-slate-850,
           .theme-oscuro .text-\[\#191c1d\],
           .theme-oscuro .text-\[\#42474d\],
           .theme-oscuro .text-[#42474d],
           .theme-oscuro .text-[#42474d]\/50,
           .theme-oscuro .text-slate-650,
           .theme-oscuro .text-slate-750,
           .theme-oscuro .text-zinc-950,
           .theme-oscuro .text-[#2d2319],
           .theme-oscuro .text-[#1a2024] {
             color: #ffffff !important;
           }

           /* Hierarchy text: Information, subheadings, labels */
           .theme-oscuro .text-slate-605,
           .theme-oscuro .text-slate-600,
           .theme-oscuro .text-slate-500,
           .theme-oscuro .text-slate-400,
           .theme-oscuro .text-slate-550,
           .theme-oscuro .text-slate-500\/80,
           .theme-oscuro .text-\[\#315872\],
           .theme-oscuro .text-\[\#356668\],
           .theme-oscuro .text-[#356668] {
             color: #e2e8f0 !important;
           }

           /* Tiny, helper metadata or timestamps */
           .theme-oscuro .text-slate-350,
           .theme-oscuro .text-slate-300,
           .theme-oscuro .text-slate-350\/40,
           .theme-oscuro .text-slate-300\/40 {
             color: #94a3b8 !important;
           }

           /* Soft pastel alerts/badges to handle emerald, amber, rose, teal clashing */
           /* EMERALD BADGES */
           .theme-oscuro .bg-emerald-50,
           .theme-oscuro .bg-emerald-50\/50,
           .theme-oscuro .bg-emerald-100,
           .theme-oscuro .bg-emerald-100\/60,
           .theme-oscuro .bg-emerald-150 {
             background-color: rgba(16, 185, 129, 0.12) !important;
             border: 1px solid rgba(16, 185, 129, 0.3) !important;
             color: #34d399 !important;
           }
           .theme-oscuro .text-emerald-950,
           .theme-oscuro .text-emerald-900,
           .theme-oscuro .text-emerald-800,
           .theme-oscuro .text-[#356668] {
             color: #34d399 !important;
           }

           /* AMBER BADGES */
           .theme-oscuro .bg-amber-50,
           .theme-oscuro .bg-amber-100,
           .theme-oscuro .bg-amber-100\/30,
           .theme-oscuro .bg-[#ffb300]\/10 {
             background-color: rgba(245, 158, 11, 0.12) !important;
             border: 1px solid rgba(245, 158, 11, 0.3) !important;
             color: #fbbf24 !important;
           }
           .theme-oscuro .text-amber-950,
           .theme-oscuro .text-amber-900,
           .theme-oscuro .text-amber-800,
           .theme-oscuro .text-amber-500 {
             color: #fbbf24 !important;
           }

           /* ROSE / RED BADGES */
           .theme-oscuro .bg-rose-50,
           .theme-oscuro .bg-rose-100,
           .theme-oscuro .bg-red-50,
           .theme-oscuro .bg-red-100,
           .theme-oscuro .bg-red-500\/20,
           .theme-oscuro .bg-[#fecdd3]\/20 {
             background-color: rgba(239, 68, 68, 0.12) !important;
             border: 1px solid rgba(239, 68, 68, 0.3) !important;
             color: #f87171 !important;
           }
           .theme-oscuro .text-rose-950,
           .theme-oscuro .text-rose-900,
           .theme-oscuro .text-red-950,
           .theme-oscuro .text-red-900,
           .theme-oscuro .text-red-600 {
             color: #f87171 !important;
           }

           /* TEAL BADGES */
           .theme-oscuro .bg-teal-50,
           .theme-oscuro .bg-teal-100 {
             background-color: rgba(20, 184, 166, 0.12) !important;
             border: 1px solid rgba(20, 184, 166, 0.3) !important;
             color: #2dd4bf !important;
           }
           .theme-oscuro .text-teal-950,
           .theme-oscuro .text-teal-900,
           .theme-oscuro .text-teal-800 {
             color: #2dd4bf !important;
           }

           /* GREY BADGES / MINI PILLS / COUNTERS */
           .theme-oscuro .bg-slate-200,
           .theme-oscuro .bg-slate-200\/50,
           .theme-oscuro .bg-slate-200\/60,
           .theme-oscuro .bg-slate-300 {
             background-color: #222a30 !important;
             color: #ffffff !important;
             border: 1px solid rgba(255, 255, 255, 0.08) !important;
           }

           /* Highlight containers and well background overrides */
           .theme-oscuro .bg-\[\#356668\]\/10,
           .theme-oscuro .bg-\[\#356668\]\/15 {
             background-color: rgba(78, 146, 149, 0.15) !important;
           }

           /* Form Elements context: Sleek modern carbon inputs */
           .theme-oscuro input:not(.bg-transparent),
           .theme-oscuro textarea:not(.bg-transparent),
           .theme-oscuro select {
             background-color: #1a2024 !important;
             color: #ffffff !important;
             border-color: rgba(255, 255, 255, 0.15) !important;
           }
           .theme-oscuro select option {
             background-color: #181d22 !important;
             color: #ffffff !important;
           }

           /* Card backgrounds and solid layouts replacements */
           .theme-oscuro .bg-white,
           .theme-oscuro .bg-slate-50,
           .theme-oscuro .bg-slate-100,
           .theme-oscuro .shadow-inner {
             background-color: #181d22 !important;
           }

           /* Layered items inside grids, tables or calendars */
           .theme-oscuro [class*="bg-slate-50/50"],
           .theme-oscuro [class*="bg-slate-55"],
           .theme-oscuro [class*="bg-slate-50/80"],
           .theme-oscuro [class*="bg-[#f3f4f5]/30"],
           .theme-oscuro [class*="bg-[#f3f4f5]/55"],
           .theme-oscuro [class*="bg-[#f3f4f5]/50"],
           .theme-oscuro [class*="bg-emerald-50/50"],
           .theme-oscuro .bg-slate-100\/40 {
             background-color: #121519 !important;
           }

           /* Borders & Dividers cleanup */
           .theme-oscuro .border-slate-100,
           .theme-oscuro .border-slate-200,
           .theme-oscuro .border-\[\#edeeef\],
           .theme-oscuro .border-slate-300,
           .theme-oscuro .border-slate-350,
           .theme-oscuro .border-\[\#c2c7cd\]\/20,
           .theme-oscuro .border-\[\#c2c7cd\]\/30,
           .theme-oscuro .border-\[\#c2c7cd\]\/40 {
             border-color: rgba(255, 255, 255, 0.08) !important;
           }

           .theme-oscuro .bg-slate-50.border-slate-100.text-slate-400 {
             background-color: #12161a !important;
             border-color: rgba(255, 255, 255, 0.05) !important;
             color: #94a3b8 !important;
           }

           /* HOVER TRANSITIONS ONLY APPLIED FOR STABILITY */
           .theme-oscuro .hover\:bg-slate-50:hover,
           .theme-oscuro .hover\:bg-slate-100:hover,
           .theme-oscuro .hover\:bg-slate-100\/50:hover,
           .theme-oscuro .hover\:bg-slate-200:hover,
           .theme-oscuro .hover\:bg-slate-300:hover,
           .theme-oscuro .hover\:bg-emerald-50:hover,
           .theme-oscuro .hover\:bg-white\/50:hover {
             background-color: #242d35 !important;
             border-color: rgba(255, 255, 255, 0.15) !important;
           }
         `}</style>
       )}

      {/* Frame wrapper for simulated viewport sizes */}
      <div className="flex-1 flex justify-center transition-all duration-300 w-full">

        {/* Inner layout component simulating devices */}
        <div className={`w-full flex ${activeTheme.bodyBg} ${activeTheme.textMain} min-h-full relative overflow-x-hidden transition-colors duration-250 theme-${selectedTheme}`}>

          {/* Backdrop layer for mobile menu overlay */}
          {mobileMenuOpen && (
            <div 
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-black/40 backdrop-blur-xs z-50 md:hidden cursor-pointer transition-opacity duration-300"
            />
          )}

          {/* SideNavBar Component */}
          <nav className={`h-full w-64 flex flex-col ${activeTheme.sidebarBg} text-white shadow-2xl z-50 justify-between py-6 fixed top-0 bottom-0 left-0 transition-transform duration-300 md:translate-x-0 ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
          }`}>
            <div>
              {/* Brand Logo header */}
              <div className="text-xl font-hanken font-bold text-white mb-8 px-5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-primary/20 backdrop-blur-md rounded-lg flex items-center justify-center border border-white/20">
                    <Leaf className="text-secondary-container w-5 h-5 fill-current" />
                  </div>
                  <span className="tracking-wide text-xs font-extrabold uppercase leading-tight">
                    {t.portal}<br/>{t.bienestar}
                  </span>
                </div>
                {/* Mobile dismiss button inside sidebar */}
                <button 
                  onClick={() => setMobileMenuOpen(false)}
                  className="md:hidden p-1.5 hover:bg-white/10 rounded-lg text-slate-300 hover:text-white transition-colors"
                  title="Cerrar menú"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Student Profile avatar block inside nav */}
              <div className="flex flex-col items-center mb-8 bg-black/15 mx-3 p-4 rounded-xl border border-white/5 shadow-inner">
                <div className="relative">
                  <img 
                    src={profile.avatar || null}
                    alt="Retrato de Javier Morales" 
                    className="w-18 h-18 rounded-full border-2 border-[var(--color-active-icon)] object-cover mb-3"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-3 right-0 w-3.5 h-3.5 bg-green-400 rounded-full border-2 border-[#242d35] animate-pulse"></div>
                </div>
                <h2 className="text-sm font-bold text-center tracking-tight text-white flex items-center justify-center gap-1.5 leading-none">
                  <span>{profile.name}</span>
                  {unlockedZenInsignia && <span className="text-amber-400 font-normal select-none" title="Estudiante Zen">👑</span>}
                </h2>
                <p className="text-xs font-semibold text-[var(--color-active-icon)]">{profile.grade}</p>
              </div>

              {/* Navigation Links list */}
              <div className="px-2 space-y-1">
                <button 
                  onClick={() => { setActiveTab('inicio'); setMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 flex items-center gap-3 rounded-lg transition-all duration-150 text-xs font-bold uppercase tracking-wider ${
                    activeTab === 'inicio' 
                      ? 'bg-primary text-white border-l-4 border-[var(--color-active-border)] font-extrabold shadow-md' 
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Home className={`w-4 h-4 shrink-0 ${activeTab === 'inicio' ? 'text-[var(--color-active-icon)] stroke-[2.5]' : ''}`} />
                  <span>{t.nav_inicio}</span>
                </button>

                <button 
                  onClick={() => { setActiveTab('consejeria'); setMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 flex items-center gap-3 rounded-lg transition-all duration-150 text-xs font-bold uppercase tracking-wider ${
                    activeTab === 'consejeria' 
                      ? 'bg-primary text-white border-l-4 border-[var(--color-active-border)] font-extrabold shadow-md' 
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Smile className={`w-4 h-4 shrink-0 ${activeTab === 'consejeria' ? 'text-[var(--color-active-icon)] stroke-[2.5]' : ''}`} />
                  <span>{t.nav_consejeria}</span>
                </button>

                <button 
                  onClick={() => { setActiveTab('panel_bienestar'); setMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 flex items-center gap-3 rounded-lg transition-all duration-150 text-xs font-bold uppercase tracking-wider ${
                    activeTab === 'panel_bienestar' 
                      ? 'bg-primary text-white border-l-4 border-[var(--color-active-border)] font-extrabold shadow-md' 
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Activity className={`w-4 h-4 shrink-0 ${activeTab === 'panel_bienestar' ? 'text-[var(--color-active-icon)] stroke-[2.5]' : ''}`} />
                  <span>{t.nav_panel_bienestar}</span>
                </button>

                <button 
                  onClick={() => { setActiveTab('foro'); setMobileMenuOpen(false); }}
                  className={`w-full text-left px-4 py-3 flex items-center gap-3 rounded-lg transition-all duration-150 text-xs font-bold uppercase tracking-wider ${
                    activeTab === 'foro' 
                      ? 'bg-primary text-white border-l-4 border-[var(--color-active-border)] font-extrabold shadow-md' 
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <MessageSquare className={`w-4 h-4 shrink-0 ${activeTab === 'foro' ? 'text-[var(--color-active-icon)] stroke-[2.5]' : ''}`} />
                  <span>{t.nav_foro}</span>
                </button>
              </div>
            </div>

            {/* Navigation bottom static buttons */}
            <div className="px-3 pt-4 border-t border-white/5 font-sans">
              <button onClick={() => { setIsSettingsModalOpen(true); setMobileMenuOpen(false); }} className="w-full text-left font-semibold text-[11px] text-slate-400 hover:text-white px-3 py-2 flex items-center gap-3 rounded-lg hover:bg-white/5 transition-colors">
                <Settings className="w-4 h-4" />
                <span>{t.nav_settings}</span>
              </button>
              <button onClick={() => { alert('Cerrando sesión de Javier...'); setMobileMenuOpen(false); }} className="w-full text-left font-semibold text-[11px] text-slate-400 hover:text-white px-3 py-2 flex items-center gap-3 rounded-lg hover:bg-white/5 transition-colors">
                <LogOut className="w-4 h-4" />
                <span>{t.nav_logout}</span>
              </button>
            </div>
          </nav>

          {/* Main Content Area Container with Adaptive Margins */}
          <main className="flex-1 flex flex-col min-h-screen relative p-1 transition-all ml-0 md:ml-64">
        
        {/* Fixed Head TopAppBar */}
        <header className={`absolute top-0 left-0 right-0 z-40 ${activeTheme.headerBg} backdrop-blur-md flex justify-between items-center px-4 md:px-8 py-3.5 shadow-sm transition-all duration-250`}>
          <div className="flex items-center gap-2">
            {(viewportMode === 'mobile' || viewportMode === 'tablet' || true) && (
              <button 
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className={`mr-1 p-1 px-2.5 rounded text-[10px] uppercase font-mono font-bold border transition-all ${
                  viewportMode === 'mobile' || viewportMode === 'tablet' ? 'block' : 'block md:hidden'
                } ${
                  selectedTheme !== 'claro'
                    ? 'bg-black/5 hover:bg-black/10 text-slate-800 border-slate-300'
                    : 'bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200'
                }`}
              >
                {mobileMenuOpen ? '✕ Ocultar' : '☰ Menú'}
              </button>
            )}
            <Leaf className={`w-5 h-5 ${selectedTheme !== 'claro' ? 'text-[var(--color-primary)]' : 'text-[#356668]'} fill-current hidden sm:block`} />
            <h1 className={`font-hanken font-extrabold text-xs md:text-sm uppercase tracking-wider ${activeTheme.textMain} line-clamp-1`}>
              {activeTab === 'inicio' && t.nav_inicio}
              {activeTab === 'consejeria' && t.nav_consejeria}
              {activeTab === 'panel_bienestar' && t.nav_panel_bienestar}
              {activeTab === 'foro' && t.nav_foro}
            </h1>
          </div>

          <div className="flex items-center gap-2 md:gap-4 font-sans">
            {/* Notification icons */}
            <div className="flex items-center gap-1">
              <button 
                onClick={() => {
                  alert(`Hola Javier! Tienes ${alerts.length} alertas importantes registradas para esta semana.`);
                }}
                className={`p-1.5 rounded-full transition-colors relative ${
                  selectedTheme !== 'claro' ? 'text-slate-500 hover:text-slate-800 hover:bg-black/5' : 'text-slate-600 hover:text-slate-800 hover:bg-black/5'
                }`}
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-1 right-1 w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
              </button>
            </div>

            {/* Dynamic time widget clock */}
            <div 
              className="flex flex-col items-end cursor-pointer group relative"
              title="Hora oficial sincronizada con time.cloudflare.com"
            >
              <div className={`flex flex-col items-end px-3 py-1 rounded-lg border shadow-inner transition-all group-hover:border-indigo-400 group-hover:shadow ${
                selectedTheme !== 'claro'
                  ? 'bg-black/[0.02] border-slate-350 bg-slate-900/40'
                  : 'bg-slate-50 border-slate-200'
              }`}>
                <div className="flex items-center gap-1.5">
                  <Clock className={`w-3 h-3 group-hover:scale-110 transition-transform ${selectedTheme !== 'claro' ? 'text-[var(--color-primary)]' : 'text-[#356668]'}`} />
                  <span className={`font-mono font-bold text-xs tracking-tight ${activeTheme.textMain}`}>{currentTime}</span>
                </div>
                {/* La fecha en la parte de abajo de la hora */}
                <div className="text-[8px] font-extrabold text-slate-500 mt-0.5 leading-none">
                  {getSyncedFormattedDate()}
                </div>
              </div>
              <div className="flex items-center gap-1 mt-0.5 select-none text-[6.5px] font-black tracking-wide uppercase">
                <span className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse"></span>
                <span className={selectedTheme !== 'claro' ? 'text-[var(--color-primary)]/85' : 'text-[#356668]'}>
                  {timeSyncSource === 'Cloudflare' ? '☁️ time.cloudflare.com' : '💻 Local'}
                </span>
              </div>

              {/* Tooltip con información detallada de la sincronatación con Cloudflare */}
              <div className="absolute top-full right-0 mt-2 opacity-0 pointer-events-none group-hover:opacity-100 group-hover:pointer-events-auto transition-all duration-300 z-50 w-72 bg-slate-900/95 backdrop-blur-md text-white rounded-xl shadow-2xl p-3 border border-slate-700 text-left font-sans">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-2">
                  <div className="flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse inline-block"></span>
                    <span className="text-[10px] font-black uppercase text-indigo-400 tracking-wider">Servidor de Tiempo Cloudflare</span>
                  </div>
                  <span className="text-[8px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono uppercase font-black">ACTIVO</span>
                </div>
                <div className="space-y-1.5 text-[10px]">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Servidor NTP/HTTP:</span>
                    <span className="font-extrabold text-slate-200 font-mono text-[9px]">time.cloudflare.com</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Fecha Sincronizada:</span>
                    <span className="font-extrabold text-indigo-200 text-[9.5px]">{getSyncedFormattedDate()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Hora del Servidor:</span>
                    <span className="font-mono font-black text-amber-300 text-[10.5px]">{currentTime}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-slate-400">Offset calculado:</span>
                    <span className="font-mono font-bold text-emerald-400">{timeOffset >= 0 ? `+${timeOffset}` : timeOffset} ms</span>
                  </div>
                  <p className="text-[8px] text-slate-400 leading-normal border-t border-slate-800 pt-1.5 mt-1">
                    Sincronizado vía túnel de red directo con Cloudflare para validar la entrega de tus retos diarios de bienestar.
                  </p>
                </div>
              </div>
            </div>

            {/* User header profile snippet */}
            <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-250 shadow-sm select-none">
              <img 
                src={profile.avatar || null} 
                alt="Small Avatar" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
        </header>

        {/* Tab content area body spacing */}
        <section className="pt-20 px-4 md:px-8 pb-12 flex-1 flex flex-col max-w-[1440px] w-full mx-auto">
          
          {/* Welcome greeting description */}
          <div className="mb-6 flex justify-between items-start">
            <div>
              <h2 className={`text-2xl font-hanken font-extrabold ${activeTheme.textMain}`}>
                {activeTab === 'inicio' && t.welcome}
                {activeTab === 'consejeria' && t.counseling}
                {activeTab === 'panel_bienestar' && t.personal_panel}
                {activeTab === 'foro' && t.forum}
              </h2>
              <div className="flex flex-col gap-1.5 mt-1">
                <p className="text-slate-500 text-xs font-semibold">
                  {activeTab === 'inicio' && t.subtitle_inicio}
                  {activeTab === 'consejeria' && t.subtitle_consejeria}
                  {activeTab === 'panel_bienestar' && t.subtitle_panel}
                  {activeTab === 'foro' && t.subtitle_forum}
                </p>
              </div>
            </div>
            
            {/* Real-time streak box inside header right */}
            {activeTab !== 'consejeria' && (
              <div 
                onClick={() => setIsCalendarModalOpen(true)}
                className={`border px-4 py-2 rounded-xl flex items-center gap-3 cursor-pointer transition-all duration-150 active:scale-95 shadow-sm group select-none ${
                  selectedTheme !== 'claro' 
                    ? 'bg-[var(--color-primary)]/10 border-[var(--color-primary)]/30 hover:bg-[var(--color-primary)]/20' 
                    : 'bg-[#b9ecee]/30 border-[#9ecfd1]/60 hover:bg-[#b9ecee]/55'
                }`}
                title="Presiona para abrir el Calendario de Racha de Bienestar"
              >
                <Flame className="w-7 h-7 text-orange-500 fill-current animate-bounce group-hover:scale-110 transition-transform" />
                <div>
                  <p className="text-[10px] text-slate-500 tracking-wider font-extrabold uppercase">{t.streak_label}</p>
                  <p className={`text-sm font-black flex items-center gap-2 ${activeTheme.textMain}`}>
                    <span>{profile.streakDays} {t.days_active}</span>
                    <span className="text-[8px] px-1 rounded font-extrabold uppercase bg-[#356668]/15 text-[#356668]">{t.streak_view_calendar}</span>
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* ==================== TAB 1: INICIO ==================== */}
          {activeTab === 'inicio' && (
            <div className="grid grid-cols-12 gap-6 items-stretch flex-1">
              
              {/* Left Column: Experiencias y consejos (Spans 4 columns) */}
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                <div className="glass-card p-5 flex flex-col h-full bg-white border-[var(--color-secondary)]/20 shadow-sm">
                  <h3 className="font-hanken font-bold text-sm text-[var(--color-primary)] uppercase tracking-wider mb-3 flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-[var(--color-primary)] fill-current" />
                    <span>1. Experiencias y Consejos</span>
                  </h3>

                  {/* Posts dynamic feed list */}
                  <div className="space-y-4 flex-1 overflow-y-auto pr-1 max-h-[420px] no-scrollbar bg-[var(--color-well-bg)]/20 p-2.5 rounded-xl border border-[var(--color-primary)]/5">
                    {posts.length === 0 ? (
                      <div className="text-center py-10 px-4 bg-[var(--color-well-bg)] border border-[var(--color-primary)]/10 rounded-xl">
                        <p className={`text-xs font-black bg-[#b4b4b4] p-1.5 rounded text-[#1c231f]`}>No hay experiencias o consejos publicados todavía.</p>
                        <p className={`text-[10px] mt-1 font-medium ${activeTheme.textMuted}`}>¡Sé el primero en compartir un consejo en la pestaña Foro!</p>
                      </div>
                    ) : (
                      posts.map((post, idx) => (
                      <div key={post.id} className="border-b border-[#edeeef] pb-3 last:border-0">
                        <div className="flex gap-3 mb-2">
                          <img 
                            src={post.avatar || null} 
                            alt={post.author} 
                            className="w-9 h-9 rounded-full object-cover border border-slate-200"
                            referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-start">
                              {editingPostId === post.id ? (
                                <input 
                                  type="text"
                                  value={editedPostTitle}
                                  onChange={(e) => setEditedPostTitle(e.target.value)}
                                  className="w-full bg-slate-50 border border-slate-300 rounded px-2 py-0.5 text-xs font-bold focus:ring-1 focus:ring-primary focus:border-primary text-slate-800"
                                  placeholder="Título del consejo"
                                />
                              ) : (
                                <h4 
                                  className={`text-xs font-bold line-clamp-1 ${activeTheme.textMain}`}
                                >
                                  {post.title}
                                </h4>
                              )}
                              
                              <div className="flex items-center gap-1 shrink-0 ml-1">
                                {/* Edit Button for owner */}
                                {(post.author === profile.name || post.author === 'Javier Morales' || post.author === 'Javier') && editingPostId !== post.id && (
                                  <button 
                                    onClick={() => handleStartEditPost(post.id, post.title, post.body)}
                                    className="p-1 text-slate-400 hover:text-slate-800 hover:bg-slate-100 rounded-md transition-all active:scale-90"
                                    title="Editar experiencia/consejo"
                                  >
                                    <Edit3 className="w-3.5 h-3.5 text-[#356668]" />
                                  </button>
                                )}
                                <button className="text-slate-400 hover:text-slate-600 p-0.5">
                                  <MoreVertical className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                            <p className={`text-[9px] font-semibold ${activeTheme.textMuted} flex items-center gap-1`}>
                              <span>{post.author}</span>
                              {(post.author === profile.name || post.author === 'Javier Morales' || post.author === 'Javier') && unlockedZenInsignia && (
                                <span className="text-amber-500 text-[10px]" title="Estudiante Zen">👑</span>
                              )}
                              <span>• {post.timeAgo}</span>
                            </p>
                          </div>
                        </div>

                        {editingPostId === post.id ? (
                          <div className="mt-1 mb-2 bg-slate-50 p-2.5 rounded-lg border border-slate-200 space-y-2">
                            <label className="block text-[8px] font-extrabold uppercase text-[#356668] tracking-wider">Cuerpo de la Experiencia/Consejo:</label>
                            <textarea 
                              value={editedPostBody}
                              onChange={(e) => setEditedPostBody(e.target.value)}
                              className="w-full bg-white border border-slate-300 rounded p-2 text-xs text-slate-700 min-h-[70px] focus:ring-1 focus:ring-primary focus:border-primary"
                              placeholder="Escribe tu recomendación..."
                            />
                            <div className="flex justify-end gap-1.5 mt-2">
                              <button 
                                type="button"
                                onClick={() => setEditingPostId(null)}
                                className="px-2.5 py-1 text-[9px] bg-slate-200 hover:bg-slate-300 rounded font-bold text-slate-700 uppercase tracking-wider transition-colors"
                              >
                                Cancelar
                              </button>
                              <button 
                                type="button"
                                onClick={() => handleSaveEditPost(post.id)}
                                className="px-3 py-1 text-[9px] bg-[#356668] hover:bg-[#1a4e50] font-bold text-white uppercase tracking-wider rounded transition-colors shadow-sm"
                              >
                                Guardar
                              </button>
                            </div>
                          </div>
                        ) : (
                          <p 
                            className={`text-xs leading-relaxed mb-2 p-2 rounded-lg font-medium ${
                              idx === 0 || idx === 1 
                                ? '!text-white !bg-[#6a6969]' 
                                : `${activeTheme.textMuted} bg-[var(--color-well-bg)]/40`
                            }`}
                          >
                            {post.body}
                          </p>
                        )}

                        {/* Coexistence badge mark as pictures */}
                        {post.isRegulatorApproved && (
                          <div className="inline-flex items-center gap-1 bg-[#dce5d9]/60 text-[#161d16] border border-[#c0c9be] px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide mb-2.5">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600 fill-current" />
                            <span>REGULADOR DE CONVIVENCIA</span>
                          </div>
                        )}

                        {/* Likes and replies triggers */}
                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleLikePost(post.id)}
                            className={`flex-1 flex items-center justify-center gap-1 py-1 px-2.5 rounded-md text-[10px] font-bold border transition-colors ${
                              post.hasLiked 
                                ? 'bg-red-50 border-red-200 text-red-600' 
                                : 'bg-[#f3f4f5] border-[#c2c7cd]/40 text-[#42474d] hover:bg-slate-100'
                            }`}
                          >
                            <Heart className={`w-3 h-3 ${p => p.hasLiked ? 'fill-current text-red-500' : ''}`} />
                            <span>Me gusta ({post.likes})</span>
                          </button>
                          
                          <button 
                            onClick={() => setReplyingToPostId(replyingToPostId === post.id ? null : post.id)}
                            className="flex-1 flex items-center justify-center gap-1 py-1 px-2.5 bg-[#f3f4f5] hover:bg-slate-100 border border-[#c2c7cd]/40 rounded-md text-[10px] font-bold text-[#42474d] transition-colors"
                          >
                            <Reply className="w-3 h-3" />
                            <span>{post.replies.length > 0 ? `Ver Respuestas (${post.replies.length})` : 'Responder'}</span>
                          </button>
                        </div>

                        {/* Replying form trigger & thread comments */}
                        {replyingToPostId === post.id && (
                          <div className="mt-2.5 bg-[#f3f4f5]/40 p-2.5 rounded-lg border border-[#c2c7cd]/30 space-y-2">
                            {post.replies.map(rep => (
                              <div key={rep.id} className="flex gap-2 items-start text-[11px] p-2 bg-white rounded border border-[#edeeef]">
                                <img src={rep.avatar || null} className="w-6 h-6 rounded-full object-cover" alt="" referrerPolicy="no-referrer" />
                                <div className="flex-1">
                                  <div className="flex justify-between font-bold text-slate-700">
                                    <span>{rep.author}</span>
                                    <span className="text-[9px] text-[#42474d] font-normal">{rep.timeAgo}</span>
                                  </div>
                                  <p className="text-slate-600 mt-0.5 leading-relaxed">{rep.body}</p>
                                </div>
                              </div>
                            ))}

                            {/* Restricted direct reply input in Inicio tab as requested */}
                            <div className="pt-2 border-t border-[#edeeef]/60 flex flex-col items-center gap-1">
                              <p className="text-[9px] text-[#42474d] text-center font-bold italic mb-1.5">
                                🔒 Las respuestas asertivas e interacciones clínicas solo se permiten en el Foro.
                              </p>
                              <button 
                                onClick={() => {
                                  setActiveTab('foro');
                                  setReplyingToPostId(post.id);
                                }}
                                className="w-full bg-[#356668] hover:bg-[#2c5355] text-white text-[10px] uppercase tracking-wider font-extrabold py-1.5 px-3 rounded-lg transition-transform active:scale-95 shadow-sm flex items-center justify-center gap-1"
                              >
                                <Reply className="w-3.5 h-3.5" />
                                <span>Responder en el Foro de Bienestar</span>
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                    )}
                  </div>

                  {/* Entorno asertivo check footer */}
                  <div className="mt-4 pt-3 border-t border-[#edeeef] flex items-center justify-center gap-2 text-[10px] font-bold text-[#356668] bg-[#f8f9fa] py-2 rounded-lg">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Entorno Asertivo - Moderación Activa</span>
                  </div>
                </div>
              </div>

              {/* Middle Column: Resumen de tu día + Avisos (Spans 4 columns) */}
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                
                {/* Resumen de tu día Card */}
                <div className="glass-card p-5 bg-white flex flex-col">
                  <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider mb-4">
                    Resumen de tu día
                  </h3>

                  <div className="space-y-3.5">
                    {/* Counseling Appointment info badge */}
                    <div className="bg-[#f3f4f5] p-3.5 rounded-lg border border-[#c2c7cd]/40 flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Calendar className="w-5.5 h-5.5 text-primary" />
                      </div>
                      <div>
                        <p className="text-[9px] text-[#42474d] font-bold uppercase tracking-wider">Próxima Cita:</p>
                        <h4 className="text-sm font-black text-slate-800">{profile.nextAppointment}</h4>
                      </div>
                    </div>

                    {/* Progress score bar habits */}
                    <div className="bg-[#f3f4f5] p-3.5 rounded-lg border border-[#c2c7cd]/40 flex items-center gap-3.5">
                      <div className="w-10 h-10 rounded-lg bg-emerald-100 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-5.5 h-5.5 text-[#356668]" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-[9px] text-[#42474d] font-bold uppercase tracking-wider">Progreso de Hábitos:</p>
                        <div className="flex items-center justify-between">
                          <h4 className="text-sm font-black text-slate-800">{profile.habitProgress}% completo</h4>
                        </div>
                        <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2.5 overflow-hidden">
                          <div 
                            className="bg-gradient-to-r from-emerald-500 to-[#356668] h-full rounded-full transition-all duration-300" 
                            style={{ width: `${profile.habitProgress}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>

                    {/* Tasks count vs Active challenge counters */}
                    <div className="grid grid-cols-2 gap-3.5">
                      <div className="bg-[#f3f4f5] p-3 rounded-lg border border-[#c2c7cd]/40 text-center hover:bg-slate-50 transition-colors">
                        <p className="text-[9px] text-[#42474d] font-bold uppercase tracking-wider mb-1">Tareas Pendientes:</p>
                        <p className="text-2xl font-black text-primary">{profile.pendingTasks}</p>
                      </div>

                      <div className="bg-[#f3f4f5] p-3 rounded-lg border border-[#c2c7cd]/40 text-center hover:bg-slate-50 transition-colors">
                        <p className="text-[9px] text-[#42474d] font-bold uppercase tracking-wider mb-1">Retos Activos:</p>
                        <p className="text-2xl font-black text-rose-600">{profile.activeChallenges}</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Mini Apartado de Racha Activa */}
                <div className="glass-card p-5 bg-gradient-to-br from-[#fffdf6] to-[#fffef0] border border-amber-200 shadow-md rounded-2xl flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="font-sans font-extrabold text-xs text-yellow-800 uppercase tracking-wider flex items-center gap-1.5">
                          <Flame className="w-5 h-5 text-amber-500 fill-current animate-pulse" />
                          <span>Racha de Bienestar</span>
                        </h4>
                        <p className="text-[10px] text-amber-700/80 mt-0.5 font-semibold leading-tight">Registra tu check-in diario para mantener vivo tu hábito.</p>
                      </div>
                      <span className="bg-amber-100 text-amber-900 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full font-mono">
                        {profile.streakDays} DÍAS 🔥
                      </span>
                    </div>

                    <p className="text-xs text-slate-700 font-semibold mb-3 leading-relaxed">
                      {streakMessage}
                    </p>

                    {/* Mini Calendario de Racha de Bienestar (May - Jun 2026) */}
                    <div className="bg-white/95 p-3 rounded-xl border border-amber-200/50 mb-4 shadow-sm select-none">
                      <div className="flex justify-between items-center mb-2.5">
                        <p className="text-[9px] text-slate-500 font-extrabold uppercase font-mono tracking-wider">Calendario de Racha:</p>
                        <span className="text-[9px] font-extrabold text-[#356668] bg-slate-100/80 rounded px-1.5 py-0.5">
                          Junio 2026
                        </span>
                      </div>
                      
                      <div className="grid grid-cols-7 gap-1 text-center">
                        {/* Month column headers */}
                        {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((h, i) => (
                          <span key={`${h}-${i}`} className="text-[8px] font-black text-slate-400 uppercase font-mono pb-1">
                            {h}
                          </span>
                        ))}
                        
                        {/* Day cells grid */}
                        {[
                          // May days (preceding month days mapping)
                          { date: '2026-05-25', label: '25', isCurrentMonth: false },
                          { date: '2026-05-26', label: '26', isCurrentMonth: false },
                          { date: '2026-05-27', label: '27', isCurrentMonth: false },
                          { date: '2026-05-28', label: '28', isCurrentMonth: false },
                          { date: '2026-05-29', label: '29', isCurrentMonth: false },
                          { date: '2026-05-30', label: '30', isCurrentMonth: false },
                          { date: '2026-05-31', label: '31', isCurrentMonth: false },
                          // June days
                          ...Array.from({ length: 28 }, (_, i) => ({
                            date: `2026-06-${String(i + 1).padStart(2, '0')}`,
                            label: `${i + 1}`,
                            isCurrentMonth: true
                          }))
                        ].map(day => {
                          const isChecked = checkedCalendarDays.includes(day.date);
                          const isToday = day.date === getSyncedServerDateString();
                          
                          return (
                            <div 
                              key={day.date}
                              onClick={() => {
                                if (isToday && !hasCheckedInToday) {
                                  handleCheckIn();
                                }
                              }}
                              className={`relative flex flex-col items-center justify-center h-7 rounded-md transition-all border ${
                                isChecked 
                                  ? 'bg-amber-100 border-amber-300 text-amber-950 font-bold shadow-sm' 
                                  : isToday
                                    ? 'bg-amber-50/50 border border-dashed border-amber-400 text-slate-700 font-extrabold animate-pulse cursor-pointer' 
                                    : 'bg-slate-50 border-slate-100 text-slate-400'
                              } ${!day.isCurrentMonth && !isChecked ? 'opacity-30 text-[8px]' : 'text-[9px]'}`}
                              title={isToday ? '¡Hoy! Haz click para Registrar racha' : `Día ${day.label}`}
                            >
                              <span>{day.label}</span>
                              {isChecked && (
                                <Flame className="w-2.5 h-2.5 text-amber-500 fill-current absolute bottom-0.5" />
                              )}
                              {isToday && !hasCheckedInToday && (
                                <span className="w-1 h-1 bg-amber-500 rounded-full absolute bottom-0.5 animate-ping"></span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                      <div className="flex gap-3 justify-center items-center mt-2.5 pt-2 border-t border-slate-100 text-[8px] text-slate-500 font-bold">
                        <div className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded bg-amber-100 border border-amber-300 inline-block"></span>
                          <span>Completado 🔥</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded border border-dashed border-amber-400 bg-amber-50/50 inline-block"></span>
                          <span>Hoy (Pendiente)</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <span className="w-2 h-2 rounded bg-slate-50 border border-slate-100 inline-block"></span>
                          <span>Sin Registro</span>
                        </div>
                      </div>
                    </div>
                  </div>


                </div>

                {/* Avisos Importantes Card */}
                <div className="glass-card p-5 bg-white flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-rose-500 fill-current" />
                        <span>Avisos Importantes</span>
                      </h3>
                      <button 
                        onClick={() => setShowAlertForm(!showAlertForm)}
                        className="bg-slate-100 hover:bg-slate-200 text-[#42474d] border border-[#c2c7cd]/40 rounded px-1.5 py-0.5 text-[9px] font-bold"
                      >
                        {showAlertForm ? 'Cancelar' : 'Agregar +'}
                      </button>
                    </div>

                    {/* Alert addition form inside tabs */}
                    {showAlertForm && (
                      <form onSubmit={handleAddAlert} className="p-3 bg-red-50/50 rounded-lg border border-[#ffdad6] mb-4 space-y-2">
                        <div>
                          <label className="block text-[8px] font-extrabold uppercase text-[#42474d] mb-1">Descripción del Aviso:</label>
                          <input 
                            type="text"
                            required
                            value={newAlertTitle}
                            onChange={(e) => setNewAlertTitle(e.target.value)}
                            placeholder="Ej. SEMANA DE EXÁMENES FINALIZA"
                            className="w-full bg-white border border-[#c2c7cd] rounded px-2 py-1 text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-extrabold uppercase text-[#42474d] mb-1">Fecha de aviso:</label>
                          <input 
                            type="text"
                            required
                            value={newAlertDate}
                            onChange={(e) => setNewAlertDate(e.target.value)}
                            placeholder="Ej. 15/07"
                            className="w-full bg-white border border-[#c2c7cd] rounded px-2 py-1 text-xs focus:ring-1 focus:ring-rose-500"
                          />
                        </div>
                        <button 
                          type="submit"
                          className="w-full bg-rose-600 text-white rounded text-[9px] font-semibold tracking-wider uppercase py-1.5"
                        >
                          Crear Aviso
                        </button>
                      </form>
                    )}

                    {/* Alerts entries list */}
                    <div className="space-y-3 pr-1 max-h-[160px] overflow-y-auto no-scrollbar">
                      {alerts.map(a => (
                        <div key={a.id} className="flex justify-between items-center py-2.5 px-3 bg-slate-50 border-b border-[#edeeef]/80 hover:bg-slate-100/50 rounded-lg group transition-colors">
                          <span className="text-[10px] uppercase font-bold text-slate-800 font-mono tracking-tight line-clamp-1">{a.title}: {a.date}</span>
                          <button 
                            onClick={() => handleRemoveAlert(a.id)}
                            className="text-slate-400 opacity-60 hover:opacity-100 hover:text-rose-600 transition-opacity"
                            title="Remover aviso"
                          >
                            <TrashIcon className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-1 text-center">
                    <p className="text-[9px] text-[#42474d]/50 font-bold uppercase italic">
                      Actualización de Convivencia • Periodo Escolar 2026
                    </p>
                  </div>
                </div>
              </div>

              {/* Right Column: Novedades + Logros Recientes (Spans 4 columns) */}
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                
                {/* Novedades de la Comunidad */}
                <div className="glass-card p-5 bg-white">
                  <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider mb-4">
                    Novedades de la Comunidad
                  </h3>

                  <div className="space-y-3 max-h-[160px] overflow-y-auto no-scrollbar">
                    {initialCommunityNews.map((news) => (
                      <div key={news.id} className="bg-slate-50 hover:bg-slate-100/60 transition-colors p-3 rounded-lg border border-[#c2c7cd]/30 flex gap-3">
                        <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                          <Leaf className="w-4 h-4 text-primary fill-current" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-800 leading-tight">{news.title}</p>
                          <p className="text-[11px] text-[#42474d]/80 mt-0.5 leading-snug">{news.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Tus Logros Recientes showing dynamic trophies */}
                <div className="glass-card p-5 bg-white flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-hanken font-bold text-sm text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
                      <Trophy className="w-4.5 h-4.5 text-[#d4af37] fill-current" />
                      <span>Tus Logros Recientes</span>
                    </h3>

                    <div className="bg-slate-50 p-3 rounded-xl border border-[#c2c7cd]/40">
                      <div className="grid grid-cols-3 gap-2">
                        {trophies.slice(0, 3).map((tr, index) => (
                          <div key={tr.id} className="flex flex-col items-center text-center p-1.5 bg-white rounded-lg border border-slate-100 hover:scale-[1.03] transition-transform">
                            <div className="w-12 h-12 rounded-full bg-amber-50/80 shadow-inner flex items-center justify-center mb-1.5 relative">
                              <div className="absolute inset-0 bg-yellow-400/10 rounded-full blur-md"></div>
                              <Trophy className="w-6 h-6 text-[#d4af37] relative z-10 fill-current" />
                            </div>
                            <p className="font-bold text-[9px] text-[#191c1d] leading-tight line-clamp-2">{tr.title}</p>
                          </div>
                        ))}
                      </div>

                      {/* Display image placeholders to represent multimedia elements */}
                      <div className="grid grid-cols-3 gap-2 mt-3.5">
                        <div className="h-14 rounded-lg bg-slate-100 overflow-hidden relative cursor-pointer group" onClick={() => setActiveTab('foro')}>
                          <img 
                            alt="Visual placeholder" 
                            className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                            src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&q=80&w=150"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-black/15 group-hover:bg-black/5 flex items-center justify-center">
                            <Play className="w-4 h-4 text-white fill-current opacity-80" />
                          </div>
                        </div>
                        <div className="h-14 rounded-lg bg-slate-100 overflow-hidden relative cursor-pointer group" onClick={() => { handleOpenTrivia(); setActiveTab('foro'); }}>
                          <img 
                            alt="Visual placeholder" 
                            className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                            src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=150"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-black/25 flex items-center justify-center">
                            <span className="text-[8px] text-yellow-300 font-extrabold uppercase">Trivia</span>
                          </div>
                        </div>
                        <div className="h-14 rounded-lg bg-slate-100 overflow-hidden relative cursor-pointer group" onClick={() => setActiveTab('foro')}>
                          <img 
                            alt="Visual placeholder" 
                            className="w-full h-full object-cover transition-transform group-hover:scale-105" 
                            src="https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&q=80&w=150"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                            <span className="text-[8px] text-white font-extrabold uppercase">Zen</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-1 text-center">
                    <button 
                      onClick={() => { setActiveTab('panel_bienestar'); }}
                      className="text-[10px] font-extrabold text-primary hover:underline hover:text-black transition-colors uppercase tracking-widest"
                    >
                      Ver vitrina completa →
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ==================== TAB 2: CONSEJERÍA ==================== */}
          {activeTab === 'consejeria' && (
            <div className="grid grid-cols-12 gap-6 items-stretch flex-1">
              
              {/* Left Section: Hablar con alguien list (Spans 8 cols) */}
              <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
                
                {/* INTERACTIVE PEER CONNECTION MATCHING WIDGET */}
                {(() => {
                  const peerStyle = getPeerWidgetStyles();
                  return (
                    <div className={`p-5 rounded-2xl relative overflow-hidden select-none border backdrop-blur-md transition-all duration-350 ${peerStyle.container}`}>
                      <div className="absolute right-0 top-0 w-44 h-44 bg-white/5 rounded-full blur-3xl transform translate-x-12 -translate-y-12"></div>
                      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-5">
                        <div className="flex-1">
                          <div className={`flex items-center gap-1.5 ${peerStyle.badgeBg} px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest w-fit mb-2`}>
                            <Globe className={`w-3.5 h-3.5 ${peerStyle.globeColor}`} />
                            <span className="!text-white">Canal de Soporte de Pares Activos</span>
                          </div>
                          <div className="font-hanken font-bold text-base !text-white tracking-tight leading-snug">
                            Sala de Encuentro y Conexión Estudiantil
                          </div>
                          <div className={`text-[11px] ${peerStyle.descText} mt-1 leading-relaxed`}>
                            ¿Quieres desahogarte o estudiar de forma guiada con un alumno de grado similar que te entienda perfectamente? Conéctate con pares recomendados en tiempo real.
                          </div>
                        </div>

                        <div className={`shrink-0 w-full md:w-auto ${peerStyle.rightBoxBg} p-3.5 rounded-xl border flex flex-col items-center justify-center min-w-[200px]`}>
                          {peerSearchStatus === 'ideal' && (
                            <>
                              <div className="flex -space-x-2.5 mb-2.5 select-none">
                                <span className="w-7 h-7 rounded-full bg-rose-500 border border-white text-[8px] font-bold flex items-center justify-center text-white">A</span>
                                <span className="w-7 h-7 rounded-full bg-sky-500 border border-white text-[8px] font-bold flex items-center justify-center text-white">E</span>
                                <span className="w-7 h-7 rounded-full bg-amber-500 border border-white text-[8px] font-bold flex items-center justify-center text-white">M</span>
                              </div>
                              <button
                                onClick={startPeerMatching}
                                className={`w-full ${peerStyle.buttonBg} text-[10px] uppercase tracking-wider py-2 px-4 rounded-lg transition-all shadow-sm active:scale-95 flex items-center justify-center gap-1.5`}
                              >
                                <UserPlus className="w-3.5 h-3.5" />
                                <span>Conectarse Ahora</span>
                              </button>
                            </>
                          )}

                          {peerSearchStatus === 'buscando' && (
                            <div className="flex flex-col items-center py-2">
                              <div className={`w-6 h-6 border-2 ${peerStyle.badgeBg} border-t-white rounded-full animate-spin mb-2`}></div>
                              <div className={`text-[9px] font-black ${peerStyle.globeColor} uppercase tracking-wider animate-pulse text-center`}>Buscando par afín...</div>
                              <div className="text-[7px] !text-white/60 text-center mt-1 font-medium">Filtrando por compatibilidad</div>
                            </div>
                          )}

                          {peerSearchStatus === 'conectado' && connectedPeer && (
                            <div className="flex flex-col items-center w-full select-none text-center">
                              <div className="relative mb-1.5">
                                <img
                                  src={connectedPeer.avatar || null}
                                  alt={connectedPeer.name}
                                  className="w-10 h-10 rounded-full object-cover border border-white/60 shadow-sm"
                                  referrerPolicy="no-referrer"
                                />
                                <div className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 rounded-full border border-white"></div>
                              </div>
                              <div className="text-[11px] font-black leading-tight !text-white">{connectedPeer.name}</div>
                              <div className={`text-[8px] ${peerStyle.badgeText} font-extrabold`}>{connectedPeer.role}</div>
                              
                              <div className="flex gap-1.5 w-full mt-3">
                                <button
                                  onClick={() => setActiveChatCounselor(connectedPeer)}
                                  className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white text-[9px] uppercase font-black py-1.5 rounded transition-colors"
                                >
                                  Chat Directo
                                </button>
                                <button
                                  onClick={() => {
                                    setPeerSearchStatus('ideal');
                                    setConnectedPeer(null);
                                  }}
                                  className="px-2 bg-white/10 hover:bg-white/20 text-white text-[9px] uppercase font-bold py-1.5 rounded transition-colors"
                                >
                                  Salir
                                </button>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })()}

                <div className="glass-card p-5 bg-white flex flex-col h-full bg-none">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-4">
                    <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider">
                      Hablar con alguien
                    </h3>

                    {/* Category Filter Tabs */}
                    <div className="flex gap-1 overflow-x-auto pb-1 no-scrollbar select-none">
                      {[
                        { id: 'todos', label: 'Todos' },
                        { id: 'psicologos', label: 'Psicólogos' },
                        { id: 'tutores', label: 'Tutores' },
                        { id: 'compañeros', label: 'Compañeros' }
                      ].map(tab => (
                        <button
                          key={tab.id}
                          onClick={() => setSelectedCounselorCategory(tab.id as any)}
                          className={`px-2.5 py-1 text-[9px] tracking-wider uppercase font-black rounded border transition-all ${
                            selectedCounselorCategory === tab.id
                              ? 'bg-[#356668] text-white border-[#356668] shadow-sm'
                              : 'bg-slate-50 text-slate-500 border-slate-200 hover:bg-slate-100'
                          }`}
                        >
                          {tab.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {counselors
                      .filter(c => {
                        if (selectedCounselorCategory === 'todos') return true;
                        if (selectedCounselorCategory === 'psicologos') {
                          return c.role === 'Psicóloga' || c.role === 'Terapeuta Cognitivo Conductual';
                        }
                        if (selectedCounselorCategory === 'tutores') {
                          return c.role.includes('Profesor') || c.role.includes('Tutor') || c.role.includes('Orientador');
                        }
                        if (selectedCounselorCategory === 'compañeros') {
                          return c.isPeer === true;
                        }
                        return true;
                      })
                      .map(c => {
                        return (
                          <div key={c.id} className="bg-slate-50 border border-[#c2c7cd]/40 rounded-xl p-4 flex flex-col justify-between hover:shadow-md transition-all">
                            <div className="flex flex-col items-center text-center">
                              <div className="relative mb-3 select-none">
                                <img 
                                  src={c.avatar || null} 
                                  alt={c.name} 
                                  className="w-16 h-16 rounded-full object-cover border-2 border-primary/20 shadow-sm"
                                  referrerPolicy="no-referrer"
                                />
                                <div className={`absolute bottom-0 right-1 w-3.5 h-3.5 rounded-full border-2 border-white ${c.isAvailableNow ? 'bg-green-400' : 'bg-slate-300'}`}></div>
                              </div>
                              <h4 className="text-xs font-black text-slate-800 leading-tight">{c.name}</h4>
                              <p className="text-[9px] font-extrabold text-primary leading-tight mt-0.5 uppercase tracking-wider">{c.role}</p>
                              
                              {/* Rating display stars */}
                              {c.rating && (
                                <div className="flex items-center gap-0.5 mt-1 select-none">
                                  {[...Array(5)].map((_, i) => (
                                    <span key={i} className={`text-[10px] ${i < Math.floor(c.rating || 5) ? 'text-amber-500' : 'text-slate-300'}`}>★</span>
                                  ))}
                                  <span className="text-[8px] font-mono font-bold text-slate-500 ml-1">({c.rating.toFixed(1)})</span>
                                </div>
                              )}

                              <p className="text-[10px] text-slate-500 mt-2 leading-relaxed min-h-[46px]">{c.specialty}</p>
                            </div>

                            <div className="space-y-2 mt-4 pt-3 border-t border-[#edeeef]">
                              {/* Available time info badge text */}
                              <p className="text-[9px] text-[#42474d] text-center font-bold italic">
                                *Horario: {c.hours}
                              </p>

                              <button 
                                onClick={() => {
                                  setActiveChatCounselor(c);
                                }}
                                className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-hover text-white text-[10px] uppercase tracking-wider font-extrabold py-2 rounded-lg transition-transform active:scale-95 shadow-sm"
                              >
                                <MessageSquare className="w-3.5 h-3.5 fill-current text-[var(--color-active-icon)]" />
                                <span>Mensaje Directo</span>
                              </button>

                              <button 
                                onClick={() => {
                                  if (c.isAvailableNow) {
                                    alert(`Iniciando llamada de voz asertiva con el consejero ${c.name}...`);
                                  } else {
                                    alert(`El consejero ${c.name} no está en su horario de llamadas de voz virtuales (${c.hours}). Por favor envíale un mensaje directo.`);
                                  }
                                }}
                                className={`w-full flex items-center justify-center gap-2 text-[10px] uppercase tracking-wider font-extrabold py-2 rounded-lg transition-all border ${
                                  c.isAvailableNow 
                                    ? 'bg-[#356668] hover:bg-[#1a4e50] text-white border-transparent shadow-sm' 
                                    : 'bg-slate-100 text-[#42474d]/40 border-slate-200 cursor-not-allowed'
                                }`}
                              >
                                <Clock className="w-3.5 h-3.5" />
                                <span>{c.isAvailableNow ? 'Llamar de voz' : 'Llamada Desconectada'}</span>
                              </button>
                            </div>
                          </div>
                        )
                      })}
                  </div>
                </div>
              </div>

              {/* Right Section: Estrategias para mejorar (Spans 4 cols) */}
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                <div className="glass-card p-5 bg-white h-full flex flex-col justify-between">
                  <div>
                    <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider mb-4">
                      Estrategias para mejorar
                    </h3>

                    {/* Accordion "Mejorar en un tema" */}
                    <div className="border border-[#c2c7cd]/40 rounded-xl overflow-hidden mb-4 bg-slate-50">
                      <button 
                        onClick={() => setActiveStrategyIndex(activeStrategyIndex === 0 ? null : 0)}
                        className="w-full flex items-center justify-between p-3 font-extrabold text-xs text-slate-800 border-b border-[#edeeef] hover:bg-slate-100/50"
                      >
                        <span>Mejorar en un tema académico</span>
                        <ChevronRight className={`w-4 h-4 text-primary transition-transform ${activeStrategyIndex === 0 ? 'rotate-90' : ''}`} />
                      </button>

                      {activeStrategyIndex === 0 && (
                        <div className="p-3.5 space-y-2 bg-white max-h-[220px] overflow-y-auto no-scrollbar">
                          {[
                            { title: 'Matemáticas Avanzadas', desc: 'Mini-clase 1: Métodos de factorización y polinomios.' },
                            { title: 'Historia Universal', desc: 'Mini-clase 2: Consecuencias socioeconómicas mundiales.' },
                            { title: 'Física Aplicada', desc: 'Mini-clase 3: Electromagnetismo interactivo.' },
                            { title: 'Estomatología General', desc: 'Mini-clase 4: Anatomía básica e higiene asertiva.' },
                            { title: 'Manejo del Estrés', desc: 'Mini-clase 5: Métodos asertivos de respiración diafragmática.' }
                          ].map((item, idx) => (
                            <div key={idx} className="border-b border-[#edeeef] pb-2 last:border-none last:pb-0">
                              <h5 className="text-[11px] font-bold text-[#315872]">{item.title}</h5>
                              <p className="text-[10px] text-slate-500 leading-tight mt-0.5">{item.desc}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Collapsible Retos list dropdown */}
                    <div className="border border-[#c2c7cd]/40 rounded-xl overflow-hidden bg-slate-50">
                      <button 
                        onClick={() => setActiveStrategyIndex(activeStrategyIndex === 1 ? null : 1)}
                        className="w-full flex items-center justify-between p-3 font-extrabold text-xs text-slate-800 border-b border-[#edeeef] hover:bg-slate-100/50"
                      >
                        <span>Taller de Retos Activos</span>
                        <ChevronRight className={`w-4 h-4 text-primary transition-transform ${activeStrategyIndex === 1 ? 'rotate-90' : ''}`} />
                      </button>

                      {activeStrategyIndex === 1 && (
                        <div className="p-3 bg-white space-y-2.5">
                          <p className="text-[10px] text-slate-500 leading-snug">
                            Completa los desafíos de bienestar para ganar insignias y extender tu racha de autocuidado.
                          </p>
                          <div className="text-center bg-[#b9ecee]/20 p-2 rounded border border-[#b9ecee]/50 text-[#3c6c6e] font-extrabold text-[11px]">
                            Reto Activo: Hábito de éxito
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Weekly challenge static card banner */}
                  <div className="bg-[#d4af37]/10 border border-[#d4af37]/30 rounded-xl p-4 mt-5 text-center shadow-sm">
                    <Trophy className="w-8 h-8 text-[#d4af37] mx-auto mb-2 fill-current" />
                    <h4 className="text-xs font-black text-[#d4af37] uppercase tracking-wider">Reto de la Semana Activo 📅</h4>
                    <p className="text-[9px] text-[#856a1b] font-extrabold uppercase tracking-wider mt-1">Dom 31 May - Sáb 06 Jun</p>
                    <p className="text-[11px] text-slate-800 font-bold mt-2 leading-relaxed">
                      PLAN SEMANAL ASERTIVO 📚
                    </p>
                    <p className="text-[10px] text-slate-550 mt-1.5 leading-snug">
                      Define un plan detallado para todas tus materias e identifica el obstáculo número uno que podrías tener esta semana de exámenes.
                    </p>
                    <div className="mt-3 bg-slate-200 text-slate-650 text-[9px] font-black uppercase tracking-wider px-3 py-1.5 rounded-lg border border-slate-350 inline-block">
                      Fijado para toda la semana 🔒
                    </div>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* ==================== TAB 3: PANEL BIENESTAR ==================== */}
          {activeTab === 'panel_bienestar' && (
            <div className="grid grid-cols-12 gap-6 items-stretch flex-1">
              
              {/* Card 1: Datos Personales (Spans 5 cols) */}
              <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
                <div className="glass-card p-5 bg-white flex flex-col h-full justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider flex items-center gap-2">
                        <User className="w-4 h-4 text-emerald-600" />
                        <span>Datos Personales</span>
                      </h3>
                      {!isEditingProfile && (
                        <button 
                          onClick={() => setIsEditingProfile(true)}
                          className="bg-primary text-white hover:bg-primary-hover rounded px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider"
                        >
                          Editar
                        </button>
                      )}
                    </div>

                    {!isEditingProfile ? (
                      <div className="flex gap-4 items-center">
                        <div className="relative">
                          <img 
                            src={profile.avatar || null} 
                            alt="Student detail" 
                            className="w-20 h-20 rounded-full border border-slate-300 object-cover shadow-inner"
                            referrerPolicy="no-referrer"
                          />
                        </div>
                        <div className="space-y-1.5 text-xs">
                          <p><span className="font-extrabold text-[#79afcd] dark:text-teal-400">Nombre Completo:</span> <span className={`font-bold ${activeTheme.textMain} inline-flex items-center gap-1`}><span>{profile.fullName}</span>{unlockedZenInsignia && <span className="text-amber-500" title="Estudiante Zen">👑</span>}</span></p>
                          <p><span className="font-extrabold text-[#79afcd] dark:text-teal-400">Peso actual:</span> <span className={`font-bold ${activeTheme.textMain}`}>{profile.weight} kg</span></p>
                          <p><span className="font-extrabold text-[#79afcd] dark:text-teal-400">Altura:</span> <span className={`font-bold ${activeTheme.textMain}`}>{profile.height} m</span></p>
                          <p><span className="font-extrabold text-[#79afcd] dark:text-teal-400">Lugar de Procedencia:</span> <span className={`font-bold ${activeTheme.textMain}`}>{profile.birthplace}</span></p>
                          <p><span className="font-extrabold text-[#79afcd] dark:text-teal-400">Fecha de Nacimiento:</span> <span className={`font-bold ${activeTheme.textMain}`}>{profile.birthdate}</span></p>
                        </div>
                      </div>
                    ) : (
                      <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
                        <div>
                          <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-1">Nombre Completo:</label>
                          <input 
                            type="text" 
                            value={editedName} 
                            onChange={(e) => setEditedName(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 rounded px-2.5 py-1 focus:ring-1 focus:ring-primary focus:border-primary font-semibold text-slate-850"
                          />
                        </div>

                        {/* Interactive Avatar Selection / Change profile photo block */}
                        <div className="bg-slate-50 p-3 rounded-xl border border-slate-200">
                          <label className="block text-[8px] font-extrabold text-[#356668] uppercase tracking-wide mb-1.5 font-bold">Cambiar Foto de Perfil:</label>
                          <div className="flex gap-2 items-center mb-2.5 overflow-x-auto py-1 no-scrollbar">
                            {[
                              'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=60', // Default Male Javier representation
                              'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=60', // Alternative student card portrait
                              'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=60', // Happy bright student
                              'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=60', // Active sporty student
                              'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=60', // Cheerful male portrait
                              'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=60', // Smart casual young leader
                              'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=60'  // Artistic/creative student style
                            ].map((avUrl, index) => (
                              <button
                                type="button"
                                key={index}
                                onClick={() => setEditedAvatar(avUrl)}
                                className={`relative w-10 h-10 rounded-full flex-shrink-0 border-2 overflow-hidden transition-all ${
                                  editedAvatar === avUrl ? 'border-[#356668] scale-110 shadow-md ring-2 ring-[#356668]/20' : 'border-slate-300 hover:border-slate-400'
                                }`}
                              >
                                <img src={avUrl || null} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" />
                                {editedAvatar === avUrl && (
                                  <div className="absolute inset-0 bg-[#356668]/30 flex items-center justify-center">
                                    <div className="w-2 h-2 bg-white rounded-full"></div>
                                  </div>
                                )}
                              </button>
                            ))}
                          </div>

                          <div className="flex gap-2">
                            <input 
                              type="text" 
                              value={editedAvatar} 
                              onChange={(e) => setEditedAvatar(e.target.value)}
                              placeholder=" Introduce una URL personalizada..."
                              className="flex-1 bg-white border border-slate-300 rounded px-2 py-1 text-[10px] text-slate-700"
                            />
                            <div className="w-6 h-6 rounded-full border border-slate-200 overflow-hidden shrink-0 shadow-inner">
                              <img src={editedAvatar || null} className="w-full h-full object-cover" alt="" referrerPolicy="no-referrer" onError={(e) => {
                                // Fallback image if invalid url is entered
                                (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150';
                              }} />
                            </div>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-0.5">Peso (kg):</label>
                            <input 
                              type="number" 
                              value={editedWeight} 
                              onChange={(e) => setEditedWeight(Number(e.target.value))}
                              className="w-full bg-slate-50 border border-slate-300 rounded px-2.5 py-1 focus:ring-1 focus:ring-primary focus:border-primary font-semibold text-slate-805"
                            />
                          </div>
                          <div>
                            <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-0.5">Altura (m):</label>
                            <input 
                              type="number" 
                              step="0.01"
                              value={editedHeight} 
                              onChange={(e) => setEditedHeight(Number(e.target.value))}
                              className="w-full bg-slate-50 border border-slate-300 rounded px-2.5 py-1 focus:ring-1 focus:ring-primary focus:border-primary font-semibold text-slate-805"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-0.5">Lugar de Procedencia:</label>
                          <input 
                            type="text" 
                            value={editedBirthplace} 
                            onChange={(e) => setEditedBirthplace(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 rounded px-2.5 py-1 focus:ring-1 focus:ring-primary focus:border-primary font-semibold text-slate-805"
                          />
                        </div>
                        <div>
                          <label className="block text-[8px] font-extrabold text-slate-500 uppercase mb-0.5">Fecha de Nacimiento:</label>
                          <input 
                            type="date" 
                            value={editedBirthdate} 
                            onChange={(e) => setEditedBirthdate(e.target.value)}
                            className="w-full bg-slate-50 border border-slate-300 rounded px-2 py-1 focus:ring-1 focus:ring-primary focus:border-primary font-semibold text-slate-805"
                          />
                        </div>
                        <div className="flex gap-2 pt-2 justify-end">
                          <button 
                            type="button" 
                            onClick={() => setIsEditingProfile(false)}
                            className="bg-slate-200 text-[#42474d] hover:bg-slate-300 rounded font-bold px-3 py-1.5 text-[9px] uppercase tracking-wider transition-colors"
                          >
                            Cancelar
                          </button>
                          <button 
                            type="submit"
                            className="bg-[#356668] hover:bg-[#1f4749] text-white rounded font-bold px-4 py-1.5 text-[9px] uppercase tracking-wider transition-colors shadow-sm"
                          >
                            Guardar
                          </button>
                        </div>
                      </form>
                    )}
                  </div>

                  {/* Mis Objetivos de Bienestar subcard */}
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <div className="flex justify-between items-center mb-2">
                      <h4 className="font-hanken font-bold text-xs text-[#315872] uppercase tracking-wider">Mis Objetivos de Bienestar</h4>
                      <button 
                        onClick={() => setShowObjectivesForm(!showObjectivesForm)}
                        className="bg-slate-100 hover:bg-slate-200 text-[#42474d] border border-[#c2c7cd]/40 rounded-full w-5 h-5 flex items-center justify-center font-bold text-xs"
                      >
                        {showObjectivesForm ? <X className="w-3 h-3" /> : <Plus className="w-3 h-3" />}
                      </button>
                    </div>

                    {showObjectivesForm && (
                      <form onSubmit={handleAddObjective} className="p-3 bg-emerald-50/50 rounded-lg border border-[#b9ecee]/80 mb-3 space-y-2">
                        <div>
                          <input 
                            type="text"
                            required
                            placeholder="Objetivo a corto plazo (Ej. Beber más agua)"
                            value={newShortObjective}
                            onChange={(e) => setNewShortObjective(e.target.value)}
                            className="w-full bg-white border border-slate-300 px-2 py-1 text-[11px] rounded"
                          />
                        </div>
                        <div>
                          <input 
                            type="text"
                            required
                            placeholder="Objetivo a largo plazo (Ej. Terminar semestre con 4.5)"
                            value={newLongObjective}
                            onChange={(e) => setNewLongObjective(e.target.value)}
                            className="w-full bg-white border border-slate-300 px-2 py-1 text-[11px] rounded"
                          />
                        </div>
                        <button 
                          type="submit"
                          className="w-full bg-[#356668] text-white text-[9px] tracking-wider font-extrabold uppercase py-1 rounded"
                        >
                          Crear Objetivos
                        </button>
                      </form>
                    )}

                    <div className="space-y-3.5 mt-3">
                      {objectivesList.map((obj, i) => (
                        <div key={i} className="text-xs space-y-1.5 p-2.5 bg-slate-50/80 rounded-lg border border-[#edeeef]">
                          <p><span className="font-extrabold text-slate-500 uppercase text-[9px] block">A corto plazo:</span> <span className="font-semibold text-slate-800">{obj.short}</span></p>
                          <p><span className="font-extrabold text-slate-500 uppercase text-[9px] block">A largo plazo:</span> <span className="font-semibold text-[#356668]">{obj.long}</span></p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Vitrina de Trofeos (Spans 7 cols) */}
              <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
                <div className="glass-card p-5 bg-white flex flex-col h-full justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider flex items-center gap-2">
                        <Trophy className="w-4 h-4 text-amber-500 fill-current" />
                        <span>Vitrina de Trofeos</span>
                      </h3>
                      <div>
                        <select className="bg-slate-50 border border-slate-300 rounded text-[10px] font-bold text-[#42474d] px-2 py-1">
                          <option>Fecha: General</option>
                          <option>Fecha: Este mes</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                      {trophies.map(t => (
                        <div key={t.id} className="p-3 bg-slate-50/50 hover:bg-slate-50 transition-colors border border-slate-100 rounded-xl flex flex-col items-center text-center">
                          <div className={`w-11 h-11 rounded-full flex items-center justify-center mb-2 shadow-inner ${
                            t.type === 'gold' ? 'bg-[#d4af37]/10' : 'bg-slate-200/50'
                          }`}>
                            <Trophy className={`w-5.5 h-5.5 fill-current ${
                              t.type === 'gold' ? 'text-[#d4af37]' : 'text-slate-500'
                            }`} />
                          </div>
                          <h4 className="text-[11px] font-black text-slate-800 leading-tight block">{t.title}</h4>
                          <p className="text-[9px] text-[#42474d]/80 mt-1 leading-snug line-clamp-2">{t.subtitle}</p>
                          <span className="text-[8px] text-slate-400 font-semibold font-mono mt-1.5">{t.earnedAt}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 text-center">
                    <p className="text-[10px] text-slate-500 font-semibold italic">
                      ¡Completa los retos semanales y exámenes con racha para desbloquear trofeos de platino!
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 3: Seguimiento de Hábitos (Spans 6 cols) */}
              <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
                <div className="glass-card p-5 bg-white flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider">Seguimiento de Hábitos</h3>
                      <div className="flex gap-1.5">
                        <button 
                          onClick={() => setHabitTab('crear')}
                          className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded ${
                            habitTab === 'crear' ? 'bg-primary text-white shadow-sm' : 'bg-[#f3f4f5] text-[#42474d]'
                          }`}
                        >
                          Crear Hábitos
                        </button>
                        <button 
                          onClick={() => setHabitTab('historial')}
                          className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded ${
                            habitTab === 'historial' ? 'bg-primary text-white shadow-sm' : 'bg-[#f3f4f5] text-[#42474d]'
                          }`}
                        >
                          Historial
                        </button>
                      </div>
                    </div>

                    {/* Create Habit toggle action */}
                    {habitTab === 'crear' && (
                      <div className="mb-4">
                        <div className="flex justify-between items-center mb-2.5">
                          <p className="text-[10px] text-slate-500 font-semibold">Tus hábitos semanales a monitorear:</p>
                          <button 
                            onClick={() => setShowHabitForm(!showHabitForm)}
                            className="bg-primary text-white hover:bg-primary-hover px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wider"
                          >
                            {showHabitForm ? 'Cerrar' : '+ Nuevo Hábito'}
                          </button>
                        </div>

                        {showHabitForm && (
                          <form onSubmit={handleCreateHabit} className="p-3 bg-emerald-50/50 rounded-lg border border-[#edeeef] mb-3.5 space-y-2">
                            <div>
                              <input 
                                type="text"
                                required
                                value={newHabitName}
                                onChange={(e) => setNewHabitName(e.target.value)}
                                placeholder="Nombre del hábito (Ej. Dormir temprano)"
                                className="w-full bg-white border border-slate-300 rounded px-2.5 py-1 text-xs"
                              />
                            </div>
                            <div className="flex justify-between items-center bg-transparent">
                              <select 
                                value={newHabitCategory}
                                onChange={(e) => setNewHabitCategory(e.target.value)}
                                className="bg-white border border-slate-300 rounded text-xs px-2 py-1"
                              >
                                <option value="Salud">Salud</option>
                                <option value="Académico">Académico</option>
                                <option value="Mindfulness">Mindfulness</option>
                              </select>
                              <button 
                                type="submit"
                                className="bg-primary text-white font-bold text-[10px] uppercase tracking-wider px-4 py-1.5 rounded-md"
                              >
                                Crear
                              </button>
                            </div>
                          </form>
                        )}
                      </div>
                    )}

                    {/* Static/Dynamic Habit weekly grid tracker checkbox list */}
                    <div className="space-y-3 max-h-[220px] overflow-y-auto no-scrollbar">
                      {habits.map(h => {
                        return (
                          <div key={h.id} className="p-3 bg-[#f3f4f5]/60 hover:bg-[#f3f4f5]/90 transition-colors rounded-xl border border-[#c2c7cd]/30">
                            <div className="flex justify-between items-center mb-2.5">
                              <div>
                                <h4 className="text-xs font-bold text-slate-800 leading-tight">{h.name}</h4>
                                <span className="text-[9px] text-[#42474d] font-semibold tracking-wider font-mono uppercase bg-slate-200/60 px-1.5 py-0.5 rounded mt-1 inline-block">{h.category}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="text-[9px] text-slate-500 font-extrabold uppercase">Días:</span>
                              </div>
                            </div>

                            {/* L M M J V S D checkboxes */}
                            <div className="grid grid-cols-7 gap-1 bg-white p-1.5 rounded-lg border border-[#c2c7cd]/20">
                              {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((day, idx) => {
                                const isChecked = h.weekStatus[idx];
                                return (
                                  <button 
                                    key={idx}
                                    onClick={() => handleToggleHabitDay(h.id, idx)}
                                    className={`py-1 rounded flex flex-col items-center transition-all ${
                                      isChecked 
                                        ? 'bg-[#356668]/15 border border-[#356668] text-[#356668]' 
                                        : 'bg-slate-55 hover:bg-slate-100 text-slate-400 border border-slate-200'
                                    }`}
                                  >
                                    <span className="text-[8px] font-black line-height-none mb-0.5">{day}</span>
                                    {isChecked ? (
                                      <CheckCircle2 className="w-3.5 h-3.5 fill-current text-[#356668]" />
                                    ) : (
                                      <div className="w-3 h-3 rounded-full border border-slate-300"></div>
                                    )}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )
                      })}
                    </div>
                  </div>

                  <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
                    <p className="text-[9px] text-slate-500 font-extrabold uppercase">
                      Tasa de Adherencia: {profile.habitProgress}%
                    </p>
                  </div>
                </div>
              </div>

              {/* Card 4: Planificador Semanal de Pendientes (Spans 6 cols) */}
              <div className="col-span-12 lg:col-span-6 flex flex-col gap-6">
                <div className="glass-card p-5 bg-white flex flex-col justify-between h-full">
                  <div>
                    <div className="flex justify-between items-center mb-3">
                      <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider">Planificador Semanal de Pendientes</h3>
                      <button 
                        onClick={() => setShowTaskForm(!showTaskForm)}
                        className="bg-primary text-white hover:bg-primary-hover px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded"
                      >
                        {showTaskForm ? 'Cerrar' : '+ Agendar Pendiente'}
                      </button>
                    </div>

                    {showTaskForm && (
                      <form onSubmit={handleCreateTask} className="p-3 bg-[#e0f0ff]/40 border border-[#b9ecee]/80 rounded-lg mb-3 space-y-2">
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[8px] font-extrabold uppercase">Categoría:</label>
                            <select 
                              value={newTaskCategory}
                              onChange={(e) => setNewTaskCategory(e.target.value)}
                              className="w-full bg-white border border-slate-300 text-xs px-2 py-1 rounded"
                            >
                              <option value="Tarea">Tarea</option>
                              <option value="Ensayo">Ensayo</option>
                              <option value="Reunión">Reunión</option>
                              <option value="Examen">Examen</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[8px] font-extrabold uppercase">Día de la semana:</label>
                            <select 
                              value={selectedDay}
                              onChange={(e) => setSelectedDay(e.target.value as any)}
                              className="w-full bg-white border border-slate-300 text-xs px-2 py-1 rounded"
                            >
                              <option value="Lunes">Lunes</option>
                              <option value="Martes">Martes</option>
                              <option value="Miércoles">Miércoles</option>
                              <option value="Jueves">Jueves</option>
                              <option value="Viernes">Viernes</option>
                              <option value="Sábado">Sábado</option>
                              <option value="Domingo">Domingo</option>
                            </select>
                          </div>
                        </div>

                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[8px] font-extrabold uppercase">Hora prevista:</label>
                            <input 
                              type="time"
                              required
                              value={newTaskTime}
                              onChange={(e) => setNewTaskTime(e.target.value)}
                              className="w-full bg-white border border-slate-300 text-xs px-2 py-1 rounded"
                            />
                          </div>
                          <div>
                            <label className="block text-[8px] font-extrabold uppercase">Recurrencia:</label>
                            <select 
                              value={newTaskRecurrence}
                              onChange={(e) => setNewTaskRecurrence(e.target.value as any)}
                              className="w-full bg-white border border-slate-300 text-xs px-2 py-1 rounded"
                            >
                              <option value="none">Una sola vez</option>
                              <option value="daily">Diariamente 🔁</option>
                              <option value="weekly">Semanalmente 🔄</option>
                              <option value="monthly">Mensualmente 📆</option>
                            </select>
                          </div>
                        </div>

                        <div>
                          <label className="block text-[8px] font-extrabold uppercase">Nombre de la tarea:</label>
                          <input 
                            type="text"
                            required
                            value={newTaskTitle}
                            onChange={(e) => setNewTaskTitle(e.target.value)}
                            placeholder="Ej. Matemáticas Avanzadas"
                            className="w-full bg-white border border-slate-300 px-2 py-1 text-xs rounded"
                          />
                        </div>
                        <button 
                          type="submit"
                          className="w-full bg-[#356668] text-white font-extrabold uppercase tracking-wider text-[10px] py-1.5 rounded"
                        >
                          Crear Compromiso
                        </button>
                      </form>
                    )}

                    {/* Schedule grid columns representation */}
                    <p className="text-[10px] text-slate-500 mb-2">Compromisos agendados por día:</p>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-1.5">
                      {['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'].map(dayName => {
                        // Sort tasks of this day by time ascendingly
                        const dayTasks = tasks
                          .filter(t => t.day === dayName)
                          .sort((a, b) => {
                            if (!a.time) return 1;
                            if (!b.time) return -1;
                            return a.time.localeCompare(b.time);
                          });

                        return (
                          <div key={dayName} className="p-1.5 bg-slate-50 border border-slate-200 rounded-lg min-h-[160px] flex flex-col justify-between">
                            <div>
                              <h5 className="text-[10px] font-black uppercase text-slate-800 text-center tracking-tight border-b pb-1 border-slate-200">{dayName.slice(0, 3)}</h5>
                              <div className="space-y-1 mt-1.5">
                                {dayTasks.map(dt => (
                                  <div 
                                    key={dt.id} 
                                    className={`p-1.5 border rounded shadow-sm text-left relative group transition-all duration-200 ${
                                      dt.completed 
                                        ? 'bg-emerald-50/70 border-emerald-200 text-slate-500' 
                                        : 'bg-white border-[#edeeef] text-slate-900 hover:border-[#b4d2d4]'
                                    }`}
                                  >
                                    <div className="flex items-start gap-1">
                                      <button 
                                        onClick={() => handleToggleTaskCompleted(dt.id)}
                                        className={`mt-0.5 w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 transition-all ${
                                          dt.completed 
                                            ? 'bg-emerald-500 border-emerald-500 text-white' 
                                            : 'border-slate-300 hover:border-[#356668] bg-slate-50'
                                        }`}
                                      >
                                        {dt.completed && <span className="text-[9px] font-black leading-none pb-0.5">✓</span>}
                                      </button>
                                      <div className="flex-1 min-w-0" onClick={() => handleToggleTaskCompleted(dt.id)}>
                                        <p className={`text-[10px] font-extrabold leading-tight block cursor-pointer break-words ${dt.completed ? 'line-through text-slate-400 font-medium' : 'text-slate-800'}`}>
                                          {dt.title}
                                        </p>
                                      </div>
                                    </div>
                                    <div className="flex flex-col gap-0.5 mt-1 border-t border-slate-150 pt-0.5 pl-4.5">
                                      <span className="text-[7.5px] font-semibold text-[#42474d] italic tracking-tight">{dt.type}</span>
                                      {dt.time && (
                                        <span className="text-[8px] font-bold text-indigo-700 font-mono flex items-center gap-0.5 mt-0.5">
                                          ⏰ {dt.time}
                                        </span>
                                      )}
                                      {dt.recurrence && dt.recurrence !== 'none' && (
                                        <span className="text-[7.5px] font-black text-amber-700 flex items-center gap-0.5 mt-0.5 select-none">
                                          🔁 {dt.recurrence === 'daily' && 'Diaria'}
                                          {dt.recurrence === 'weekly' && 'Semanal'}
                                          {dt.recurrence === 'monthly' && 'Mensual'}
                                        </span>
                                      )}
                                    </div>
                                    <button 
                                      onClick={() => handleRemoveTask(dt.id)}
                                      className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 text-rose-500 hover:text-rose-700 transition-opacity"
                                      title="Remover"
                                    >
                                      <X className="w-2.5 h-2.5" />
                                    </button>
                                  </div>
                                ))}

                                {dayTasks.length === 0 && (
                                  <p className="text-[9px] text-slate-400 text-center font-semibold italic mt-4">Libre</p>
                                )}
                              </div>
                            </div>
                            
                            <button 
                              onClick={() => { setSelectedDay(dayName as any); setShowTaskForm(true); }}
                              className="w-full text-center hover:bg-slate-100 text-[#42474d]/50 hover:text-slate-700 mt-2 text-[10px] font-bold"
                            >
                              + Ver
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-4 pt-1 text-center bg-[#f8f9fa] py-2 rounded-lg border border-[#edeeef]/60 block">
                    <p className="text-[9px] text-[#42474d]/60 font-bold uppercase tracking-wide">
                      Semana Actual: Exámenes y Bienestar integral
                    </p>
                  </div>
                </div>
              </div>

              {/* WELLNESS REWARDS STORE */}
              <div className="col-span-12 hover:scale-[1.002] transition-transform duration-300">
                <div className="glass-card p-6 bg-white rounded-2xl border border-slate-350 shadow-md">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between pb-4 mb-4 border-b border-slate-200 gap-4">
                    <div>
                      <h3 className="font-hanken font-extrabold text-sm text-[#315872] uppercase tracking-wider flex items-center gap-2">
                        <ShoppingBag className="w-4.5 h-4.5 text-amber-500 fill-current" />
                        <span>Tienda de Recompensas de Bienestar 🎒</span>
                      </h3>
                      <p className="text-[10px] text-slate-500 font-semibold mt-1">
                        Utiliza tus puntos acumulados para comprar potenciadores asertivos y decorar tu espacio. <span className="text-indigo-600 font-bold">¡Arrastra los stickers a cualquier rincón y se guardarán solos! Doble clic para eliminar uno individualmente.</span>
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap justify-end self-start sm:self-auto w-full sm:w-auto">
                      {decorations.length > 0 && (
                        <button
                          onClick={() => {
                            setDecorations([]);
                            setPurchaseFeedback("🧹 ¡Lienzo despejado! Se han eliminado todas las decoraciones.");
                            setTimeout(() => setPurchaseFeedback(null), 3000);
                          }}
                          className="bg-rose-50 border border-rose-250 text-rose-700 hover:bg-rose-100 font-extrabold text-[9px] uppercase tracking-wider px-3 py-1.5 rounded-xl transition-all shadow-xs shrink-0"
                          title="Remueve todas las decoraciones del lienzo"
                        >
                          Limpiar Lienzo ✕
                        </button>
                      )}
                      <div className="flex items-center gap-1.5 bg-amber-50 border border-amber-300 text-amber-850 px-3 py-1.5 rounded-xl font-mono text-xs font-black shadow-sm">
                        <Coins className="w-4 h-4 text-amber-500 fill-current animate-bounce" />
                        <span>{profile.points} Puntos</span>
                      </div>
                      <div className="flex items-center gap-1.5 bg-indigo-50 border border-indigo-250 text-indigo-900 px-3 py-1.5 rounded-xl font-sans text-[10px] font-bold shadow-sm">
                        <Shield className="w-3.5 h-3.5 text-indigo-500 fill-current" />
                        <span>{profile.rachaProtegidaCount} Escudos🛡️</span>
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {/* Item 1: Protector de Racha */}
                    <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-200 rounded-2xl p-4 flex flex-col justify-between hover:shadow-lg transition-all duration-200 group">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-indigo-600">
                            <ShieldAlert className="w-5 h-5 group-hover:scale-110 transition-transform" />
                          </div>
                          <span className="bg-indigo-100 text-indigo-800 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                            Protector
                          </span>
                        </div>
                        <h4 className="text-xs font-black text-indigo-955 font-sans">Protector de Racha</h4>
                        <p className="text-[10px] text-slate-500 leading-snug mt-1.5 font-semibold">
                          ¡Evita perder tu racha si olvidas completar tus retos semanales o diarios! Consigue un escudo protector interactivo en tu vitrina.
                        </p>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-indigo-100 flex items-center justify-between gap-1">
                        <span className="font-mono text-[11px] font-black text-amber-600 flex items-center gap-0.5">
                          500 pts
                        </span>
                        <button 
                          onClick={() => buyStoreItem('streak_protector')}
                          className="bg-indigo-600 hover:bg-indigo-800 text-white font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-1.5 rounded-xl shadow-md transition-all active:scale-95 shrink-0"
                        >
                          Adquirir
                        </button>
                      </div>
                    </div>

                    {/* Item 2: Insignia Estudiante Zen */}
                    <div className="bg-gradient-to-br from-amber-50 to-white border border-amber-200 rounded-2xl p-4 flex flex-col justify-between hover:shadow-lg transition-all duration-200 group">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <div className="w-8 h-8 rounded-xl bg-amber-100 flex items-center justify-center text-amber-600">
                            <Award className="w-5 h-5 group-hover:scale-110 transition-transform" />
                          </div>
                          <span className="bg-amber-100 text-amber-850 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                            Prestigio
                          </span>
                        </div>
                        <h4 className="text-xs font-black text-amber-950 font-sans">Insignia "Estudiante Zen"</h4>
                        <p className="text-[10px] text-slate-500 leading-snug mt-1.5 font-semibold">
                          Desbloquea una corona dorada brillante 👑 junto a tu avatar en todo el portal de experiencias y el panel semanal.
                        </p>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-amber-100 flex items-center justify-between gap-1">
                        <span className="font-mono text-[11px] font-black text-amber-600 flex items-center gap-0.5">
                          750 pts
                        </span>
                        <button 
                          onClick={() => buyStoreItem('zen_insignia')}
                          className={`font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-1.5 rounded-xl shadow-md transition-all active:scale-95 shrink-0 ${
                            unlockedZenInsignia 
                              ? 'bg-amber-150 text-amber-800 cursor-default shadow-none' 
                              : 'bg-amber-600 hover:bg-amber-700 text-white'
                          }`}
                          disabled={unlockedZenInsignia}
                        >
                          {unlockedZenInsignia ? 'Obtenida' : 'Adquirir'}
                        </button>
                      </div>
                    </div>

                    {/* Item 3: Decorador Académico */}
                    <div className="bg-gradient-to-br from-rose-50 to-white border border-rose-200 rounded-2xl p-4 flex flex-col justify-between hover:shadow-lg transition-all duration-200 group">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <div className="w-8 h-8 rounded-xl bg-rose-100 flex items-center justify-center text-rose-650">
                            <span className="material-symbols-outlined text-sm flex items-center justify-center">school</span>
                          </div>
                          <span className="bg-rose-100 text-rose-800 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                            Académico
                          </span>
                        </div>
                        <h4 className="text-xs font-black text-rose-950 font-sans">Decorador Académico</h4>
                        <p className="text-[10px] text-slate-500 leading-snug mt-1.5 font-semibold">
                          Coloca 7 stickers dinámicos de estudio (libros 📚, birretes 🎓, bombillas 💡, cerebros 🧠) en los laterales.
                        </p>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-rose-100 flex items-center justify-between gap-1">
                        <span className="font-mono text-[11px] font-black text-amber-600 flex items-center gap-0.5">
                          250 pts
                        </span>
                        <button 
                          onClick={() => buyStoreItem('decorador_academico')}
                          className="bg-[#828282] hover:bg-[#707070] text-white font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-1.5 rounded-xl shadow-md transition-all active:scale-95 shrink-0"
                        >
                          Comprar
                        </button>
                      </div>
                    </div>

                    {/* Item 4: Decorador Cósmico */}
                    <div className="bg-gradient-to-br from-indigo-50 to-white border border-indigo-200 rounded-2xl p-4 flex flex-col justify-between hover:shadow-lg transition-all duration-200 group">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <div className="w-8 h-8 rounded-xl bg-indigo-100 flex items-center justify-center text-purple-600">
                            <span className="material-symbols-outlined text-sm flex items-center justify-center">auto_awesome</span>
                          </div>
                          <span className="bg-indigo-100 text-indigo-850 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                            Estelar
                          </span>
                        </div>
                        <h4 className="text-xs font-black text-indigo-950 font-sans">Decorador Cósmico</h4>
                        <p className="text-[10px] text-slate-500 leading-snug mt-1.5 font-semibold">
                          Agrega 7 hermosos stickers astrales (estrellas ✨, lunas 🌙, constelaciones 🪐, cometas ☄️) que flotan en tu portal.
                        </p>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-indigo-100 flex items-center justify-between gap-1">
                        <span className="font-mono text-[11px] font-black text-amber-600 flex items-center gap-0.5">
                          300 pts
                        </span>
                        <button 
                          onClick={() => buyStoreItem('decorador_cosmico')}
                          className="bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-1.5 rounded-xl shadow-md transition-all active:scale-95 shrink-0"
                        >
                          Comprar
                        </button>
                      </div>
                    </div>

                    {/* Item 5: Decorador Floreciente */}
                    <div className="bg-gradient-to-br from-emerald-50 to-white border border-emerald-200 rounded-2xl p-4 flex flex-col justify-between hover:shadow-lg transition-all duration-200 group">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <div className="w-8 h-8 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
                            <span className="material-symbols-outlined text-sm flex items-center justify-center">eco</span>
                          </div>
                          <span className="bg-emerald-100 text-emerald-800 text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full">
                            Naturaleza
                          </span>
                        </div>
                        <h4 className="text-xs font-black text-emerald-950 font-sans">Decorador Natural</h4>
                        <p className="text-[10px] text-slate-500 leading-snug mt-1.5 font-semibold">
                          Llena tu pantalla de frescura zen con 7 stickers vegetales (flores 🌸, tréboles 🍀, hojas al viento 🍃, brotes 🌱).
                        </p>
                      </div>
                      
                      <div className="mt-4 pt-3 border-t border-emerald-100 flex items-center justify-between gap-1">
                        <span className="font-mono text-[11px] font-black text-amber-600 flex items-center gap-0.5">
                          200 pts
                        </span>
                        <button 
                          onClick={() => buyStoreItem('decorador_floreciente')}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-[9px] uppercase tracking-wider px-2.5 py-1.5 rounded-xl shadow-md transition-all active:scale-95 shrink-0"
                        >
                          Comprar
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Colección Permanente de Stickers */}
                  {purchasedDecorators.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-slate-200">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-5 gap-3">
                        <div>
                          <h4 className="font-hanken font-extrabold text-[#315872] text-xs uppercase tracking-wider flex items-center gap-1.5">
                            <span className="material-symbols-outlined text-[16px] text-indigo-505">workspace_premium</span>
                            <span>🎒 Tu Álbum de Stickers Adquiridos</span>
                          </h4>
                          <p className="text-[10px] text-slate-500 font-semibold mt-1">
                            ¡Tienes estos sets desbloqueados para siempre! <span className="text-emerald-600 font-bold">Haz clic en cualquier sticker individual para colocarlo en tu pantalla</span> y personalizar tu portal.
                          </p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                        {purchasedDecorators.includes('decorador_academico') && (
                          <div className="bg-gradient-to-br from-rose-50/40 to-white border border-rose-100 rounded-2xl p-4 shadow-3xs">
                            <div className="flex items-center gap-1.5 mb-2.5">
                              <span className="material-symbols-outlined text-rose-600 text-sm flex items-center justify-center">school</span>
                              <span className="text-[10px] font-black text-rose-900 uppercase tracking-wide">Set Académico 📚</span>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              {['🎓', '📚', '✏️', '💡', '🧠', '🔥', '🏆'].map((emoji, index) => (
                                <button
                                  key={index}
                                  onClick={() => spawnSingleSticker(emoji, 'decorador_academico')}
                                  className="w-10 h-10 rounded-xl bg-white hover:bg-rose-50 border border-slate-200 hover:border-rose-300 flex items-center justify-center text-xl shadow-2xs hover:shadow-xs hover:scale-110 active:scale-95 transition-all text-center"
                                  title={`Haz clic para colocar el sticker ${emoji}`}
                                >
                                  {emoji}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {purchasedDecorators.includes('decorador_cosmico') && (
                          <div className="bg-gradient-to-br from-indigo-50/40 to-white border border-indigo-100 rounded-2xl p-4 shadow-3xs">
                            <div className="flex items-center gap-1.5 mb-2.5">
                              <span className="material-symbols-outlined text-indigo-600 text-sm flex items-center justify-center">auto_awesome</span>
                              <span className="text-[10px] font-black text-indigo-900 uppercase tracking-wide">Set Estelar ✨</span>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              {['⭐', '✨', '🌙', '💫', '🪐', '☄️', '🌟'].map((emoji, index) => (
                                <button
                                  key={index}
                                  onClick={() => spawnSingleSticker(emoji, 'decorador_cosmico')}
                                  className="w-10 h-10 rounded-xl bg-white hover:bg-indigo-50 border border-slate-200 hover:border-indigo-300 flex items-center justify-center text-xl shadow-2xs hover:shadow-xs hover:scale-110 active:scale-95 transition-all text-center"
                                  title={`Haz clic para colocar el sticker ${emoji}`}
                                >
                                  {emoji}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {purchasedDecorators.includes('decorador_floreciente') && (
                          <div className="bg-gradient-to-br from-emerald-50/40 to-white border border-emerald-100 rounded-2xl p-4 shadow-3xs">
                            <div className="flex items-center gap-1.5 mb-2.5">
                              <span className="material-symbols-outlined text-emerald-600 text-sm flex items-center justify-center">eco</span>
                              <span className="text-[10px] font-black text-emerald-900 uppercase tracking-wide">Set Natural 🌸</span>
                            </div>
                            <div className="flex items-center gap-2 flex-wrap">
                              {['🍀', '🌸', '🌱', '🌻', '🌼', '🍂', '🍃'].map((emoji, index) => (
                                <button
                                  key={index}
                                  onClick={() => spawnSingleSticker(emoji, 'decorador_floreciente')}
                                  className="w-10 h-10 rounded-xl bg-white hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 flex items-center justify-center text-xl shadow-2xs hover:shadow-xs hover:scale-110 active:scale-95 transition-all text-center"
                                  title={`Haz clic para colocar el sticker ${emoji}`}
                                >
                                  {emoji}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Purchase Success or Error Announcement alert popups */}
                  {purchaseFeedback && (
                    <motion.div 
                      initial={{ opacity: 0, y: -10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="my-4 bg-emerald-50 border border-emerald-300 text-emerald-855 p-3 rounded-xl text-xs font-bold flex items-center gap-2.5 justify-center shadow-xs"
                    >
                      <Sparkles className="w-4.5 h-4.5 text-amber-500 animate-pulse fill-amber-300" />
                      <span>{purchaseFeedback}</span>
                    </motion.div>
                  )}

                </div>
              </div>

            </div>
          )}

          {/* ==================== TAB 4: FORO TAB ==================== */}
          {activeTab === 'foro' && (
            <div className="grid grid-cols-12 gap-6 items-stretch flex-1">
              
              {/* Left Column: Post list experiences & consejos (Spans 5 cols) */}
              <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
                <div className="glass-card p-5 bg-white flex flex-col h-full bg-none">
                  <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider mb-2 flex items-center gap-2">
                    <MessageSquare className="w-4.5 h-4.5 text-[#356668]" />
                    <span>Experiencias y consejos clínicos</span>
                  </h3>
                  <p className="text-slate-550 text-[11px] font-medium mb-4">Preguntas, respuestas y mutuo apoyo académico asertivo.</p>

                  {/* Moved Escribir un consejo Form */}
                  <form onSubmit={handlePublishPost} className="mb-5 bg-[#f8f9fa] rounded-xl p-4 border border-slate-200">
                    <h4 className="text-[10px] font-black uppercase text-[#356668] mb-2 tracking-wider flex items-center gap-1.5 select-none">
                      <span className="material-symbols-outlined text-xs">edit_note</span>
                      Escribir un consejo o duda de bienestar
                    </h4>
                    <input 
                      type="text"
                      value={newPostTitle}
                      onChange={(e) => setNewPostTitle(e.target.value)}
                      placeholder="Título de tu consejo (ej: Pomodoro de 25m)..."
                      className="w-full bg-white border border-slate-200 text-xs font-bold px-3 py-2 rounded-lg mb-2 focus:ring-1 focus:ring-primary focus:border-primary placeholder:text-slate-450 text-slate-800"
                    />
                    <textarea 
                      value={newPostText}
                      onChange={(e) => setNewPostText(e.target.value)}
                      placeholder="Escribe tu recomendación de estudio, experiencia de autocuidado o bienestar escolar..."
                      className="w-full bg-white border border-slate-200 rounded-lg p-3 text-xs focus:ring-1 focus:ring-primary focus:border-primary min-h-[70px] placeholder:text-slate-450 text-slate-800"
                    />
                    <div className="flex justify-between items-center mt-2 pt-2 border-t border-slate-100">
                      <span className="text-[9px] text-[#42474d]/60 font-semibold italic">Publicación de apoyo asertivo</span>
                      <button 
                        type="submit"
                        className="bg-[#356668] hover:bg-[#2c5355] text-white text-[10px] uppercase tracking-wider font-bold px-3.5 py-1.5 rounded-lg transition-all hover:scale-[1.02] active:scale-98 shadow-sm flex items-center gap-1"
                      >
                        <span>Publicar en Foro</span>
                      </button>
                    </div>
                  </form>

                  {/* Feed matching Layout */}
                  <div className="space-y-4 overflow-y-auto pr-1 max-h-[460px] no-scrollbar">
                    {posts.length === 0 ? (
                      <div className={`text-center py-12 px-6 rounded-2xl border shadow-inner-sm ${activeTheme.cardBg} ${activeTheme.cardBorder}`}>
                        <MessageSquare className="w-8 h-8 text-slate-300 mx-auto mb-3" />
                        <p className={`text-xs font-bold ${activeTheme.textMain}`}>No hay experiencias o consejos compartidos todavía.</p>
                        <p className={`text-[11px] mt-1 ${activeTheme.textMuted}`}>¡Utiliza el formulario superior para redactar y publicar el primero!</p>
                      </div>
                    ) : (
                      posts.map((p) => (
                      <div 
                        key={p.id} 
                        className={`p-4 rounded-xl border shadow-xs hover:shadow-sm transition-shadow ${activeTheme.cardBg} ${activeTheme.cardBorder}`}
                      >
                        <div className="flex gap-3 mb-2">
                          <img src={p.avatar || null} alt={p.author} className="w-10 h-10 rounded-full object-cover border border-slate-200/40" referrerPolicy="no-referrer" />
                          <div className="flex-1">
                            <div className="flex justify-between items-start">
                              <div>
                                <h4 className={`text-xs font-black ${activeTheme.textMain}`}>{p.title}</h4>
                                <p className={`text-[10px] font-bold ${activeTheme.textMuted}`}>{p.author} • {p.timeAgo}</p>
                              </div>
                              <button className="text-slate-400 hover:text-slate-600 p-0.5" title="Opciones">
                                <MoreVertical className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>
                        </div>

                        <p className={`text-xs leading-relaxed mb-3 p-2.5 rounded-lg border font-medium ${activeTheme.textMain} bg-[var(--color-well-bg)]/30 border-[var(--color-primary)]/5`}>
                          {p.body}
                        </p>

                        {p.isRegulatorApproved && (
                          <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide mb-3 border bg-emerald-50 text-emerald-800 border-emerald-250">
                            <CheckCircle2 className="w-3 h-3 text-emerald-600 fill-current" />
                            <span>REGULADOR DE CONVIVENCIA</span>
                          </div>
                        )}

                        <div className="flex gap-2">
                          <button 
                            onClick={() => handleLikePost(p.id)}
                            className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 rounded-lg text-xs font-bold border transition-colors ${
                              p.hasLiked 
                                ? 'bg-red-50 border-red-200 text-red-650 animate-pulse' 
                                : 'bg-slate-50 hover:bg-slate-100 border-slate-200 text-slate-700'
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 ${p.hasLiked ? 'fill-current text-red-500' : ''}`} />
                            <span>Me gusta ({p.likes})</span>
                          </button>
                          
                          <button 
                            onClick={() => setReplyingToPostId(replyingToPostId === p.id ? null : p.id)}
                            className="flex-1 flex items-center justify-center gap-1.5 py-1.5 px-3 border border-slate-200 rounded-lg text-xs font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 transition-colors"
                          >
                            <Reply className="w-3.5 h-3.5" />
                            <span>Respuestas ({p.replies.length})</span>
                          </button>
                        </div>

                        {replyingToPostId === p.id && (
                          <div className="mt-3 p-3 rounded-lg border border-slate-200 bg-slate-50/50 space-y-2">
                            {p.replies.map(rep => (
                              <div key={rep.id} className="flex gap-2 items-start text-[11px] p-2 rounded border bg-white border-slate-200/60 text-slate-700">
                                <img src={rep.avatar || null} className="w-6 h-6 rounded-full object-cover" alt="" referrerPolicy="no-referrer"/>
                                <div className="flex-1">
                                  <div className="flex justify-between font-bold text-slate-800">
                                    <span>{rep.author}</span>
                                    <span className="text-[9px] font-normal text-slate-500">{rep.timeAgo}</span>
                                  </div>
                                  <p className="text-slate-650 mt-0.5 leading-relaxed">{rep.body}</p>
                                </div>
                              </div>
                            ))}

                            <div className="flex gap-1 pt-1.5 border-t border-slate-200">
                              <input 
                                type="text"
                                value={replyText}
                                onChange={(e) => setReplyText(e.target.value)}
                                placeholder="Escribe tu respuesta empática..."
                                className="w-full border rounded px-2.5 py-1.5 text-xs focus:ring-1 focus:ring-[#356668] focus:border-[#356668] bg-white border-slate-300 text-slate-800 placeholder-slate-400"
                                onKeyDown={(e) => {
                                  if (e.key === 'Enter') handlePublishReply(p.id);
                                }}
                              />
                              <button 
                                onClick={() => handlePublishReply(p.id)}
                                className="px-3 py-1.5 rounded text-[11px] font-bold shadow-sm bg-[#356668] hover:bg-[#2c5355] text-white transition-colors"
                              >
                                Enviar
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    ))
                    )}
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#edeeef] flex items-center justify-center gap-2 text-[10px] font-bold text-[#356668] bg-[#f8f9fa] py-2 rounded-lg">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Entorno Asertivo - Moderación Activa</span>
                  </div>
                </div>
              </div>

              {/* Middle Column: Retos Diarios y Semanales (Spans 3 cols) */}
              <div className="col-span-12 lg:col-span-3 flex flex-col gap-6">
                <div className="glass-card p-5 bg-white flex flex-col h-full bg-gradient-to-b from-white to-slate-50 border border-slate-200">
                  <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider mb-1 flex items-center gap-2 select-none">
                    <Flame className="w-4.5 h-4.5 text-orange-500 fill-current" />
                    <span>Retos de Bienestar (Hoy)</span>
                  </h3>
                  <p className="text-slate-550 text-[11px] font-medium mb-3 select-none">Investigaciones psicológicas aplicadas diario.</p>

                   {/* Big fiery widget with live action feedback based on daily challenges completed */}
                  {(() => {
                    const todayName = getSyncedDayName();
                    const activeDayData = allDaysChallenges.find(d => d.dayName === todayName) || allDaysChallenges[0];
                    const completedDailyCount = activeDayData.dailyChallenges.filter(dc => dc.completed).length;
                    const canCheckIn = completedDailyCount >= 3;

                    return (
                      <div className="bg-gradient-to-br from-orange-400 to-orange-600 p-4 rounded-xl text-white mb-4 shadow-md relative overflow-hidden group select-none">
                        <Flame className="absolute -right-4 -bottom-4 text-7xl opacity-15 transform rotate-12" />
                        <div className="relative z-10">
                          <p className="text-[9px] uppercase tracking-widest font-extrabold opacity-80">Racha de Autocuidado</p>
                          <div className="flex items-end gap-1.5 mt-0.5">
                            <span className="text-4xl font-black">{profile.streakDays}</span>
                            <span className="text-[10px] font-bold mb-1 uppercase">Días Activos</span>
                          </div>
                          
                          <p className="text-[9px] opacity-95 mt-2 italic leading-tight font-medium">
                            {streakMessage}
                          </p>

                          {/* Interactive action inside the card based on minimum daily retos */}
                          <div className="mt-3.5 pt-3 border-t border-white/20">
                            {hasCheckedInToday ? (
                              <div className="bg-emerald-600/30 border border-emerald-400/30 text-white text-[9px] font-black uppercase tracking-wider text-center py-1.5 rounded-lg flex items-center justify-center gap-1">
                                <span className="material-symbols-outlined text-xs">verified</span>
                                <span>¡RACHA RESGUARDADA HOY!</span>
                              </div>
                            ) : canCheckIn ? (
                              <button 
                                onClick={handleCheckIn}
                                className="w-full bg-white hover:bg-slate-100 text-[#ea580c] text-[10px] font-black uppercase tracking-wider text-center py-2 rounded-lg transition-all shadow-sm active:scale-95 animate-pulse"
                              >
                                🎯 HACER CHECK-IN DE RACHA
                              </button>
                            ) : (
                              <div className="bg-black/10 text-white/90 text-[9px] font-bold py-2 px-2.5 rounded-lg border border-white/10 leading-snug">
                                <span className="font-extrabold text-[#fee2e2]">⚠️ Bloqueado:</span> Haz mínimo 3 retos de hoy (llevas {completedDailyCount}/5) para poder hacer Check-In.
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Scientific & Psychology Foundation Block */}
                  {(() => {
                    const todayName = getSyncedDayName();
                    const activeDayData = allDaysChallenges.find(d => d.dayName === todayName) || allDaysChallenges[0];
                    return (
                      <div className="bg-[#b9ecee]/10 rounded-xl p-3 border border-[#b9ecee]/30 mb-4 select-none">
                        <div className="flex items-center gap-1 text-[#3c6c6e]">
                          <span className="material-symbols-outlined text-sm">psychology</span>
                          <span className="text-[8px] font-black uppercase tracking-widest leading-none">Fundamento Científico ({todayName})</span>
                        </div>
                        <h4 className="text-[11px] font-black text-slate-800 mt-1 leading-snug-important">{activeDayData.theme}</h4>
                        <p className="text-[9px] text-[#42474d] mt-1 leading-normal italic font-medium">🔬 {activeDayData.psychologicalTheme}</p>
                      </div>
                    );
                  })()}

                  {/* Daily challenges lists container */}
                  {(() => {
                    const todayName = getSyncedDayName();
                    const activeDayData = allDaysChallenges.find(d => d.dayName === todayName) || allDaysChallenges[0];
                    const completedDailyCount = activeDayData.dailyChallenges.filter(dc => dc.completed).length;

                    return (
                      <div className="flex-1 overflow-y-auto no-scrollbar max-h-[290px] space-y-3 pr-0.5">
                        <div className="space-y-2">
                          {activeDayData.dailyChallenges.map(dc => {
                            const isLocked = false; // Always unlocked as they can only see today's challenges
                            return (
                              <div 
                                key={dc.id}
                                onClick={() => {
                                  if (!isLocked) {
                                    handleToggleDailyChallenge(activeDayData.dayName, dc.id);
                                  }
                                }}
                                className={`p-3 rounded-lg border transition-all flex items-start gap-2.5 ${
                                  isLocked
                                    ? 'bg-slate-100/60 border-slate-200/70 opacity-60 cursor-not-allowed select-none'
                                    : dc.completed 
                                      ? 'bg-[#dce5d9]/40 border-emerald-300 opacity-95 cursor-pointer hover:scale-[1.01] active:scale-99' 
                                      : 'bg-white border-slate-200 hover:border-slate-350 cursor-pointer hover:scale-[1.01] active:scale-99'
                                }`}
                              >
                                <div className="mt-0.5 shrink-0 flex items-center select-none">
                                  {isLocked ? (
                                    <span className="material-symbols-outlined text-slate-400 text-lg">lock</span>
                                  ) : dc.completed ? (
                                    <span className="material-symbols-outlined text-emerald-600 text-lg">check_box</span>
                                  ) : (
                                    <span className="material-symbols-outlined text-slate-300 text-lg">check_box_outline_blank</span>
                                  )}
                                </div>
                                <div className="flex-1 min-w-0">
                                  <div className="flex justify-between items-start gap-1">
                                    <span className={`text-[11px] font-bold leading-tight block truncate ${
                                      isLocked ? 'text-slate-500' : dc.completed ? 'text-slate-500 line-through' : 'text-slate-800'
                                    }`}>
                                      {dc.title}
                                    </span>
                                    {isLocked ? (
                                      <span className="text-[7.5px] font-black uppercase text-rose-600 bg-rose-50 px-1.5 rounded shrink-0 border border-rose-100 flex items-center gap-0.5">🔒 Bloqueado</span>
                                    ) : (
                                      <span className="text-[8px] font-mono font-black text-[#d4af37] bg-yellow-45 px-1 rounded shrink-0">+{dc.points}p</span>
                                    )}
                                  </div>
                                  <p className={`text-[9px] mt-0.5 leading-snug ${dc.completed ? 'text-slate-400' : 'text-slate-500'}`}>
                                    {dc.description}
                                  </p>
                                  <span className={`inline-block text-[8px] font-mono font-bold mt-1 px-1.5 py-0.5 rounded ${
                                    isLocked 
                                      ? 'bg-slate-100 text-slate-400 font-medium'
                                      : dc.completed ? 'bg-emerald-50 text-emerald-800' : 'bg-slate-100 text-[#356668]'
                                  }`}>
                                    🧠 {dc.psychologicalBasis}
                                  </span>
                                </div>
                              </div>
                            );
                          })}
                        </div>

                        {/* Connected Weekly Challenge Block */}
                        <div className="mt-4 pt-3 border-t border-slate-200 select-none">
                          <p className="text-[9px] uppercase font-black tracking-wider text-slate-400 mb-2 flex justify-between items-center">
                            <span>Desafío Semanal Fijo (Dom 31 May - Sáb 06 Jun)</span>
                            <span className="text-[8px] bg-slate-100 text-slate-650 px-1.5 py-0.5 rounded border font-mono">1 Semana Activa</span>
                          </p>
                          <div 
                            onClick={() => {
                              const nextVal = !isWeeklyChallengeCompleted;
                              setIsWeeklyChallengeCompleted(nextVal);
                              setProfile(p => ({
                                ...p,
                                points: p.points + (nextVal ? 50 : -50)
                              }));
                            }}
                            className={`p-3 rounded-xl border border-dashed transition-all hover:scale-[1.01] active:scale-99 cursor-pointer flex items-center gap-3 ${
                              isWeeklyChallengeCompleted 
                                ? 'bg-yellow-50/40 border-yellow-400 text-yellow-950' 
                                : 'bg-[#d4af37]/5 border-[#d4af37]/30 text-slate-800'
                            }`}
                          >
                            <div className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 ${
                              isWeeklyChallengeCompleted ? 'bg-yellow-400 text-white' : 'bg-[#d4af37]/10 text-[#d4af37]'
                            }`}>
                              <Trophy className="w-5 h-5 fill-current" />
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-center gap-1.5">
                                <h4 className="text-[10px] font-black leading-tight uppercase tracking-tight truncate block">
                                  PLAN SEMANAL ASERTIVO 📚
                                </h4>
                                <span className="text-[8px] font-mono font-black text-[#d4af37] bg-yellow-95 px-1 rounded">+50p</span>
                              </div>
                              <p className="text-[9px] text-slate-500 mt-0.5 line-clamp-2 leading-snug">
                                Define un plan detallado para todas tus materias e identifica el obstáculo número uno que podrías tener esta semana de exámenes.
                              </p>
                            </div>
                            <div>
                              {isWeeklyChallengeCompleted ? (
                                <span className="material-symbols-outlined text-yellow-500 font-extrabold text-lg">check_circle</span>
                              ) : (
                                <span className="material-symbols-outlined text-slate-300 text-lg">radio_button_unchecked</span>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                </div>
              </div>

              {/* Right Column: Galería de la mejora (Spans 4 cols) */}
              <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
                <div className="glass-card p-5 bg-white h-full flex flex-col justify-between">
                  <div>
                    <h3 className="font-hanken font-bold text-sm text-[#315872] uppercase tracking-wider mb-2 flex items-center gap-2">
                      <Award className="w-4.5 h-4.5 text-emerald-600" />
                      <span>Galería de la mejora</span>
                    </h3>
                    <p className="text-slate-550 text-[11px] font-medium mb-4">Vídeos, juegos y notas inspiracionales de tus tutores.</p>

                    <div className="space-y-4">
                      {/* Interactive recomendado video */}
                      <div className="group relative rounded-xl overflow-hidden aspect-video bg-slate-900 shadow-md">
                        <img 
                          alt="Video Yoga Breathing" 
                          className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" 
                          src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=300"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <button 
                            onClick={() => setPlayingVideo('https://www.youtube.com/embed/placeholder')}
                            className="w-12 h-12 bg-white/25 backdrop-blur-md hover:bg-rose-600 rounded-full flex items-center justify-center border border-white/30 transition-colors shadow-xl"
                          >
                            <Play className="w-6 h-6 text-white shrink-0 fill-current translate-x-0.5" />
                          </button>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                          <span className="block text-yellow-400 text-[9px] font-extrabold uppercase tracking-widest">Vídeo Recomendado</span>
                          <span className="block text-white text-xs font-bold mt-0.5 leading-snug">Técnicas de respiración rápida</span>
                        </div>
                      </div>

                      {/* Interactive Game launcher card */}
                      <div className="group relative rounded-xl overflow-hidden aspect-video bg-[#315872] shadow-md border border-[#c2c7cd]/40">
                        <img 
                          alt="Mini game study trivia" 
                          className="w-full h-full object-cover opacity-45 group-hover:scale-105 transition-transform duration-500" 
                          src="https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=300"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <button 
                            onClick={handleOpenTrivia}
                            className="bg-[#d4af37] hover:bg-yellow-600 hover:scale-105 active:scale-95 text-slate-900 px-4 py-2 font-black text-[11px] uppercase tracking-wider rounded-lg shadow-lg flex items-center gap-2 transition-all duration-150"
                          >
                            <span className="material-symbols-outlined">casino</span>
                            <span>¡JUGAR AHORA!</span>
                          </button>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                          <span className="block text-[#d4af37] text-[9px] font-extrabold uppercase tracking-widest">Trivia de Hábitos</span>
                          <span className="block text-white text-xs font-bold mt-0.5 leading-snug">Muestras de bienestar escolar</span>
                        </div>
                      </div>

                      {/* Photo story card matching mockup */}
                      <div className="group relative rounded-xl overflow-hidden aspect-video bg-[#242d35]/90 border border-[#c2c7cd]/40">
                        <img 
                          alt="Visual community post" 
                          className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-500" 
                          src="https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=300"
                          referrerPolicy="no-referrer"
                        />
                        <div className="absolute top-2 right-2">
                          <span className="bg-rose-500 text-white text-[8px] font-bold uppercase tracking-wider px-2 py-0.5 rounded">Story</span>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-3 bg-gradient-to-t from-black/90 to-transparent">
                          <span className="block text-slate-200 text-[9px] font-extrabold uppercase tracking-widest">Estudiante Javier</span>
                          <span className="block text-slate-100 text-xs font-bold leading-tight mt-0.5">Mi espacio de estudio ideal</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 pt-1">
                    <button 
                      onClick={() => alert('¡Has descubierto todo el contenido multimedia por esta semana!')}
                      className="w-full py-2.5 border-2 border-dashed border-slate-200 hover:border-slate-350 rounded-xl text-slate-500 text-xs font-black hover:bg-slate-50 transition-colors uppercase tracking-widest text-[10px]"
                    >
                      Ver más contenido
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

        </section>
      </main>

      {/* ==================== SCREEN OVERLAY 1: COUNSELOR CHAT MODAL ==================== */}
      {activeChatCounselor && (
        <div className="fixed inset-0 z-50 bg-black/45 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-300 w-full max-w-xl flex flex-col h-[540px] overflow-hidden justify-between">
            
            {/* Modal header details */}
            <div className="bg-primary text-white p-4 flex justify-between items-center select-none">
              <div className="flex items-center gap-3">
                <img 
                  src={activeChatCounselor.avatar || null} 
                  alt={activeChatCounselor.name} 
                  className="w-10 h-10 rounded-full object-cover border border-white/20"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-extrabold text-sm leading-tight">{activeChatCounselor.name}</h4>
                  <p className="text-[10px] text-slate-200 font-semibold">{activeChatCounselor.role} • Escolar</p>
                </div>
              </div>
              <button 
                onClick={() => setActiveChatCounselor(null)}
                className="text-white hover:text-slate-200 p-1"
              >
                <X className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Chat Messages thread wrapper log */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[#e6f0ed]/30 no-scrollbar">
              {chatMessages[activeChatCounselor.id]?.map((msg, idx) => {
                return (
                  <div key={idx} className={`flex ${msg.isUser ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] p-3.5 rounded-2xl text-xs leading-relaxed shadow-sm ${
                      msg.isUser 
                        ? 'bg-primary text-white rounded-tr-none' 
                        : 'bg-white text-slate-800 rounded-tl-none border border-slate-200'
                    }`}>
                      <p>{msg.text}</p>
                      <span className={`block text-[8px] mt-1.5 font-bold ${msg.isUser ? 'text-slate-200 text-right' : 'text-slate-400'}`}>{msg.timestamp}</span>
                    </div>
                  </div>
                )
              })}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white text-slate-500 rounded-2xl rounded-tl-none p-3 border border-slate-200 text-xs italic">
                    {activeChatCounselor.name} está redactando un consejo asertivo...
                  </div>
                </div>
              )}
            </div>

            {/* Predefined prompts quick select blocks */}
            <div className="px-4 py-2 border-t border-slate-100 flex gap-1.5 overflow-x-auto no-scrollbar scroll-smooth bg-slate-50">
              <button 
                onClick={() => handleQuickPromptClick('Me siento bastante estresado por la semana de exámenes.')}
                className="bg-white hover:bg-slate-100 border border-slate-350 text-[10px] font-bold text-slate-700 px-2.5 py-1 rounded-full whitespace-nowrap"
              >
                ¿Exámenes estresantes?
              </button>
              <button 
                onClick={() => handleQuickPromptClick('¿Cómo me recomiendas organizar mi bloque de estudio diario?')}
                className="bg-white hover:bg-slate-100 border border-slate-350 text-[10px] font-bold text-slate-700 px-2.5 py-1 rounded-full whitespace-nowrap"
              >
                ¿Cómo organizar mi tiempo?
              </button>
              <button 
                onClick={() => handleQuickPromptClick('Tengo problemas para conciliar el sueño y me despierto cansado.')}
                className="bg-white hover:bg-slate-100 border border-slate-350 text-[10px] font-bold text-slate-700 px-2.5 py-1 rounded-full whitespace-nowrap"
              >
                ¿Insomnio académico?
              </button>
            </div>

            {/* Messenger text inputs footer form */}
            <div className="p-3 border-t border-slate-200 bg-white flex gap-2">
              <input 
                type="text"
                value={inputMessage}
                onChange={(e) => setInputMessage(e.target.value)}
                placeholder="Escribe tu mensaje o inquietud con empatía..."
                className="flex-1 bg-slate-100 rounded-lg px-3 py-1.5 text-xs focus:ring-1 focus:ring-primary focus:border-primary focus:bg-white transition-all border-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage();
                }}
              />
              <button 
                onClick={handleSendMessage}
                className="bg-primary hover:bg-primary-hover text-white rounded-lg text-xs font-bold uppercase py-1.5 px-4 block tracking-wide"
              >
                Enviar
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ==================== SCREEN OVERLAY 2: INTERACTIVE TRIVIA POPUP ==================== */}
      {showTrivia && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-300 w-full max-w-sm overflow-hidden p-5 flex flex-col justify-between min-h-[360px]">
            
            <div className="flex justify-between items-center border-b pb-2 mb-4">
              <h4 className="font-hanken font-extrabold text-sm text-[#315872] flex items-center gap-2 uppercase tracking-wide">
                <Leaf className="w-4 h-4 text-emerald-600 fill-current" />
                <span>Trivia de Hábitos Saludables</span>
              </h4>
              <button onClick={handleResetTrivia} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5 text-slate-600" />
              </button>
            </div>

            {!triviaFinished ? (
              <div className="flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-[10px] text-secondary font-black uppercase tracking-widest font-mono">Pregunta {currentTriviaIndex + 1} de {activeTriviaQuestions.length}</span>
                  <p className="text-xs text-slate-800 font-bold mt-2 font-sans">{activeTriviaQuestions[currentTriviaIndex].q}</p>
                </div>

                <div className="space-y-2 mt-4">
                  {activeTriviaQuestions[currentTriviaIndex].options.map((opt, i) => (
                    <button 
                      key={i}
                      onClick={() => handleSelectTriviaAnswer(i)}
                      className="w-full text-left bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emerald-300 text-xs p-3.5 rounded-xl transition-all font-semibold break-words"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-4 flex-1 flex flex-col justify-between">
                <div>
                  <Trophy className="w-12 h-12 text-[#d4af37] mx-auto mb-2 fill-current" />
                  <h5 className="font-extrabold text-slate-900 text-sm">¡Trivia Finalizada con Éxito!</h5>
                  
                  {/* Score evaluation */}
                  <div className="my-3 font-mono text-xs font-bold text-[#356668]">
                    Aciertos: {triviaAnswers.filter(Boolean).length} / {activeTriviaQuestions.length} respuestas correctas
                  </div>

                  <p className="text-xs text-slate-500 leading-relaxed px-2">
                    Has completado tus conocimientos asertivos sobre relajación, el descanso restaurador y la puntualidad escolar en EduCareTech.
                  </p>
                </div>

                <div className="space-y-2 mt-4 pt-3 border-t">
                  {!triviaRewardClaimed ? (
                    <button 
                      onClick={handleClaimTriviaReward}
                      className="w-full bg-[#356668] hover:bg-[#1a4e50] text-white py-2 rounded-xl text-xs font-black uppercase tracking-wider shadow-md"
                    >
                      Reclamar Premio (+puntos)
                    </button>
                  ) : (
                    <div className="bg-emerald-100 text-emerald-800 p-2 rounded-lg text-xs font-bold uppercase text-center flex items-center justify-center gap-2 border border-emerald-250">
                      <CheckCircle2 className="w-4 h-4 text-emerald-605 fill-current" />
                      <span>¡Premio Reclamado en Vitrina!</span>
                    </div>
                  )}

                  <button 
                    onClick={handleResetTrivia}
                    className="w-full bg-[#f3f4f5] border hover:bg-slate-100 text-[#42474d] text-[10px] font-bold py-1.5 uppercase rounded-lg"
                  >
                    Salir
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

      {/* ==================== SCREEN OVERLAY 3: SUGGESTED VIDEO POPUP ==================== */}
      {playingVideo && (
        <div className="fixed inset-0 z-50 bg-black/65 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl border border-slate-300 w-full max-w-lg overflow-hidden flex flex-col">
            <div className="bg-primary text-white p-3 flex justify-between items-center">
              <span className="text-xs font-extrabold pb-0.5 tracking-wider uppercase">Reproductor de Respiración Guiada</span>
              <button onClick={() => setPlayingVideo(null)} className="text-white hover:text-slate-200">
                <X className="w-5 h-5" />
              </button>
            </div>
            {/* Visual simulation of playing yoga video */}
            <div className="aspect-video bg-black flex flex-col items-center justify-center text-center p-5 relative select-none">
              <Play className="w-10 h-10 text-emerald-400 fill-current animate-ping mb-3" />
              <h5 className="text-slate-100 font-bold text-xs uppercase tracking-wide">Ejercicios de Relajación Rápida de 15 min</h5>
              <p className="text-[10px] text-slate-400 leading-relaxed mt-2 max-w-[280px]">
                Inhala lentamente durante 4 segundos... Retén durante 4 segundos... Exhala profundamente durante 4 segundos...
              </p>
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 h-1 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full w-2/5 animate-pulse"></div>
              </div>
            </div>
            <div className="p-3 bg-slate-50 text-center">
              <button 
                onClick={() => setPlayingVideo(null)}
                className="bg-[#356668] text-white text-[10px] font-extrabold uppercase tracking-wider px-5 py-1.5 rounded-lg"
              >
                Cerrar Reproductor
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== SCREEN OVERLAY 4: WELLNESS CALENDAR MODAL ==================== */}
      {isCalendarModalOpen && (() => {
        const getDayNameFromDate = (dateStr: string): 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo' => {
          const parts = dateStr.split('-');
          if (parts.length !== 3) return 'Lunes';
          const year = parseInt(parts[0], 10);
          const month = parseInt(parts[1], 10);
          const dayVal = parseInt(parts[2], 10);
          const dateObj = new Date(year, month - 1, dayVal);
          const dayIndex = dateObj.getDay(); // 0 is Sunday, 1 is Monday ..., 6 is Saturday
          const daysIndex: ('Domingo' | 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado')[] = [
            'Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'
          ];
          return daysIndex[dayIndex];
        };

        const calendarDayName = getDayNameFromDate(selectedCalendarDate);
        const dayData = allDaysChallenges.find(d => d.dayName === calendarDayName) || allDaysChallenges[0];
        
        const monthNamesSpanish = [
          'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 
          'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
        ];

        const getFriendlyDateLabel = (dateStr: string) => {
          const parts = dateStr.split('-');
          if (parts.length !== 3) return dateStr;
          const year = parseInt(parts[0], 10);
          const month = parseInt(parts[1], 10);
          const dayVal = parseInt(parts[2], 10);
          return `${dayVal} de ${monthNamesSpanish[month - 1]} de ${year}`;
        };

        const friendlyDateLabel = getFriendlyDateLabel(selectedCalendarDate);

        const handlePrevMonth = () => {
          if (calendarViewMode === 'month') {
            setCalendarMonth(prev => {
              if (prev === 0) {
                setCalendarYear(y => y - 1);
                return 11;
              }
              return prev - 1;
            });
          } else {
            // Navegar semana anterior restando 7 días a la fecha seleccionada
            try {
              const parts = selectedCalendarDate.split('-');
              if (parts.length === 3) {
                const currentDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
                const prevWeekDate = new Date(currentDate.getTime() - 7 * 24 * 60 * 60 * 1000);
                const yyyy = prevWeekDate.getFullYear();
                const mm = String(prevWeekDate.getMonth() + 1).padStart(2, '0');
                const dd = String(prevWeekDate.getDate()).padStart(2, '0');
                const newDateStr = `${yyyy}-${mm}-${dd}`;
                setSelectedCalendarDate(newDateStr);
                setCalendarYear(yyyy);
                setCalendarMonth(prevWeekDate.getMonth());
              }
            } catch (e) {
              console.error(e);
            }
          }
        };

        const handleNextMonth = () => {
          if (calendarViewMode === 'month') {
            setCalendarMonth(prev => {
              if (prev === 11) {
                setCalendarYear(y => y + 1);
                return 0;
              }
              return prev + 1;
            });
          } else {
            // Navegar semana siguiente sumando 7 días a la fecha seleccionada
            try {
              const parts = selectedCalendarDate.split('-');
              if (parts.length === 3) {
                const currentDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
                const nextWeekDate = new Date(currentDate.getTime() + 7 * 24 * 60 * 60 * 1000);
                const yyyy = nextWeekDate.getFullYear();
                const mm = String(nextWeekDate.getMonth() + 1).padStart(2, '0');
                const dd = String(nextWeekDate.getDate()).padStart(2, '0');
                const newDateStr = `${yyyy}-${mm}-${dd}`;
                setSelectedCalendarDate(newDateStr);
                setCalendarYear(yyyy);
                setCalendarMonth(nextWeekDate.getMonth());
              }
            } catch (e) {
              console.error(e);
            }
          }
        };

        const getCalendarDays = () => {
          if (calendarViewMode === 'month') {
            // Generar cuadrícula completa de mes (empezando en Lunes)
            const firstDayDate = new Date(calendarYear, calendarMonth, 1);
            const startDayOfWeek = firstDayDate.getDay(); // 0 = Dom, 1 = Lun, 2 = Mar...
            const startPaddingCount = startDayOfWeek === 0 ? 6 : startDayOfWeek - 1;
            
            const daysInMonth = new Date(calendarYear, calendarMonth + 1, 0).getDate();
            const daysInPrevMonth = new Date(calendarYear, calendarMonth, 0).getDate();
            
            const daysList: { dayNum: number; isFocusMonth: boolean; dateString: string }[] = [];
            
            // Margen preliminar del mes anterior
            const prevYear = calendarMonth === 0 ? calendarYear - 1 : calendarYear;
            const prevMonNum = calendarMonth === 0 ? 12 : calendarMonth;
            const prevMonStr = String(prevMonNum).padStart(2, '0');
            for (let i = startPaddingCount - 1; i >= 0; i--) {
              const dayNum = daysInPrevMonth - i;
              const dayStr = String(dayNum).padStart(2, '0');
              daysList.push({
                dayNum,
                isFocusMonth: false,
                dateString: `${prevYear}-${prevMonStr}-${dayStr}`
              });
            }
            
            // Días del mes actual
            const curMonStr = String(calendarMonth + 1).padStart(2, '0');
            for (let i = 1; i <= daysInMonth; i++) {
              const dayStr = String(i).padStart(2, '0');
              daysList.push({
                dayNum: i,
                isFocusMonth: true,
                dateString: `${calendarYear}-${curMonStr}-${dayStr}`
              });
            }
            
            // Margen posterior del mes siguiente (completando cuadrícula)
            const totalCells = daysList.length > 35 ? 42 : 35;
            const remainingCells = totalCells - daysList.length;
            const nextYear = calendarMonth === 11 ? calendarYear + 1 : calendarYear;
            const nextMonNum = calendarMonth === 11 ? 1 : calendarMonth + 2;
            const nextMonStr = String(nextMonNum).padStart(2, '0');
            for (let i = 1; i <= remainingCells; i++) {
              const dayStr = String(i).padStart(2, '0');
              daysList.push({
                dayNum: i,
                isFocusMonth: false,
                dateString: `${nextYear}-${nextMonStr}-${dayStr}`
              });
            }
            
            return daysList;
          } else {
            // Generar 7 días de la semana sincronizada para la fecha de retos seleccionada
            let targetDate = new Date();
            try {
              const parts = selectedCalendarDate.split('-');
              if (parts.length === 3) {
                targetDate = new Date(parseInt(parts[0], 10), parseInt(parts[1], 10) - 1, parseInt(parts[2], 10));
              }
            } catch (e) {
              // fallback
            }
            
            const currentDayOfWeek = targetDate.getDay(); // 0 = Dom, 1 = Lun...
            const diffToMonday = currentDayOfWeek === 0 ? -6 : 1 - currentDayOfWeek;
            const mondayTimeObj = new Date(targetDate.getTime() + diffToMonday * 24 * 60 * 60 * 1000);
            
            const daysList: { dayNum: number; isFocusMonth: boolean; dateString: string }[] = [];
            for (let i = 0; i < 7; i++) {
              const dObj = new Date(mondayTimeObj.getTime() + i * 24 * 60 * 60 * 1000);
              const yyyy = dObj.getFullYear();
              const mm = String(dObj.getMonth() + 1).padStart(2, '0');
              const dd = String(dObj.getDate()).padStart(2, '0');
              
              daysList.push({
                dayNum: dObj.getDate(),
                isFocusMonth: dObj.getMonth() === calendarMonth && dObj.getFullYear() === calendarYear,
                dateString: `${yyyy}-${mm}-${dd}`
              });
            }
            return daysList;
          }
        };

        const calendarDays = getCalendarDays();

        return (
          <div className="fixed inset-0 z-55 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
            <div className={`${activeTheme.cardBg} ${activeTheme.textMain} ${activeTheme.cardBorder} border rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden flex flex-col transition-all duration-200`}>
              {/* Header */}
              <div className="bg-primary text-white p-4 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-[var(--color-active-icon)]" />
                  <span className="text-xs font-black tracking-wider uppercase">Calendario de Racha y Retos</span>
                </div>
                <button 
                  onClick={() => setIsCalendarModalOpen(false)} 
                  className="text-white hover:text-slate-200 transition-colors"
                  id="close-calendar-modal-btn"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Content */}
              <div className="p-5 space-y-4 font-sans overflow-y-auto max-h-[75vh] no-scrollbar">
                {/* Streak summary */}
                <div className="bg-amber-100/30 border border-amber-300/40 rounded-xl p-3 flex items-center gap-4">
                  <Flame className="w-10 h-10 text-orange-500 fill-current animate-pulse shrink-0" />
                  <div className="flex-1">
                    <h4 className="text-xs font-black uppercase tracking-wider text-[#356668]">Tu Racha Actual</h4>
                    <p className="text-[#356668] font-black text-lg mt-0.5">{profile.streakDays} Días Activos</p>
                    <p className="text-[10px] text-slate-550 leading-normal font-medium">{streakMessage}</p>
                  </div>
                  <button
                    onClick={() => {
                      const now = new Date(Date.now() + timeOffset);
                      setCalendarYear(now.getFullYear());
                      setCalendarMonth(now.getMonth());
                      setSelectedCalendarDate(getSyncedServerDateString());
                    }}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white text-[9px] font-black uppercase tracking-wider px-3 py-1.5 rounded-lg transition-colors shadow-sm self-center flex items-center gap-1 select-none"
                    title="Ir al día de hoy"
                  >
                    🎯 Hoy
                  </button>
                </div>

                {/* Monthly/Weekly calendar block */}
                <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
                  {/* Controles del Calendario en la parte de arriba */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5 pb-2.5 border-b border-slate-200 mb-3 select-none">
                    
                    {/* Botón de navegar mes o semana anterior */}
                    <div className="flex items-center gap-1">
                      <button 
                        onClick={handlePrevMonth}
                        className="bg-white hover:bg-slate-100 border border-slate-200 text-[#356668] p-1.5 rounded-md text-xs font-black transition-colors"
                        title={calendarViewMode === 'month' ? "Mes anterior" : "Semana anterior"}
                      >
                        ◀
                      </button>
                      
                      {/* Selectores robustos */}
                      <div className="flex gap-1.5">
                        <select
                          value={calendarMonth}
                          onChange={(e) => setCalendarMonth(parseInt(e.target.value, 10))}
                          className="bg-white border border-slate-200 text-[10px] font-black text-[#356668] px-2 py-1 rounded-md focus:outline-none focus:border-indigo-400 cursor-pointer"
                        >
                          {monthNamesSpanish.map((name, i) => (
                            <option key={name} value={i}>{name}</option>
                          ))}
                        </select>
                        <select
                          value={calendarYear}
                          onChange={(e) => setCalendarYear(parseInt(e.target.value, 10))}
                          className="bg-white border border-slate-200 text-[10px] font-black text-[#356668] px-2 py-1 rounded-md focus:outline-none focus:border-indigo-400 cursor-pointer"
                        >
                          {[2024, 2025, 2026, 2027, 2028, 2029, 2030].map(yr => (
                            <option key={yr} value={yr}>{yr}</option>
                          ))}
                        </select>
                      </div>

                      {/* Botón de navegar mes o semana siguiente */}
                      <button 
                        onClick={handleNextMonth}
                        className="bg-white hover:bg-slate-100 border border-slate-200 text-[#356668] p-1.5 rounded-md text-xs font-black transition-colors"
                        title={calendarViewMode === 'month' ? "Mes siguiente" : "Semana siguiente"}
                      >
                        ▶
                      </button>
                    </div>

                    {/* Selector de modo Vista: Mes vs Semana */}
                    <div className="flex bg-slate-200/80 p-0.5 rounded-lg border border-slate-200/40">
                      <button
                        onClick={() => setCalendarViewMode('month')}
                        className={`px-3 py-1 text-[9px] font-black uppercase rounded-md transition-all ${
                          calendarViewMode === 'month' ? 'bg-[#356668] text-white shadow-sm' : 'text-slate-600 hover:text-slate-800'
                        }`}
                      >
                        Mes
                      </button>
                      <button
                        onClick={() => setCalendarViewMode('week')}
                        className={`px-3 py-1 text-[9px] font-black uppercase rounded-md transition-all ${
                          calendarViewMode === 'week' ? 'bg-[#356668] text-white shadow-sm' : 'text-slate-600 hover:text-slate-800'
                        }`}
                      >
                        Semana
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center">
                    {/* Month column headers */}
                    {['L', 'M', 'M', 'J', 'V', 'S', 'D'].map((h, i) => (
                      <span key={`${h}-${i}-modal`} className="text-[9px] font-black text-[#356668] uppercase font-mono pb-2 select-none">
                        {h}
                      </span>
                    ))}

                    {/* Dynamic Days */}
                    {calendarDays.map(day => {
                      const isChecked = checkedCalendarDays.includes(day.dateString);
                      const isToday = day.dateString === getSyncedServerDateString();
                      const isSelected = selectedCalendarDate === day.dateString;
                      return (
                        <div 
                          key={day.dateString}
                          onClick={() => {
                            setSelectedCalendarDate(day.dateString);
                            // Sincronizar el mes y año de navegación en caso de dar click en un día gris (de margen del mes)
                            const parts = day.dateString.split('-');
                            setCalendarYear(parseInt(parts[0], 10));
                            setCalendarMonth(parseInt(parts[1], 10) - 1);
                          }}
                          className={`aspect-square flex flex-col items-center justify-center rounded-lg relative text-xs font-semibold cursor-pointer transition-all hover:scale-105 active:scale-95 ${
                            day.isFocusMonth ? 'text-slate-700 bg-white' : 'text-slate-350 bg-slate-100/40'
                          } ${isToday ? 'ring-2 ring-primary/60 scale-105 font-black z-10' : ''} ${
                            isSelected ? 'ring-2 ring-indigo-500 bg-indigo-50/40 border border-[#818cf8]' : 'hover:bg-slate-200/50'
                          }`}
                        >
                          <span className={isToday ? 'text-primary' : ''}>{day.dayNum}</span>
                          {isChecked && (
                            <div className="absolute inset-0 bg-amber-500/10 rounded-lg flex items-center justify-center">
                              <Flame className="w-5.5 h-5.5 text-orange-500 fill-current animate-pulse drop-shadow-sm" />
                            </div>
                          )}
                          {isToday && !isChecked && (
                            <span className="absolute bottom-0 text-[6px] text-[#356668] font-bold leading-none scale-90 mb-0.5 select-none">Hoy</span>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Sección de retos del día seleccionado */}
                {(() => {
                  const isCalendarDayToday = selectedCalendarDate === getSyncedServerDateString();
                  return (
                    <div className="bg-slate-50 border border-slate-200 rounded-xl p-3.5 space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1.5">
                          <span className="material-symbols-outlined text-[#356668] text-sm font-black">event_note</span>
                          <span className="text-[10px] font-black uppercase text-[#3c6c6e]">
                            Retos del {calendarDayName} ({friendlyDateLabel})
                          </span>
                        </div>
                        {isCalendarDayToday ? (
                          <span className="text-[8.5px] bg-emerald-100 text-[#1b4d3e] px-2 py-0.5 rounded-full font-black uppercase flex items-center gap-0.5 border border-emerald-250">
                            🔓 DISPONIBLE HOY
                          </span>
                        ) : (
                          <span className="text-[8.5px] bg-indigo-100 text-[#315872] px-2 py-0.5 rounded-full font-black uppercase flex items-center gap-0.5 border border-indigo-200">
                            🔒 Bloqueado
                          </span>
                        )}
                      </div>

                      {isCalendarDayToday ? (
                        <p className="text-[9px] text-[#2e5658] font-bold leading-normal italic">
                          ✨ ¡Este es el día de hoy! Pulsa sobre los retos abajo para marcarlos como completados y asegurar tu racha.
                        </p>
                      ) : (
                        <p className="text-[9px] text-slate-500 leading-normal italic">
                          *Esta es la vista de consulta de retos del calendario. Estos retos pertenecen al historial o futuro, por lo que están bloqueados para hacer hoy.
                        </p>
                      )}

                      {/* Weekly challenge of that day */}
                      <div 
                        onClick={() => {
                          if (isCalendarDayToday) {
                            const nextVal = !isWeeklyChallengeCompleted;
                            setIsWeeklyChallengeCompleted(nextVal);
                            setProfile(p => ({
                              ...p,
                              points: p.points + (nextVal ? 50 : -50)
                            }));
                          }
                        }}
                        className={`border border-dashed rounded-lg p-2.5 flex items-start gap-2 select-none transition-all ${
                          isCalendarDayToday 
                            ? 'bg-yellow-50/55 border-yellow-400 cursor-pointer hover:scale-[1.01] active:scale-99' 
                            : 'bg-[#d4af37]/5 border-[#d4af37]/35 opacity-85'
                        }`}
                      >
                        <Trophy className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5 fill-current" />
                        <div className="flex-1 min-w-0">
                          <div className="flex justify-between items-center bg-yellow-50/50 p-1.5 rounded mb-1.5 border border-yellow-250">
                            <span className="text-[8px] font-extrabold uppercase text-[#b49326] flex items-center gap-1">
                              <span className="material-symbols-outlined text-[10px] text-[#b49326]">info</span>
                              Desafío Semanal Fijo
                            </span>
                            {isCalendarDayToday ? (
                              isWeeklyChallengeCompleted ? (
                                <span className="text-[7.5px] font-mono font-black text-emerald-600 bg-emerald-50 px-1 rounded flex items-center gap-0.5">COMPLETADO 🌟</span>
                              ) : (
                                <span className="text-[7.5px] font-mono font-black text-rose-600 bg-rose-50 px-1 rounded">PENDIENTE</span>
                              )
                            ) : (
                              <span className="text-[7.5px] font-mono font-black text-rose-600 bg-rose-50 px-1 rounded">BLOQUEADO 🔒</span>
                            )}
                          </div>
                          <h5 className="text-[9.5px] font-black text-slate-700 uppercase tracking-tight truncate block">
                            PLAN SEMANAL ASERTIVO 📚
                          </h5>
                          <p className="text-[8.5px] text-slate-500 leading-snug mt-0.5">
                            Define un plan detallado para todas tus materias e identifica el obstáculo número uno que podrías tener esta semana de exámenes.
                          </p>
                        </div>
                      </div>

                      {/* Daily challenges list */}
                      <div className="space-y-1.5 max-h-[170px] overflow-y-auto no-scrollbar pr-0.5">
                        {dayData.dailyChallenges.map((dc) => (
                          <div 
                            key={dc.id}
                            onClick={() => {
                              if (isCalendarDayToday) {
                                handleToggleDailyChallenge(dayData.dayName, dc.id);
                              }
                            }}
                            className={`p-2.5 rounded-lg border flex items-start gap-2 transition-all gap-x-2.5 ${
                              isCalendarDayToday
                                ? dc.completed
                                  ? 'bg-[#dce5d9]/40 border-emerald-300 opacity-95 cursor-pointer hover:scale-[1.01] active:scale-99'
                                  : 'bg-white border-slate-200 hover:border-slate-350 cursor-pointer hover:scale-[1.01] active:scale-99'
                                : 'border-slate-200/85 bg-white opacity-80'
                            }`}
                          >
                            <div className="mt-0.5 shrink-0 flex items-center select-none">
                              {!isCalendarDayToday ? (
                                <span className="material-symbols-outlined text-slate-450 text-base font-bold">lock</span>
                              ) : dc.completed ? (
                                <span className="material-symbols-outlined text-emerald-600 text-lg">check_box</span>
                              ) : (
                                <span className="material-symbols-outlined text-slate-300 text-lg">check_box_outline_blank</span>
                              )}
                            </div>
                            <div className="flex-1 min-w-0">
                              <div className="flex justify-between items-center gap-1">
                                <span className={`text-[9.5px] font-bold truncate block ${
                                  isCalendarDayToday && dc.completed ? 'text-slate-500 line-through' : 'text-slate-755'
                                }`}>
                                  {dc.title}
                                </span>
                                <span className="text-[7.5px] font-mono font-black text-slate-400 bg-slate-50 px-1.5 rounded shrink-0">+{dc.points}p</span>
                              </div>
                              <p className="text-[8.5px] text-slate-500 mt-0.5 leading-snug">
                                {dc.description}
                              </p>
                              <span className="inline-block text-[7.5px] font-mono font-bold mt-1 px-1.5 py-0.5 bg-slate-150 text-slate-650 rounded">
                                🧠 {dc.psychologicalBasis}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}

                {/* Check-In block */}
                <div className="text-center">
                  <button 
                    onClick={() => {
                      handleCheckIn();
                    }}
                    disabled={hasCheckedInToday}
                    className={`w-full py-2.5 rounded-xl font-bold uppercase text-xs tracking-wider transition-all duration-150 active:scale-95 flex items-center justify-center gap-1.5 shadow-sm ${
                      hasCheckedInToday
                        ? 'bg-amber-100 text-amber-800 border border-amber-200 cursor-default'
                        : 'bg-[#d4af37] text-slate-900 font-extrabold hover:bg-yellow-500'
                    }`}
                  >
                    <Flame className="w-4 h-4 fill-current" />
                    <span>{hasCheckedInToday ? '✓ ¡Racha Registrada hoy!' : 'Registrar Check-In Diario'}</span>
                  </button>
                  <p className="text-[9px] text-slate-400 mt-2 font-medium">Mantén constancia diaria para consolidar hábitos de éxito.</p>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
                <button 
                  onClick={() => setIsCalendarModalOpen(false)}
                  className="bg-[#356668] hover:bg-[#2c5355] text-white text-[10px] font-extrabold uppercase tracking-wider px-5 py-2 rounded-lg transition-colors"
                >
                  Cerrar Calendario
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ==================== SCREEN OVERLAY 5: SETTINGS / THEME CONFIG MODAL ==================== */}
      {isSettingsModalOpen && (
        <div className="fixed inset-0 z-55 bg-black/70 backdrop-blur-md flex items-center justify-center p-4">
          <div className={`${activeTheme.cardBg} ${activeTheme.textMain} ${activeTheme.cardBorder} border rounded-2xl shadow-2xl w-full max-w-md overflow-hidden flex flex-col transition-all duration-200`}>
            {/* Header */}
            <div className="bg-primary text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Settings className="w-5 h-5 text-[var(--color-active-icon)] animate-spin-slow" />
                <span className="text-xs font-black tracking-wider uppercase">{t.settings_title}</span>
              </div>
              <button 
                onClick={() => setIsSettingsModalOpen(false)} 
                className="text-white hover:text-slate-200 transition-colors"
                id="close-settings-modal-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-5 space-y-4 font-sans overflow-y-auto max-h-[75vh]">
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-primary mb-1">{t.theme_selector}</h4>
                <p className="text-[10px] text-slate-500 leading-normal">{t.theme_desc}</p>
              </div>

              {/* Theme tiles list */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  {
                    id: 'claro',
                    name: selectedLanguage === 'en' ? 'Naturaleza Viva 🌿☀️' : selectedLanguage === 'fr' ? 'Nature Vivante 🌿☀️' : 'Naturaleza Viva 🌿☀️',
                    desc: selectedLanguage === 'en' ? 'Warm forest and sunrise golden tones' : selectedLanguage === 'fr' ? 'Tons chauds de forêt et lever du soleil' : 'Bosque cálido y dorados amaneceres con plena vida',
                    previewBg: 'bg-[#faf7f2]',
                    previewPrimary: 'bg-[#156d44]',
                    previewSidebar: 'bg-[#153426]',
                    previewText: 'text-[#1c231f]'
                  },
                  {
                    id: 'lectura',
                    name: selectedLanguage === 'en' ? 'Sepia Paper' : selectedLanguage === 'fr' ? 'Sépia Papier' : 'Tinta Sepia 📜',
                    desc: selectedLanguage === 'en' ? 'Refined e-ink book feel' : selectedLanguage === 'fr' ? "Style livre d'e-encre" : 'E-papel para lectura fluida',
                    previewBg: 'bg-[#fcf8f2]',
                    previewPrimary: 'bg-[#8c5a3c]',
                    previewSidebar: 'bg-[#403020]',
                    previewText: 'text-[#4a3b2c]'
                  },
                  {
                    id: 'ocaso',
                    name: selectedLanguage === 'en' ? 'Sunset Filter' : selectedLanguage === 'fr' ? 'Filtre Crépuscule' : 'Filtre Ocaso 🌇',
                    desc: selectedLanguage === 'en' ? 'Blocking blue light' : selectedLanguage === 'fr' ? 'Bloque la lumière bleue' : 'Bloqueador de luz nocturna',
                    previewBg: 'bg-[#fdf5ed]',
                    previewPrimary: 'bg-[#c2410c]',
                    previewSidebar: 'bg-[#3b1704]',
                    previewText: 'text-[#5d2f11]'
                  },
                  {
                    id: 'bosque',
                    name: selectedLanguage === 'en' ? 'Sage Forest' : selectedLanguage === 'fr' ? 'Forêt de Sauge' : 'Verde Salvia 🌿',
                    desc: selectedLanguage === 'en' ? 'Restful green tones' : selectedLanguage === 'fr' ? 'Tons verts paisibles' : 'Verde bosque para descanso ocular',
                    previewBg: 'bg-[#f1f7f4]',
                    previewPrimary: 'bg-[#15803d]',
                    previewSidebar: 'bg-[#0a231c]',
                    previewText: 'text-[#142e23]'
                  },
                  {
                    id: 'siena',
                    name: selectedLanguage === 'en' ? 'Siena Terracotta' : selectedLanguage === 'fr' ? 'Terre de Sienne' : 'Siena Urbano 🌇🏜️',
                    desc: selectedLanguage === 'en' ? 'Urban clay and warm concrete' : selectedLanguage === 'fr' ? 'Argile et béton chaud' : 'Barro terracota y concreto cálido',
                    previewBg: 'bg-[#f6f2ec]',
                    previewPrimary: 'bg-[#a14a1a]',
                    previewSidebar: 'bg-[#2b1b10]',
                    previewText: 'text-[#3e2715]'
                  },
                  {
                    id: 'asfalto',
                    name: selectedLanguage === 'en' ? 'Rainier Asphalt' : selectedLanguage === 'fr' ? 'Gris Asphalte' : 'Asfalto Lluvia 🌧️🌿',
                    desc: selectedLanguage === 'en' ? 'Wet tarmac and moss reflections' : selectedLanguage === 'fr' ? 'Asphalte mouillé et mousse' : 'Hormigón mojado y musgo urbano',
                    previewBg: 'bg-[#ecf1f4]',
                    previewPrimary: 'bg-[#0d9488]',
                    previewSidebar: 'bg-[#18232c]',
                    previewText: 'text-[#1c2c36]'
                  }
                ].map(th => {
                  const isSelected = selectedTheme === th.id;
                  return (
                    <button
                      key={th.id}
                      onClick={() => setSelectedTheme(th.id as any)}
                      className={`p-3 rounded-xl border text-left flex flex-col gap-2 transition-all outline-none relative group ${
                        isSelected 
                          ? 'border-primary ring-2 ring-primary/20 bg-primary/[0.02]' 
                          : 'border-slate-200 hover:border-slate-300 hover:scale-[1.01]'
                      }`}
                    >
                      {/* Theme preview box resembling real layout */}
                      <div className={`w-full h-8 rounded border border-slate-200/50 flex overflow-hidden shrink-0 ${th.previewBg}`}>
                        <div className={`w-2.5 h-full ${th.previewSidebar}`} />
                        <div className="flex-1 p-1 flex flex-col justify-between">
                          <div className={`w-full h-1 rounded-sm ${th.previewPrimary}`} />
                          <div className="flex gap-1 justify-between">
                            <span className="text-[4px] font-black leading-none uppercase text-slate-400">Javier</span>
                            <div className="w-1.5 h-1 bg-[#d4af37] rounded-full shrink-0" />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-0.5">
                        <span className={`text-[10px] font-black uppercase tracking-tight block ${isSelected ? 'text-primary' : 'text-slate-700'}`}>
                          {th.name}
                        </span>
                        <span className="text-[8px] text-slate-400 leading-tight block">
                          {th.desc}
                        </span>
                      </div>

                      {isSelected && (
                        <div className="absolute top-1 right-1 w-3.5 h-3.5 bg-primary text-white rounded-full flex items-center justify-center shadow-lg">
                          <Check className="w-2 h-2 stroke-[4]" />
                        </div>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Eyesight protection real-time overlays sliders */}
              <div className="border-t border-slate-200/50 pt-4 space-y-3">
                <div className="bg-amber-50/50 border border-amber-200/40 p-2.5 rounded-xl text-[9px] text-[#8c5a3c] leading-snug flex items-start gap-1.5">
                  <span className="text-sm">👁️</span>
                  <div>
                    <p className="font-bold uppercase tracking-tight">Filtros Oculares Activos:</p>
                    <p>Desliza para atenuar brillo de la pantalla y filtrar luz azul simulada en tiempo real.</p>
                  </div>
                </div>

                {/* Blue Light Slider */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-bold text-slate-700 flex items-center gap-1">🧡 Filtro de Luz Azul (Cálido):</span>
                    <span className="font-mono text-primary font-black">{blueLightFilter}%</span>
                  </div>
                  <input 
                    type="range"
                    min="0"
                    max="60"
                    value={blueLightFilter}
                    onChange={(e) => setBlueLightFilter(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#ea580c]"
                  />
                </div>

                {/* Screen Dimm Filter slider */}
                <div className="space-y-1">
                  <div className="flex justify-between items-center text-[10px]">
                    <span className="font-bold text-slate-700 flex items-center gap-1">🕶️ Atenuación de Brillo (Noche):</span>
                    <span className="font-mono text-primary font-black">{brightnessFilter}%</span>
                  </div>
                  <input 
                    type="range"
                    min="0"
                    max="70"
                    value={brightnessFilter}
                    onChange={(e) => setBrightnessFilter(Number(e.target.value))}
                    className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-slate-800"
                  />
                </div>
              </div>

              {/* Visual Accessibility & Scale customizations */}
              <div className="border-t border-slate-200/50 pt-4 grid grid-cols-2 gap-3 pb-2">
                <div className="space-y-1">
                  <label className="block text-[9px] font-extrabold uppercase mt-0.5 text-slate-700">Tamaño Texto:</label>
                  <select
                    value={readingFontSize}
                    onChange={(e) => setReadingFontSize(e.target.value as any)}
                    className="w-full bg-white border border-slate-250 py-1 px-2 text-xs rounded-lg text-slate-700 outline-none"
                  >
                    <option value="pequena">Pequeño (Económico)</option>
                    <option value="normal">Normal (Estándar)</option>
                    <option value="grande">Grande (Lectura Clara)</option>
                    <option value="extra">Mayor (Súper Enfoque)</option>
                  </select>
                </div>
                
                <div className="space-y-1">
                  <label className="block text-[9px] font-extrabold uppercase mt-0.5 text-slate-700">Estilo de Bordes:</label>
                  <select
                    value={visualBorders}
                    onChange={(e) => setVisualBorders(e.target.value as any)}
                    className="w-full bg-white border border-slate-250 py-1 px-2 text-xs rounded-lg text-slate-700 outline-none"
                  >
                    <option value="recto">Recto / Solidez</option>
                    <option value="redondeado">Redondeado Original</option>
                    <option value="extra_redondeado">Extra Amigable 🥰</option>
                  </select>
                </div>
              </div>

              {/* Language Selection */}
              <div className="border-t border-slate-200/50 pt-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <Globe className="w-4 h-4 text-primary" />
                  <h4 className="text-xs font-black uppercase tracking-wider text-primary">{t.lang_selector}</h4>
                </div>
                <p className="text-[10px] text-slate-500 leading-normal mb-2">{t.lang_desc}</p>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { code: 'es', label: 'Español' },
                    { code: 'en', label: 'English' },
                    { code: 'fr', label: 'Français' }
                  ].map(lang => {
                    const active = selectedLanguage === lang.code;
                    return (
                      <button
                        key={lang.code}
                        onClick={() => setSelectedLanguage(lang.code as any)}
                        className={`py-1.5 px-2 rounded-xl border text-center text-[10px] font-black uppercase tracking-wider transition-all duration-150 ${
                          active
                            ? 'bg-primary text-white border-primary shadow-sm'
                            : 'border-slate-250 text-slate-600 hover:bg-slate-50'
                        }`}
                      >
                        {lang.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Clock Configuration */}
              <div className="border-t border-slate-200/50 pt-4">
                <div className="flex items-center gap-2 mb-1.5">
                  <Clock className="w-4 h-4 text-primary" />
                  <h4 className="text-xs font-black uppercase tracking-wider text-primary">{t.time_settings}</h4>
                </div>
                <p className="text-[10px] text-slate-500 leading-normal mb-2">{t.time_desc}</p>
                <div className="space-y-2">
                  {/* Format Toggle */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200/50">
                    <span className="text-[10px] font-bold text-slate-600">{use24HourFormat ? t.format_24h : t.format_12h}</span>
                    <div className="flex bg-slate-200 p-0.5 rounded-lg select-none">
                      <button
                        onClick={() => setUse24HourFormat(false)}
                        className={`px-2 py-1 rounded text-[8px] font-extrabold uppercase transition-all ${
                          !use24HourFormat ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        12H
                      </button>
                      <button
                        onClick={() => setUse24HourFormat(true)}
                        className={`px-2 py-1 rounded text-[8px] font-extrabold uppercase transition-all ${
                          use24HourFormat ? 'bg-white text-primary shadow-sm' : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        24H
                      </button>
                    </div>
                  </div>

                  {/* Seconds Toggle */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200/50">
                    <span className="text-[10px] font-bold text-slate-600">{showSeconds ? t.show_seconds : t.hide_seconds}</span>
                    <button
                      onClick={() => setShowSeconds(!showSeconds)}
                      className={`px-2.5 py-1 rounded-lg text-[8px] font-black uppercase border transition-all ${
                        showSeconds
                          ? 'bg-emerald-100 border-emerald-300 text-emerald-800'
                          : 'bg-slate-200 border-slate-300 text-slate-600'
                      }`}
                    >
                      {showSeconds ? 'ON' : 'OFF'}
                    </button>
                  </div>

                  {/* Audio Feedback Toggle */}
                  <div className="flex items-center justify-between p-2 rounded-lg bg-slate-50 border border-slate-200/50">
                    <span className="text-[10px] font-bold text-slate-600">🔔 Retroalimentación de Sonidos:</span>
                    <button
                      onClick={() => setAudioFeedback(!audioFeedback)}
                      className={`px-2.5 py-1 rounded-lg text-[8px] font-black uppercase border transition-all ${
                        audioFeedback
                          ? 'bg-primary/20 border-primary/30 text-emerald-800 font-bold'
                          : 'bg-slate-200 border-slate-300 text-slate-600'
                      }`}
                    >
                      {audioFeedback ? 'ACTIVADO' : 'MUTADO'}
                    </button>
                  </div>

                  {/* Cloudflare Sync Metadata Status */}
                  <div className="p-2.5 rounded-lg bg-indigo-50/50 border border-indigo-100 flex flex-col gap-1 text-[9px] mt-2">
                    <div className="flex items-center justify-between text-[#315872] font-black uppercase">
                      <span className="flex items-center gap-1">☁️ Sincronización de Red</span>
                      <span className="text-[7.5px] font-mono text-emerald-700 bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-200">Sincronizado</span>
                    </div>
                    <div className="text-slate-500 font-medium leading-relaxed">
                      El sistema coordina la hora oficial con <strong className="text-slate-700">time.cloudflare.com</strong>. Esto mantiene tus récords y racha diaria regulados con la hora de la red central.
                      <div className="mt-1 flex flex-col gap-0.5 font-mono text-[8px] text-indigo-900 bg-white/70 p-1.5 rounded border border-indigo-100/50">
                        <span>• Fuente: {timeSyncSource === 'Cloudflare' ? 'Servidor Cloudflare (Línea)' : 'Reloj Local (Prueba)'}</span>
                        <span>• Latencia/Offset: {timeOffset >= 0 ? `+${timeOffset}` : timeOffset} ms</span>
                        <span>• Fecha Sincronizada: {getSyncedFormattedDate()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Helpful message */}
              <div className="bg-slate-100/50 border border-slate-200/50 rounded-lg p-2.5 text-[9px] text-slate-400 leading-snug">
                {t.session_info}
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 bg-slate-50 border-t border-slate-100 flex justify-end">
              <button 
                onClick={() => setIsSettingsModalOpen(false)}
                className="bg-primary hover:bg-primary-hover text-white text-[10px] font-extrabold uppercase tracking-wider px-5 py-2 rounded-lg transition-colors"
              >
                {t.save_settings}
              </button>
            </div>
          </div>
        </div>
      )}

        </div>
      </div>
    </div>
  );
}

// Inline Helper subcomponent for easy recycling representation
function TrashIcon({ className = "w-4 h-4" }) {
  return (
    <svg 
      className={className} 
      xmlns="http://www.w3.org/2000/svg" 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2.5" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <path d="M3 6h18m-2 0v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6m3 0V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2"></path>
    </svg>
  );
}
