import { Document, Schema, Types, model } from 'mongoose';

export interface IStudyChunk {
  text: string;
  embedding: number[];
  index: number;
}

export interface IStudyMaterial extends Document {
  user: Types.ObjectId;
  fileName: string;
  type: 'pdf' | 'ppt' | 'experience';
  chunks: IStudyChunk[];
  createdAt: Date;
  updatedAt: Date;
}

const studySchema = new Schema<IStudyMaterial>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    fileName: { type: String, required: true },
    type: { type: String, enum: ['pdf', 'ppt', 'experience'], default: 'pdf' },
    chunks: [
      {
        text: { type: String, required: true },
        embedding: { type: [Number], default: [], select: false },
        index: { type: Number, required: true },
      },
    ],
  },
  { timestamps: true },
);

export const StudyMaterial = model<IStudyMaterial>('StudyMaterial', studySchema);
