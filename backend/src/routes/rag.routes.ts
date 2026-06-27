import { Router } from 'express';
import { ragController } from '../controllers/rag.controller';
import { protect } from '../middlewares/auth';
import { upload } from '../middlewares/upload';
import { validate } from '../middlewares/validate';
import { ragQuerySchema } from '../validators/module.validator';

const router = Router();

router.use(protect);
router.post('/ingest', upload.single('document'), ragController.ingest);
router.post('/query', validate(ragQuerySchema), ragController.query);
router.get('/', ragController.list);
router.delete('/:id', ragController.remove);

export default router;
