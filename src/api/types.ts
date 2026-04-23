export type WordStatus = 'NEW' | 'LEARNING' | 'DONE';

export interface Book {
  id: number;
  title: string;
  author: string | null;
  createdAt: string;
}

export interface BookContent {
  id: number;
  title: string;
  sentences: string[];
}

export interface Word {
  id: number;
  word: string;
  meaning: string;
  example: string | null;
  status: WordStatus;
  bookId: number | null;
  createdAt: string;
}

export interface WordCreateInput {
  word: string;
  meaning: string;
  example?: string | null;
  bookId?: number | null;
}

export interface AiWordResult {
  meaning: string;
  example: string;
}

export interface AiSentenceResult {
  translation: string;
}
