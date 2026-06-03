import './TopNav.css';

function SpikeMark() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2L11.5 8.5L18 10L11.5 11.5L10 18L8.5 11.5L2 10L8.5 8.5L10 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

interface TopNavProps {
  onUploadClick?: () => void;
  showUpload?: boolean;
}

export function TopNav({ onUploadClick, showUpload }: TopNavProps) {
  return (
    <nav className="top-nav">
      <div className="container top-nav-inner">
        <div className="top-nav-brand">
          <SpikeMark />
          <span>Claude</span>
        </div>
        <div className="top-nav-links">
          <a href="#product">Product</a>
          <a href="#solutions">Solutions</a>
          <a href="#research">Research</a>
          <a href="#pricing">Pricing</a>
          <a href="#company">Company</a>
        </div>
        <div className="top-nav-actions">
          <button type="button" className="btn-text-link">Sign in</button>
          {showUpload && onUploadClick ? (
            <button type="button" className="btn-primary" onClick={onUploadClick}>
              Import Document
            </button>
          ) : (
            <button type="button" className="btn-primary">Try Claude</button>
          )}
        </div>
      </div>
    </nav>
  );
}
