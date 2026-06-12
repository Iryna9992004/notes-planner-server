import { ErrorTypeI } from './error-types';

export class CustomError {
  message: string;
  status: number;

  constructor(errorType: ErrorTypeI) {
    this.message = errorType.message;
    this.status = errorType.status;
  }
}
