import { apiClient } from './client';
import type { Word, WordCreateInput, WordStatus } from './types';

export async function listWords(params?: {
  bookId?: number;
  status?: WordStatus;
}): Promise<Word[]> {
  const { data } = await apiClient.get<Word[]>('/words', { params });
  return data;
}

export async function createWord(input: WordCreateInput): Promise<Word> {
  const { data } = await apiClient.post<Word>('/words', input);
  return data;
}

export async function updateWordStatus(id: number, status: WordStatus): Promise<Word> {
  const { data } = await apiClient.patch<Word>(`/words/${id}/status`, { status });
  return data;
}

export async function deleteWord(id: number): Promise<void> {
  await apiClient.delete(`/words/${id}`);
}
