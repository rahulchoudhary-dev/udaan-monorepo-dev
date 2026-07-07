import { Router } from 'express';
import healthRoutes from './health.routes';
import optionsRoutes from './options.routes';
import statesRoutes from './states.routes';
import organizationsRoutes from './organizations.routes';
import authRoutes from './auth.routes';
import jobsRoutes from './jobs.routes';

const router = Router();

router.use('/health', healthRoutes);
router.use('/options', optionsRoutes);
router.use('/states', statesRoutes);
router.use('/organizations', organizationsRoutes);
router.use('/auth', authRoutes);
router.use('/jobs', jobsRoutes);

export default router;
