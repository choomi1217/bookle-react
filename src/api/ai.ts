import { apiClient } from './client';
import type { AiSentenceResult, AiWordResult } from './types';

export async function generateWordMeaning(word: string): Promise<AiWordResult> {
  const { data } = await apiClient.post<AiWordResult>('/ai/word', { word });
  return data;
}

export async function generateSentenceTranslation(sentence: string): Promise<AiSentenceResult> {
  const { data } = await apiClient.post<AiSentenceResult>('/ai/sentence', { sentence });
  return data;
}
