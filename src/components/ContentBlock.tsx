import { useState } from 'react';
import type { ContentBlock } from '../utils/disguiseText';
import './ContentBlock.css';

interface ContentBlockRendererProps {
  block: ContentBlock;
}

export function ContentBlockRenderer({ block }: ContentBlockRendererProps) {
  switch (block.type) {
    case 'feature':
      return <FeatureBlock block={block} />;
    case 'code':
      return <CodeBlock block={block} />;
    case 'tabs':
      return <TabsBlock block={block} />;
    case 'model':
      return <ModelBlock block={block} />;
    case 'connector':
      return <ConnectorBlock block={block} />;
    case 'terminal':
      return <TerminalBlock block={block} />;
    case 'comparison':
      return <ComparisonBlock block={block} />;
    case 'quote':
      return <QuoteBlock block={block} />;
    case 'callout':
      return <CalloutBlock block={block} />;
    case 'pricing':
      return <PricingBlock block={block} />;
    default:
      return null;
  }
}

function FeatureBlock({ block }: { block: ContentBlock }) {
  return (
    <div className="block-feature feature-card">
      <span className="badge-pill">Feature</span>
      <h3 className="title-md block-title">{block.title}</h3>
      <p className="body-md block-body">{block.body}</p>
    </div>
  );
}

function CodeBlock({ block }: { block: ContentBlock }) {
  const lines = block.body.split('\n');
  return (
    <div className="block-code code-window">
      <div className="code-window-header">
        <span className="code-dot red" />
        <span className="code-dot yellow" />
        <span className="code-dot green" />
        <span className="code-filename">{block.title}</span>
      </div>
      <div className="code-window-inner">
        <table className="code-lines">
          <tbody>
            {lines.map((line, i) => (
              <tr key={i}>
                <td className="line-num">{i + 1}</td>
                <td className="line-content">
                  {line}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function TabsBlock({ block }: { block: ContentBlock }) {
  const [activeTab, setActiveTab] = useState(0);
  const labels = block.tabLabels || ['Tab 1', 'Tab 2', 'Tab 3'];
  const bodies = block.extra || [block.body];

  return (
    <div className="block-tabs">
      <h3 className="title-md block-title">{block.title}</h3>
      <div className="tab-bar">
        {labels.map((label, i) => (
          <button
            key={label}
            type="button"
            className={`category-tab ${i === activeTab ? 'active' : ''}`}
            onClick={() => setActiveTab(i)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className="tab-panel feature-card">
        <p className="body-md">{bodies[activeTab] || block.body}</p>
      </div>
    </div>
  );
}

function ModelBlock({ block }: { block: ContentBlock }) {
  return (
    <div className="block-model">
      <div className="model-card">
        <span className="badge-coral">{block.title}</span>
        <h3 className="display-sm model-name">Claude {block.title}</h3>
        <p className="body-md block-body">{block.body}</p>
        <a href="#learn" className="text-link">Learn more →</a>
      </div>
    </div>
  );
}

function ConnectorBlock({ block }: { block: ContentBlock }) {
  return (
    <div className="block-connector connector-tile">
      <div className="connector-icon">{block.title[0]}</div>
      <h4 className="title-sm">{block.title}</h4>
      <p className="body-sm block-body">{block.body}</p>
    </div>
  );
}

function TerminalBlock({ block }: { block: ContentBlock }) {
  return (
    <div className="block-terminal product-mockup-dark">
      <div className="terminal-header">
        <span className="code-dot red" />
        <span className="code-dot yellow" />
        <span className="code-dot green" />
        <span className="terminal-title">bash — claude-cli</span>
      </div>
      <pre className="terminal-body">{block.body}</pre>
      <div className="terminal-status">
        <span className="status-dot" />
        Connected
      </div>
    </div>
  );
}

function ComparisonBlock({ block }: { block: ContentBlock }) {
  return (
    <div className="block-comparison">
      <h3 className="title-md">{block.title}</h3>
      <div className="comparison-grid">
        <div className="comparison-col feature-card">
          <span className="badge-pill">Option A</span>
          <p className="body-md">{block.body}</p>
        </div>
      </div>
    </div>
  );
}

function QuoteBlock({ block }: { block: ContentBlock }) {
  return (
    <blockquote className="block-quote">
      <p className="display-sm quote-text">"{block.body}"</p>
      <footer className="quote-footer body-sm">— Research Team, Anthropic</footer>
    </blockquote>
  );
}

function CalloutBlock({ block }: { block: ContentBlock }) {
  return (
    <div className="block-callout callout-card">
      <h3 className="display-sm callout-title">{block.title}</h3>
      <p className="body-md callout-body">{block.body}</p>
      <button type="button" className="btn-secondary callout-btn">Get started</button>
    </div>
  );
}

function PricingBlock({ block }: { block: ContentBlock }) {
  const isFeatured = block.title === 'Pro';
  return (
    <div className={`block-pricing ${isFeatured ? 'featured' : ''}`}>
      <span className="badge-pill">{block.title}</span>
      <h3 className="display-sm">{block.title} Plan</h3>
      <p className="body-md block-body">{block.body}</p>
      {isFeatured && <button type="button" className="btn-primary">Upgrade</button>}
    </div>
  );
}
