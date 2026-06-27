import { Document, Schema, Types, model } from 'mongoose';

export interface IResume extends Document {
  user: Types.ObjectId;
  fileName: string;
  parsed: {
    name?: string;
    skills: string[];
    projects: { title: string; description?: string; technologies?: string[] }[];
    experience: { company: string; role: string; duration?: string; description?: string }[];
    education: { institution: string; degree?: string; year?: string }[];
    certifications: string[];
  };
  atsScore: number;
  strengthScore: number;
  summary: string;
  missingKeywords: string[];
  suggestions: string[];
  recommendedSkills: string[];
  mlPrediction?: {
    score: number;
    label: string;
    confidence: number;
    model: string;
  };
  rawText: string;
  createdAt: Date;
  updatedAt: Date;
}

const resumeSchema = new Schema<IResume>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    fileName: { type: String, required: true },
    parsed: {
      name: String,
      skills: { type: [String], default: [] },
      projects: [
        {
          title: { type: String, required: true },
          description: String,
          technologies: [String],
        },
      ],
      experience: [
        {
          company: { type: String, required: true },
          role: { type: String, required: true },
          duration: String,
          description: String,
        },
      ],
      education: [
        {
          institution: { type: String, required: true },
          degree: String,
          year: String,
        },
      ],
      certifications: { type: [String], default: [] },
    },
    atsScore: { type: Number, default: 0, min: 0, max: 100 },
    strengthScore: { type: Number, default: 0, min: 0, max: 100 },
    summary: { type: String, default: '' },
    missingKeywords: { type: [String], default: [] },
    suggestions: { type: [String], default: [] },
    recommendedSkills: { type: [String], default: [] },
    mlPrediction: {
      score: Number,
      label: String,
      confidence: Number,
      model: String,
    },
    rawText: { type: String, default: '', select: false },
  },
  { timestamps: true },
);

export const Resume = model<IResume>('Resume', resumeSchema);
