import type { Novel } from './parseNovel';
import { paginateChapter } from './pagination';

export interface BookProgress {
  chapterIndex: number;
  pageIndex: number;
}

const STORAGE_KEY = 'github-reader-progress';

function loadAll(): Record<string, BookProgress> {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const data = JSON.parse(raw) as Record<string, BookProgress>;
    return typeof data === 'object' && data !== null ? data : {};
  } catch {
    return {};
  }
}

export function getBookProgress(title: string): BookProgress | null {
  const progress = loadAll()[title];
  if (
    progress &&
    typeof progress.chapterIndex === 'number' &&
    typeof progress.pageIndex === 'number'
  ) {
    return progress;
  }
  return null;
}

export function saveBookProgress(
  title: string,
  chapterIndex: number,
  pageIndex: number,
): void {
  try {
    const all = loadAll();
    all[title] = { chapterIndex, pageIndex };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {
    // localStorage 不可用时静默忽略
  }
}

export function resolveProgress(
  novel: Novel,
  progress: BookProgress | null,
): BookProgress {
  if (!progress || novel.chapters.length === 0) {
    return { chapterIndex: 0, pageIndex: 0 };
  }

  const chapterIndex = Math.min(
    Math.max(0, progress.chapterIndex),
    novel.chapters.length - 1,
  );
  const pages = paginateChapter(novel.chapters[chapterIndex].content);
  const pageIndex = Math.min(
    Math.max(0, progress.pageIndex),
    Math.max(0, pages.length - 1),
  );

  return { chapterIndex, pageIndex };
}
