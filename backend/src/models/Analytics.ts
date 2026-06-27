import { Document, Schema, Types, model } from 'mongoose';

/**
 * Append-only analytics events. Aggregations are computed on read so the
 * dashboard always reflects the latest activity across modules.
 */
export interface IAnalyticsEvent extends Document {
  user: Types.ObjectId;
  type: 'resume_score' | 'interview_score' | 'dsa_solved' | 'learning_progress';
  value: number;
  label?: string;
  metadata?: Record<string, unknown>;
  occurredAt: Date;
  createdAt: Date;
  updatedAt: Date;
}

const analyticsSchema = new Schema<IAnalyticsEvent>(
  {
    user: { type: Schema.Types.ObjectId, ref: 'User', required: true, index: true },
    type: {
      type: String,
      enum: ['resume_score', 'interview_score', 'dsa_solved', 'learning_progress'],
      required: true,
      index: true,
    },
    value: { type: Number, required: true },
    label: String,
    metadata: { type: Schema.Types.Mixed },
    occurredAt: { type: Date, default: Date.now, index: true },
  },
  { timestamps: true },
);

export const Analytics = model<IAnalyticsEvent>('Analytics', analyticsSchema);
