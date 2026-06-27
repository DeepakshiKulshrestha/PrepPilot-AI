import { ChatHistory } from '../models/ChatHistory';
import { ApiError } from '../utils/ApiError';
import { getAIClient } from './ai';
import { ChatMessageInput } from '../validators/module.validator';

const MENTOR_SYSTEM = `You are PrepPilot AI's Career Mentor — an encouraging, expert placement coach.
You help students with resume reviews, career advice, skill recommendations, learning roadmaps,
project ideas and interview tips. Keep answers practical, structured and motivating.`;

export const chatService = {
  async sendMessage(userId: string, input: ChatMessageInput) {
    let conversation = input.conversationId
      ? await ChatHistory.findOne({ _id: input.conversationId, user: userId })
      : null;

    if (!conversation) {
      conversation = await ChatHistory.create({
        user: userId,
        title: input.message.slice(0, 48),
        messages: [],
      });
    }

    conversation.messages.push({ role: 'user', content: input.message, createdAt: new Date() });

    const ai = getAIClient();
    const history = conversation.messages
      .slice(-10)
      .map((m) => `${m.role === 'user' ? 'Student' : 'Mentor'}: ${m.content}`)
      .join('\n');

    const reply = await ai.generate(`${history}\nMentor:`, {
      system: MENTOR_SYSTEM,
      temperature: 0.7,
    });

    conversation.messages.push({ role: 'assistant', content: reply, createdAt: new Date() });
    await conversation.save();

    return this.toDto(conversation);
  },

  async list(userId: string) {
    const conversations = await ChatHistory.find({ user: userId })
      .sort({ updatedAt: -1 })
      .limit(50);
    return conversations.map((c) => this.toDto(c));
  },

  async getById(userId: string, id: string) {
    const conversation = await ChatHistory.findOne({ _id: id, user: userId });
    if (!conversation) throw ApiError.notFound('Conversation not found');
    return this.toDto(conversation);
  },

  async remove(userId: string, id: string) {
    const removed = await ChatHistory.findOneAndDelete({ _id: id, user: userId });
    if (!removed) throw ApiError.notFound('Conversation not found');
    return { id };
  },

  toDto(conversation: InstanceType<typeof ChatHistory>) {
    return {
      id: conversation.id as string,
      title: conversation.title,
      messages: conversation.messages.map((m, index) => ({
        id: String(index),
        role: m.role,
        content: m.content,
        createdAt: m.createdAt.toISOString(),
      })),
      createdAt: conversation.createdAt.toISOString(),
      updatedAt: conversation.updatedAt.toISOString(),
    };
  },
};
