/** 每页最大字符数 */
export const CHARS_PER_PAGE = 600;

/** 每页最大段落数 */
export const PARAS_PER_PAGE = 8;

export function paginateChapter(content: string): string[] {
  const paragraphs = content
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean);

  if (paragraphs.length === 0) return [''];

  const pages: string[] = [];
  let currentPage: string[] = [];
  let currentChars = 0;

  for (const para of paragraphs) {
    const paraLen = para.length;
    const wouldExceed =
      currentPage.length >= PARAS_PER_PAGE ||
      (currentChars + paraLen > CHARS_PER_PAGE && currentPage.length > 0);

    if (wouldExceed) {
      pages.push(currentPage.join('\n\n'));
      currentPage = [para];
      currentChars = paraLen;
    } else {
      currentPage.push(para);
      currentChars += paraLen;
    }
  }

  if (currentPage.length > 0) {
    pages.push(currentPage.join('\n\n'));
  }

  return pages.length > 0 ? pages : [''];
}
