import mongoose, { Schema, Document } from 'mongoose';

export type BookType = string;

export interface IBook extends Document {
  legacyId?: string;
  code: string;
  column: string;
  title: string;
  type: BookType;
  location: string;
  totalCopies: number;
  note: string;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const bookSchema = new Schema<IBook>(
  {
    legacyId: { type: String, index: true, sparse: true },
    code: { type: String, required: true, trim: true, index: true },
    column: { type: String, required: true, trim: true, index: true },
    title: { type: String, required: true, trim: true, index: true },
    type: {
      type: String,
      required: true,
      trim: true,
      maxlength: 50,
      index: true,
    },
    location: { type: String, trim: true, default: '' },
    totalCopies: { type: Number, required: true, min: 0 },
    note: { type: String, trim: true, default: '' },
    active: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const BookModel = mongoose.model<IBook>('Book', bookSchema);
