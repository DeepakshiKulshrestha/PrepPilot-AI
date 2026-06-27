import { Router } from 'express';
import { chatController } from '../controllers/chat.controller';
import { protect } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { chatMessageSchema } from '../validators/module.validator';

const router = Router();

router.use(protect);
router.post('/', validate(chatMessageSchema), chatController.send);
router.get('/', chatController.list);
router.get('/:id', chatController.getById);
router.delete('/:id', chatController.remove);

export default router;
