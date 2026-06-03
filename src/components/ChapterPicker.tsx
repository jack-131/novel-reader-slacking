import { useEffect, useRef } from 'react';
import type { Chapter } from '../utils/parseNovel';
import './ChapterPicker.css';

interface ChapterPickerProps {
  open: boolean;
  chapters: Chapter[];
  currentChapter: number;
  novelTitle: string;
  onSelect: (index: number) => void;
  onClose: () => void;
}

export function ChapterPicker({
  open,
  chapters,
  currentChapter,
  novelTitle,
  onSelect,
  onClose,
}: ChapterPickerProps) {
  const listRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  useEffect(() => {
    if (open && activeRef.current) {
      activeRef.current.scrollIntoView({ block: 'nearest' });
    }
  }, [open]);

  if (!open) return null;

  const handleSelect = (index: number) => {
    onSelect(index);
    onClose();
  };

  return (
    <div className="chapter-picker-overlay" onClick={onClose} role="presentation">
      <div
        className="chapter-picker-dialog"
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="chapter-picker-title"
      >
        <div className="chapter-picker-header">
          <div>
            <span className="caption-uppercase chapter-picker-label">Documentation</span>
            <h2 id="chapter-picker-title" className="title-md chapter-picker-title">
              Table of Contents
            </h2>
            <p className="body-sm chapter-picker-subtitle">{novelTitle}</p>
          </div>
          <button
            type="button"
            className="chapter-picker-close"
            onClick={onClose}
            aria-label="Close"
          >
            ×
          </button>
        </div>

        <div className="chapter-picker-search">
          <span className="badge-pill">{chapters.length} sections</span>
        </div>

        <div className="chapter-picker-list" ref={listRef}>
          {chapters.map((ch, i) => (
            <button
              key={ch.index}
              type="button"
              ref={i === currentChapter ? activeRef : undefined}
              className={`chapter-picker-item ${i === currentChapter ? 'active' : ''}`}
              onClick={() => handleSelect(i)}
            >
              <span className="chapter-picker-index">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="chapter-picker-name">{ch.title}</span>
              {i === currentChapter && (
                <span className="badge-coral chapter-picker-current">Current</span>
              )}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
