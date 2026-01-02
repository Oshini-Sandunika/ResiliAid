export type Language = 'EN' | 'ES' | 'FR' | 'HI' | 'AR' | 'IT' | 'JP';

export interface Message {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: Date;
  isThinking?: boolean;
  sentiment?: 'positive' | 'neutral' | 'negative' | 'crisis';
}

export interface Counselor {
  id: string;
  name: string;
  title: string;
  specialty: string[];
  image: string;
  available: boolean;
  languages: Language[];
  location: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  type: 'video' | 'article' | 'audio' | 'pdf';
  category: 'anxiety' | 'trauma' | 'recovery' | 'kids';
  duration?: string;
  offlineAvailable?: boolean;
}

export interface EmergencyContact {
  name: string;
  number: string;
  description: string;
  icon: string;
}

export interface CommunityRoom {
  id: string;
  name: string;
  topic: string;
  activeUsers: number;
  region: string;
}

export interface DailyCheckIn {
  mood: 'happy' | 'neutral' | 'sad' | 'stressed' | 'panic';
  note?: string;
  timestamp: Date;
}