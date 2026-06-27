import { z } from 'zod';

const difficulty = z.enum(['Easy', 'Medium', 'Hard']);

export const companyPrepSchema = z.object({
  company: z.string().min(1, 'Company is required'),
});

export const startInterviewSchema = z.object({
  company: z.string().min(1),
  role: z.string().min(1),
  difficulty,
});

export const submitInterviewSchema = z.object({
  answers: z
    .array(
      z.object({
        questionIndex: z.number().int().nonnegative(),
        answer: z.string().min(1, 'Answer cannot be empty'),
      }),
    )
    .min(1, 'At least one answer is required'),
});

export const addDsaSchema = z.object({
  title: z.string().min(1),
  topic: z.string().min(1),
  difficulty,
  url: z.string().url().optional(),
  notes: z.string().optional(),
});

export const chatMessageSchema = z.object({
  conversationId: z.string().optional(),
  message: z.string().min(1, 'Message cannot be empty'),
});

export const ragQuerySchema = z.object({
  question: z.string().min(1, 'Question cannot be empty'),
});

export type StartInterviewInput = z.infer<typeof startInterviewSchema>;
export type SubmitInterviewInput = z.infer<typeof submitInterviewSchema>;
export type AddDsaInput = z.infer<typeof addDsaSchema>;
export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
export type RagQueryInput = z.infer<typeof ragQuerySchema>;
