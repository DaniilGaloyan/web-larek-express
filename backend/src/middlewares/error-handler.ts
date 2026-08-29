import { Request, Response, NextFunction } from 'express';

const errorHandler = (
  err: Error,
  _req: Request,
  res: Response,
  _next: NextFunction,
): void => {
  const isCelebrateError = err.message === 'Validation failed'
    && (err as any).details instanceof Map
    && (err as any).details.size > 0;

  if (isCelebrateError) {
    const firstError = (err as any).details.values().next().value as Error;
    res.status(400).json({ message: firstError.message });
    return;
  }

  const statusCode = (err as { statusCode?: number }).statusCode || 500;
  const message = statusCode === 500 ? 'На сервере произошла ошибка' : err.message;

  res.status(statusCode).json({ message });
};

export default errorHandler;
