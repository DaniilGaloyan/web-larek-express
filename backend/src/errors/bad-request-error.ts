import { HttpError } from '../http-status';

class BadRequestError extends Error {
  public statusCode: number;

  constructor(message: string) {
    super(message);
    this.statusCode = HttpError.BadRequest;
  }
}

export default BadRequestError;
