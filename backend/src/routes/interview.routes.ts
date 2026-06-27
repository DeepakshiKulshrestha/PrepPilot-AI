import { Router } from 'express';
import { interviewController } from '../controllers/interview.controller';
import { protect } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import {
  startInterviewSchema,
  submitInterviewSchema,
} from '../validators/module.validator';

const router = Router();

router.use(protect);
router.post('/', validate(startInterviewSchema), interviewController.start);
router.get('/', interviewController.list);
router.get('/:id', interviewController.getById);
router.post('/:id/submit', validate(submitInterviewSchema), interviewController.submit);

export default router;
