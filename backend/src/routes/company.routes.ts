import { Router } from 'express';
import { companyController } from '../controllers/company.controller';
import { protect } from '../middlewares/auth';
import { validate } from '../middlewares/validate';
import { companyPrepSchema } from '../validators/module.validator';

const router = Router();

router.use(protect);
router.get('/', companyController.list);
router.post('/plan', validate(companyPrepSchema), companyController.plan);

export default router;
