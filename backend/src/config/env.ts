import dotenv from 'dotenv';

dotenv.config();

const required = (key: string, fallback?: string): string => {
  const value = process.env[key] ?? fallback;
  if (value === undefined) {
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
};

export const env = {
  nodeEnv: process.env.NODE_ENV ?? 'development',
  isProd: process.env.NODE_ENV === 'production',
  port: Number(process.env.PORT ?? 5000),
  clientUrl: process.env.CLIENT_URL ?? 'http://localhost:3000',

  mongoUri: required('MONGO_URI', 'mongodb://127.0.0.1:27017/preppilot'),

  jwtSecret: required('JWT_SECRET', 'dev_insecure_secret_change_me'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN ?? '7d',
  bcryptSaltRounds: Number(process.env.BCRYPT_SALT_ROUNDS ?? 10),

  gemini: {
    apiKey: process.env.GEMINI_API_KEY ?? '',
    model: process.env.GEMINI_MODEL ?? 'gemini-1.5-flash',
    embedModel: process.env.GEMINI_EMBED_MODEL ?? 'text-embedding-004',
    get enabled(): boolean {
      return Boolean(process.env.GEMINI_API_KEY);
    },
  },

  mlServiceUrl: process.env.ML_SERVICE_URL ?? 'http://localhost:8000',
  chromaUrl: process.env.CHROMA_URL ?? '',

  maxUploadMb: Number(process.env.MAX_UPLOAD_MB ?? 10),
} as const;
