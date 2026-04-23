import { useQuery } from '@tanstack/react-query';

import { getBook, getBookContent, listBooks } from '../api/books';

export const booksKeys = {
  all: ['books'] as const,
  detail: (id: number) => ['books', id] as const,
  content: (id: number) => ['books', id, 'content'] as const,
};

export function useBooks() {
  return useQuery({ queryKey: booksKeys.all, queryFn: listBooks });
}

export function useBook(id: number) {
  return useQuery({ queryKey: booksKeys.detail(id), queryFn: () => getBook(id) });
}

export function useBookContent(id: number) {
  return useQuery({
    queryKey: booksKeys.content(id),
    queryFn: () => getBookContent(id),
    staleTime: Infinity, // 책 원문은 변하지 않음
  });
}
