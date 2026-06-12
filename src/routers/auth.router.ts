import { Router } from 'express';
import { AuthController } from '../controllers/auth.controller';
import { body } from 'express-validator';

const authRouter = Router();
const authController = new AuthController();

authRouter.post(
  '/register',
  body('email').isEmail().isLength({ min: 11, max: 100 }),
  body('password').isLength({ min: 8, max: 50 }).withMessage('Password should be 8 characters minimum and 50 characters maximum'),
  authController.register,
);
authRouter.post(
  '/login',
  body('email').isEmail().isLength({ min: 11, max: 100 }),
  body('password').isLength({ min: 8, max: 50 }).withMessage('Password should be 8 characters minimum and 50 characters maximum'),
  authController.login,
);
authRouter.get('/refresh', authController.refresh);
authRouter.delete('/logout', authController.logout);

export default authRouter;
