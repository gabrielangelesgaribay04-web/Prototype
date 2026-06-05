import { DayChallenges } from './types';

export const researchGroundedChallenges: DayChallenges[] = [
  {
    dayName: 'Lunes',
    theme: 'Intención de Implementación y Establecimiento de Metas',
    psychologicalTheme: 'Teoría de Metas de Edwin Locke y Planificación Si/Entonces de Peter Gollwitzer',
    weeklyChallenge: {
      id: 'week-lunes',
      title: 'PLAN SEMANAL ASERTIVO',
      description: 'Define un plan detallado para todas tus materias e identifica el obstáculo número uno que podrías tener esta semana de exámenes.',
      points: 50,
      progress: '0/1',
      completed: false,
      icon: 'calendar_month',
      type: 'educational'
    },
    dailyChallenges: [
      {
        id: 'daily-lunes-1',
        title: 'Plan del "Si ocurriese, entonces haré"',
        description: 'Escribe una frase: "Si me distraigo con mi teléfono durante el estudio, entonces lo apagaré y lo pondré en otra habitación".',
        completed: false,
        points: 10,
        category: 'Hábitos',
        psychologicalBasis: 'Intenciones de Implementación de Peter Gollwitzer'
      },
      {
        id: 'daily-lunes-2',
        title: 'La regla de los cinco minutos',
        description: 'Elige la tarea académica que más pereza te dé e iníciala durante exactamente 5 minutos sin obligarte a terminarla hoy.',
        completed: false,
        points: 10,
        category: 'Productividad',
        psychologicalBasis: 'Efecto Zeigarnik y disipación de la fricción inicial'
      },
      {
        id: 'daily-lunes-3',
        title: 'Bloque de Enfoque Corto',
        description: 'Establece un periodo ininterrumpido de 20 minutos de estudio o lectura activa y elimina pestañas irrelevantes.',
        completed: false,
        points: 10,
        category: 'Enfoque',
        psychologicalBasis: 'Teoría de la Carga Cognitiva de Sweller'
      },
      {
        id: 'daily-lunes-4',
        title: 'Visualización Guía de Éxito',
        description: 'Dedica 2 minutos por la mañana a cerrar los ojos y visualizarte completando tu tarea del día con calma y orden.',
        completed: false,
        points: 10,
        category: 'Mentalidad',
        psychologicalBasis: 'Condicionamiento Encubierto y Psicología del Tráfico Mental'
      },
      {
        id: 'daily-lunes-5',
        title: 'La Prioridad Única de Eisenhower',
        description: 'Escribe tus metas del día, identifica el elemento más importante (No Urgente pero Vital) y realízalo primero.',
        completed: false,
        points: 10,
        category: 'Priorización',
        psychologicalBasis: 'Matriz de Gestión del Tiempo de Stephen Covey y Dwight Eisenhower'
      }
    ]
  },
  {
    dayName: 'Martes',
    theme: 'Enfoque Profundo y Monotarea Sostenible',
    psychologicalTheme: 'Eliminación del Residuo de Atención por Cal Newport y Teoría del Flow de Mihaly Csikszentmihalyi',
    weeklyChallenge: {
      id: 'week-martes',
      title: 'MARTES DE ENFOQUE ABSOLUTO',
      description: 'Completa 3 sesiones de estudio profundo de 25 minutos sin mirar el teléfono ni abrir pestañas de entretenimiento.',
      points: 50,
      progress: '0/1',
      completed: false,
      icon: 'track_changes',
      type: 'mindfulness'
    },
    dailyChallenges: [
      {
        id: 'daily-martes-1',
        title: 'Cero Residuo de Atención',
        description: 'Evita saltar de una red social a la tarea de clase por el día de hoy; mantente en una sola tarea académica activa.',
        completed: false,
        points: 10,
        category: 'Enfoque',
        psychologicalBasis: 'Residuo de Atención de Leroy'
      },
      {
        id: 'daily-martes-2',
        title: 'Silencio de Notificaciones',
        description: 'Pon tu móvil en modo "No molestar" o apágalo durante las siguientes 2 horas de estudio asertivo.',
        completed: false,
        points: 10,
        category: 'Hábitos',
        psychologicalBasis: 'Control Pragmático del Entorno de Condicionamiento Estímulo-Respuesta'
      },
      {
        id: 'daily-martes-3',
        title: 'Espacio de Trabajo Zen',
        description: 'Limpia tu escritorio de todos los objetos irrelevantes. Menos desorden físico equivale a menor tensión de procesamiento cognitivo.',
        completed: false,
        points: 10,
        category: 'Espacio',
        psychologicalBasis: 'Teoría de la Carga de Trabajo de Sweller y Limpieza Ambiental'
      },
      {
        id: 'daily-martes-4',
        title: 'La Pausa Técnica del Enfoque',
        description: 'Prueba un ciclo de 25 minutos seguidos por un descanso activo de 5 minutos libre de pantallas.',
        completed: false,
        points: 10,
        category: 'Productividad',
        psychologicalBasis: 'Técnica de Intervalización Mental de Francesco Cirillo'
      },
      {
        id: 'daily-martes-5',
        title: 'Música de Ondas de Concentración',
        description: 'Usa pistas instrumentales o sonidos binaurales para estudiar durante 30 minutos hoy.',
        completed: false,
        points: 10,
        category: 'Enfoque',
        psychologicalBasis: 'Resonancia del Áreas Auditivas de Enfoque Temprano'
      }
    ]
  },
  {
    dayName: 'Miércoles',
    theme: 'Flexibilidad Mental y Alivio Cognitivo del Estrés',
    psychologicalTheme: 'Terapia Cognitivo Conductual (TCC) de Aaron Beck y Regulación del Sistema Nervioso Autónomo',
    weeklyChallenge: {
      id: 'week-miercoles',
      title: 'MIÉRCOLES DE RESPUESTAS ASERTIVAS',
      description: 'Identifica una distorsión cognitiva de preocupación académica y redáctala de una forma realista y asertiva.',
      points: 50,
      progress: '0/1',
      completed: false,
      icon: 'self_improvement',
      type: 'mindfulness'
    },
    dailyChallenges: [
      {
        id: 'daily-miercoles-1',
        title: 'Reestructuración del Autosabotaje',
        description: 'Escribe una creencia limitante tipo "Voy a desaprobar todo" y reescríbela racionalmente: "Si estudio adecuadamente, tendré la oportunidad de responder bien".',
        completed: false,
        points: 10,
        category: 'Mentalidad',
        psychologicalBasis: 'Terapia Racional Emotiva Conductual de Albert Ellis'
      },
      {
        id: 'daily-miercoles-2',
        title: 'Respiración de Resonancia 4-7-8',
        description: 'Realiza 3 repeticiones completas: inhala en 4 s, retén el aire en 7 s y exhala lentamente en 8 s.',
        completed: false,
        points: 10,
        category: 'Bienestar',
        psychologicalBasis: 'Estimulación del Nervio Vago y Regulación Parasimpática'
      },
      {
        id: 'daily-miercoles-3',
        title: 'El Volcado de Cerebro',
        description: 'Escribe en una hoja todas tus tareas y miedos actuales y luego ordénalos en una lista simple para quitarlos de tu memoria de trabajo.',
        completed: false,
        points: 10,
        category: 'Mentalidad',
        psychologicalBasis: 'Teoría de Descarga Cognitiva y Externalización del Estrés'
      },
      {
        id: 'daily-miercoles-4',
        title: 'Toma de Distancia Psicológica',
        description: 'Reflexiona sobre tu problema académico actual como si le estuviese pasando a tu mejor amigo. ¿Qué consejo empático le darías?',
        completed: false,
        points: 10,
        category: 'Bienestar',
        psychologicalBasis: 'Teoría del Auto-Distanciamiento de Ethan Kross'
      },
      {
        id: 'daily-miercoles-5',
        title: 'Pausa de Estiramiento Fisiológico',
        description: 'Levántate cada hora durante las clases o el estudio y estira suavemente tus hombros y espalda por 3 minutos.',
        completed: false,
        points: 10,
        category: 'Físico',
        psychologicalBasis: 'Relajación Muscular Somática'
      }
    ]
  },
  {
    dayName: 'Jueves',
    theme: 'Conexión Intelectual y Red de Soporte Colectivo',
    psychologicalTheme: 'Teoría de la Identidad Social, Cohesión de Grupo y Apoyo Percibido de Cohen & Wills',
    weeklyChallenge: {
      id: 'week-jueves',
      title: 'EMBAJADOR ESTUDIANTIL DEL BIENESTAR',
      description: 'Comparte un método de estudio útil o tip de organización con tus compañeros en el Foro Comunitario.',
      points: 50,
      progress: '0/1',
      completed: false,
      icon: 'diversity_3',
      type: 'educational'
    },
    dailyChallenges: [
      {
        id: 'daily-jueves-1',
        title: 'Gratitud Escrita de Jueves',
        description: 'Escribe un mensaje de agradecimiento honesto a un compañero o maestro por un detalle o apoyo reciente.',
        completed: false,
        points: 10,
        category: 'Social',
        psychologicalBasis: 'Psicología Positiva y Efecto del Agradecimiento Sincero'
      },
      {
        id: 'daily-jueves-2',
        title: 'Comentario de Soporte Activo',
        description: 'Lee el Foro de bienestar y deja una respuesta comprensiva y empática a alguna duda o post de un estudiante.',
        completed: false,
        points: 10,
        category: 'Comunidad',
        psychologicalBasis: 'Teoría de la Validación Social y Altruismo Recíproco'
      },
      {
        id: 'daily-jueves-3',
        title: 'Escucha Empática de 3 Minutos',
        description: 'Habla con un amigo en tu entorno, pregúntale cómo se siente con la semana de exámenes y escúchalo sin dar consejos directos a menos que te los pida.',
        completed: false,
        points: 10,
        category: 'Social',
        psychologicalBasis: 'Teoría de la Terapia Centrada en el Cliente de Carl Rogers'
      },
      {
        id: 'daily-jueves-4',
        title: 'Ayuda Académica Desinteresada',
        description: 'Explica un concepto difícil o comparte un truco mnemotécnico con un compañero que lo necesite.',
        completed: false,
        points: 10,
        category: 'Comunidad',
        psychologicalBasis: 'Teoría de la Zona de Desarrollo Próximo de Vygotsky y tutoría entre iguales'
      },
      {
        id: 'daily-jueves-5',
        title: 'Jornada Cero Quejas Constructora',
        description: 'Pasa todo el día evitando criticar o quejarte destructivamente. En su lugar, sugiere soluciones prácticas y realistas.',
        completed: false,
        points: 10,
        category: 'Mentalidad',
        psychologicalBasis: 'Estilo de Atribución Optimista y Psicología Sistémica'
      }
    ]
  },
  {
    dayName: 'Viernes',
    theme: 'Psicología Positiva y Reconocimiento del Logro',
    psychologicalTheme: 'Teoría del Capital Psicológico (PsyCap) y Modelo PERMA de Martin Seligman',
    weeklyChallenge: {
      id: 'week-viernes',
      title: 'BALANCE SEMANAL DE TRIUNFOS',
      description: 'Realiza el cierre semanal: describe por escrito cuáles fueron tus tres mayores victorias o avances académicos.',
      points: 50,
      progress: '0/1',
      completed: false,
      icon: 'emoji_events',
      type: 'educational'
    },
    dailyChallenges: [
      {
        id: 'daily-viernes-1',
        title: 'Diario de los Tres Éxitos',
        description: 'Apunta tres acciones realizadas en la semana que te hagan sentir orgulloso, por pequeñas que las veas.',
        completed: false,
        points: 10,
        category: 'Mentalidad',
        psychologicalBasis: 'Técnica de Gratitud "Three Good Things" de Martin Seligman'
      },
      {
        id: 'daily-viernes-2',
        title: 'Autocompasión Escrita',
        description: 'Escríbete una frase de aceptación incondicional reconociendo tu esfuerzo y que las calificaciones no miden tu valor como persona.',
        completed: false,
        points: 10,
        category: 'Bienestar',
        psychologicalBasis: 'Teoría del Autocuidado y Autocompasión de Kristin Neff'
      },
      {
        id: 'daily-viernes-3',
        title: 'El Cierre de las Diez Pestañas',
        description: 'Al final del día, cierra todas tus pestañas académicas abiertas para avisarle a tu mente que es momento de transitar hacia el descanso.',
        completed: false,
        points: 10,
        category: 'Hábitos',
        psychologicalBasis: 'Teoría de Transiciones Cognitivas y Delimitación de Roles'
      },
      {
        id: 'daily-viernes-4',
        title: 'Activación Química de Felicidad',
        description: 'Párate frente al espejo y sostén una sonrisa sincera o ríe durante 15 segundos para engañar sanamente a tu amígdala cerebral.',
        completed: false,
        points: 10,
        category: 'Bienestar',
        psychologicalBasis: 'Hipótesis del Feedback Facial de Charles Darwin y Paul Ekman'
      },
      {
        id: 'daily-viernes-5',
        title: 'El Pequeño Premio Auténtico',
        description: 'Dispón de 30 minutos del día para realizar tu pasatiempo preferido puramente por disfrute personal y sin culpas.',
        completed: false,
        points: 10,
        category: 'Hábitos',
        psychologicalBasis: 'Uso del Refuerzo Positivo Extrínseco de B.F. Skinner'
      }
    ]
  },
  {
    dayName: 'Sábado',
    theme: 'Equilibrio Somático y Medicina del Estilo de Vida',
    psychologicalTheme: 'Condicionamiento Fisiológico General y Teoría de Restauración de la Atención (ART) de Kaplan',
    weeklyChallenge: {
      id: 'week-sabado',
      title: 'SÁBADO DE RECONEXIÓN FÍSICA',
      description: 'Limpia tu mente pasando un total de 60 minutos al aire libre o en movimiento recreativo activo.',
      points: 50,
      progress: '0/1',
      completed: false,
      icon: 'nature_people',
      type: 'fitness'
    },
    dailyChallenges: [
      {
        id: 'daily-sabado-1',
        title: 'Nutrir tu Cuerpo',
        description: 'Bebe al menos 2 litros de agua pura a lo largo de este sábado y registra tu hidratación asertiva.',
        completed: false,
        points: 10,
        category: 'Salud',
        psychologicalBasis: 'Psicofisiología del Funcionamiento Cognitivo Relacionado con Hidratación'
      },
      {
        id: 'daily-sabado-2',
        title: 'Cardio Regenerador',
        description: 'Realiza 20 minutos de caminata ágil, estiramientos de yoga o gimnasia ligera en casa para bombear oxígeno.',
        completed: false,
        points: 10,
        category: 'Salud',
        psychologicalBasis: 'Libertad de Oxígeno Cerebral en Ejercicio de Intensidad Neutra'
      },
      {
        id: 'daily-sabado-3',
        title: 'Desintoxicación de Pantallas',
        description: 'Limita tu ocio digital de hoy pasando al menos una comida sin usar el móvil u ordenadores de diversión.',
        completed: false,
        points: 10,
        category: 'Bienestar',
        psychologicalBasis: 'Fatiga del Sensorio Visual de Pantallas de Luz Azul'
      },
      {
        id: 'daily-sabado-4',
        title: 'Observación Activa Natural',
        description: 'Pasa 10 minutos completos al aire libre, mirando las nubes, plantas o árboles sin audífonos.',
        completed: false,
        points: 10,
        category: 'Higiene',
        psychologicalBasis: 'Teoría de la Restauración de la Atención de Rachel y Stephen Kaplan'
      },
      {
        id: 'daily-sabado-5',
        title: 'Estudio de la Postura Ergonómica',
        description: 'Alinea tu zona espinal: ajusta la altura de tu silla, espalda recta y pies apoyados en el suelo durante tus actividades.',
        completed: false,
        points: 10,
        category: 'Bienestar',
        psychologicalBasis: 'Ergonomía Neuromuscular Propioceptiva'
      }
    ]
  },
  {
    dayName: 'Domingo',
    theme: 'Desconexión Neuro-Sensorial y Preparación de Autocuidado',
    psychologicalTheme: 'Regulación del Sueño Circadiano de Matthew Walker y Teoría de Fatiga de Decisión de Roy Baumeister',
    weeklyChallenge: {
      id: 'week-domingo',
      title: 'DOMINGO DE SUEÑO RESTAURADOR',
      description: 'Duerme al menos 8 horas seguidas y apaga el teléfono inteligente una hora antes de irte a la cama.',
      points: 50,
      progress: '0/1',
      completed: false,
      icon: 'bedtime',
      type: 'mindfulness'
    },
    dailyChallenges: [
      {
        id: 'daily-domingo-1',
        title: 'Apagado Tecnológico Anticipado',
        description: 'Pon tu dispositivo móvil apagado o en otra sala al menos 60 minutos antes de disponerte a dormir.',
        completed: false,
        points: 10,
        category: 'Higiene',
        psychologicalBasis: 'Señales de Melatonina Natural y Ritmos de Luz Azul'
      },
      {
        id: 'daily-domingo-2',
        title: 'Preparación Mental de Entorno',
        description: 'Mantén tu habitación fresca, silenciosa y en total oscuridad para maximizar tus ondas delta de descanso.',
        completed: false,
        points: 10,
        category: 'Salud',
        psychologicalBasis: 'Neurobiología de la Arquitectura del Sueño Profundo'
      },
      {
        id: 'daily-domingo-3',
        title: 'Evitación de la Fatiga de Decisión',
        description: 'Prepara tu outfit, bolso de estudio y alimentos para el lunes. Reduce las decisiones difíciles de tu mañana.',
        completed: false,
        points: 10,
        category: 'Organización',
        psychologicalBasis: 'Agotamiento del Ego y Fatiga Demorada de Decisiones por Baumeister'
      },
      {
        id: 'daily-domingo-4',
        title: 'Lectura no Académica Relajante',
        description: 'Lee al menos 5 páginas de una novela de ficción o poesía antes de dormir para relajar la memoria activa.',
        completed: false,
        points: 10,
        category: 'Fantasía',
        psychologicalBasis: 'Reducción Biblioterapéutica de la Ansiedad'
      },
      {
        id: 'daily-domingo-5',
        title: 'Valores Intrinsecos de Domingo',
        description: 'Escribe 3 de tus virtudes o talentos que no tengan nada que ver con logros, notas o rendimiento escolar.',
        completed: false,
        points: 10,
        category: 'Mentalidad',
        psychologicalBasis: 'Teoría de la Auto-Afirmación de Claude Steele'
      }
    ]
  }
];
