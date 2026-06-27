import { Document, Schema, Types, model } from 'mongoose';

export interface IInterview extends Document {
  user: Types.ObjectId;
  company: string;
  role: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  questions: {
    category: 'HR' | 'Technical' | 'Project';
    question: string;
    answer?: string;
  }[];
  evaluation?: {
    overallScore: number;
    technicalScore: number;
    communicationScore: number;
    confidenceScore: number;
    suggestions: string[];
  };
  status: 'in_progress' | 'completed';
  createdAt: Date;
  updatedAt: Date;
}

const interviewSchema = new Schema<IInterview>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    company: { type: String, required: true },
    role: { type: String, required: true },
    difficulty: { type: String, enum: ['Easy', 'Medium', 'Hard'], default: 'Medium' },
    questions: [
      {
        category: { type: String, enum: ['HR', 'Technical', 'Project'], required: true },
        question: { type: String, required: true },
        answer: String,
      },
    ],
    evaluation: {
      overallScore: Number,
      technicalScore: Number,
      communicationScore: Number,
      confidenceScore: Number,
      suggestions: [String],
    },
    status: { type: String, enum: ['in_progress', 'completed'], default: 'in_progress' },
  },
  { timestamps: true },
);

export const Interview = model<IInterview>('Interview', interviewSchema);
