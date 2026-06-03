export interface Chapter {
  title: string;
  content: string;
  index: number;
}

export interface Novel {
  title: string;
  chapters: Chapter[];
}

const CHAPTER_PATTERNS = [
  /^第[零一二三四五六七八九十百千万\d]+章[\s:：\-—]*.*$/,
  /^第[零一二三四五六七八九十百千万\d]+节[\s:：\-—]*.*$/,
  /^Chapter\s+\d+[\s:：\-—]*.*$/i,
  /^CHAPTER\s+\d+[\s:：\-—]*.*$/,
  /^卷[零一二三四五六七八九十百千万\d]+[\s:：\-—]*.*$/,
  /^\d+[\.、\s]+.*$/,
];

function isChapterTitle(line: string): boolean {
  const trimmed = line.trim();
  if (!trimmed || trimmed.length > 60) return false;
  return CHAPTER_PATTERNS.some((p) => p.test(trimmed));
}

function extractNovelTitle(text: string): string {
  const firstLine = text.split('\n').find((l) => l.trim());
  if (firstLine && firstLine.trim().length <= 30 && !isChapterTitle(firstLine.trim())) {
    return firstLine.trim();
  }
  return 'Untitled Document';
}

export function parseNovel(text: string): Novel {
  const lines = text.replace(/\r\n/g, '\n').split('\n');
  const chapters: Chapter[] = [];
  let currentTitle = '';
  let currentLines: string[] = [];
  let chapterIndex = 0;

  const flushChapter = () => {
    const content = currentLines.join('\n').trim();
    if (content) {
      chapters.push({
        title: currentTitle || `Section ${chapterIndex + 1}`,
        content,
        index: chapterIndex,
      });
      chapterIndex++;
    }
    currentLines = [];
  };

  for (const line of lines) {
    const trimmed = line.trim();
    if (isChapterTitle(trimmed)) {
      flushChapter();
      currentTitle = trimmed;
    } else if (trimmed) {
      currentLines.push(trimmed);
    } else if (currentLines.length > 0) {
      currentLines.push('');
    }
  }
  flushChapter();

  if (chapters.length === 0) {
    const fullContent = text.trim();
    const paragraphs = fullContent.split(/\n\s*\n/).filter(Boolean);
    const chunkSize = Math.max(1, Math.ceil(paragraphs.length / 10));
    for (let i = 0; i < paragraphs.length; i += chunkSize) {
      const chunk = paragraphs.slice(i, i + chunkSize).join('\n\n');
      chapters.push({
        title: `Section ${chapters.length + 1}`,
        content: chunk,
        index: chapters.length,
      });
    }
  }

  const title = extractNovelTitle(text);

  return { title, chapters };
}

export function splitParagraphs(content: string): string[] {
  return content
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);
}
