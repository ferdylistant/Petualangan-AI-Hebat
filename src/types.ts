export type ActiveTab = 'home' | 'city' | 'chat' | 'story' | 'studio' | 'quiz';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'robi';
  text: string;
  timestamp: string;
}

export interface Hotspot {
  id: string;
  name: string;
  icon: string;
  x: number; // percentage
  y: number; // percentage
  shortDesc: string;
  fullTitle: string;
  aiExplanation: string;
  funFact: string;
  quiz: {
    question: string;
    options: string[];
    correctIndex: number;
  };
}

export interface StoryState {
  heroName: string;
  gadget: string;
  location: string;
  missionGoal: string;
}

export interface GeneratedStory {
  title: string;
  story: string[];
  aiLesson: string;
  badgeEarned: string;
}

export interface CustomRobot {
  name: string;
  headStyle: 'round' | 'square' | 'visor';
  eyeColor: string; // hex
  bodyColor: string; // hex
  accessory: 'gears' | 'jetpack' | 'wheels' | 'wings';
  ability: string;
}

export interface Badge {
  id: string;
  title: string;
  icon: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}
