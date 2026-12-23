import mongoose, { Schema, Document } from 'mongoose';

export interface IHoliday extends Document {
  date: string; // YYYY-MM-DD
  name: string;
  createdAt: Date;
  updatedAt: Date;
}

const holidaySchema = new Schema<IHoliday>(
  {
    date: {
      type: String,
      required: true,
      unique: true,
      trim: true,
      match: /^\d{4}-\d{2}-\d{2}$/,
    },
    name: { type: String, required: true, trim: true, maxlength: 100 },
  },
  { timestamps: true }
);

export const HolidayModel = mongoose.model<IHoliday>('Holiday', holidaySchema);
