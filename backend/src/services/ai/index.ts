import { env } from '../../config/env';
import { logger } from '../../utils/logger';
import { AIClient } from './types';
import { GeminiProvider } from './gemini.provider';
import { MockProvider } from './mock.provider';

/**
 * Singleton AI client. Selects the real Gemini provider when an API key is
 * present, otherwise transparently falls back to the deterministic mock.
 * Adding a key requires no code changes anywhere else.
 */
let instance: AIClient | null = null;

export const getAIClient = (): AIClient => {
  if (instance) return instance;

  if (env.gemini.enabled) {
    logger.info('AI provider: Gemini (live)');
    instance = new GeminiProvider();
  } else {
    logger.warn('AI provider: Mock (no GEMINI_API_KEY set). Add a key to enable live AI.');
    instance = new MockProvider();
  }
  return instance;
};

/**
 * Helper that attempts structured JSON generation and falls back to a provided
 * deterministic value when the model is unavailable or returns invalid JSON.
 */
export const generateJsonOrFallback = async <T>(
  prompt: string,
  fallback: T,
  options?: Parameters<AIClient['generateJson']>[1],
): Promise<T> => {
  const ai = getAIClient();
  if (ai.isMock) return fallback;
  try {
    const result = await ai.generateJson<T>(prompt, options);
    if (!result || Object.keys(result as object).length === 0) return fallback;
    return result;
  } catch (error) {
    logger.warn('AI JSON generation failed; using fallback', error);
    return fallback;
  }
};

export * from './types';
