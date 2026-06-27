import { Router } from 'express';
import { analyticsController } from '../controllers/analytics.controller';
import { protect } from '../middlewares/auth';

const router = Router();

router.use(protect);
router.get('/overview', analyticsController.overview);
router.get('/dashboard', analyticsController.dashboard);

export default router;
