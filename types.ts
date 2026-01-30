
export interface User {
  email: string;
  name: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  content: string;
  quiz: QuizQuestion[];
  isLocked: boolean;
  duration: string;
  category: string;
  icon: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}
