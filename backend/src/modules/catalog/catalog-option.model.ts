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
