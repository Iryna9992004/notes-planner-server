import { ErrorRequestHandler } from 'express';
import { CustomError } from '../utils/custom-error';

export const errorHandler: ErrorRequestHandler = (err, req, res) => {
  let status = 500;
  let message = 'Internal Server Error';

  if (err instanceof CustomError) {
    status = err.status;
    message = err.message;
  }

  return res.status(status).json({
    message,
    status,
  });
};
