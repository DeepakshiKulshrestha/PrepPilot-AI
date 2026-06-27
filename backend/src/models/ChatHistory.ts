import { Document, Schema, Types, model } from 'mongoose';

export interface IChatHistory extends Document {
  user: Types.ObjectId;
  title: string;
  messages: {
    role: 'user' | 'assistant';
    content: string;
    createdAt: Date;
  }[];
  createdAt: Date;
  updatedAt: Date;
}

const chatSchema = new Schema<IChatHistory>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    title: { type: String, default: 'New conversation' },
    messages: [
      {
        role: { type: String, enum: ['user', 'assistant'], required: true },
        content: { type: String, required: true },
        createdAt: { type: Date, default: Date.now },
      },
    ],
  },
  { timestamps: true },
);

export const ChatHistory = model<IChatHistory>('ChatHistory', chatSchema);
