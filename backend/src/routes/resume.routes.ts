import { Router } from 'express';
import { resumeController } from '../controllers/resume.controller';
import { protect } from '../middlewares/auth';
import { upload } from '../middlewares/upload';

const router = Router();

router.use(protect);
router.post('/analyze', upload.single('resume'), resumeController.analyze);
router.get('/', resumeController.list);
router.get('/:id', resumeController.getById);
router.delete('/:id', resumeController.remove);

export default router;
