import './ChapterNav.css';

interface ChapterNavProps {
  currentChapter: number;
  totalChapters: number;
  chapterTitle: string;
  currentPage: number;
  totalPages: number;
  onPrevChapter: () => void;
  onNextChapter: () => void;
  onPrevPage: () => void;
  onNextPage: () => void;
  onOpenPicker: () => void;
}

export function ChapterNav({
  currentChapter,
  totalChapters,
  chapterTitle,
  currentPage,
  totalPages,
  onPrevChapter,
  onNextChapter,
  onPrevPage,
  onNextPage,
  onOpenPicker,
}: ChapterNavProps) {
  const hasPrevChapter = currentChapter > 0;
  const hasNextChapter = currentChapter < totalChapters - 1;
  const hasPrevPage = currentPage > 0;
  const hasNextPage = currentPage < totalPages - 1 || hasNextChapter;

  return (
    <div className="chapter-nav">
      <div className="container chapter-nav-inner">
        <div className="chapter-nav-info">
          <span className="caption-uppercase chapter-label">Documentation</span>
          <h2 className="title-md chapter-title">{chapterTitle}</h2>
          <div className="chapter-meta body-sm">
            Section {currentChapter + 1} of {totalChapters}
            {totalPages > 1 && (
              <span className="page-indicator">
                · Page {currentPage + 1} of {totalPages}
              </span>
            )}
          </div>
        </div>
        <div className="chapter-nav-controls">
          <button type="button" className="btn-secondary chapter-picker-btn" onClick={onOpenPicker}>
            Table of Contents
          </button>
          <div className="nav-group">
            <button
              type="button"
              className="btn-secondary"
              disabled={!hasPrevPage}
              onClick={onPrevPage}
            >
              ← Previous
            </button>
            <button
              type="button"
              className="btn-secondary"
              disabled={!hasNextPage}
              onClick={onNextPage}
            >
              Next →
            </button>
          </div>
          <div className="nav-group">
            <button
              type="button"
              className="btn-secondary-on-dark"
              disabled={!hasPrevChapter}
              onClick={onPrevChapter}
            >
              ← Prev Section
            </button>
            <button
              type="button"
              className="btn-primary"
              disabled={!hasNextChapter}
              onClick={onNextChapter}
            >
              Next Section →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
