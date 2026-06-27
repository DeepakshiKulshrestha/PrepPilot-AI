export interface GenerateOptions {
  /** System / role priming instruction. */
  system?: string;
  /** Sampling temperature (0-1). */
  temperature?: number;
  /** Max output tokens hint. */
  maxTokens?: number;
}

/**
 * Provider-agnostic AI client. Both the real Gemini provider and the offline
 * mock provider implement this interface, so business logic never depends on
 * a specific vendor.
 */
export interface AIClient {
  readonly name: string;
  readonly isMock: boolean;

  /** Free-form text generation. */
  generate(prompt: string, options?: GenerateOptions): Promise<string>;

  /**
   * Structured generation. Returns parsed JSON of type T. Providers must
   * coerce the model output into valid JSON matching the requested shape.
   */
  generateJson<T>(prompt: string, options?: GenerateOptions): Promise<T>;

  /** Returns an embedding vector for the given text (used by RAG). */
  embed(text: string): Promise<number[]>;
}
