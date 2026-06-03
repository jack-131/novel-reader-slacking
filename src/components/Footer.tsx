import './Footer.css';

function SpikeMark() {
  return (
    <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M10 2L11.5 8.5L18 10L11.5 11.5L10 18L8.5 11.5L2 10L8.5 8.5L10 2Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-brand">
          <SpikeMark />
          <span>Anthropic</span>
        </div>
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Product</h4>
            <a href="#claude">Claude</a>
            <a href="#api">API</a>
            <a href="#pricing">Pricing</a>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <a href="#about">About</a>
            <a href="#careers">Careers</a>
            <a href="#news">News</a>
          </div>
          <div className="footer-col">
            <h4>Resources</h4>
            <a href="#docs">Documentation</a>
            <a href="#support">Support</a>
            <a href="#blog">Blog</a>
          </div>
          <div className="footer-col">
            <h4>Legal</h4>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#safety">Safety</a>
          </div>
        </div>
        <p className="footer-copy">© 2026 Anthropic PBC. All rights reserved.</p>
      </div>
    </footer>
  );
}
