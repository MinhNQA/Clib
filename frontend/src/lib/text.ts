// Tìm kiếm không phân biệt hoa thường và dấu tiếng Việt (SCR-11).
export function normalize(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/Đ/g, 'D')
    .toLowerCase()
    .trim();
}

export function normalizeCatalogKey(s: string): string {
  return s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function cleanCatalogName(s: string): string {
  return s.normalize('NFC').replace(/\s+/g, ' ').trim();
}

export function hasVietnameseDiacritics(s: string): boolean {
  return /[^\x00-\x7F]/.test(s.normalize('NFC'));
}

export function maskCCCD(c?: string): string {
  if (!c || !c.trim()) return '— (đã mã hóa)';
  return `••••••••${c.trim().slice(-4)}`;
}

const POSITIONAL_BOOK_CODE_RE = /^(\d+)[-/]*([A-Za-z]+)[-/]*(\d+)([A-Za-z]*)$/;
const NUMERIC_COLUMN_RE = /^(?:cột\s*|cot\s*)?(\d+)$/i;

export function cleanBookCode(raw: string): string {
  return raw.replace(/\s+/g, '').trim();
}

export function canonicalBookCodeKey(raw: string): string {
  const cleaned = cleanBookCode(raw);
  const match = cleaned.match(POSITIONAL_BOOK_CODE_RE);
  if (match) {
    const [, col, row, pos, suffix] = match;
    return `${Number(col)}-${row.toUpperCase()}-${Number(pos)}${suffix.toUpperCase()}`;
  }
  return cleaned.toLowerCase();
}

export function validateBookCodeColumnMatch(
  code: string,
  column: string
): string | null {
  const cleanedCode = cleanBookCode(code);
  const codeMatch = cleanedCode.match(POSITIONAL_BOOK_CODE_RE);
  if (!codeMatch) return null;

  const cleanedCol = column.trim();
  const colMatch = cleanedCol.match(NUMERIC_COLUMN_RE);
  if (!colMatch) return null;

  if (Number(codeMatch[1]) !== Number(colMatch[1])) {
    return 'Cột không khớp Mã sách (BR-44)';
  }
  return null;
}
