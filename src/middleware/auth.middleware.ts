import { NextFunction, Request, Response } from 'express';
import { CustomError } from '../utils/custom-error';
import { ErrorType } from '../utils/error-types';
import jwt, { JwtPayload } from 'jsonwebtoken';
import { config } from '../utils/config';

export function authCheckHandler(req: Request, res: Response, next: NextFunction) {
  const accessToken = req.headers['authorization'];
  console.log('ver', accessToken);

  if (!accessToken) {
    throw new CustomError(ErrorType.NOT_AUTHORIZED);
  }

  const accessTokenValue = accessToken.split(' ')[1];
  const verifiedUser = jwt.verify(accessTokenValue, config.jwt.accessSecret);

  if (!verifiedUser) {
    throw new CustomError(ErrorType.NOT_AUTHORIZED);
  }

  const decodedUser = jwt.decode(accessTokenValue);

  req.user = { id: (decodedUser as JwtPayload).id };

  console.log(accessToken);

  next();
}
