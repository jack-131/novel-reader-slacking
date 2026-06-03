export type BlockType =
  | 'feature'
  | 'code'
  | 'tabs'
  | 'pricing'
  | 'model'
  | 'callout'
  | 'connector'
  | 'terminal'
  | 'comparison'
  | 'quote';

export interface ContentBlock {
  type: BlockType;
  title: string;
  body: string;
  extra?: string[];
  tabLabels?: string[];
}

const FEATURE_TITLES = [
  'Advanced reasoning',
  'Context understanding',
  'Multi-step analysis',
  'Natural language processing',
  'Knowledge synthesis',
  'Pattern recognition',
];

const CODE_TITLES = [
  'agent.ts',
  'pipeline.py',
  'context.rs',
  'handler.go',
  'inference.js',
];

const MODEL_NAMES = ['Opus', 'Sonnet', 'Haiku'];

const CONNECTOR_NAMES = ['Slack', 'GitHub', 'Notion', 'Drive', 'Jira', 'Linear'];

const TAB_LABELS = [
  ['Overview', 'Details', 'API'],
  ['Features', 'Pricing', 'Docs'],
  ['Input', 'Process', 'Output'],
  ['Config', 'Runtime', 'Logs'],
];

const CALLOUT_TITLES = [
  'Start building today',
  'Unlock full potential',
  'Experience the difference',
  'Transform your workflow',
];

function seededRandom(seed: number): () => number {
  let s = (Math.abs(seed) % 2147483646) + 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function pick<T>(arr: T[], rand: () => number): T {
  if (arr.length === 0) throw new Error('pick: empty array');
  const idx = Math.floor(rand() * arr.length) % arr.length;
  return arr[idx];
}

function splitIntoLines(text: string): string[] {
  return text.split('\n');
}

/** 将文本按顺序均分为 count 份，以原文换行为单位，保证不丢失任何字符 */
function splitIntoParts(text: string, count: number): string[] {
  if (count <= 1 || !text) return [text];

  const lines = splitIntoLines(text);

  if (lines.length >= count) {
    const parts: string[] = [];
    const perPart = Math.ceil(lines.length / count);
    for (let i = 0; i < count; i++) {
      const partLines = lines.slice(i * perPart, (i + 1) * perPart);
      if (partLines.length > 0) parts.push(partLines.join('\n'));
    }
    return parts.length > 0 ? parts : [text];
  }

  if (lines.length > 1) {
    return lines;
  }

  const parts: string[] = [];
  const partLen = Math.ceil(text.length / count);
  for (let i = 0; i < count; i++) {
    const part = text.slice(i * partLen, (i + 1) * partLen);
    if (part) parts.push(part);
  }
  return parts.length > 0 ? parts : [text];
}

export function disguiseContent(content: string, seed: number): ContentBlock[] {
  const lines = content.split('\n');

  if (lines.length === 0 || (lines.length === 1 && !lines[0])) return [];

  const rand = seededRandom(seed);
  const blocks: ContentBlock[] = [];
  let lineIdx = 0;
  let blockIdx = 0;

  const blockTypes: BlockType[] = [

    'code',
    'tabs',
    'model',
    'terminal',
    'comparison',
    'quote',
    'callout',
    'pricing',
  ];
  while (lineIdx < lines.length) {
    const type = blockTypes[blockIdx % blockTypes.length];
    const remaining = lines.slice(lineIdx);
    const takeCount = Math.min(
      remaining.length,
      type === 'code' || type === 'terminal' ? 2 : type === 'tabs' ? 3 : 1 + Math.floor(rand() * 2),
    );
    const chunk = remaining.slice(0, takeCount).join('\n');
    lineIdx += takeCount;

    if (!chunk.trim()) continue;

    switch (type) {
      case 'feature':
        blocks.push({
          type: 'feature',
          title: pick(FEATURE_TITLES, rand),
          body: chunk,
        });
        break;

      case 'code': {
        const fileName = pick(CODE_TITLES, rand);
        blocks.push({
          type: 'code',
          title: fileName,
          body: chunk,
        });
        break;
      }

      case 'tabs': {
        const labels = pick(TAB_LABELS, rand);
        const tabCount = Math.min(3, Math.max(1, chunk.length > 80 ? 3 : chunk.length > 30 ? 2 : 1));
        const tabBodies = splitIntoParts(chunk, tabCount);
        const safeLabels = labels.slice(0, tabBodies.length);
        blocks.push({
          type: 'tabs',
          title: pick(FEATURE_TITLES, rand),
          body: tabBodies[0] || chunk,
          tabLabels: safeLabels,
          extra: tabBodies,
        });
        break;
      }

      case 'model': {
        const model = pick(MODEL_NAMES, rand);
        blocks.push({
          type: 'model',
          title: model,
          body: chunk,
        });
        break;
      }

      case 'connector': {
        const name = pick(CONNECTOR_NAMES, rand);
        blocks.push({
          type: 'connector',
          title: name,
          body: chunk,
        });
        break;
      }

      case 'terminal': {
        blocks.push({
          type: 'terminal',
          title: 'Terminal',
          body: `$ claude run --task analyze\n> ${chunk.split('\n').join('\n> ')}`,
        });
        break;
      }

      case 'comparison': {
        const parts = splitIntoParts(chunk, 2);
        blocks.push({
          type: 'comparison',
          title: 'Model Comparison',
          body: parts[0] || chunk,
          extra: parts.slice(1),
        });
        break;
      }

      case 'quote':
        blocks.push({
          type: 'quote',
          title: '',
          body: chunk,
        });
        break;

      case 'callout':
        blocks.push({
          type: 'callout',
          title: pick(CALLOUT_TITLES, rand),
          body: chunk,
        });
        break;

      case 'pricing':
        blocks.push({
          type: 'pricing',
          title: pick(['Free', 'Pro', 'Team'], rand),
          body: chunk,
        });
        break;
    }

    blockIdx++;
  }

  return blocks;
}
