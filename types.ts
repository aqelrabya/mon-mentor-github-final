
export interface Lesson {
  id: string;
  title: string;
  description: string;
  content: string;
  icon: string;
  commands?: string[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}

export enum Difficulty {
  BEGINNER = 'Débutant',
  INTERMEDIATE = 'Intermédiaire',
  ADVANCED = 'Expert'
}
