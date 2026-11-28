export interface MCQQuestion {
  id: string;
  chapterId: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
  tag?: string;
}

export interface TrueFalseQuestion {
  id: string;
  chapterId: number;
  statement: string;
  isTrue: boolean;
  explanation: string;
  tag?: string;
}

export interface ChapterData {
  id: number;
  numberLabel: string;
  title: string;
  subtitle: string;
  iconName: string;
  summary: string;
  keyTopics: string[];
  mcqs: MCQQuestion[];
  trueFalse: TrueFalseQuestion[];
}

export interface EssayQuestion {
  id: string;
  number: number;
  chapterId: number;
  formatType: 'scenario' | 'discuss'; // س1 تطبيقي/حالة عملية أو س2 ناقش بـ 5 أسطر
  examLabel: string; // e.g. "نمط س1 (حالة تطبيقية - 25 درجة)" أو "نمط س2 (ناقش بإجابة مركزة - 5 أسطر)"
  question: string;
  subPoints?: string[];
  modelAnswer: string[];
  legalBasis?: string;
}

export interface DefinitionItem {
  id: string;
  chapterId: number;
  term: string;
  englishTerm?: string;
  definition: string;
  examQuestion: string;
  sourceRef: string;
  category: 'مفهوم قانوني' | 'مبدأ حاكم' | 'مفهوم تقني وإداري' | 'مقارنة وجوهر';
}

export interface LawItem {
  id: string;
  chapterId: number;
  lawName: string;
  lawNumber: string;
  article: string;
  jurisdiction: 'عراقي' | 'دولي / مقارن';
  summary: string;
  keyProvision: string;
  examQuestion: string;
  examAnswer: string;
}
