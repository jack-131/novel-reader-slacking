import { useRef } from 'react';
import { readTextFile } from '../utils/decodeText';
import './FileUpload.css';

interface FileUploadProps {
  onFileLoaded: (text: string, fileName: string) => void;
}

export function FileUpload({ onFileLoaded }: FileUploadProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = async (file: File) => {
    if (!file.name.endsWith('.txt')) {
      alert('请上传 .txt 格式的文本文件');
      return;
    }
    try {
      const text = await readTextFile(file);
      onFileLoaded(text, file.name.replace(/\.txt$/i, ''));
    } catch {
      alert('文件读取失败，请检查文件是否损坏');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file) handleFile(file);
  };

  return (
    <section className="upload-section section-band">
      <div className="container">
        <div className="upload-hero">
          <div className="upload-hero-text">
            <span className="badge-coral">NEW</span>
            <h1 className="display-xl">Meet your thinking partner</h1>
            <p className="upload-subtitle body-md">
              Claude is a next generation AI assistant built for work and trained to be safe,
              accurate, and secure. Import your document to get started.
            </p>
            <div
              className="upload-dropzone"
              onDragOver={(e) => e.preventDefault()}
              onDrop={handleDrop}
              onClick={() => inputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === 'Enter' && inputRef.current?.click()}
            >
              <div className="upload-icon">📄</div>
              <p className="title-sm">Drop your .txt file here</p>
              <p className="body-sm upload-hint">or click to browse</p>
              <input
                ref={inputRef}
                type="file"
                accept=".txt"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) handleFile(file);
                }}
              />
            </div>
          </div>
          <div className="upload-hero-mockup">
            <div className="code-window">
              <div className="code-window-header">
                <span className="code-dot red" />
                <span className="code-dot yellow" />
                <span className="code-dot green" />
                <span className="code-filename">welcome.ts</span>
              </div>
              <div className="code-window-inner">
                <pre>{`import { Claude } from '@anthropic/sdk';

const agent = new Claude({
  model: 'claude-opus-4',
  maxTokens: 4096,
});

await agent.analyze({
  task: 'document-review',
  format: 'structured',
});`}</pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
