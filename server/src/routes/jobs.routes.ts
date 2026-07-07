import { Router } from 'express';
import { createJob, listJobs, getJob, updateJobStatus } from '../controllers/jobs.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

// All job management is scoped to the authenticated organization.
router.use(requireAuth);

router.post('/', createJob);
router.get('/', listJobs);
router.get('/:id', getJob);
router.patch('/:id/status', updateJobStatus);

export default router;
