import { Router } from 'express';
import { getOptions } from '../controllers/options.controller';

const router = Router();

router.get('/', getOptions);

export default router;
