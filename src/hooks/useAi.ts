import { useMutation } from '@tanstack/react-query';

import { generateSentenceTranslation, generateWordMeaning } from '../api/ai';

export function useGenerateWord() {
  return useMutation({
    mutationFn: (word: string) => generateWordMeaning(word),
  });
}

export function useGenerateSentence() {
  return useMutation({
    mutationFn: (sentence: string) => generateSentenceTranslation(sentence),
  });
}
