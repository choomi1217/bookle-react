import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import { createWord, deleteWord, listWords, updateWordStatus } from '../api/words';
import type { WordCreateInput, WordStatus } from '../api/types';

export const wordsKeys = {
  all: ['words'] as const,
  list: (params: { bookId?: number; status?: WordStatus }) => ['words', 'list', params] as const,
};

export function useWords(params: { bookId?: number; status?: WordStatus } = {}) {
  return useQuery({
    queryKey: wordsKeys.list(params),
    queryFn: () => listWords(params),
  });
}

export function useCreateWord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: WordCreateInput) => createWord(input),
    onSuccess: () => qc.invalidateQueries({ queryKey: wordsKeys.all }),
  });
}

export function useUpdateWordStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: WordStatus }) =>
      updateWordStatus(id, status),
    onSuccess: () => qc.invalidateQueries({ queryKey: wordsKeys.all }),
  });
}

export function useDeleteWord() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => deleteWord(id),
    onSuccess: () => qc.invalidateQueries({ queryKey: wordsKeys.all }),
  });
}
