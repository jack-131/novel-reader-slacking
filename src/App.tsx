import { useState, useCallback, useEffect } from 'react';
import { TopNav } from './components/TopNav';
import { Footer } from './components/Footer';
import { FileUpload } from './components/FileUpload';
import { NovelReader } from './components/NovelReader';
import { parseNovel } from './utils/parseNovel';
import type { Novel } from './utils/parseNovel';
import {
  getBookProgress,
  saveBookProgress,
  resolveProgress,
} from './utils/readingProgress';

function App() {
  const [novel, setNovel] = useState<Novel | null>(null);
  const [chapterIndex, setChapterIndex] = useState(0);
  const [pageIndex, setPageIndex] = useState(0);

  const handleFileLoaded = useCallback((text: string, fileName: string) => {
    const parsed = parseNovel(text);
    if (fileName && parsed.title === 'Untitled Document') {
      parsed.title = fileName;
    }
    const saved = getBookProgress(parsed.title);
    const { chapterIndex: savedChapter, pageIndex: savedPage } = resolveProgress(parsed, saved);
    setNovel(parsed);
    setChapterIndex(savedChapter);
    setPageIndex(savedPage);
  }, []);

  useEffect(() => {
    if (!novel) return;
    saveBookProgress(novel.title, chapterIndex, pageIndex);
  }, [novel, chapterIndex, pageIndex]);

  const handleReset = useCallback(() => {
    setNovel(null);
    setChapterIndex(0);
    setPageIndex(0);
  }, []);

  return (
    <>
      <TopNav
        showUpload={!!novel}
        onUploadClick={handleReset}
      />
      <main>
        {novel ? (
          <NovelReader
            novel={novel}
            chapterIndex={chapterIndex}
            pageIndex={pageIndex}
            onChapterChange={setChapterIndex}
            onPageChange={setPageIndex}
            onReset={handleReset}
          />
        ) : (
          <FileUpload onFileLoaded={handleFileLoaded} />
        )}
      </main>
      <Footer />
    </>
  );
}

export default App;
