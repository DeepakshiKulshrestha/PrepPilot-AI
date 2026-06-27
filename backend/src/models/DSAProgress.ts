import { Document, Schema, Types, model } from 'mongoose';

export interface IDSAProblem extends Document {
  user: Types.ObjectId;
  title: string;
  topic: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  url?: string;
  notes?: string;
  solvedAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const dsaSchema = new Schema<IDSAProblem>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, required: true, trim: true },
    topic: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], required: true },
    url: String,
    notes: String,
    solvedAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true },
);

export const DSAProgress = model<IDSAProblem>('DSAProgress', dsaSchema);
