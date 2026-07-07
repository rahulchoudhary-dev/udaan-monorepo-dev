import { Router } from 'express';
import { getStates, getDistricts } from '../controllers/locations.controller';

const router = Router();

router.get('/', getStates);
router.get('/:stateId/districts', getDistricts);

export default router;
