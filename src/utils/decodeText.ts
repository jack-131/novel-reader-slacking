// @ts-expect-error gbk.js 无类型声明
import GBK from 'gbk.js';

function countCJK(text: string): number {
  return (text.match(/[\u4e00-\u9fff]/g) || []).length;
}

function decodeWithLabel(bytes: Uint8Array, label: string): string | null {
  try {
    return new TextDecoder(label).decode(bytes);
  } catch {
    return null;
  }
}

function decodeGbk(bytes: Uint8Array): string {
  const native =
    decodeWithLabel(bytes, 'gb18030') ?? decodeWithLabel(bytes, 'gbk');
  if (native) return native;
  return GBK.decode(bytes);
}

/**
 * 解码 txt 文本，兼容 UTF-8 与 Windows ANSI（GBK/GB18030）。
 */
export function decodeTextBuffer(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);

  if (bytes.length === 0) return '';

  // UTF-8 BOM
  if (bytes.length >= 3 && bytes[0] === 0xef && bytes[1] === 0xbb && bytes[2] === 0xbf) {
    return new TextDecoder('utf-8').decode(bytes.slice(3));
  }

  // UTF-16 LE BOM（部分记事本保存格式）
  if (bytes.length >= 2 && bytes[0] === 0xff && bytes[1] === 0xfe) {
    return new TextDecoder('utf-16le').decode(bytes.slice(2));
  }

  // UTF-16 BE BOM
  if (bytes.length >= 2 && bytes[0] === 0xfe && bytes[1] === 0xff) {
    return new TextDecoder('utf-16be').decode(bytes.slice(2));
  }

  const utf8 = new TextDecoder('utf-8', { fatal: false }).decode(bytes);
  const gbk = decodeGbk(bytes);

  let utf8Valid = false;
  try {
    new TextDecoder('utf-8', { fatal: true }).decode(bytes);
    utf8Valid = !utf8.includes('\uFFFD');
  } catch {
    utf8Valid = false;
  }

  if (utf8Valid) return utf8;

  // ANSI/GBK：选用中文字符更多的解码结果
  const utf8Cjk = countCJK(utf8);
  const gbkCjk = countCJK(gbk);
  if (gbkCjk >= utf8Cjk) return gbk;

  if (utf8.includes('\uFFFD')) return gbk;

  return utf8;
}

export async function readTextFile(file: File): Promise<string> {
  const buffer = await file.arrayBuffer();
  return decodeTextBuffer(buffer);
}
