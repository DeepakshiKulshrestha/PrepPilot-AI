import { GoogleGenerativeAI } from '@google/generative-ai';
import { AIClient, GenerateOptions } from './types';
import { env } from '../../config/env';
import { logger } from '../../utils/logger';

/** Real Google Gemini provider. Active when GEMINI_API_KEY is configured. */
export class GeminiProvider implements AIClient {
  public readonly name = 'gemini';
  public readonly isMock = false;

  private readonly client: GoogleGenerativeAI;

  constructor() {
    this.client = new GoogleGenerativeAI(env.gemini.apiKey);
  }

  async generate(prompt: string, options?: GenerateOptions): Promise<string> {
    const model = this.client.getGenerativeModel({
      model: env.gemini.model,
      ...(options?.system ? { systemInstruction: options.system } : {}),
    });

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: options?.temperature ?? 0.7,
        maxOutputTokens: options?.maxTokens ?? 2048,
      },
    });

    return result.response.text();
  }

  async generateJson<T>(prompt: string, options?: GenerateOptions): Promise<T> {
    const model = this.client.getGenerativeModel({
      model: env.gemini.model,
      ...(options?.system ? { systemInstruction: options.system } : {}),
    });

    const result = await model.generateContent({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: options?.temperature ?? 0.4,
        maxOutputTokens: options?.maxTokens ?? 4096,
        responseMimeType: 'application/json',
      },
    });

    const text = result.response.text();
    return JSON.parse(text) as T;
  }

  async embed(text: string): Promise<number[]> {
    try {
      const model = this.client.getGenerativeModel({ model: env.gemini.embedModel });
      const result = await model.embedContent(text);
      return result.embedding.values;
    } catch (error) {
      logger.warn('Gemini embedding failed, returning empty vector', error);
      return [];
    }
  }
}
