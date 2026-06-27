import { Router } from 'express';
import { dsaController } from '../controllers/dsa.controller';
import { protect } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { addDsaSchema } from '../validators/module.validator';

const router = Router();

router.use(protect);
router.post('/', validate(addDsaSchema), dsaController.add);
router.get('/', dsaController.list);
router.get('/stats', dsaController.stats);
router.delete('/:id', dsaController.remove);

export default router;
