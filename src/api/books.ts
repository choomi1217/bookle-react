import { apiClient } from './client';
import type { Book, BookContent } from './types';

export async function listBooks(): Promise<Book[]> {
  const { data } = await apiClient.get<Book[]>('/books');
  return data;
}

export async function getBook(id: number): Promise<Book> {
  const { data } = await apiClient.get<Book>(`/books/${id}`);
  return data;
}

export async function getBookContent(id: number): Promise<BookContent> {
  const { data } = await apiClient.get<BookContent>(`/books/${id}/content`);
  return data;
}
