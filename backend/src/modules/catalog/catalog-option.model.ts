import mongoose, { Schema, Document } from 'mongoose';

export type CatalogOptionKind = 'COLUMN' | 'GENRE';

export interface ICatalogOption extends Document {
  kind: CatalogOptionKind;
  name: string;
  normalizedKey: string;
  createdAt: Date;
  updatedAt: Date;
}

export function normalizeCatalogKey(raw: string): string {
  return raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[đĐ]/g, 'd')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function cleanCatalogName(raw: string): string {
  return raw.normalize('NFC').replace(/\s+/g, ' ').trim();
}

export function hasVietnameseDiacritics(raw: string): boolean {
  return /[^\x00-\x7F]/.test(raw.normalize('NFC'));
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

const catalogOptionSchema = new Schema<ICatalogOption>(
  {
    kind: {
      type: String,
      enum: ['COLUMN', 'GENRE'],
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
    },
    normalizedKey: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

catalogOptionSchema.index({ kind: 1, normalizedKey: 1 }, { unique: true });

export const CatalogOptionModel = mongoose.model<ICatalogOption>(
  'CatalogOption',
  catalogOptionSchema
);
