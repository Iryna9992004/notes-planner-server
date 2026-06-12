import { NextFunction, Request, Response } from 'express';
import { RegisterDto } from '../dto/request/auth/register.dto';
import { authService } from '../services/auth.service';
import { CustomError } from '../utils/custom-error';
import { ErrorType } from '../utils/error-types';
import { cookieProperties } from '../utils/cookie-properties';
import { AuthResponseDto } from '../dto/response/auth/auth-response.dto';
import { ValidationError, validationResult } from 'express-validator';

export class AuthController {
  async register(req: Request<RegisterDto>, res: Response<AuthResponseDto | { errors: ValidationError[] }>, next: NextFunction) {
    try {
      const errors = validationResult(req);

      if (!errors.isEmpty()) {
        return res.json({ errors: errors.array() });
      }

      const { email, password } = req.body;

      const tokens = await authService.register({ email, password });
      res.cookie('refreshToken', tokens.refreshToken, cookieProperties);

      return res.status(200).json({ user: { email }, accessToken: tokens.accessToken });
    } catch (e) {
      next(e);
    }
  }

  async login(req: Request, res: Response<AuthResponseDto | { errors: ValidationError[]}>, next: NextFunction) {
    try {
      const errors = validationResult(req);
      
      if(!errors.isEmpty()){
        return res.json({errors: errors.array()})
      }

      const { email, password } = req.body;

      const tokens = await authService.login({ email, password });

      res.cookie('refreshToken', tokens.refreshToken, cookieProperties);

      return res.json({ user: { email }, accessToken: tokens.accessToken });
    } catch (e) {
      next(e);
    }
  }

  async refresh(req: Request, res: Response<AuthResponseDto | null>, next: NextFunction) {
    try {
      const refreshToken = req.cookies['refreshToken'];

      if (!refreshToken) {
        throw new CustomError(ErrorType.NOT_AUTHORIZED);
      }
      const tokens = await authService.refresh(refreshToken);

      res.cookie('refreshToken', tokens?.tokens.refreshToken);

      return res.json({ user: { email: tokens.user.email }, accessToken: tokens.tokens.accessToken });
    } catch (e) {
      next(e);
    }
  }

  async logout(req: Request, res: Response<{ message: string }>, next: NextFunction) {
    try {
      const deleteSession = res.clearCookie('refreshToken');

      if (!deleteSession) {
        throw new CustomError(ErrorType.ERROR_LOGGING_OUT);
      }

      return res.status(200).json({ message: 'User successfully logged out' });
    } catch (e) {
      next(e);
    }
  }
}
