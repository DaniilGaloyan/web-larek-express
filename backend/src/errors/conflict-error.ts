import { HttpError } from '../http-status';

class ConflictError extends Error {
  public statusCode: number;

  constructor(message: string) {
    super(message);
    this.statusCode = HttpError.Conflict;
  }
}

export default ConflictError;
