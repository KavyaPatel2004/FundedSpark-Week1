import { Router } from 'express';
import {
  forgotPassword,
  getCurrentUser,
  login,
  register,
} from '../controllers/authController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = Router();

router.post('/register', register);
router.post('/login', login);
router.post('/forgot-password', forgotPassword);
router.get('/me', protect, getCurrentUser);

export default router;
