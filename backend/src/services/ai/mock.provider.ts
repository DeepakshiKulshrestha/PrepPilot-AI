import { AIClient, GenerateOptions } from './types';
import { logger } from '../../utils/logger';

/**
 * Deterministic offline AI provider. Used automatically when no GEMINI_API_KEY
 * is configured, so every AI feature works end-to-end during development and
 * demos. The responses are heuristic but realistic.
 */
export class MockProvider implements AIClient {
  public readonly name = 'mock';
  public readonly isMock = true;

  async generate(prompt: string, _options?: GenerateOptions): Promise<string> {
    logger.debug('[MockProvider] generate', prompt.slice(0, 80));
    return [
      "Here's a thoughtful, structured response based on your request.",
      '',
      'Key points:',
      '1. Focus on demonstrating measurable impact in your projects.',
      '2. Strengthen fundamentals in data structures and system design.',
      '3. Tailor your application to the specific company and role.',
      '',
      '(This is a mock response. Add a GEMINI_API_KEY to enable live AI.)',
    ].join('\n');
  }

  async generateJson<T>(prompt: string, _options?: GenerateOptions): Promise<T> {
    logger.debug('[MockProvider] generateJson', prompt.slice(0, 80));
    // The calling service supplies a fallback via try/catch, but to keep this
    // generic we return an empty object; concrete services use buildMock* helpers.
    return {} as T;
  }

  async embed(text: string): Promise<number[]> {
    // Deterministic pseudo-embedding: hashed token frequencies into a fixed vector.
    const dim = 128;
    const vec = new Array<number>(dim).fill(0);
    const tokens = text.toLowerCase().match(/[a-z0-9]+/g) ?? [];
    for (const token of tokens) {
      let hash = 0;
      for (let i = 0; i < token.length; i += 1) {
        hash = (hash * 31 + token.charCodeAt(i)) >>> 0;
      }
      vec[hash % dim] += 1;
    }
    const norm = Math.sqrt(vec.reduce((sum, v) => sum + v * v, 0)) || 1;
    return vec.map((v) => v / norm);
  }
}
