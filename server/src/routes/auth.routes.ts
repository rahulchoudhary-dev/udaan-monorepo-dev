import { Router } from 'express';
import { sendOtp, login, me } from '../controllers/auth.controller';
import { requireAuth } from '../middlewares/auth.middleware';

const router = Router();

router.post('/send-otp', sendOtp);
router.post('/login', login);
router.get('/me', requireAuth, me);

export default router;
