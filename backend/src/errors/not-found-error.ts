import { HttpError } from '../http-status';

class NotFoundError extends Error {
  public statusCode: number;

  constructor(message: string) {
    super(message);
    this.statusCode = HttpError.NotFound;
  }
}

export default NotFoundError;
