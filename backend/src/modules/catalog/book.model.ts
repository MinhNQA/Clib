import mongoose, { Schema, Document } from 'mongoose';

export type BookType = 'TEXTBOOK' | 'REFERENCE' | 'NOVEL' | 'OTHER';

export interface IBook extends Document {
  legacyId?: string;
  title: string;
  type: BookType;
  location: string;
  totalCopies: number;
  active: boolean;
  createdAt: Date;
  updatedAt: Date;
}

const bookSchema = new Schema<IBook>(
  {
    legacyId: { type: String, index: true, sparse: true },
    title: { type: String, required: true, trim: true, index: true },
    type: {
      type: String,
      enum: ['TEXTBOOK', 'REFERENCE', 'NOVEL', 'OTHER'],
      required: true,
      index: true,
    },
    location: { type: String, required: true, trim: true },
    totalCopies: { type: Number, required: true, min: 0 },
    active: { type: Boolean, default: true, index: true },
  },
  { timestamps: true }
);

export const BookModel = mongoose.model<IBook>('Book', bookSchema);
