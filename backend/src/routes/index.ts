import { Router } from 'express';
import { env } from '../config/env';
import authRoutes from './auth.routes';
import resumeRoutes from './resume.routes';
import companyRoutes from './company.routes';
import interviewRoutes from './interview.routes';
import dsaRoutes from './dsa.routes';
import chatRoutes from './chat.routes';
import ragRoutes from './rag.routes';
import analyticsRoutes from './analytics.routes';

const router = Router();

router.get('/health', (_req, res) => {
  res.json({
    success: true,
    message: 'PrepPilot AI API is healthy',
    data: {
      status: 'ok',
      aiProvider: env.gemini.enabled ? 'gemini' : 'mock',
      timestamp: new Date().toISOString(),
    },
  });
});

router.use('/auth', authRoutes);
router.use('/resume', resumeRoutes);
router.use('/companies', companyRoutes);
router.use('/interviews', interviewRoutes);
router.use('/dsa', dsaRoutes);
router.use('/chat', chatRoutes);
router.use('/rag', ragRoutes);
router.use('/analytics', analyticsRoutes);

export default router;
