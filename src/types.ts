/**
 * Types for Portal Bienestar
 */

export interface UserProfile {
  name: string;
  fullName: string;
  avatar: string;
  grade: string;
  weight: number; // in kg
  height: number; // in meters
  birthplace: string;
  birthdate: string;
  nextAppointment: string;
  habitProgress: number; // percentage (e.g., 60)
  pendingTasks: number;
  activeChallenges: number;
  trophiesCount: number;
  streakDays: number;
  points: number;
  rachaProtegidaCount: number;
}

export interface ForumPost {
  id: string;
  title: string;
  author: string;
  avatar: string;
  grade: string;
  timeAgo: string;
  body: string;
  isRegulatorApproved: boolean;
  likes: number;
  hasLiked?: boolean;
  replies: ForumComment[];
}

export interface ForumComment {
  id: string;
  author: string;
  avatar: string;
  body: string;
  timeAgo: string;
}

export interface WeeklyChallenge {
  id: string;
  title: string;
  description: string;
  points: number;
  progress: string;
  completed: boolean;
  icon: string;
  badge?: string;
  type: 'educational' | 'mindfulness' | 'fitness';
}

export interface Trophy {
  id: string;
  title: string;
  subtitle: string;
  type: 'gold' | 'silver' | 'bronze';
  icon: string;
  earnedAt: string;
}

export interface Habit {
  id: string;
  name: string;
  weekStatus: boolean[]; // 7 elements mapping to index: 0=Lunes, 1=Martes, etc.
  category: string;
}

export interface Counselor {
  id: string;
  name: string;
  role: string;
  avatar: string;
  specialty: string;
  isAvailableNow: boolean;
  hours: string;
  rating?: number;
  isPeer?: boolean;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
  isUser: boolean;
}

export interface TaskItem {
  id: string;
  title: string;
  type: string; // "Tarea" | "Ensayo" | "Reunión" | "Estudio"
  day: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo';
  time?: string;
  recurrence?: 'none' | 'daily' | 'weekly' | 'monthly';
  completed?: boolean;
}

export interface CommunityNews {
  id: string;
  title: string;
  description: string;
  category: string;
  icon: string;
}

export interface ImportantAlert {
  id: string;
  title: string;
  date: string;
}

export interface DailyChallenge {
  id: string;
  title: string;
  description: string;
  completed: boolean;
  points: number;
  category: string;
  psychologicalBasis: string;
}

export interface DayChallenges {
  dayName: 'Lunes' | 'Martes' | 'Miércoles' | 'Jueves' | 'Viernes' | 'Sábado' | 'Domingo';
  theme: string;
  psychologicalTheme: string;
  weeklyChallenge: WeeklyChallenge;
  dailyChallenges: DailyChallenge[];
}
