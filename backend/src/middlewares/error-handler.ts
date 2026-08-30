import { Request, Response, NextFunction } from 'express';
import { isCelebrateError } from 'celebrate';
import { HttpError, HttpServer } from '../http-status';

const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  if (isCelebrateError(err)) {
    const firstError = (err as any).details.values().next().value as Error;
    res.status(HttpError.BadRequest).json({ message: firstError.message });
    return;
  }

  const statusCode = (err as { statusCode?: number }).statusCode || HttpServer.InternalServerError;
  const message = statusCode === HttpServer.InternalServerError ? 'На сервере произошла ошибка' : err.message;

  res.status(statusCode).json({ message });
};

export default errorHandler;
