import { useMemo, useState } from 'react';
import type { Novel } from '../utils/parseNovel';
import { paginateChapter } from '../utils/pagination';
import { disguiseContent } from '../utils/disguiseText';
import { ContentBlockRenderer } from './ContentBlock';
import { ChapterNav } from './ChapterNav';
import { ChapterPicker } from './ChapterPicker';
import './NovelReader.css';

interface NovelReaderProps {
  novel: Novel;
  chapterIndex: number;
  pageIndex: number;
  onChapterChange: (index: number) => void;
  onPageChange: (index: number) => void;
  onReset: () => void;
}

export function NovelReader({
  novel,
  chapterIndex,
  pageIndex,
  onChapterChange,
  onPageChange,
  onReset,
}: NovelReaderProps) {
  const [pickerOpen, setPickerOpen] = useState(false);
  const chapter = novel.chapters[chapterIndex];
  const pages = useMemo(() => paginateChapter(chapter.content), [chapter.content]);
  const currentPageContent = pages[pageIndex] || '';

  const blocks = useMemo(
    () => disguiseContent(currentPageContent, chapterIndex * 1000 + pageIndex),
    [currentPageContent, chapterIndex, pageIndex],
  );

  const handlePrevChapter = () => {
    if (chapterIndex > 0) {
      onChapterChange(chapterIndex - 1);
      onPageChange(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextChapter = () => {
    if (chapterIndex < novel.chapters.length - 1) {
      onChapterChange(chapterIndex + 1);
      onPageChange(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrevPage = () => {
    if (pageIndex > 0) {
      onPageChange(pageIndex - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNextPage = () => {
    if (pageIndex < pages.length - 1) {
      onPageChange(pageIndex + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else if (chapterIndex < novel.chapters.length - 1) {
      onChapterChange(chapterIndex + 1);
      onPageChange(0);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectChapter = (index: number) => {
    onChapterChange(index);
    onPageChange(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const bandClass = (idx: number) => {
    const modes = ['', 'section-band-soft', 'dark-band', ''];
    return modes[idx % modes.length];
  };

  return (
    <div className="novel-reader">
      <ChapterNav
        currentChapter={chapterIndex}
        totalChapters={novel.chapters.length}
        chapterTitle={chapter.title}
        currentPage={pageIndex}
        totalPages={pages.length}
        onPrevChapter={handlePrevChapter}
        onNextChapter={handleNextChapter}
        onPrevPage={handlePrevPage}
        onNextPage={handleNextPage}
        onOpenPicker={() => setPickerOpen(true)}
      />

      <ChapterPicker
        open={pickerOpen}
        chapters={novel.chapters}
        currentChapter={chapterIndex}
        novelTitle={novel.title}
        onSelect={handleSelectChapter}
        onClose={() => setPickerOpen(false)}
      />

      <section className="reader-hero section-band">
        <div className="container">
          <span className="badge-pill">{novel.title}</span>
          <h1 className="display-md reader-hero-title">
            {chapter.title}
          </h1>
          <p className="body-md reader-hero-desc">
            Explore capabilities, integration patterns, and best practices
            for building with Claude.
          </p>
          <div className="reader-hero-actions">
            <button type="button" className="btn-secondary" onClick={() => setPickerOpen(true)}>
              Table of Contents
            </button>
            <button type="button" className="btn-secondary" onClick={onReset}>
              Import another file
            </button>
          </div>
        </div>
      </section>

      <div className="content-blocks">
        {blocks.map((block, i) => (
          <section
            key={`${chapterIndex}-${pageIndex}-${i}`}
            className={`block-section section-band ${bandClass(i)}`}
          >
            <div className="container">
              {block.type === 'connector' ? (
                <div className="connector-grid">
                  <ContentBlockRenderer block={block} />
                </div>
              ) : (
                <ContentBlockRenderer block={block} />
              )}
            </div>
          </section>
        ))}
      </div>

      <section className="section-band section-band-soft">
        <div className="container reader-bottom-nav">
          <div className="nav-group">
            <button
              type="button"
              className="btn-secondary"
              disabled={pageIndex === 0}
              onClick={handlePrevPage}
            >
              ← Previous Page
            </button>
            <button
              type="button"
              className="btn-secondary"
              disabled={pageIndex >= pages.length - 1 && chapterIndex >= novel.chapters.length - 1}
              onClick={handleNextPage}
            >
              Next Page →
            </button>
          </div>
          <div className="nav-group">
            <button
              type="button"
              className="btn-secondary-on-dark"
              disabled={chapterIndex === 0}
              onClick={handlePrevChapter}
            >
              ← Previous Section
            </button>
            <button
              type="button"
              className="btn-primary"
              disabled={chapterIndex >= novel.chapters.length - 1}
              onClick={handleNextChapter}
            >
              Next Section →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
