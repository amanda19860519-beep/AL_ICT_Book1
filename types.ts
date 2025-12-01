export interface FlashcardData {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export enum AppMode {
  HOME = 'HOME',
  STUDY = 'STUDY',
  QUIZ = 'QUIZ',
}

export interface QuizState {
  currentQuestionIndex: number;
  score: number;
  showResult: boolean;
  selectedAnswer: string | null;
  questions: QuizQuestion[];
}

export interface QuizQuestion extends FlashcardData {
  options: string[];
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}