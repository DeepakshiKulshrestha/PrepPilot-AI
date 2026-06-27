import { createApp } from './app';
import { connectDatabase } from './config/database';
import { env } from './config/env';
import { logger } from './utils/logger';

const bootstrap = async (): Promise<void> => {
  await connectDatabase();

  const app = createApp();
  const server = app.listen(env.port, () => {
    logger.info(`PrepPilot AI API running on http://localhost:${env.port} (${env.nodeEnv})`);
    logger.info(`AI provider: ${env.gemini.enabled ? 'Gemini (live)' : 'Mock (offline)'}`);
  });

  const shutdown = (signal: string): void => {
    logger.warn(`${signal} received, shutting down gracefully`);
    server.close(() => process.exit(0));
  };

  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
  process.on('unhandledRejection', (reason) => {
    logger.error('Unhandled rejection', reason);
  });
};

void bootstrap();
