import { Router } from 'express';
import { createOrganization } from '../controllers/organizations.controller';

const router = Router();

router.post('/', createOrganization);

export default router;
